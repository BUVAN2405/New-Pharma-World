import React, { createContext, useContext, useState, useEffect } from 'react';
import { Medicine } from '../types';
import { MEDICINES_DATASET } from '../data/medicines';

interface AdminContextType {
  isAdminLoggedIn: boolean;
  adminUsername: string | null;
  medicines: Medicine[];
  isAuthModalOpen: boolean;
  isAdminDashboardOpen: boolean;
  editingMedicine: Medicine | null;
  isAddModalOpen: boolean;
  login: (username: string, pass: string) => { success: boolean; message?: string };
  logout: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openAdminDashboard: () => void;
  closeAdminDashboard: () => void;
  openEditModal: (medicine: Medicine) => void;
  closeEditModal: () => void;
  openAddModal: () => void;
  closeAddModal: () => void;
  updateMedicine: (id: number, updatedData: Partial<Medicine>) => boolean;
  addMedicine: (newMedData: Omit<Medicine, 'id'>) => Medicine;
  deleteMedicine: (id: number) => boolean;
  toggleStockStatus: (id: number) => boolean;
  resetToDefaultDataset: () => void;
}

const STORAGE_KEY_MEDICINES = 'npw_medicines_dataset_v1';
const STORAGE_KEY_AUTH = 'npw_admin_session_v1';

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{
  children: React.ReactNode;
  onToast?: (type: 'success' | 'info' | 'remove', title: string, message: string) => void;
}> = ({ children, onToast }) => {
  // 1. Initial Auth State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_AUTH) === 'true';
    } catch {
      return false;
    }
  });

  const [adminUsername, setAdminUsername] = useState<string | null>(() => {
    try {
      return localStorage.getItem('npw_admin_user') || (isAdminLoggedIn ? 'admin' : null);
    } catch {
      return null;
    }
  });

  // 2. Initial Dataset (loaded from localStorage or fallback to default dataset)
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MEDICINES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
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

  // Sync medicines to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MEDICINES, JSON.stringify(medicines));
    } catch (e) {
      console.error('Failed to persist medicines', e);
    }
  }, [medicines]);

  // Auth Operations
  const login = (username: string, pass: string) => {
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = pass.trim();

    // Standard secure clinical demo credentials
    if ((cleanUser === 'admin' || cleanUser === 'npw_admin' || cleanUser === 'pharmacist') && (cleanPass === 'admin123' || cleanPass === 'admin' || cleanPass === 'password123')) {
      setIsAdminLoggedIn(true);
      setAdminUsername(username.trim());
      localStorage.setItem(STORAGE_KEY_AUTH, 'true');
      localStorage.setItem('npw_admin_user', username.trim());
      setIsAuthModalOpen(false);
      setIsAdminDashboardOpen(true);
      if (onToast) {
        onToast('success', 'Admin Session Verified', `Welcome back, ${username.trim()}! Admin control activated.`);
      }
      return { success: true };
    }

    return { 
      success: false, 
      message: 'Invalid credentials. Use Username: admin and Password: admin123' 
    };
  };

  const logout = () => {
    setIsAdminLoggedIn(false);
    setAdminUsername(null);
    localStorage.removeItem(STORAGE_KEY_AUTH);
    localStorage.removeItem('npw_admin_user');
    setIsAdminDashboardOpen(false);
    setEditingMedicine(null);
    setIsAddModalOpen(false);
    if (onToast) {
      onToast('info', 'Logged Out', 'Admin session has been terminated safely.');
    }
  };

  // Medicine Management Operations
  const updateMedicine = (id: number, updatedData: Partial<Medicine>): boolean => {
    let updated = false;
    setMedicines((prev) => {
      const idx = prev.findIndex((m) => m.id === id);
      if (idx === -1) return prev;
      const copy = [...prev];
      copy[idx] = {
        ...copy[idx],
        ...updatedData,
      };
      updated = true;
      return copy;
    });

    if (onToast && updated) {
      onToast('success', 'Product Updated', `Medicine information and images for ID #${id} have been updated.`);
    }
    return updated;
  };

  const addMedicine = (newMedData: Omit<Medicine, 'id'>): Medicine => {
    const newId = medicines.reduce((max, m) => Math.max(max, m.id), 0) + 1;
    const newMedicineRecord: Medicine = {
      id: newId,
      ...newMedData,
    };

    setMedicines((prev) => [newMedicineRecord, ...prev]);

    if (onToast) {
      onToast('success', 'New Medicine Added', `"${newMedicineRecord.productName}" added to ${newMedicineRecord.category}.`);
    }

    return newMedicineRecord;
  };

  const deleteMedicine = (id: number): boolean => {
    const target = medicines.find((m) => m.id === id);
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    if (onToast && target) {
      onToast('remove', 'Medicine Removed', `"${target.productName}" was removed from the active catalogue.`);
    }
    return true;
  };

  const toggleStockStatus = (id: number): boolean => {
    let newStatus = false;
    setMedicines((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          newStatus = !m.inStock;
          return { ...m, inStock: !m.inStock };
        }
        return m;
      })
    );

    if (onToast) {
      onToast('info', 'Stock Status Changed', `Item is now marked as ${newStatus ? 'IN STOCK' : 'OUT OF STOCK'}.`);
    }
    return true;
  };

  const resetToDefaultDataset = () => {
    setMedicines(MEDICINES_DATASET);
    localStorage.removeItem(STORAGE_KEY_MEDICINES);
    if (onToast) {
      onToast('info', 'Catalogue Reset', 'Restored initial standard pharmaceutical database.');
    }
  };

  return (
    <AdminContext.Provider
      value={{
        isAdminLoggedIn,
        adminUsername,
        medicines,
        isAuthModalOpen,
        isAdminDashboardOpen,
        editingMedicine,
        isAddModalOpen,
        login,
        logout,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        openAdminDashboard: () => setIsAdminDashboardOpen(true),
        closeAdminDashboard: () => setIsAdminDashboardOpen(false),
        openEditModal: (med) => setEditingMedicine(med),
        closeEditModal: () => setEditingMedicine(null),
        openAddModal: () => setIsAddModalOpen(true),
        closeAddModal: () => setIsAddModalOpen(false),
        updateMedicine,
        addMedicine,
        deleteMedicine,
        toggleStockStatus,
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
