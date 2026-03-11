"use client";

import { useState } from "react";

export default function Home() {

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [drag, setDrag] = useState(false);

  const handleUpload = async () => {

    if (!file) {
      setMessage("Please select a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {

      const res = await fetch(
        "https://rabbitai-l10l.onrender.com/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();

      setMessage(data.message || "Report generated and email sent.");

    } catch (err) {

      setMessage("Upload failed");

    }
  };

  const handleDrop = (e) => {

    e.preventDefault();
    setDrag(false);

    const f = e.dataTransfer.files[0];

    if (f) setFile(f);

  };

  return (

    <div className="min-h-screen bg-gradient-to-b from-[#070b17] via-[#0c1429] to-[#04070f] text-white">

      {/* Navbar */}

      <div className="flex justify-between items-center px-10 py-6">

        <div className="text-lg font-semibold">
          Rabbitt
          <span className="text-gray-400 ml-2 text-sm">
            / Sales Insight
          </span>
        </div>

        <a
          href="https://rabbitai-l10l.onrender.com/api-docs"
          target="_blank"
          className="border border-gray-600 px-4 py-2 rounded-lg text-sm hover:bg-gray-800"
        >
          API Docs
        </a>

      </div>

      {/* Hero Section */}

      <div className="text-center mt-10 px-6">

        <p className="inline-block bg-red-900/30 text-red-400 px-4 py-1 rounded-full text-sm mb-4">
          AI Powered Sales Intelligence
        </p>

        <h1 className="text-5xl font-bold leading-tight">

          From Raw Data to

          <span className="block text-red-500 italic">
            Executive Insights
          </span>

        </h1>

        <p className="text-gray-400 mt-6 text-lg max-w-xl mx-auto">

          Upload your sales CSV file and receive a boardroom ready
          AI generated summary delivered straight to your inbox.

        </p>

      </div>

      {/* Upload Card */}

      <div className="flex justify-center mt-14">

        <div className="bg-[#121a30] border border-gray-700 rounded-xl p-8 w-[520px] shadow-xl">

          {/* Steps */}

          <div className="flex justify-between text-sm text-gray-400 mb-8">

            <div className="flex items-center gap-2">
              <span className="bg-red-500 text-white w-6 h-6 flex items-center justify-center rounded-full text-xs">1</span>
              Upload Data
            </div>

            <div>2 AI Analysis</div>

            <div>3 Email Delivered</div>

          </div>

          <p className="text-gray-300 mb-3">
            Sales Data File
          </p>

          {/* Drag & Drop */}

          <div

            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}

            onDragLeave={() => setDrag(false)}

            onDrop={handleDrop}

            className={`border-2 border-dashed rounded-lg p-10 text-center cursor-pointer transition
            ${drag ? "border-red-500 bg-red-500/10" : "border-gray-600"}`}

          >

            <input
              type="file"
              accept=".csv"
              className="hidden"
              id="file"
              onChange={(e) => setFile(e.target.files[0])}
            />

            <label htmlFor="file" className="cursor-pointer">

              <p className="text-gray-300 text-lg">
                Drop your sales file here
              </p>

              <p className="text-gray-500 text-sm mt-2">
                or click to browse
              </p>

              {file && (

                <p className="text-green-400 mt-4">
                  {file.name}
                </p>

              )}

            </label>

          </div>

          {/* Upload Button */}

          <button

            onClick={handleUpload}

            className="w-full mt-6 bg-red-500 hover:bg-red-600 py-3 rounded-lg font-semibold transition"

          >

            Generate Insights

          </button>

          {message && (

            <p className="mt-4 text-center text-green-400">
              {message}
            </p>

          )}

        </div>

      </div>

    </div>
  );
}