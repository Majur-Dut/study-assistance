import React, { useState } from "react";
import { API_BASE_URL } from "../config";

const Upload = () => {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [preview, setPreview] = useState("");

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch(`${API_BASE_URL}/upload/`, {
            method: "POST",
            body: formData,
        });

        const data = await res.json();
        if (data && data.text) {
            setMessage("Upload complete!");
            setPreview(data.text);
        } else {
            setMessage(data.message || "Upload complete!");
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Upload Study Material</h1>
            <form onSubmit={handleUpload} className="bg-[#1e293b] p-6 rounded-xl shadow-lg max-w-2xl">
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Select a file</label>
                    <input
                        type="file"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 cursor-pointer"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-lg font-medium transition"
                >
                    Upload
                </button>
            </form>
            {message && <p className="mt-4 text-green-400">{message}</p>}
            {preview && (
                <div className="mt-6 max-w-4xl bg-[#1e293b] p-6 rounded-xl text-sm text-gray-200 whitespace-pre-wrap">
                    <h3 className="text-lg font-semibold mb-3">Extracted Text Preview:</h3>
                    <div className="max-h-96 overflow-y-auto">
                        {preview.slice(0, 1500)}
                        {preview.length > 1500 ? "..." : ""}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Upload;
