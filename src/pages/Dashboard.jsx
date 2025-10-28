import React, { useEffect, useState } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../Firebase.js'
import { useAuth } from '../context/AuthContext'


export default function Dashboard() {
const { user } = useAuth()
const [mySkills, setMySkills] = useState([])


useEffect(() => {
if (!user) return
async function fetchMine() {
const q = query(collection(db, 'skills'), where('tutorId', '==', user.uid))
const snap = await getDocs(q)
setMySkills(snap.docs.map(d => ({ id: d.id, ...d.data() })))
}
fetchMine()
}, [user])


return (
<div className="max-w-6xl mx-auto p-6">
<h2 className="text-2xl font-semibold mb-4">Your Dashboard</h2>
<section>
<h3 className="font-semibold mb-2">Your Posted Skills</h3>
<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
{mySkills.map(s => (
<div key={s.id} className="bg-white p-4 rounded shadow">
<h4 className="font-semibold">{s.title}</h4>
<p className="text-sm text-gray-500">{s.short}</p>
</div>
))}
</div>
</section>
</div>
)
}