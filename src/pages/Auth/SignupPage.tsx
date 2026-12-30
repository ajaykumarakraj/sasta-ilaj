
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from "lucide-react";
import api from "../../api/axios";
import axios from "axios";
interface ApiResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  
const submit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  setError("");
  setSuccess("");

  if (!name.trim()) {
    setError("Please enter your full name.");
    return;
  }

  if (!email.includes("@")) {
    setError("Please enter a valid email address.");
    return;
  }

  if (password.length < 6) {
    setError("Password must contain at least 6 characters.");
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  try {
    setLoading(true);

    // Step 1: Get CSRF cookie
    await api.get("/sanctum/csrf-cookie", {
      withCredentials: true,
    });

    // Step 2: Register user
    const response = await api.post(
      "/auth/register",
      {
        name: name.trim(),
        email: email.trim(),
        password,
        password_confirmation: confirmPassword,
      },
      {
        withCredentials: true,
      }
    );

    setSuccess(
      response.data?.message || "Account created successfully!"
    );

    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

  } catch (err: unknown) {
    if (axios.isAxiosError<ApiResponse>(err)) {
      console.error("Registration error:", err.response?.data);

      if (err.response?.status === 422) {
        const errors = err.response.data?.errors;

        setError(
          errors
            ? Object.values(errors).flat().join(" ")
            : err.response.data?.message || "Validation failed."
        );
      } else if (err.response?.status === 419) {
        setError("CSRF token mismatch. Please refresh and try again.");
      } else if (!err.response) {
        setError("Unable to connect to server. Check CORS and network settings.");
      } else {
        setError(
          err.response.data?.message || "Registration failed."
        );
      }
    } else {
      setError("Something went wrong. Please try again.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="container-page flex min-h-[72vh] items-center justify-center py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-soft md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-teal-700 to-cyan-700 p-12 text-white md:flex">
          <div>
            <Activity size={42} />
            <h1 className="mt-9 text-4xl font-black leading-tight">
              Join CarePoint.
              <br />
              Stay informed.
            </h1>
            <p className="mt-5 leading-7 text-teal-50">
              Create an account and start exploring healthcare options.
            </p>
          </div>

          <p className="text-sm text-teal-100">
            Your healthcare discovery starts here
          </p>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-12">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-teal-700"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mt-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-600 text-white">
              <Activity size={25} />
            </span>

            <h2 className="mt-5 text-3xl font-black">
              Create account
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Join CarePoint today.
            </p>
          </div>

          <form onSubmit={submit} className="mt-7 space-y-4">

            {/* Full Name */}
            <label className="block text-sm font-bold text-slate-700">
              Full name

              <div className="relative mt-2">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input pl-11"
                  placeholder="Your full name"
                  required
                />
              </div>
            </label>

            {/* Email */}
            <label className="block text-sm font-bold text-slate-700">
              Email address

              <div className="relative mt-2">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input pl-11"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </label>

            {/* Password */}
            <label className="block text-sm font-bold text-slate-700">
              Password

              <div className="relative mt-2">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input pl-11 pr-12"
                  placeholder="At least 6 characters"
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </label>

            {/* Confirm Password */}
            <label className="block text-sm font-bold text-slate-700">
              Confirm password

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="form-input mt-2"
                placeholder="Re-enter password"
                required
              />
            </label>

            {/* Error Message */}
            {error && (
              <p className="rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-600">
                {error}
              </p>
            )}

            {/* Success Message */}
            {success && (
              <p className="rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">
                {success}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-teal-600 py-3.5 text-sm font-extrabold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create account"}
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link
              to="/login"
              className="font-extrabold text-teal-700"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </main>
  );
}
