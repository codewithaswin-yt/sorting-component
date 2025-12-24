import React, { useState } from "react";
import "./App.css";

const SortingList = () => {
  const [items, setItems] = useState([
    { name: "Apple", value: 5 },
    { name: "Banana", value: 2 },
    { name: "Cherry", value: 8 },
    { name: "Date", value: 3 },
    { name: "Elderberry", value: 1 },
  ]);

  const [sortType, setSortType] = useState("name-asc");

  const sortItems = (type) => {
    let sortedItems = [...items];
    switch (type) {
      case "name-asc":
        sortedItems.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        sortedItems.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "value-asc":
        sortedItems.sort((a, b) => a.value - b.value);
        break;
      case "value-desc":
        sortedItems.sort((a, b) => b.value - a.value);
        break;
      default:
        break;
    }
    setItems(sortedItems);
    setSortType(type);
  };

  return (
    <div className="sorting-container">
      <h2>Sorting List</h2>
      <div className="sorting-buttons">
        <button onClick={() => sortItems("name-asc")}>Name ↑</button>
        <button onClick={() => sortItems("name-desc")}>Name ↓</button>
        <button onClick={() => sortItems("value-asc")}>Value ↑</button>
        <button onClick={() => sortItems("value-desc")}>Value ↓</button>
      </div>
      <ul className="item-list">
        {items.map((item, index) => (
          <li key={index}>
            <span className="item-name">{item.name}</span>
            <span className="item-value">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SortingList;
