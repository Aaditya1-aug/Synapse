import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Camera from "./Camera";

export default function Login() {
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !image) {
      alert("Enter email and capture face");
      return;
    }

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        {
          email: email,
          image: image,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // save token
      localStorage.setItem("token", res.data.token);

      // navigate by role
      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/teacher");
      }
    } 
    
    catch (err) {
      console.error("LOGIN ERROR:", err);
      alert("Login failed. Face not matched.");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 relative overflow-hidden">
      
      {/* Abstract background circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative z-10 p-8 shadow-2xl rounded-3xl w-96 bg-white backdrop-blur-sm border border-gray-200 overflow-hidden">
        
        <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">Face Login</h2>

        <input
          className="border border-gray-300 p-3 w-full rounded-xl mb-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition shadow-sm"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="mb-6 rounded-xl overflow-hidden shadow-inner ">
          <Camera onCapture={setImage} />
        </div>

        <button
          onClick={login}
          className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-indigo-500 hover:to-purple-500 text-white w-full py-3 rounded-xl font-semibold shadow-lg transition-transform transform hover:-translate-y-1 hover:scale-105"
        >
          Login & Mark Attendance
        </button>

        <p
          className="text-center mt-6 text-sm text-purple-600 font-medium hover:text-indigo-500 cursor-pointer transition-colors"
          onClick={() => navigate("/signup")}
        >
          New here? Create an account
        </p>
      </div>
    </div>
  );
}
