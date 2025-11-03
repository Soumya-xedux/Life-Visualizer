import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import AgeGrid from "./AgeGrid";
import { calculateAge, formatDate } from "./utils";

export default function App() {
  // Load birthdate from localStorage, parse to Date or null
  const [birthDate, setBirthDate] = useState(() => {
    const saved = localStorage.getItem("birthDate");
    return saved ? new Date(saved) : null;
  });
  const [age, setAge] = useState(null);

  // Whenever birthDate changes, calculate age and save to localStorage
  useEffect(() => {
    if (birthDate) {
      const isoDate = birthDate.toISOString().slice(0, 10);
      const result = calculateAge(isoDate);
      setAge(result);
      localStorage.setItem("birthDate", birthDate.toISOString());
    }
  }, [birthDate]);

  // Reset everything to change birthdate
  const resetBirthDate = () => {
    localStorage.removeItem("birthDate");
    setBirthDate(null);
    setAge(null);
  };

  return (
    <div className="container">
      <h2>Your Birthdate</h2>
      {!age ? (
        <div className="date-picker-wrapper">
          <DatePicker
            selected={birthDate}
            onChange={(date) => setBirthDate(date)}
            dateFormat="dd-MM-yyyy"
            showMonthDropdown
            showYearDropdown
            dropdownMode="select"
            placeholderText="Select your birthdate"
            maxDate={new Date()}
            peekNextMonth
            showPopperArrow={false}
            isClearable={false}
          />
        </div>
      ) : (
        <>
          <h2>
            You were born on <strong>{formatDate(birthDate.toISOString().slice(0, 10))}</strong>
            <br />
            Age Today:{" "}
            <span>
              {age.years} years {age.months} months {age.days} days
            </span>
          </h2>
          <button className="reset-btn" onClick={resetBirthDate}>
            Change Birthdate
          </button>
          <AgeGrid age={age} />
        </>
      )}
    </div>
  );
}
