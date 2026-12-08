import React from 'react';

const ItemForm = ({ title, setTitle, description, setDescription, handleSubmit, isEditing, cancelEdit }) => {
  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h3>{isEditing ? 'Update Item' : 'Add New Item'}</h3>
      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {isEditing ? 'Update' : 'Create'}
        </button>
        {isEditing && (
          <button type="button" className="btn-secondary" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ItemForm;
