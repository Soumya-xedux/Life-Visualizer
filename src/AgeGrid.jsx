import React from "react";

export default function AgeGrid({ age }) {
  const totalYears = 80;
  const columns = 8;
  const rows = 10;
  const currentYear = age.years;
  const partialFill = age.months / 12; // ignore days for fill fraction
  const grid = Array.from({ length: totalYears }, (_, i) => i);

  const renderCell = (i) => {
    if (i < currentYear) return <div key={i} className="cell complete"></div>;
    if (i === currentYear)
      return (
        <div key={i} className="cell partial">
          <div
            className="orange-fill"
            style={{ height: `${partialFill * 100}%` }}
          ></div>
        </div>
      );
    return <div key={i} className="cell empty"></div>;
  };

  const getLabel = (col) => `${col * 10}-${col * 10 + 10} Years`;

  return (
    <div className="grid-container">
      <h3>Time you have completed till date</h3>
      <div className="grid">
        {[...Array(columns)].map((_, colIdx) => (
          <div key={colIdx} className="column">
            <div className="col-label">{getLabel(colIdx)}</div>
            {[...Array(rows)].map((_, rowIdx) => {
              const cellIndex = colIdx * rows + rowIdx;
              return renderCell(cellIndex);
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
