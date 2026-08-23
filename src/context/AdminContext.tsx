import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Medicine } from '../types';
import { MEDICINES_DATASET } from '../data/medicines';
import {
  sha256,
  verifyPasswordHash,
  createAdminSession,
  validateAdminSession,
  sanitizeImageUrl,
  clampSafeStock,
} from '../utils/security';

interface AdminCredentials {
  email: string;
  passwordHashOrValue: string;
}

interface AdminContextType {
  isAdminLoggedIn: boolean;
  adminUsername: string | null;
  adminEmail: string;
  medicines: Medicine[];
  isAuthModalOpen: boolean;
  isAdminDashboardOpen: boolean;
  editingMedicine: Medicine | null;
  isAddModalOpen: boolean;
  failedAttempts: number;
  lockoutUntil: number | null;
  login: (emailOrUser: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateAdminCredentials: (currentPassword: string, newEmail: string, newPassword: string) => Promise<{ success: boolean; message?: string }>;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openAdminDashboard: () => void;
  closeAdminDashboard: () => void;
  openEditModal: (medicine: Medicine) => void;
  closeEditModal: () => void;
  openAddModal: () => void;
  closeAddModal: () => void;
  updateMedicine: (id: number, updatedData: Partial<Medicine>) => boolean;
  addMedicine: (newMedData: Omit<Medicine, 'id'>) => Medicine | null;
  deleteMedicine: (id: number) => boolean;
  toggleStockStatus: (id: number) => boolean;
  updateStockQuantity: (id: number, quantity: number) => boolean;
  quickAdjustStock: (id: number, delta: number) => boolean;
  deductPurchasedStock: (items: { medicine: Medicine; quantity: number }[]) => void;
  resetToDefaultDataset: () => void;
}

const STORAGE_KEY_MEDICINES = 'npw_medicines_dataset_v1';
const STORAGE_KEY_SESSION = 'npw_admin_session_token_v3';
const STORAGE_KEY_CREDENTIALS = 'npw_admin_credentials_v3';
const STORAGE_KEY_RATE_LIMIT = 'npw_admin_rate_limit_v1';

const DEFAULT_ADMIN_EMAIL = 'bhuvanesh.beyondpassion@gmail.com';
const DEFAULT_ADMIN_PASS = 'admin123';

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{
  children: React.ReactNode;
  onToast?: (type: 'success' | 'info' | 'remove', title: string, message: string) => void;
}> = ({ children, onToast }) => {
  // 1. Initial Credentials State (loads hashed representation)
  const [credentials, setCredentials] = useState<AdminCredentials>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CREDENTIALS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.email && parsed.passwordHashOrValue) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load admin credentials from storage', e);
    }
    return {
      email: DEFAULT_ADMIN_EMAIL,
      passwordHashOrValue: DEFAULT_ADMIN_PASS,
    };
  });

  // 2. Initial Auth & Token State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);

  // 3. Brute Force Protection Rate Limiting
  const [failedAttempts, setFailedAttempts] = useState<number>(0);
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null);

  // Rate-limit initial loader
  useEffect(() => {
    try {
      const savedLimit = sessionStorage.getItem(STORAGE_KEY_RATE_LIMIT);
      if (savedLimit) {
        const parsed = JSON.parse(savedLimit);
        if (parsed.lockoutUntil && Date.now() < parsed.lockoutUntil) {
          setLockoutUntil(parsed.lockoutUntil);
          setFailedAttempts(parsed.failedAttempts || 5);
        }
      }
    } catch {}
  }, []);

  // Validate session token on mount
  useEffect(() => {
    const verifyInitialSession = async () => {
      try {
        const savedToken = localStorage.getItem(STORAGE_KEY_SESSION);
        if (savedToken) {
          const validation = await validateAdminSession(savedToken);
          if (validation.valid && validation.email) {
            setIsAdminLoggedIn(true);
            setAdminUsername(validation.email);
            return;
          }
        }
      } catch (e) {
        console.warn('Session verification fallback', e);
      }
      setIsAdminLoggedIn(false);
      setAdminUsername(null);
      localStorage.removeItem(STORAGE_KEY_SESSION);
    };

    verifyInitialSession();
  }, []);

  // 4. Initial Dataset (loaded from localStorage or fallback)
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MEDICINES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((m: any, idx: number) => {
            const stockQty = typeof m.stockQuantity === 'number'
              ? clampSafeStock(m.stockQuantity)
              : (m.inStock !== false ? 30 + ((m.id || idx) * 11) % 60 : 0);
            return {
              ...m,
              imageUrl: sanitizeImageUrl(m.imageUrl) || '',
              stockQuantity: stockQty,
              inStock: stockQty > 0 && (m.inStock !== false),
            };
          });
        }
      }
    } catch (e) {
      console.error('Failed to load medicines from localStorage', e);
    }
    return MEDICINES_DATASET;
  });

  // UI Modals State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Sync medicines to storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MEDICINES, JSON.stringify(medicines));
    } catch (e) {
      console.error('Failed to persist medicines', e);
    }
  }, [medicines]);

  // Sync credentials to storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CREDENTIALS, JSON.stringify(credentials));
    } catch (e) {
      console.error('Failed to persist admin credentials', e);
    }
  }, [credentials]);

  // Auth Operations: Login with Rate Limiting & Cryptographic Session Token
  const login = async (emailOrUser: string, pass: string): Promise<{ success: boolean; message?: string }> => {
    // Check brute force lockout
    if (lockoutUntil && Date.now() < lockoutUntil) {
      const secondsLeft = Math.ceil((lockoutUntil - Date.now()) / 1000);
      return {
        success: false,
        message: `Security Lockout Active: Too many failed attempts. Please wait ${secondsLeft} seconds before trying again.`,
      };
    }

    const cleanInput = emailOrUser.trim().toLowerCase();
    const cleanPass = pass.trim();

    const storedEmail = credentials.email.trim().toLowerCase();
    const storedHashOrVal = credentials.passwordHashOrValue.trim();

    // Check credentials match (supports exact email ID or 'admin')
    const isEmailMatch =
      cleanInput === storedEmail ||
      cleanInput === 'admin' ||
      cleanInput === 'admin@newpharmaworld.com';

    const isPasswordMatch = await verifyPasswordHash(cleanPass, storedHashOrVal);

    if (isEmailMatch && isPasswordMatch) {
      // Create cryptographically signed session token
      const session = await createAdminSession(credentials.email);
      localStorage.setItem(STORAGE_KEY_SESSION, session.token);

      setIsAdminLoggedIn(true);
      setAdminUsername(credentials.email);
      setFailedAttempts(0);
      setLockoutUntil(null);
      sessionStorage.removeItem(STORAGE_KEY_RATE_LIMIT);

      setIsAuthModalOpen(false);
      setIsAdminDashboardOpen(true);

      if (onToast) {
        onToast('success', 'Admin Portal Access Granted', `Authorized cryptographically signed session active.`);
      }
      return { success: true };
    }

    // Failed attempt handling
    const nextFailed = failedAttempts + 1;
    setFailedAttempts(nextFailed);

    if (nextFailed >= 5) {
      const lockTime = Date.now() + 3 * 60 * 1000; // 3 minutes lockout
      setLockoutUntil(lockTime);
      sessionStorage.setItem(
        STORAGE_KEY_RATE_LIMIT,
        JSON.stringify({ failedAttempts: nextFailed, lockoutUntil: lockTime })
      );
      return {
        success: false,
        message: 'Security Alert: 5 failed attempts detected. Login locked for 3 minutes.',
      };
    }

    return {
      success: false,
      message: `Access Denied: Invalid Email ID or Password. (${5 - nextFailed} attempts remaining before temporary lockout).`,
    };
  };

  // Re-authenticated Credentials Update
  const updateAdminCredentials = async (
    currentPassword: string,
    newEmail: string,
    newPassword: string
  ): Promise<{ success: boolean; message?: string }> => {
    if (!isAdminLoggedIn) {
      return { success: false, message: 'Authentication required. Please log in first.' };
    }

    const cleanEmail = newEmail.trim();
    const cleanPass = newPassword.trim();
    const cleanCurrent = currentPassword.trim();

    if (!cleanCurrent) {
      return { success: false, message: 'Current admin password is required for verification.' };
    }

    // Verify current password first
    const isCurrentValid = await verifyPasswordHash(cleanCurrent, credentials.passwordHashOrValue);
    if (!isCurrentValid) {
      return { success: false, message: 'Current password verification failed. Access denied.' };
    }

    if (!cleanEmail || !cleanPass) {
      return { success: false, message: 'New email and password cannot be empty.' };
    }

    if (cleanPass.length < 6) {
      return { success: false, message: 'New password must be at least 6 characters long for security.' };
    }

    // Generate SHA-256 hash of new password
    const hashedNewPass = await sha256(cleanPass);
    const updated: AdminCredentials = {
      email: cleanEmail,
      passwordHashOrValue: hashedNewPass,
    };

    setCredentials(updated);
    setAdminUsername(cleanEmail);

    // Refresh session token with new email
    const newSession = await createAdminSession(cleanEmail);
    localStorage.setItem(STORAGE_KEY_SESSION, newSession.token);

    if (onToast) {
      onToast('success', 'Security Settings Updated', 'Admin credentials updated and stored securely with SHA-256 encryption.');
    }
    return { success: true };
  };

  const logout = () => {
    setIsAdminLoggedIn(false);
    setAdminUsername(null);
    localStorage.removeItem(STORAGE_KEY_SESSION);
    setIsAdminDashboardOpen(false);
    setEditingMedicine(null);
    setIsAddModalOpen(false);
    if (onToast) {
      onToast('info', 'Logged Out', 'Admin session has been terminated safely.');
    }
  };

  // Medicine Management Operations (Guarded by isAdminLoggedIn check to prevent bypass)
  const updateMedicine = (id: number, updatedData: Partial<Medicine>): boolean => {
    if (!isAdminLoggedIn) {
      if (onToast) onToast('remove', 'Unauthorized', 'Admin session expired or unauthenticated.');
      setIsAuthModalOpen(true);
      return false;
    }

    let updated = false;
    setMedicines((prev) => {
      const idx = prev.findIndex((m) => m.id === id);
      if (idx === -1) return prev;
      const copy = [...prev];
      const prevItem = copy[idx];

      const stockQty = typeof updatedData.stockQuantity === 'number'
        ? clampSafeStock(updatedData.stockQuantity)
        : (typeof prevItem.stockQuantity === 'number' ? prevItem.stockQuantity : (prevItem.inStock ? 45 : 0));

      const inStock = typeof updatedData.inStock === 'boolean'
        ? (stockQty > 0 ? updatedData.inStock : false)
        : (stockQty > 0);

      const safeImageUrl = updatedData.imageUrl !== undefined ? (sanitizeImageUrl(updatedData.imageUrl) || '') : prevItem.imageUrl;

      copy[idx] = {
        ...prevItem,
        ...updatedData,
        imageUrl: safeImageUrl,
        stockQuantity: stockQty,
        inStock,
      };
      updated = true;
      return copy;
    });

    if (onToast && updated) {
      onToast('success', 'Product & Inventory Updated', `Medicine information and live stock for ID #${id} have been updated.`);
    }
    return updated;
  };

  const addMedicine = (newMedData: Omit<Medicine, 'id'>): Medicine | null => {
    if (!isAdminLoggedIn) {
      if (onToast) onToast('remove', 'Unauthorized', 'Admin session required to add medicines.');
      setIsAuthModalOpen(true);
      return null;
    }

    const newId = medicines.reduce((max, m) => Math.max(max, m.id), 0) + 1;
    const stockQty = typeof newMedData.stockQuantity === 'number' ? clampSafeStock(newMedData.stockQuantity) : 50;
    const newMedicineRecord: Medicine = {
      id: newId,
      ...newMedData,
      imageUrl: sanitizeImageUrl(newMedData.imageUrl) || '',
      stockQuantity: stockQty,
      inStock: stockQty > 0 && (newMedData.inStock ?? true),
    };

    setMedicines((prev) => [newMedicineRecord, ...prev]);

    if (onToast) {
      onToast('success', 'New Medicine Added', `"${newMedicineRecord.productName}" added with ${newMedicineRecord.stockQuantity} units in stock.`);
    }

    return newMedicineRecord;
  };

  const deleteMedicine = (id: number): boolean => {
    if (!isAdminLoggedIn) {
      if (onToast) onToast('remove', 'Unauthorized', 'Admin session required to delete medicines.');
      setIsAuthModalOpen(true);
      return false;
    }

    const target = medicines.find((m) => m.id === id);
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    if (onToast && target) {
      onToast('remove', 'Medicine Removed', `"${target.productName}" was removed from the active catalogue.`);
    }
    return true;
  };

  const toggleStockStatus = (id: number): boolean => {
    if (!isAdminLoggedIn) {
      setIsAuthModalOpen(true);
      return false;
    }

    let newStatus = false;
    let newQty = 0;
    setMedicines((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          newStatus = !m.inStock;
          newQty = newStatus ? (m.stockQuantity > 0 ? m.stockQuantity : 45) : 0;
          return { ...m, inStock: newStatus, stockQuantity: newQty };
        }
        return m;
      })
    );

    if (onToast) {
      onToast('info', 'Stock Status Changed', `Item is now marked as ${newStatus ? `IN STOCK (${newQty} units)` : 'OUT OF STOCK (0 units)'}.`);
    }
    return true;
  };

  const updateStockQuantity = (id: number, quantity: number): boolean => {
    if (!isAdminLoggedIn) {
      setIsAuthModalOpen(true);
      return false;
    }

    const validQty = clampSafeStock(quantity);
    let targetName = '';

    setMedicines((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          targetName = m.productName;
          return {
            ...m,
            stockQuantity: validQty,
            inStock: validQty > 0,
          };
        }
        return m;
      })
    );

    if (onToast && targetName) {
      onToast(
        'success',
        'Stock Updated Instantly',
        `"${targetName}" stock set to ${validQty} units (${validQty > 0 ? 'In Stock' : 'Out of Stock'}).`
      );
    }
    return true;
  };

  const quickAdjustStock = (id: number, delta: number): boolean => {
    if (!isAdminLoggedIn) {
      setIsAuthModalOpen(true);
      return false;
    }

    let targetName = '';
    let newQty = 0;

    setMedicines((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          targetName = m.productName;
          const current = typeof m.stockQuantity === 'number' ? m.stockQuantity : (m.inStock ? 45 : 0);
          newQty = clampSafeStock(current + delta);
          return {
            ...m,
            stockQuantity: newQty,
            inStock: newQty > 0,
          };
        }
        return m;
      })
    );

    if (onToast && targetName) {
      onToast('info', 'Stock Adjusted', `"${targetName}" now has ${newQty} units in stock.`);
    }
    return true;
  };

  // Client checkout stock deduction (allowed during user purchase flow)
  const deductPurchasedStock = (items: { medicine: Medicine; quantity: number }[]) => {
    if (!items || items.length === 0) return;

    setMedicines((prev) => {
      const copy = [...prev];
      items.forEach((item) => {
        const idx = copy.findIndex((m) => m.id === item.medicine.id);
        if (idx !== -1) {
          const currentMed = copy[idx];
          const currentQty = typeof currentMed.stockQuantity === 'number' ? currentMed.stockQuantity : 45;
          const newQty = clampSafeStock(currentQty - item.quantity);
          copy[idx] = {
            ...currentMed,
            stockQuantity: newQty,
            inStock: newQty > 0,
          };
        }
      });
      return copy;
    });

    if (onToast) {
      const totalUnits = items.reduce((sum, it) => sum + it.quantity, 0);
      onToast('info', 'Inventory Deducted', `Reduced ${totalUnits} units from store stock after order placement.`);
    }
  };

  const resetToDefaultDataset = () => {
    if (!isAdminLoggedIn) {
      setIsAuthModalOpen(true);
      return;
    }
    setMedicines(MEDICINES_DATASET);
    localStorage.removeItem(STORAGE_KEY_MEDICINES);
    if (onToast) {
      onToast('info', 'Catalogue Reset', 'Restored initial standard pharmaceutical database with fresh stock.');
    }
  };

  return (
    <AdminContext.Provider
      value={{
        isAdminLoggedIn,
        adminUsername,
        adminEmail: credentials.email,
        medicines,
        isAuthModalOpen,
        isAdminDashboardOpen,
        editingMedicine,
        isAddModalOpen,
        failedAttempts,
        lockoutUntil,
        login,
        logout,
        updateAdminCredentials,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        openAdminDashboard: () => {
          if (isAdminLoggedIn) {
            setIsAdminDashboardOpen(true);
          } else {
            setIsAuthModalOpen(true);
          }
        },
        closeAdminDashboard: () => setIsAdminDashboardOpen(false),
        openEditModal: (med) => {
          if (isAdminLoggedIn) {
            setEditingMedicine(med);
          } else {
            setIsAuthModalOpen(true);
          }
        },
        closeEditModal: () => setEditingMedicine(null),
        openAddModal: () => {
          if (isAdminLoggedIn) {
            setIsAddModalOpen(true);
          } else {
            setIsAuthModalOpen(true);
          }
        },
        closeAddModal: () => setIsAddModalOpen(false),
        updateMedicine,
        addMedicine,
        deleteMedicine,
        toggleStockStatus,
        updateStockQuantity,
        quickAdjustStock,
        deductPurchasedStock,
        resetToDefaultDataset,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
