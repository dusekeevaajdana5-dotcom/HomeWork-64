import Toolbar from "./Components/Toolbar/Toolbar.tsx";
import Add from "./Containers/Add/Add.tsx";
import Home from "./Containers/Home/Home.tsx";
import About from "./Containers/About/About.tsx";
import Contacts from "./Containers/Contacts/Contacts.tsx";
import Posts from "./Containers/Posts/Posts.tsx";
import {Route, Routes } from "react-router-dom";
import './App.css'


const App = () => {


  return (
    <>
      <Toolbar/>
        <main className="container">
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/Add" element={<Add/>}/>
                <Route path="/About" element={<About/>}/>
                <Route path="/Contacts" element={<Contacts/>}/>
                <Route path="/Posts/:id" element={<Posts/>}/>
                <Route path={"*"} element={<h1>Page not found!</h1>}/>
            </Routes>
        </main>
    </>
  )
}

export default App
