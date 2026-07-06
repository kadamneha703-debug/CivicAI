import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginOfficer } from "../../services/auth";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  async function handleLogin(
  e: React.FormEvent
) {
  e.preventDefault();

  try {

    const result = await loginOfficer(
      email,
      password
    );

    localStorage.setItem(
      "token",
      result.token
    );

    navigate("/dashboard");

  } catch (err: any) {

    alert(
      err.response?.data?.detail ??
      "Login Failed"
    );

  }
}
  return (
    <div className="min-h-screen bg-slate-100">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left */}

        <div className="hidden bg-gradient-to-br from-blue-900 via-blue-700 to-blue-600 p-16 text-white lg:flex lg:flex-col lg:justify-center">

          <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-blue-700">

            <ShieldCheck size={55} />

          </div>

          <h1 className="text-5xl font-bold">

            CivicAI

          </h1>

          <h2 className="mt-3 text-2xl">

            Government Officer Portal

          </h2>

          <p className="mt-8 text-lg leading-8 text-blue-100">

            AI Powered Complaint Monitoring System
            for Municipal Corporations and Smart Cities.

          </p>

          

        </div>

        {/* Right */}

        <div className="flex items-center justify-center p-8">

          <form
            onSubmit={handleLogin}
            className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl"
          >

            <h2 className="text-center text-4xl font-bold">

              Officer Login

            </h2>

            <p className="mt-3 text-center text-gray-500">

              Sign in to access Government Dashboard

            </p>

            <div className="mt-10">

              <label className="font-semibold">

                Email

              </label>

              <div className="mt-2 flex items-center rounded-xl border px-4">

                <Mail className="text-gray-500" />

                <input
                  className="w-full p-4 outline-none"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="mt-6">

              <label className="font-semibold">

                Password

              </label>

              <div className="mt-2 flex items-center rounded-xl border px-4">

                <Lock className="text-gray-500" />

                <input
                  className="w-full p-4 outline-none"
                  placeholder="Password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff />
                  ) : (
                    <Eye />
                  )}
                </button>

              </div>

            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-xl bg-blue-700 py-4 text-lg font-semibold text-white transition hover:bg-blue-800"
            >

              Login

            </button>

          </form>

        </div>

      </div>

    </div>
  );
}