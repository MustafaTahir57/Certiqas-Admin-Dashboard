import React, { useState, useEffect } from "react";
import logo from "../assets/certiqas white 2.svg";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import { loginCall } from "../api/auth/authServices";
import toast from "react-hot-toast";
import { useSetRecoilState } from "recoil";
import { authAtom } from "../state/authState";

const CertiqasLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const setAuth = useSetRecoilState(authAtom);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await loginCall({ email, password });
      setAuth({
        token: data?.token,
        role: data?.user?.role,
        user: data?.user,
      });
      toast.success("Login successful! Welcome back.");
      navigate("/AddProperty");
    } catch (err) {
      console.error(err);
      toast.error(
        err.message || "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen login-container flex flex-col items-center justify-center p-6 text-white">
      <div className="flex flex-col items-center mb-10">
        <img
          src={logo}
          alt=""
          style={{
            width: "210px",
          }}
        />
      </div>

      <form className="w-full max-w-4xl space-y-6" onSubmit={handleLogin}>
        <div>
          <label className="block mb-2" style={{ fontSize: "16px" }}>
            Email/Username
          </label>
          <input
            type="text"
            placeholder="Enter Email/Username"
            className="your-input-class fw-100"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 " style={{ fontSize: "16px" }}>
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              className="your-input-class"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              className="absolute right-3 top-4 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <FaEyeSlash width={20.00101089477539} />
              ) : (
                <FaEye width={20.00101089477539} />
              )}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-[#002D59] hover:bg-[#002D59] py-4  rounded-md text-white text-sm tracking-wide hover:bg-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? "Signing In" : "Sign In"}
        </button>
      </form>
    </div>
  );
};

export default CertiqasLogin;
