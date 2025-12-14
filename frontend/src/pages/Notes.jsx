import React, { useState } from "react";
import { API_BASE_URL } from "../config";

const Notes = () => {
    const [text, setText] = useState("");
    const [notes, setNotes] = useState("");

    const handleGenerate = async () => {
        if (!text.trim()) {
            setNotes("Please enter some text to generate notes.");
            return;
        }
        
        setNotes("Generating notes...");
        try {
            const res = await fetch(`${API_BASE_URL}/generate/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text, mode: "notes" }),
            });
            
            if (!res.ok) {
                const errorData = await res.json().catch(() => ({ detail: "Server error" }));
                throw new Error(errorData.detail || `Server error: ${res.status}`);
            }
            
            const data = await res.json();
            setNotes(data.result || "No notes generated.");
        } catch (error) {
            setNotes(`Error: ${error.message || "Could not connect to the server. Make sure the backend is running."}`);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Generate Notes</h1>
            <div className="max-w-4xl">
                <textarea
                    className="w-full p-4 rounded-lg bg-[#1e293b] text-white mb-4 border border-[#334155] focus:outline-none focus:border-blue-500"
                    rows="8"
                    placeholder="Paste your study material here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button
                    onClick={handleGenerate}
                    className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg text-white font-medium transition mb-6"
                >
                    Generate Notes
                </button>
                {notes && (
                    <div className="mt-6 p-6 bg-[#1e293b] rounded-xl">
                        <h2 className="text-xl font-semibold mb-4">Generated Notes</h2>
                        <div className="text-gray-200 whitespace-pre-wrap">{notes}</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notes;
