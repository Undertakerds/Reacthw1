import { useState } from "react";
import Button from "./components/Button.jsx";
import Input from "./components/Input.jsx";
import "./index.css";

export default function App() {
  const [name, setName] = useState("");

  const handleClick = () => {
    alert(`Привіт, ${name || "незнайомцю"}!`);
  };

  return (
    <div className="container">
      <h1>Demo: Button & Input</h1>

      <div className="row">
        <label>Ваше ім'я:</label>
        <Input
          placeholder="Введіть ім'я"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="row">
        <Button text="Сказати привіт" type="button" onClick={handleClick} />
      </div>
    </div>
  );
}
