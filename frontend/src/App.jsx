import { Home, Folder, User, Upload as UploadIcon, FileText, MessageSquare, HelpCircle, BookOpen, PenTool } from "lucide-react";
import { Link, useLocation, Outlet } from "react-router-dom";


export default function App() {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#0f172a] text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e293b] p-4 flex flex-col justify-between">
        <div>
          <h1 className="text-xl font-bold mb-6">Majur AI</h1>
          <nav className="space-y-2">
            <Link
              to="/"
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${
                location.pathname === "/" ? "bg-[#334155]" : ""
              }`}
            >
              <Home className="mr-2 w-5 h-5" /> Home
            </Link>
            <Link
              to="/upload"
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${
                location.pathname === "/upload" ? "bg-[#334155]" : ""
              }`}
            >
              <UploadIcon className="mr-2 w-5 h-5" /> Upload
            </Link>
            <Link
              to="/chat"
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${
                location.pathname === "/chat" ? "bg-[#334155]" : ""
              }`}
            >
              <MessageSquare className="mr-2 w-5 h-5" /> Chat with AI
            </Link>
            <Link
              to="/notes"
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${
                location.pathname === "/notes" ? "bg-[#334155]" : ""
              }`}
            >
              <FileText className="mr-2 w-5 h-5" /> Generate Notes
            </Link>
            <Link
              to="/quiz"
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${
                location.pathname === "/quiz" ? "bg-[#334155]" : ""
              }`}
            >
              <HelpCircle className="mr-2 w-5 h-5" /> Quiz
            </Link>
            <Link
              to="/flashcards"
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${
                location.pathname === "/flashcards" ? "bg-[#334155]" : ""
              }`}
            >
              <BookOpen className="mr-2 w-5 h-5" /> Flashcards
            </Link>
            <Link
              to="/solve"
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${
                location.pathname === "/solve" ? "bg-[#334155]" : ""
              }`}
            >
              <PenTool className="mr-2 w-5 h-5" /> Solve
            </Link>
          </nav>
        </div>

        <div className="space-y-2">
          <button className="flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155]">
            <User className="mr-2 w-5 h-5" /> Profile
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

function Card({ title, desc }) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6 hover:bg-[#334155] transition">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}
