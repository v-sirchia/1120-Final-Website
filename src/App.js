import React from "react";
import "./styles.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Main from "./pages/Main";
import Schedule from "./pages/Schedule";
import Interest from "./pages/Interest";
// import Foo from "./Foo";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<Main />}></Route>
        <Route exact path="/about" element={<Main />}></Route>
        <Route exact path="/schedule" element={<Schedule />}></Route>
        <Route exact path="/interest" element={<Interest />}></Route>
      </Routes>
    </BrowserRouter>
  );
}
