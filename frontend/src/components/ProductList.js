import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  searchProducts,
  deleteProduct,
  clearSearch,
} from '../features/productsSlice';

function ProductList() {
  const dispatch = useDispatch();
  const { items, pagination, status, searchResults, searchStatus } = useSelector(
    (state) => state.products
  );

  const [page, setPage]         = useState(1);
  const [limit]                 = useState(10);
  const [searchQuery, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Load products on mount and when page changes
  useEffect(() => {
    if (!isSearching) {
      dispatch(fetchProducts({ page, limit }));
    }
  }, [dispatch, page, limit, isSearching]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setIsSearching(false);
      dispatch(clearSearch());
      dispatch(fetchProducts({ page: 1, limit }));
      return;
    }
    setIsSearching(true);
    dispatch(searchProducts(searchQuery));
  };

  const handleClearSearch = () => {
    setQuery('');
    setIsSearching(false);
    dispatch(clearSearch());
    dispatch(fetchProducts({ page: 1, limit }));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const displayedProducts = isSearching ? searchResults : items;
  const loading = status === 'loading' || searchStatus === 'loading';

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '1rem' }}>
      <h2>Products</h2>

      {/* Search Bar */}
      <form onSubmit={handleSearch} style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        <input
          value={searchQuery}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          style={{ flex: 1, padding: '0.5rem', border: '1px solid #ccc', borderRadius: 4 }}
        />
        <button type="submit" style={btnStyle('#4f46e5')}>Search</button>
        {isSearching && (
          <button type="button" onClick={handleClearSearch} style={btnStyle('#6b7280')}>
            Clear
          </button>
        )}
      </form>

      {/* Status */}
      {loading && <p>Loading…</p>}

      {/* Product Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {displayedProducts.map((p) => (
          <div
            key={p._id}
            style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '1rem', background: '#fff' }}
          >
            {p.image && (
              <img
                src={p.image}
                alt={p.name}
                style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 4 }}
              />
            )}
            <h4 style={{ margin: '0.5rem 0 0.25rem' }}>{p.name}</h4>
            <p style={{ margin: 0, color: '#4f46e5', fontWeight: 600 }}>${p.price}</p>
            {p.category && (
              <span style={{ fontSize: 12, color: '#6b7280' }}>{p.category.name}</span>
            )}
            <button
              onClick={() => handleDelete(p._id)}
              style={{ ...btnStyle('#ef4444'), marginTop: '0.5rem', width: '100%' }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {!isSearching && pagination && (
        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            disabled={!pagination.hasPrevPage}
            onClick={() => setPage((p) => p - 1)}
            style={btnStyle(pagination.hasPrevPage ? '#4f46e5' : '#d1d5db')}
          >
            ← Prev
          </button>
          <span>
            Page {pagination.currentPage} of {pagination.totalPages} ({pagination.totalItems} items)
          </span>
          <button
            disabled={!pagination.hasNextPage}
            onClick={() => setPage((p) => p + 1)}
            style={btnStyle(pagination.hasNextPage ? '#4f46e5' : '#d1d5db')}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

const btnStyle = (bg) => ({
  padding: '0.4rem 0.9rem',
  background: bg,
  color: '#fff',
  border: 'none',
  borderRadius: 4,
  cursor: 'pointer',
  fontSize: 14,
});

export default ProductList;
