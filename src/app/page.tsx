
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-950 text-white">
      <div className="text-center">
        <h1 className="text-5xl font-bold">
          Next Auth System
        </h1>

        <p className="mt-4 text-gray-400">
          Secure authentication with email OTP verification.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/login"
            className="rounded-xl bg-indigo-600 px-6 py-3"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-xl border border-gray-600 px-6 py-3"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
