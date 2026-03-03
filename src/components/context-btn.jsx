import { useContext } from "react";
import { AppContext } from "../App";

export default function ContextBtn() {
  const { theme, toggleTheme, formData } = useContext(AppContext);

  const handleSubmit = () => {
    alert(`Form Submitted:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}`);
  };

  return (
    <div className="btn-section">
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <button onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}