"use client";

import { useState } from "react";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { PublicApp } from "@/components/site/PublicApp";
import { isAuthenticated, logout } from "@/lib/client-store";

type AppView = "public" | "admin-login" | "admin-dashboard";

function readInitialView(): AppView {
  if (typeof window === "undefined") return "public";
  const params = new URLSearchParams(window.location.search);
  if (params.get("admin") === "1" || params.get("view") === "admin") {
    return isAuthenticated() ? "admin-dashboard" : "admin-login";
  }
  return "public";
}

export default function Home() {
  const [view, setView] = useState<AppView>(readInitialView);

  const goAdmin = () => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("admin", "1");
      window.history.replaceState({}, "", url.toString());
    }
    setView(isAuthenticated() ? "admin-dashboard" : "admin-login");
  };

  const goPublic = () => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("admin");
      window.history.replaceState({}, "", url.toString());
    }
    setView("public");
  };

  const handleLogin = () => {
    setView("admin-dashboard");
  };

  const handleLogout = () => {
    logout();
    goPublic();
  };

  if (view === "admin-login") {
    return <AdminLogin onLogin={handleLogin} onBackToPublic={goPublic} />;
  }

  if (view === "admin-dashboard") {
    return <AdminDashboard onLogout={handleLogout} onBackToPublic={goPublic} />;
  }

  return (
    <div className="relative">
      <PublicApp />
      <button
        onClick={goAdmin}
        className="fixed bottom-4 left-4 z-40 w-9 h-9 rounded-full bg-white border border-border shadow-md text-xs text-muted-foreground hover:text-brand-green hover:border-brand-green transition-colors flex items-center justify-center"
        title="دخول المشرف"
        aria-label="دخول المشرف"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4"
        >
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </button>
    </div>
  );
}
