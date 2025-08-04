import React from 'react';

const ListItem = ({ item, onRemove }) => {
  return (
    <li className="list-item">
      <span className="item-text">{item.text}</span>
      <button 
        className="remove-btn" 
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.text}`}
      >
        Remove
      </button>
    </li>
  );
};

export default ListItem;