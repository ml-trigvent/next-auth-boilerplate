"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../features/auth/authThunks";
import { User, Mail, Phone, Lock } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { clearSuccess, clearError } from "../../features/auth/authSlice";
import Link from "next/link";

// ✅ Validation Schema
const schema = yup.object().shape({
  name: yup.string().required("Full name is required").min(3, "Name must be at least 3 characters"),
  email: yup.string().required("Email is required").email("Invalid email format"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain an uppercase letter")
    .matches(/[a-z]/, "Password must contain a lowercase letter")
    .matches(/[0-9]/, "Password must contain a number")
    .matches(/[@$!%*?&#]/, "Password must contain a special character"),
  // confirmPassword: yup.string().oneOf([yup.ref("password")], "Passwords must match").required("Confirm Password is required"),
  // phone: yup.string().matches(/^[0-9]{10}$/, "Phone number must be 10 digits").required("Phone number is required"),
  // terms: yup.boolean().oneOf([true], "You must accept the terms and conditions"),
});

const RegisterPage = () => {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  useEffect(() => {
    if (success) {
      toast.success(success);
      reset(); // reset form fields
      dispatch(clearSuccess());
      
    }
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [success, error, dispatch, reset]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50 p-6">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center mb-6 text-gray-800">
          Create an Account
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Sign up to get started with{" "}
          <span className="text-blue-600 font-semibold">Auction Platform</span>
        </p>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Input Fields */}
          {[
            { id: "name", label: "Full Name", type: "text", icon: <User className="w-5 h-5 text-gray-400" /> },
            { id: "email", label: "Email Address", type: "email", icon: <Mail className="w-5 h-5 text-gray-400" /> },
            // { id: "phone", label: "Phone Number", type: "text", icon: <Phone className="w-5 h-5 text-gray-400" /> },
            { id: "password", label: "Password", type: "password", icon: <Lock className="w-5 h-5 text-gray-400" /> },
            // { id: "confirmPassword", label: "Confirm Password", type: "password", icon: <Lock className="w-5 h-5 text-gray-400" /> },
          ].map((field) => (
            <div key={field.id} className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center">{field.icon}</span>
              <input
                {...register(field.id)}
                type={field.type}
                placeholder={field.label}
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
              />
              <p className="text-red-500 text-xs mt-1">{errors[field.id]?.message}</p>
            </div>
          ))}

          {/* Terms Checkbox (commented) */}
          {/* <div className="flex items-center">
            <input type="checkbox" {...register("terms")} className="h-4 w-4 text-blue-600 rounded" />
            <span className="ml-2 text-sm text-gray-600">
              I agree to the{" "}
              <a href="/terms" className="text-blue-600 font-medium hover:underline">
                Terms & Conditions
              </a>
            </span>
          </div> */}
          <p className="text-red-500 text-xs">{errors.terms?.message}</p>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-indigo-600 hover:to-blue-600 transition transform hover:-translate-y-0.5 shadow-md disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-sm text-gray-600 text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
