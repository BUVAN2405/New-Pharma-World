import { Medicine, CategoryInfo } from '../types';
import { CATEGORY_DEFINITIONS } from '../data/medicines';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateDiscount(mrp: number, rate: number): {
  discountAmount: number;
  discountPercentage: number;
} {
  if (!mrp || mrp <= 0 || !rate || rate >= mrp) {
    return { discountAmount: 0, discountPercentage: 0 };
  }
  const discountAmount = Math.max(0, mrp - rate);
  const discountPercentage = Math.round(((mrp - rate) / mrp) * 100);
  return {
    discountAmount: Number(discountAmount.toFixed(2)),
    discountPercentage,
  };
}

export interface DynamicCategoryStat {
  name: string;
  count: number;
  description: string;
  iconName: 'heart' | 'shield' | 'activity' | 'pill' | 'cross' | 'dna';
  accentColor: string;
  minPrice: number;
  maxPrice: number;
}

export function getCategoriesWithStats(medicines: Medicine[]): DynamicCategoryStat[] {
  const categoryMap = new Map<string, { count: number; minPrice: number; maxPrice: number }>();

  medicines.forEach((med) => {
    const existing = categoryMap.get(med.category);
    if (existing) {
      existing.count += 1;
      existing.minPrice = Math.min(existing.minPrice, med.rate);
      existing.maxPrice = Math.max(existing.maxPrice, med.rate);
    } else {
      categoryMap.set(med.category, {
        count: 1,
        minPrice: med.rate,
        maxPrice: med.rate,
      });
    }
  });

  return Array.from(categoryMap.entries()).map(([name, stats]) => {
    const predefined = CATEGORY_DEFINITIONS[name];
    return {
      name,
      count: stats.count,
      description: predefined?.description || "Specialized pharmaceutical formulations and clinical products.",
      iconName: predefined?.iconName || "pill",
      accentColor: predefined?.accentColor || "emerald",
      minPrice: stats.minPrice,
      maxPrice: stats.maxPrice,
    };
  });
}

export interface SaltStat {
  salt: string;
  count: number;
  categories: string[];
}

export function getUniqueSaltsWithCount(medicines: Medicine[]): SaltStat[] {
  const saltMap = new Map<string, { count: number; categories: Set<string> }>();

  medicines.forEach((med) => {
    const saltUpper = med.salt.trim().toUpperCase();
    const existing = saltMap.get(saltUpper);
    if (existing) {
      existing.count += 1;
      existing.categories.add(med.category);
    } else {
      saltMap.set(saltUpper, {
        count: 1,
        categories: new Set([med.category]),
      });
    }
  });

  return Array.from(saltMap.entries())
    .map(([salt, data]) => ({
      salt,
      count: data.count,
      categories: Array.from(data.categories),
    }))
    .sort((a, b) => b.count - a.count || a.salt.localeCompare(b.salt));
}

export function getUniqueBrands(medicines: Medicine[]): { name: string; count: number }[] {
  const brandMap = new Map<string, number>();

  medicines.forEach((med) => {
    const brand = med.brandName.trim().toUpperCase();
    brandMap.set(brand, (brandMap.get(brand) || 0) + 1);
  });

  return Array.from(brandMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getPriceRange(medicines: Medicine[]): { min: number; max: number } {
  if (!medicines.length) return { min: 0, max: 10000 };
  let min = medicines[0].rate;
  let max = medicines[0].rate;
  medicines.forEach((m) => {
    if (m.rate < min) min = m.rate;
    if (m.rate > max) max = m.rate;
  });
  return {
    min: Math.floor(min),
    max: Math.ceil(max),
  };
}

export function generateDemoOrderId(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const randomNum = Math.floor(100 + Math.random() * 900);
  return `PHR-${year}${month}${day}-${randomNum}`;
}

export function formatDate(dateObj = new Date()): string {
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
