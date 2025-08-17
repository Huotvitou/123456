
'use client'
export const KEYS = {
  products: 'neon_products',
  categories: 'neon_categories',
  banners: 'neon_banners'
}

export function getLocal(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function setLocal(key, value) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function resetAll(sample) {
  setLocal(KEYS.products, sample.products);
  setLocal(KEYS.categories, sample.categories);
  setLocal(KEYS.banners, sample.banners);
}
