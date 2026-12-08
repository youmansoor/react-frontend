import React from 'react';

const ItemList = ({ items, onEdit, onDelete }) => {
  if (!items || items.length === 0) {
    return <p className="empty-msg">No items found. Add one above!</p>;
  }

  return (
    <div className="item-list">
      {items.map((item) => (
        <div key={item._id} className="item-card">
          <div className="item-info">
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
          <div className="item-actions">
            <button className="btn-edit" onClick={() => onEdit(item)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(item._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
