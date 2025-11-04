import { useAuth } from "../context/AuthContext"
import { useEffect, useState } from "react"
import { db } from "../firebase"
import { collection, query, where, getDocs } from "firebase/firestore"

export default function Dashboard() {
  const { user } = useAuth()
  const [mySkills, setMySkills] = useState([])

  useEffect(() => {
    const fetchSkills = async () => {
      if (!user) return
      const q = query(collection(db, "skills"), where("uid", "==", user.uid))
      const snapshot = await getDocs(q)
      setMySkills(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    }
    fetchSkills()
  }, [user])

  return (
    <section className="min-h-screen pt-24 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Dashboard — {user?.email}
      </h1>

      <h2 className="text-xl font-semibold mb-4">Your Skills</h2>

      {mySkills.length === 0 ? (
        <p className="text-gray-600">
          You haven't added any skills yet. Go to <strong>Teach</strong> to create one.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {mySkills.map(skill => (
          <div key={skill.id} className="border rounded-xl p-4 shadow hover:shadow-lg transition">
              <h3 className="font-bold text-blue-700">{skill.title}</h3>
              <p className="text-sm text-gray-600">{skill.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
