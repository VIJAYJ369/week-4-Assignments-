import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createProduct } from '../features/productsSlice';

function AddProduct() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '' });
  const [imageFile, setImageFile]   = useState(null);
  const [imagePreview, setPreview]  = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage]       = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file)); // Local preview before upload
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    const formData = new FormData();
    formData.append('name',        form.name);
    formData.append('description', form.description);
    formData.append('price',       form.price);
    formData.append('stock',       form.stock);
    if (imageFile) formData.append('image', imageFile); // Matches multer field name

    try {
      await dispatch(createProduct(formData)).unwrap();
      setMessage('✅ Product created successfully!');
      setForm({ name: '', description: '', price: '', stock: '' });
      setImageFile(null);
      setPreview(null);
    } catch (err) {
      setMessage(`❌ Error: ${err}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '1rem' }}>
      <h2>Add New Product</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <Field label="Name" name="name" value={form.name} onChange={handleChange} required />
        <Field label="Description" name="description" value={form.description} onChange={handleChange} />
        <Field label="Price ($)" name="price" type="number" value={form.price} onChange={handleChange} required />
        <Field label="Stock" name="stock" type="number" value={form.stock} onChange={handleChange} />

        {/* Image Upload */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={labelStyle}>Product Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              style={{ marginTop: 8, width: '100%', maxHeight: 200, objectFit: 'contain', border: '1px solid #e5e7eb', borderRadius: 6 }}
            />
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{ padding: '0.6rem 1.5rem', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', width: '100%', fontSize: 16 }}
        >
          {submitting ? 'Uploading…' : 'Add Product'}
        </button>
      </form>
    </div>
  );
}

const labelStyle = { display: 'block', marginBottom: 4, fontWeight: 600, fontSize: 14 };

function Field({ label, name, type = 'text', value, onChange, required }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={labelStyle}>{label}{required && ' *'}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: 6, boxSizing: 'border-box' }}
      />
    </div>
  );
}

export default AddProduct;
