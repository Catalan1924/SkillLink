import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"

// Pages
import Home from "./pages/Home"
import Explore from "./pages/Explore"
import Teach from "./pages/Teach"
import Login from "./pages/Auth/Login"
import Signup from "./pages/Auth/Signup"
import Dashboard from "./pages/Dashboard"

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/teach" element={<Teach />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  )
}
