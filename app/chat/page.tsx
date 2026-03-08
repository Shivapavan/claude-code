"use client";

import { useState } from "react";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResponse("");
    setUserMessage(message);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "An error occurred");
        return;
      }

      setResponse(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
      setMessage("");
    }
  };

  const formatResponse = (text: string) => {
    return text.split("\n").map((line, index) => (
      <div key={index} className="mb-3">
        {line.trim() && (
          <p className="text-gray-800 leading-relaxed">
            {line}
          </p>
        )}
      </div>
    ));
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white shadow-md px-8 py-6 border-b border-gray-200">
        <h1 className="text-4xl font-bold text-gray-800">
          Claude Chat API
        </h1>
        <p className="text-gray-600 mt-1">
          Test your Anthropic Claude integration
        </p>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col px-8 py-6 gap-6">
        {/* Response Box */}
        <div className="flex-1 bg-white rounded-xl shadow-lg p-8 overflow-y-auto border border-gray-200">
          {error ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 max-w-md">
                  <p className="text-red-800 font-bold text-lg mb-2">
                    ⚠️ Error
                  </p>
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
            </div>
          ) : userMessage && (response || loading) ? (
            <div className="space-y-6">
              {/* User Message */}
              <div className="bg-indigo-50 border-l-4 border-indigo-600 rounded-lg p-6">
                <h3 className="text-sm font-bold text-indigo-600 uppercase mb-2">
                  Your Message
                </h3>
                <p className="text-gray-800 text-base leading-relaxed">
                  {userMessage}
                </p>
              </div>

              {/* Assistant Response */}
              {response && (
                <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-6">
                  <h3 className="text-sm font-bold text-green-600 uppercase mb-4">
                    Claude's Response
                  </h3>
                  <div className="prose prose-sm max-w-none">
                    {formatResponse(response)}
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex items-center gap-3 mt-6">
                  <div className="animate-spin">
                    <div className="w-6 h-6 border-3 border-indigo-200 border-t-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-indigo-600 font-semibold">
                    Claude is thinking...
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center">
              <div>
                <p className="text-gray-400 text-lg">
                  Send a message to get started
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-gray-700 mb-3"
          >
            Your Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            className="w-full px-5 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-base"
            rows={5}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-lg transition duration-200 text-lg"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
