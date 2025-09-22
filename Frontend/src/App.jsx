import CoursePage from "./components/course/CoursePage";
import Home from "./components/home/Home";
import { Routes,Route } from "react-router-dom"
import SignUp from "./components/SignUp";
import { useState } from "react";
import { Toaster } from 'react-hot-toast';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") ? localStorage.getItem('theme') : "light");
  return (
    <>
      <Routes>
        <Route index element={<Home theme={theme} setTheme={setTheme} />} /> 
        <Route path="/course" element={<CoursePage  theme={theme} setTheme={setTheme} />} /> 
        <Route path="/signup" element={<SignUp theme={theme} setTheme={setTheme}/>} /> 
      </Routes>
      <Toaster />
    </>
  )
}

export default App;