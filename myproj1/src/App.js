import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom"; // Import Route and Routes
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
import About from './components/About';
import './App.css';

function App() {
  const [mode, setMode] = useState("light"); // State to track mode ("light" or "dark")
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#042743";
      document.title = "Textutils -> Dark Mode";
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      document.title = "Textutils -> Light Mode";
      showAlert("Light mode has been enabled", "success");
    }
  };

  return (
    <>
    <BrowserRouter>
      <Navbar txt="Textutils" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
      <Routes>
        <Route
          path="/"
          element={<Textform showAlert={showAlert} heading="Textutils-word counter|character counter" mode={mode} />}
        />
        <Route path="about" element={<About mode={mode}/>} />
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
