"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword } from "../../features/auth/authThunks";
import { clearError, clearSuccess } from "../../features/auth/authSlice";

export default function ForgotPasswordPage() {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (success) {
      setSubmitted(true);
    }
  }, [success]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(forgotPassword({ email }));
  };
  

  const handleBack = () => {
    setSubmitted(false);
    dispatch(clearSuccess());
    dispatch(clearError());
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            Email Sent ✅
          </h2>
          <p className="text-gray-700 mb-6">
            We’ve sent a password reset link to:
            <br />
            <span className="font-semibold">{email}</span>
          </p>
          <button
            onClick={handleBack}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Forgot Password
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Forgot Password</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <input
              autoFocus
              type="email"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
}
