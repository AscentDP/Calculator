import React from "react";
import styles from "./App.scss";
import "./styles/index.scss";
import { Routes, Route } from "react-router-dom";
import Calculator from "../pages/Calculator/Calculator";
import ScientificCalculator from "../pages/ScientificCalculator/ScientificCalculator";
import CoverterPage from "../pages/ConverterPage/ConverterPage";
import Sidebar from "../components/SideBar/SideBar";

const App = () => {
  return (
    <div className="app">
      <Sidebar />
      <div className="mainContent">
        <Routes>
          <Route path="/" element={<Calculator />} />
          <Route
            path="/scientificCalculator"
            element={<ScientificCalculator />}
          />
          <Route path="/converter" element={<CoverterPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
