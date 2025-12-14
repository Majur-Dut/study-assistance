import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Study Guide</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/chat">
          <Card title="Chat with AI" desc="Get instant help and explanations" />
        </Link>
        <Link to="/notes">
          <Card title="Generate Notes" desc="Create AI-powered study notes" />
        </Link>
        <Link to="/quiz">
          <Card title="Quiz" desc="Test your knowledge" />
        </Link>
        <Link to="/flashcards">
          <Card title="Flashcards" desc="Review with smart flashcards" />
        </Link>
        <Link to="/solve">
          <Card title="Solve" desc="Writing Essays, Reports, and more" />
        </Link>
      </div>
    </div>
  );
}

function Card({ title, desc }) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6 hover:bg-[#334155] transition cursor-pointer">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}

