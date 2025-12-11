import React, { useState } from 'react';

const AddItem = () => {
  // --- 1. State Management ---
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ title: '', category: '', value: '' });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // --- 2. Handlers ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.value) {
      setError('All fields are required!');
      return;
    }
    const newItem = { id: Date.now(), ...formData };
    setItems([...items, newItem]);
    setSuccessMsg('Item added successfully! ✅');
    setTimeout(() => setSuccessMsg(''), 3000);
    setFormData({ title: '', category: '', value: '' });
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
    setSuccessMsg('Item Delete successfully! ✅');
    setTimeout(() => setSuccessMsg(''), 3000);
    // You probably don't want to clear the form when deleting, so I removed setFormData here
  };

  const handleClearAll = () => {
    if (window.confirm('Delete all items?')) setItems([]);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Item Lists</h2>

      <div className="row">
        
        {/* --- LEFT SIDE: FORM --- */}
        <div className="col-md-5">
          <div className="card shadow-sm p-4">
            <h4 className="mb-3">Add New Item</h4>
            
            {/* ONLY Error message stays here */}
            {error && <div className="alert alert-danger p-2">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="Title (e.g., Grocery)"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <select 
                  name="category" 
                  className="form-select"
                  value={formData.category} 
                  onChange={handleChange}
                >
                  <option value="">Select Category</option>
                  <option value="Food">Food</option>
                  <option value="Travel">Travel</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="mb-3">
                <input
                  type="number"
                  name="value"
                  className="form-control"
                  placeholder="Amount / Price"
                  value={formData.value}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-success w-100">
                Add Item
              </button>
            </form>
          </div>
        </div>

        {/* --- RIGHT SIDE: LIST --- */}
        <div className="col-md-7">
            
          {/* --- MOVED SUCCESS MESSAGE HERE --- */}
          {successMsg && (
            <div className="alert alert-success p-2 mb-3">
                {successMsg}
            </div>
          )}
          {/* ---------------------------------- */}

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Your List ({items.length})</h4>
            {items.length > 0 && (
              <button onClick={handleClearAll} className="btn btn-outline-danger btn-sm">
                Clear All
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="text-center text-muted mt-5">
              <p>No items yet. Add one from the left!</p>
            </div>
          ) : (
            <div className="list-group">
              {items.map((item) => (
                <div key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="mb-1">{item.title}</h5>
                    <span className="badge bg-secondary">{item.category}</span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <span className="fw-bold">₹{item.value}</span>
                    <button 
                      onClick={() => handleDelete(item.id)} 
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddItem;