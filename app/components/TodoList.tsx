"use client"

import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";

export default function TodoList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/users");
      setUsers(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/users/${id}`);
      
      setUsers(users.filter((user) => user._id !== id));
    } catch (error) {
      console.error("Failed to delete user:", error);
      alert("Failed to delete user");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">
      <div className="w-full max-w-4xl bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/30">
        <h1 className="text-4xl font-bold text-white text-center mb-6 drop-shadow-md">
        User CRUD
        </h1>

        <div className="flex justify-center mb-6">
          <Link href="/adduser">
            <button className="bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#515bd4] text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg hover:opacity-90 transition">
              Add User
            </button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full table-auto text-white border-separate border-spacing-y-2">
            <thead>
              <tr className="bg-white/20 text-indigo-100 uppercase text-sm tracking-wider rounded-lg">
                <th className="px-6 py-3 text-left rounded-l-lg">#</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Age</th>
                <th className="px-6 py-3 text-left">Phone</th>
                <th className="px-6 py-3 text-center rounded-r-lg">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-indigo-200">
                    Loading users...
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map((user, index) => (
                  <tr
                    key={user._id}
                    className="bg-white/10 hover:bg-white/20 transition-all duration-300 rounded-lg shadow-sm"
                  >
                    <td className="px-6 py-3 font-semibold text-indigo-200">{index + 1}</td>
                    <td className="px-6 py-3 font-medium">{user.name}</td>
                    <td className="px-6 py-3">{user.age}</td>
                    <td className="px-6 py-3 text-blue-300 font-semibold">{user.phone}</td>
                    <td className="px-6 py-3 flex gap-2 justify-center">
                      <Link href={`/edituser/${user._id}`}>
                        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
                          Update
                        </button>
                      </Link>
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-indigo-200">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
