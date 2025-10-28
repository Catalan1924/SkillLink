import React, { useEffect, useState } from 'react'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'
import { db } from '../Firebase.js'
import SkillCard from '../components/SkillCard'


export default function Explore() {
const [skills, setSkills] = useState([])
const [loading, setLoading] = useState(true)


useEffect(() => {
async function fetchSkills() {
setLoading(true)
const q = query(collection(db, 'skills'), orderBy('createdAt', 'desc'))
const snapshot = await getDocs(q)
const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
setSkills(data)
setLoading(false)
}
fetchSkills()
}, [])


return (
<div className="max-w-6xl mx-auto p-6">
<h2 className="text-2xl font-semibold mb-4">Explore Skills</h2>
{loading ? <div>Loading...</div> : (
<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
{skills.map(s => <SkillCard key={s.id} skill={s} />)}
</div>
)}
</div>
)
}