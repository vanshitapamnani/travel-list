import { useState } from "react";
import Item from "./Item";

//IMPORTANT TO NOTE --
// that we can only pass props between child to parent component and not to the sibling components.
// DATA flows only from down to tree but doesn't follow sideways.
// TO CONTROL ELEMENT STEPS:
// STEP-1 Define the piece of state ---const [description, setDescription] = useState("");
// STEP-2 Use that piece of state on the element that we want to control ----value={description}
// STEP-3 Update the state variable ---- onChange={(e) => setDescription(e.target.value)}
export default function PackingList({
  items,
  onDeleteItem,
  onToggleItems,
  onClearList,
}) {
  const [sortBy, setSortBy] = useState("input");
  let sortedItems;

  if (sortBy === "input") sortedItems = items;

  if (sortBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));

  if (sortBy === "packed")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            item={item}
            onDeleteItem={onDeleteItem}
            key={item.id}
            onToggleItems={onToggleItems}
          />
        ))}
      </ul>

      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort By input Order</option>
          <option value="description"> Sort by description</option>
          <option value="packed">Sort by Packed status</option>
        </select>
        <button onClick={onClearList}>Clear List</button>
      </div>
    </div>
  );
}
