import React, { useState } from "react";

const Profile = () => {
  // 🔹 Step 1: States
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Farhan");
  const [email, setEmail] = useState("Farhanbaber965@gmail.com");

  // 🔹 Step 2: Handle save (toggle + optional validation)
  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please fill all fields");
      return;
    }
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-80 text-center border border-pink-200">
        <h1 className="text-3xl font-bold text-pink-600 mb-6">User Profile</h1>

        {/* 🔹 Step 3: Conditional Rendering */}
        {isEditing ? (
          <>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-pink-400 p-2 rounded w-full mb-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="Enter your name"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-pink-400 p-2 rounded w-full mb-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="Enter your email"
            />
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300 w-full"
            >
              Save
            </button>
          </>
        ) : (
          <>
            <h3 className="text-lg text-gray-700 mb-2">
              Name: <span className="font-semibold">{name}</span>
            </h3>
            <h3 className="text-lg text-gray-700 mb-6">
              Email: <span className="font-semibold">{email}</span>
            </h3>
            <button
              onClick={() => setIsEditing(true)}
              className="px-5 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-all duration-300 w-full"
            >
              Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Profile;
