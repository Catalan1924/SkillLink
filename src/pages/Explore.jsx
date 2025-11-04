import { useEffect, useState } from "react"
import { db } from "../firebase"
import { collection, getDocs, query, orderBy } from "firebase/firestore"

export default function Explore() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSkills = async () => {
      const q = query(collection(db, "skills"), orderBy("createdAt", "desc"))
      const querySnapshot = await getDocs(q)

      setSkills(querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })))
      
      setLoading(false)
    }

    loadSkills()
  }, [])

  if (loading) {
    return <div className="pt-24 text-center">Loading skills...</div>
  }

  return (
    <div className="pt-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Explore Skills</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {skills.map(skill => (
          <div key={skill.id} className="border rounded-xl p-5 shadow-lg hover:shadow-xl transition">
  <h3 className="text-xl font-bold text-blue-700">{skill.title}</h3>
  <p className="text-gray-600 mt-2 line-clamp-3">{skill.description}</p>
  <p className="text-xs mt-4 text-gray-400">By {skill.email}</p>
</div>

        ))}
      </div>
    </div>
  )
}
