// App.js
import React, { useState } from "react";

function App() {
  // Step 2: Store Data in State
  const [items, setItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Orange" },
  ]);

  const [newItem, setNewItem] = useState("");

  // Step 4.1: Add Item to List
  const addItem = () => {
    // Step 5.2: Validate User Input
    if (newItem.trim() === "") {
      alert("Please enter a valid item.");
      return;
    }

    const item = {
      id: Date.now(),
      name: newItem,
    };

    setItems([...items, item]);
    setNewItem("");
  };

  // Step 4.2: Remove Item from List
  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Dynamic List Rendering</h1>

      {/* Input Section */}
      <input
        type="text"
        placeholder="Enter item"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />

      <button onClick={addItem} style={{ marginLeft: "10px" }}>
        Add Item
      </button>

      <hr />

      {/* Step 5.1: Handle Empty List */}
      {items.length === 0 ? (
        <p>The list is empty.</p>
      ) : (
        <ul>
          {/* Step 3.1: Use map() for Rendering */}
          {items.map((item) => (
            // Step 3.2: Add Key Prop
            <li key={item.id}>
              {item.name}

              <button
                onClick={() => removeItem(item.id)}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;