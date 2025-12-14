import React, { useState } from "react";
import { API_BASE_URL } from "../config";

const Quiz = () => {
    const [text, setText] = useState("");
    const [quiz, setQuiz] = useState("");
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!text.trim()) return;
        setLoading(true);
        setQuiz("Generating quiz...");
        try {
            const res = await fetch(`${API_BASE_URL}/generate/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text, mode: "quiz" }),
            });
            
            if (!res.ok) {
                const errorData = await res.json().catch(() => ({ detail: "Server error" }));
                throw new Error(errorData.detail || `Server error: ${res.status}`);
            }
            
            const data = await res.json();
            setQuiz(data.result || "No quiz generated.");
        } catch (error) {
            setQuiz(`Error: ${error.message || "Could not connect to the server. Make sure the backend is running."}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Generate Quiz</h1>
            <div className="max-w-4xl">
                <textarea
                    className="w-full p-4 rounded-lg bg-[#1e293b] text-white mb-4 border border-[#334155] focus:outline-none focus:border-blue-500"
                    rows="8"
                    placeholder="Paste your study material here to generate quiz questions..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button
                    onClick={handleGenerate}
                    disabled={loading || !text.trim()}
                    className="bg-green-500 hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed px-6 py-2 rounded-lg text-white font-medium transition mb-6"
                >
                    {loading ? "Generating..." : "Generate Quiz"}
                </button>
                {quiz && (
                    <div className="mt-6 p-6 bg-[#1e293b] rounded-xl">
                        <h2 className="text-xl font-semibold mb-4">Generated Quiz</h2>
                        <div className="text-gray-200 whitespace-pre-wrap">{quiz}</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Quiz;

