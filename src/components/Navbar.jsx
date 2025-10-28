import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


export default function Navbar() {
const { user, logout } = useAuth()
const nav = useNavigate()


return (
<nav className="bg-white shadow">
<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<Link to="/" className="font-bold text-xl">SkillLink</Link>
<div className="flex items-center gap-3">
<Link to="/explore" className="px-3 py-2 rounded hover:bg-gray-100">Explore</Link>
<Link to="/teach" className="px-3 py-2 rounded hover:bg-gray-100">Teach</Link>
{user ? (
<>
<Link to="/dashboard" className="px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
<button onClick={() => { logout(); nav('/') }} className="px-3 py-2 bg-red-500 text-white rounded">Logout</button>
</>
) : (
<>
<Link to="/login" className="px-3 py-2 rounded hover:bg-gray-100">Login</Link>
<Link to="/signup" className="px-3 py-2 bg-indigo-600 text-white rounded">Sign up</Link>
</>
)}
</div>
</div>
</nav>
)
}