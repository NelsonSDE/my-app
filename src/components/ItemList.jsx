import React from 'react';
import ListItem from './ListItem';

const ItemList = ({ items, onRemoveItem }) => {
  if (items.length === 0) {
    return (
      <div className="item-list">
        <h3>Your List</h3>
        <p className="empty-message">No items in your list yet. Add some above!</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      <h3>Your List ({items.length} items)</h3>
      <ul className="items-container">
        {items.map((item) => (
          <ListItem 
            key={item.id} 
            item={item} 
            onRemove={onRemoveItem} 
          />
        ))}
      </ul>
    </div>
  );
};

export default ItemList;