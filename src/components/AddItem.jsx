import React from 'react';

const AddItem = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log('Missing implementation');
  };

  return (
    <div className="add-item">
      <h3>Add New Item</h3>
      <form onSubmit={handleSubmit} className="add-item-form">
        <input
          type="text"
          placeholder="Enter an item to add..."
          className="item-input"
        />
        <button type="submit" className="add-btn">
          Add Item
        </button>
      </form>
    </div>
  );
};

export default AddItem;