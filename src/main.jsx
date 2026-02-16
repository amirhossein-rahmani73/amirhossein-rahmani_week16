import { useState } from "react";
import cities from "./cities.json";

const Input = () => {
  const [inputValue, setInputValue] = useState("");
  const [hint, setHint] = useState("");

  const handleChange = (event) => {
    const value = event.target.value;
    setInputValue(value);

    if (value.length > 0) {
      const foundCity = cities.find((city) => city.startsWith(value));
      if (foundCity) {
        setHint(foundCity);
      } else {
        setHint("");
      }
    } else {
      setHint("");
    }
  };

  return (
    <div className="input">
      <label htmlFor="input">{hint}</label>
      <input
        type="text"
        id="input"
        value={inputValue}
        onChange={handleChange}
      />
    </div>
  );
};

export default Input;
