import { Link } from "react-router-dom"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent leading-snug">
          Learn + Teach Skills
          <br />
          Connect With People Worldwide
        </h1>

        <p className="text-gray-600 mt-6 text-lg md:text-xl">
          Share what you know. Discover new passions. Grow together.
        </p>

        <div className="flex gap-4 mt-10 justify-center">
          <Link
            to="/explore"
            className="px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Explore Skills
          </Link>
          
          <Link
            to="/teach"
            className="px-8 py-3 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition"
          >
            Teach a Skill
          </Link>
        </div>
      </div>
    </main>
  )
}
