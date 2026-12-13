"use client";

import React, { useEffect, useRef, useState } from "react";
import { Description, Label, Radio, RadioGroup, Button, Input } from "@heroui/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Person,
  Envelope,
  Lock,
  Eye,
  EyeSlash,
  ArrowRightFromSquare,
} from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";

const LitInputField = ({
  name,
  label,
  icon,
  type = "text",
  placeholder,
  value,
  onChange,
  activeField,
  setActiveField,
  required = true,
  rightElement = null,
}) => {
  const isFocused = activeField === name;

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-200"
      >
        {icon}
        {label}
      </label>

      <div
        onClick={() => setActiveField(name)}
        className={`relative flex items-center justify-center overflow-hidden rounded-xl p-[2px] transition-all ${
          isFocused
            ? "shadow-[0_0_20px_rgba(52,211,153,0.35)]"
            : "bg-slate-800/90"
        }`}
      >
        {isFocused && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, transparent 170deg, #34d399 250deg, #2dd4bf 305deg, #38bdf8 340deg, transparent 360deg)",
            }}
            className="pointer-events-none absolute h-[450px] w-[450px]"
          />
        )}

        <div className="relative z-10 flex w-full items-center rounded-[10px] bg-slate-950/90">
          <Input
            id={name}
            aria-label={label}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            placeholder={placeholder}
            onFocus={() => setActiveField(name)}
            onBlur={() => setActiveField(null)}
            className={`w-full border-none bg-transparent !text-white caret-emerald-400 shadow-none outline-none placeholder:text-slate-400 focus:ring-0 ${
              rightElement ? "pr-10" : ""
            }`}
          />

          {rightElement && (
            <div className="absolute right-3 z-20 flex items-center">
              {rightElement}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SignupPage = () => {
  const router = useRouter();
  const redirectTimerRef = useRef(null);

  const [activeField, setActiveField] = useState(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    router.prefetch("/auth/signin");
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, [router]);

  const handleSignup = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setStatusMsg("");

    if (!fullName.trim() || !email.trim()) {
      setErrorMsg("Sign up failed: Full name and email are required.");
      return;
    }

    if (password.length < 8) {
      setErrorMsg("Sign up failed: Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email(
        {
          name: fullName.trim(),
          email: email.trim(),
          password,
          role,
          callbackURL: "/auth/signin",
        },
        {
          onError: (ctx) => {
            setErrorMsg(
              ctx.error?.message || "Sign up failed. Please try again."
            );
          },
          onSuccess: () => {
            setErrorMsg("");
            setStatusMsg("Signup successful! Redirecting to sign in...");
            setRedirecting(true);
            redirectTimerRef.current = setTimeout(() => {
              router.push("/auth/signin");
              router.refresh();
            }, 900);
          },
        }
      );

      if (error && !statusMsg) {
        setErrorMsg(error.message || "Sign up failed. Please try again.");
      }
    } catch {
      setErrorMsg("Sign up failed: Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 text-white">
      {/* Starry Background Image */}
      <Image
        src="/assetes/signup.jpg"
        alt="Nexora starry night background"
        fill
        priority
        className="object-cover object-center opacity-80"
      />

      {/* Light Overlay so stars stay visible */}
      <div className="pointer-events-none absolute inset-0 bg-slate-950/35" />

      {/* Outer Animated Border Lighting Wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 flex w-full max-w-md items-center justify-center overflow-hidden rounded-3xl p-[2px] shadow-2xl"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 220deg, #34d399 290deg, #22d3ee 330deg, transparent 360deg)",
          }}
          className="pointer-events-none absolute h-[750px] w-[750px]"
        />

        <div className="relative z-10 w-full rounded-[22px] bg-slate-950/85 p-6 backdrop-blur-md sm:p-8">
          <div className="mb-6">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              Create Account
            </span>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Join{" "}
              <motion.span
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ backgroundSize: "200% 200%" }}
                className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent"
              >
                Nexora
              </motion.span>
            </h1>

            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Sign up to start exploring opportunities.
            </p>
          </div>

          {statusMsg && (
            <div
              role="status"
              className="mb-4 rounded-xl border border-emerald-400/40 bg-emerald-400/15 px-3.5 py-2.5 text-xs font-semibold text-emerald-300"
            >
              {statusMsg}
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2.5 text-xs font-medium text-red-200"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            {/* Full Name Input Section */}
            <LitInputField
              name="fullName"
              label="Full Name"
              icon={<Person className="size-4 text-emerald-400" />}
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              activeField={activeField}
              setActiveField={setActiveField}
            />

            {/* Email Input Section */}
            <LitInputField
              name="email"
              label="Email Address"
              icon={<Envelope className="size-4 text-emerald-400" />}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              activeField={activeField}
              setActiveField={setActiveField}
            />

            {/* Password Input Section */}
            <LitInputField
              name="password"
              label="Password (min 8 characters)"
              icon={<Lock className="size-4 text-emerald-400" />}
              type={showPassword ? "text" : "password"}
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              activeField={activeField}
              setActiveField={setActiveField}
              rightElement={
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowPassword((prev) => !prev);
                  }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="cursor-pointer p-1 text-slate-300 transition hover:text-emerald-400"
                >
                  {showPassword ? (
                    <EyeSlash className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              }
            />

            {/* Role Selection Section (Job Seeker vs Recruiter) */}
            <div className="flex flex-col gap-2.5 rounded-xl border border-slate-800/90 bg-slate-900/50 p-3.5">
              <Label className="text-xs font-medium text-slate-200">
                Account Role
              </Label>
              <RadioGroup
                aria-label="Account Role"
                defaultValue="seeker"
                value={role}
                onChange={setRole}
                name="role-selection"
                orientation="horizontal"
                className="flex flex-wrap gap-6"
              >
                <Radio value="seeker" className="text-slate-200">
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    Job Seeker
                  </Radio.Content>
                  <Description className="text-xs text-slate-400">
                    Find and apply for jobs
                  </Description>
                </Radio>

                <Radio value="recruiter" className="text-slate-200">
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    Recruiter
                  </Radio.Content>
                  <Description className="text-xs text-slate-400">
                    Post jobs and hire talent
                  </Description>
                </Radio>
              </RadioGroup>
            </div>

            {/* Submit Button Section */}
            <motion.div whileTap={{ scale: 0.98 }} className="pt-2">
              <Button
                type="submit"
                isDisabled={loading || redirecting}
                disabled={loading || redirecting}
                className="w-full cursor-pointer bg-emerald-400 font-bold text-slate-950 hover:bg-emerald-300 disabled:opacity-60"
              >
                {loading
                  ? "Creating Account..."
                  : redirecting
                    ? "Redirecting..."
                    : "Sign Up"}
                <ArrowRightFromSquare className="size-4" />
              </Button>
            </motion.div>
          </form>

          <div className="mt-6 border-t border-slate-800 pt-4 text-center text-xs text-slate-300">
            Already have an account?{" "}
            <Link
              href="/auth/signin"
              className="font-semibold text-emerald-400 hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SignupPage;