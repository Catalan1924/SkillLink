import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../Firebase.js'
import { useNavigate, Link } from 'react-router-dom'


export default function Login() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState(null)
const nav = useNavigate()


const submit = async (e) => {
e.preventDefault()
try {
await signInWithEmailAndPassword(auth, email, password)
nav('/dashboard')
} catch (err) {
console.error(err)
setError('Invalid credentials')
}
}


return (
<div className="max-w-md mx-auto p-6">
<h2 className="text-xl font-semibold mb-4">Login</h2>
<form onSubmit={submit} className="grid gap-3">
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-3 rounded bg-white" />
<input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="p-3 rounded bg-white" />
<button className="bg-indigo-600 text-white px-4 py-2 rounded">Login</button>
{error && <p className="text-sm text-red-500">{error}</p>}
</form>
<p className="mt-4">Don't have an account? <Link to="/signup" className="text-indigo-600">Sign up</Link></p>
</div>
)
}