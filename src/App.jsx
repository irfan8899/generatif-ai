import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  // Dummy API untuk AI
  const askAI = async () => {
    const dummyAnswer =
      "🌾 Waktu terbaik tanam padi adalah awal musim hujan (Oktober–November).";
    setAnswer(dummyAnswer);

    // Simpan log (sementara offline/localStorage)
    const logs = JSON.parse(localStorage.getItem("agriverseLogs")) || [];
    logs.push({ question, answer: dummyAnswer, time: new Date().toISOString() });
    localStorage.setItem("agriverseLogs", JSON.stringify(logs));
  };

  // Dummy Data Harga Cabai
  const priceData = [
    { month: "Jan", harga: 28000 },
    { month: "Feb", harga: 32000 },
    { month: "Mar", harga: 25000 },
    { month: "Apr", harga: 30000 },
    { month: "Mei", harga: 35000 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 space-y-6">
        {/* Header */}
        <h1 className="text-3xl font-bold text-green-700 flex items-center space-x-2">
          <span>🌱</span>
          <span>AgriVerse AI</span>
        </h1>
        <p className="text-gray-600">
          Tanya apa saja seputar pertanian, dan dapatkan jawaban dari AI!
        </p>

        {/* Chat Section */}
        <div className="bg-green-50 p-5 rounded-xl shadow-inner space-y-4">
          <div className="flex space-x-2">
            <input
              type="text"
              className="border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none rounded-lg p-3 flex-1 text-gray-800"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Contoh: Kapan waktu tanam padi?"
            />
            <button
              onClick={askAI}
              className="bg-green-600 hover:bg-green-700 transition text-white font-medium px-6 py-3 rounded-lg shadow"
            >
              Tanya AI
            </button>
          </div>

          {answer && (
            <div className="bg-white border border-green-200 rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-green-700 mb-1">Jawaban AI:</p>
              <p className="text-gray-800">{answer}</p>
            </div>
          )}
        </div>

        {/* Chart Section */}
        <div className="bg-white border rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            📈 Harga Cabai (Dummy Data)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={priceData}
              margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#374151" />
              <YAxis stroke="#374151" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="harga" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;
