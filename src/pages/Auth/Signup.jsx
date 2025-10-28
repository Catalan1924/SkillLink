import React, { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '../../Firebase.js'
import { useNavigate } from 'react-router-dom'


export default function Signup() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [name, setName] = useState('')
const [error, setError] = useState(null)
const nav = useNavigate()


const submit = async (e) => {
e.preventDefault()
try {
const userCred = await createUserWithEmailAndPassword(auth, email, password)
await updateProfile(userCred.user, { displayName: name })
nav('/dashboard')
} catch (err) {
console.error(err)
setError('Could not create account')
}
}


return (
<div className="max-w-md mx-auto p-6">
<h2 className="text-xl font-semibold mb-4">Sign up</h2>
<form onSubmit={submit} className="grid gap-3">
<input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="p-3 rounded bg-white" />
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-3 rounded bg-white" />
<input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="p-3 rounded bg-white" />
<button className="bg-indigo-600 text-white px-4 py-2 rounded">Create account</button>
{error && <p className="text-sm text-red-500">{error}</p>}
</form>
</div>
)
}