 const logs = [
  { id: "A", change: 5, warehouse: "W1" },
  { id: "B", change: 3, warehouse: "W1" },
  { id: "B", change: -1, warehouse: "W2" },
  { id: "A", change: -2, warehouse: "W1" },
  { id: "A", change: 4, warehouse: "W2" },
  { id: "B", change: 1, warehouse: "W2" } 
];

// Calculate the final inventory for each product in the “W1” warehouse.

const result = logs.filter(({warehouse}) => warehouse === "W1")
.reduce ((acc, {id, change}) => {
  acc[id] = (acc[id] || 0) + change;
  return acc
}, {});
console.log(result);