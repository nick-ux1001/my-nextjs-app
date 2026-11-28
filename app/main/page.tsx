"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MainPage() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      // Redirect back to login page if not logged in
      router.push("/");
    } else {
      setUser(savedUser);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <h1 className="text-xl font-bold text-blue-600">My Next.js App</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            Hello, <strong className="text-gray-900">{user}</strong>
          </span>
          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl p-6">
        <div className="rounded-xl bg-white p-8 shadow-sm">
          <h2 className="mb-2 text-2xl font-bold text-gray-800">
            Main Dashboard
          </h2>
          <p className="mb-6 text-gray-600">
            You have successfully logged in! This is your main page deployed on Vercel.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-800">Profile</h3>
              <p className="mt-1 text-sm text-gray-500">Logged in as {user}</p>
          r  </div>
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-800">Status</h3>
              <p className="mt-1 text-sm text-green-600">Active Session</p>
            </div>
            <div className="rounded-lg border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-800">Project</h3>
              <p className="mt-1 text-sm text-gray-500">Seatwork 4 - Next.js</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}