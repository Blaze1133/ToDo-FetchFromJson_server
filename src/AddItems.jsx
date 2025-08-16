import React, { useRef } from "react";
import { FaPlus } from "react-icons/fa";

const AddItems = ({ newItems, setNewItems, handleSubmit }) => {
  const inputRef = useRef(null);

  return (
    <form className="addForm" onSubmit={handleSubmit}>
      <label htmlFor="addItem"> Add Item</label>
      <input
        type="text"
        ref={inputRef}
        id="addItem"
        autoFocus
        placeholder="Add Items"
        required
        value={newItems}
        onChange={(e) => setNewItems(e.target.value)}
      />

      <button
        type="submit"
        aria-label="Add Item"
        onClick={() => inputRef.current.focus()}
      >
        <FaPlus />
      </button>
    </form>
  );
};

export default AddItems;
