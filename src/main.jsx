import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes } from "react-router";
import "./assets/css/style.css";
import { Route } from "react-router";
import RootLayout from "./Components/RootLayout";
import Home from "./Components/Home";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import AddQuiz from "./Components/AddQuiz";
import ViewQuiz from "./Components/ViewQuiz";
import PlayQuiz from "./Components/PlayQuiz";
import Login from "./Components/Login";
import Register from "./Components/Register";


const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
   <Routes>
    <Route element={<RootLayout/>}>
      <Route path="/" element={<Home/>}/>
      <Route path="add-quiz" element={<AddQuiz/>}/>
      <Route path="view-quiz" element={<ViewQuiz/>}/>
      <Route path="play-quiz" element={<PlayQuiz/>}/>
      <Route path="login" element={<Login/>}/>
       <Route path="register" element={<Register/>}/>
    </Route>
   </Routes>
  </BrowserRouter>,
);

