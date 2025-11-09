import React, {
  useState,
  useEffect,
  useMemo,
  lazy,
  Suspense,
  useCallback,
} from 'react';
import { products } from './data/products';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';

// ---------------------------
// Cache helper langsung di sini
// ---------------------------
const MAX_CACHE_SIZE = 50; // jumlah maksimum entri cache
const CACHE_TTL = 5 * 60 * 1000; // 5 menit TTL opsional

const searchCache = new Map();

export const getFromCache = (key) => {
  if (!searchCache.has(key)) return null;
  const entry = searchCache.get(key);
  const now = Date.now();
  if (now - entry.timestamp > CACHE_TTL) {
    searchCache.delete(key);
    return null;
  }
  return entry.data;
};

export const setToCache = (key, data) => {
  if (searchCache.size >= MAX_CACHE_SIZE) {
    const firstKey = searchCache.keys().next().value;
    searchCache.delete(firstKey);
  }
  searchCache.set(key, { data, timestamp: Date.now() });
};

// ---------------------------
// Lazy load halaman About
// ---------------------------
const AboutPage = lazy(() => import('./components/AboutPage'));

// ---------------------------
// Helper untuk localStorage
// ---------------------------
const saveCartToStorage = (cart) => {
  localStorage.setItem('pos-cart', JSON.stringify(cart));
};

const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem('pos-cart');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.warn('Gagal memuat keranjang dari localStorage');
    return [];
  }
};

// ---------------------------
// Komponen utama
// ---------------------------
function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState(() => loadCartFromStorage());
  const [view, setView] = useState('pos'); // navigasi antar halaman
  const [cacheHit, setCacheHit] = useState(false); // indikator cache

  // Simpan ke localStorage setiap kali cart berubah
  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  // ---------------------------
  // Fungsi pembantu: filter produk dengan caching global
  // ---------------------------
  const filterProducts = (term) => {
    if (!term.trim()) {
      setCacheHit(false);
      return products;
    }

    const cacheKey = term.toLowerCase().trim();
    const cached = getFromCache(cacheKey);
    if (cached) {
      setCacheHit(true);
      console.log('🎯 Cache hit:', cacheKey);
      return cached;
    }

    setCacheHit(false);
    console.log('🔍 Cache miss, filtering:', cacheKey);

    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(cacheKey) ||
        p.brand.toLowerCase().includes(cacheKey) ||
        p.category.toLowerCase().includes(cacheKey)
    );

    setToCache(cacheKey, filtered);
    return filtered;
  };

  // ---------------------------
  // Gunakan useMemo agar filterProducts tidak dihitung berulang
  // ---------------------------
  const filteredProducts = useMemo(() => {
    return filterProducts(searchTerm);
  }, [searchTerm]);

  // ---------------------------
  // Tambah produk ke cart (pakai useCallback agar referensi stabil)
  // ---------------------------
  const handleAddToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  }, []);

  // ---------------------------
  // UI
  // ---------------------------
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Point of Sales (POS) – Optimized</h1>

      {/* Tombol navigasi */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setView('pos')}
          style={{ fontWeight: view === 'pos' ? 'bold' : 'normal' }}
        >
          POS
        </button>
        <button
          onClick={() => setView('about')}
          style={{
            marginLeft: '10px',
            fontWeight: view === 'about' ? 'bold' : 'normal',
          }}
        >
          Tentang
        </button>
      </div>

      {/* Ganti tampilan berdasarkan halaman */}
      {view === 'pos' ? (
        <>
          <CartSummary cart={cart} />
          <SearchBar onSearch={setSearchTerm} />

          {/* Indikator cache */}
          {searchTerm && (
            <small
              style={{
                color: cacheHit ? 'green' : 'gray',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              {cacheHit ? '✅ Hasil dari cache' : '🔍 Hasil baru dihitung'}
            </small>
          )}

          <div
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <ProductList
              filteredProducts={filteredProducts}
              onAddToCart={handleAddToCart}
            />
          </div>
        </>
      ) : (
        <Suspense fallback={<div>Memuat halaman Tentang…</div>}>
          <AboutPage />
        </Suspense>
      )}
    </div>
  );
}

export default App;
