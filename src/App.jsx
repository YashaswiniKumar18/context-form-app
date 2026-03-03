import { createContext, useState } from "react";
import ContextForm from "./components/context-form";
import "./App.css";

export const AppContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        formData,
        setFormData,
      }}
    >
      <div className={`app ${theme}`}>
        <ContextForm />
      </div>
    </AppContext.Provider>
  );
}

export default App;
