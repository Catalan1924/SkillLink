import React, { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../Firebase.js'
import { useAuth } from '../context/AuthContext'


export default function Teach() {
const { user } = useAuth()
const [title, setTitle] = useState('')
const [description, setDescription] = useState('')
const [price, setPrice] = useState('')
const [short, setShort] = useState('')
const [status, setStatus] = useState(null)


async function handleSubmit(e) {
e.preventDefault()
if (!user) return setStatus('You must be logged in to post')
try {
await addDoc(collection(db, 'skills'), {
title, description, price: price || null, short, tutorId: user.uid, tutorName: user.displayName || user.email,
createdAt: serverTimestamp()
})
setStatus('Skill posted!')
setTitle(''); setDescription(''); setPrice(''); setShort('')
} catch (err) {
console.error(err)
setStatus('Error posting skill')
}
}


return (
<div className="max-w-3xl mx-auto p-6">
<h2 className="text-2xl font-semibold mb-4">Teach a skill</h2>
<form onSubmit={handleSubmit} className="grid gap-4">
<input value={title} onChange={e=>setTitle(e.target.value)} required placeholder="Skill title" className="p-3 bg-white rounded" />
<input value={short} onChange={e=>setShort(e.target.value)} placeholder="Short summary (optional)" className="p-3 bg-white rounded" />
<textarea value={description} onChange={e=>setDescription(e.target.value)} required placeholder="Detailed description" className="p-3 bg-white rounded h-32" />
<input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price per hour (leave empty for free)" className="p-3 bg-white rounded" />
<button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Post Skill</button>
{status && <p className="text-sm mt-2">{status}</p>}
</form>
</div>
)
}