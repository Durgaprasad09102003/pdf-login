
import Link from "next/link";
import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Zap,
  ArrowRight,
  Fingerprint,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col">

      {/* Navbar */}
      <nav className="w-full border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            PDF<span className="text-indigo-500">Buddy</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-5 py-2 rounded-lg text-gray-300 hover:text-white transition"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm mb-8">
            <ShieldCheck size={16} />
            Secure Authentication Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Your Security,
            <br />
            <span className="text-indigo-500">
              Our Priority.
            </span>
          </h1>

          <p className="mt-7 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Experience simple, secure, and reliable authentication
            with email OTP verification. Protect your account
            with an extra layer of security.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/register"
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-8 py-4 font-semibold transition shadow-lg shadow-indigo-600/20"
            >
              Create Account
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/login"
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-700 hover:border-indigo-500 px-8 py-4 font-semibold transition"
            >
              Sign In
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-24 text-left">

            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 hover:border-indigo-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <Mail size={24} />
              </div>
              <h3 className="mt-5 font-semibold text-lg">
                Email OTP
              </h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                Verify your identity using one-time passwords sent to your email.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 hover:border-indigo-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <LockKeyhole size={24} />
              </div>
              <h3 className="mt-5 font-semibold text-lg">
                Secure Access
              </h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                A secure authentication experience designed to protect your account.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 hover:border-indigo-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <Fingerprint size={24} />
              </div>
              <h3 className="mt-5 font-semibold text-lg">
                Easy Verification
              </h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                Simple registration and login with a smooth verification process.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            © 2026 PDFBuddy. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Powered by{" "}
            <span className="text-indigo-400 font-semibold">
              DJ Studios
            </span>
          </p>
        </div>
      </footer>

    </main>
  );
}
