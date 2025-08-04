import React, { useState } from 'react';

const AddItem = ({ onAddItem }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      alert('Please enter a valid item');
      return;
    }

    onAddItem(inputValue.trim());
    setInputValue('');
  };

  return (
    <div className="add-item">
      <h3>Add New Item</h3>
      <form onSubmit={handleSubmit} className="add-item-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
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