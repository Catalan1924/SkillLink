import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Teach from './pages/Teach'
import Login from './pages/Auth/Login'
import Signup from './pages/Auth/Signup'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import { useAuth } from './context/AuthContext'


function Protected({ children }) {
const { user, loading } = useAuth()
if (loading) return <div className="p-8">Loading...</div>
return user ? children : <Navigate to="/login" />
}


export default function App() {
return (
<div className="min-h-screen bg-gray-50">
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/explore" element={<Explore />} />
<Route path="/teach" element={<Protected><Teach /></Protected>} />
<Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
</Routes>
</div>
)
}