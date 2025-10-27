import { Link } from "react-router-dom";
import SkillCard from "../components/SkillCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="text-center py-20 bg-gradient-to-r from-blue-600 to-indigo-500 text-white">
        <h1 className="text-5xl font-bold">SkillLink</h1>
        <p className="mt-4 text-lg">Connect. Learn. Teach. Grow.</p>
        <Link
          to="/explore"
          className="mt-6 inline-block bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100"
        >
          Explore Skills
        </Link>
      </header>

      <section className="max-w-6xl mx-auto p-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        <SkillCard title="Guitar Lessons" tutor="Alex Kim" price="Free" />
        <SkillCard title="React Development" tutor="Jane Doe" price="$25/hr" />
        <SkillCard title="Digital Marketing" tutor="Samuel Lee" price="$15/hr" />
      </section>
    </div>
  );
}
