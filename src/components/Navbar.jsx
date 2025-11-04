import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">

        <Link to="/" className="text-2xl font-bold text-blue-600">
          SkillApp
        </Link>

        <div className="flex gap-6 items-center">
          <Link className="hover:text-blue-600 font-medium" to="/explore">
            Explore
          </Link>
          <Link className="hover:text-blue-600 font-medium" to="/teach">
            Teach
          </Link>

          {!user && (
            <>
              <Link
                to="/login"
                className="hover:text-blue-600 font-medium"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
              >
                Signup
              </Link>
            </>
          )}

          {user && (
            <>
              <Link
                to="/dashboard"
                className="hover:text-blue-600 font-medium"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="px-4 py-2 border border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-50"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
