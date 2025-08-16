import React, { useState } from "react";

function Cards({ customer, onRename, onOpenGraph }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(customer.name);

  return (
    <div className="card">
      <div className="row">
        {!editing ? (
          <h4>{customer.name}</h4>
        ) : (
          <input value={name} onChange={(e) => setName(e.target.value)} />
        )}
        <div className="toolbar">
          {!editing ? (
            <button className="btn" onClick={() => setEditing(true)}>
              Edit
            </button>
          ) : (
            <>
              <button
                className="btn primary"
                onClick={() => {
                  onRename(name);
                  setEditing(false);
                }}
              >
                Save
              </button>
              <button
                className="btn"
                onClick={() => {
                  setName(customer.name);
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </>
          )}
          <button className="btn" onClick={onOpenGraph}>
            📈 Graph
          </button>
        </div>
      </div>
      <div className="row">
        <span>Electric</span>
        <strong>{customer.electric} kWh</strong>
      </div>
      <div className="row">
        <span>Water</span>
        <strong>{customer.water} m³</strong>
      </div>
    </div>
  );
}

export default Cards;
