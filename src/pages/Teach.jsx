import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { db } from "../firebase"
import { collection, addDoc, Timestamp } from "firebase/firestore"
import { useNavigate } from "react-router-dom"

export default function Teach() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) return setError("You must be logged in to post a skill")

    try {
      await addDoc(collection(db, "skills"), {
        title,
        description,
        uid: user.uid,
        email: user.email,
        createdAt: Timestamp.now()
      })
      navigate("/explore")
    } catch {
      setError("Failed to post skill")
    }
  }

  return (
    <div className="min-h-screen pt-24 px-6 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Share Your Skill 🎯</h2>
      
      {error && <p className="text-red-500 mb-4">{error}</p>}
      
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="font-medium">Skill Title</label>
          <input
            className="w-full border rounded p-2 mt-1"
            placeholder="eg. Guitar Lessons"
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="font-medium">Description</label>
          <textarea
            className="w-full border rounded p-2 mt-1"
            placeholder="Tell learners what they'll gain..."
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button className="w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700">
          Publish Skill
        </button>
      </form>
    </div>
  )
}
