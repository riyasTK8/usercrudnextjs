"use client"; 

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation"; 

export default function AddUser() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("http://localhost:3000/api/users", {
        name,
        age: Number(age),
        phone,
      });

      setLoading(false);
      router.push("/"); 
    } catch (err) {
      console.error(err);
      setError("Failed to add user. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">
      <div className="w-full max-w-lg bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/30">
        <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-md">
          Add New User
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-white font-semibold mb-2">Name</label>
            <input
              type="text"
              placeholder="Enter user name"
              className="w-full px-4 py-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Age</label>
            <input
              type="number"
              placeholder="Enter age"
              className="w-full px-4 py-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Phone</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className="w-full px-4 py-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          {error && <p className="text-red-500 text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[60px] rounded-[30px] text-2xl font-bold text-white bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#515bd4] hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit User"}
          </button>
        </form>
      </div>
    </div>
  );
}
