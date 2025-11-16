import React from "react";

export default function History({ items = [], onClick, onClear }) {
  if (!items.length) return <div className="history-empty">No recent searches</div>;
  return (
    <div className="history-list">
      {items.map((it, i) => (
        <button className="history-item" key={it + i} onClick={() => onClick(it)}>{it}</button>
      ))}
      <div className="history-actions">
        <button className="btn" onClick={onClear}>Clear</button>
      </div>
    </div>
  );
}
