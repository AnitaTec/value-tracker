import React, { useState } from "react";
import "./App.css";
import ValueDisplay from "./components/ValueDisplay";

function App() {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="container">
      <h1>Трекер значений</h1>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        className="input"
        placeholder="Введите текст"
      />
      <ValueDisplay value={value} />
    </div>
  );
}

export default App;
