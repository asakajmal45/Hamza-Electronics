"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { User, LogOut, LayoutDashboard, LogIn } from "lucide-react";
import { signOut } from "@/lib/actions/auth";

export interface NavUser {
  email: string;
  isAdmin: boolean;
}

interface UserMenuProps {
  user: NavUser | null;
}

export function UserMenu({ user }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) {
    return (
      <Link
        href="/auth/login"
        className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface-light border border-border text-foreground/60 hover:text-gold hover:border-gold/40 transition-all"
        aria-label="Sign in"
      >
        <LogIn className="w-5 h-5" />
      </Link>
    );
  }

  const initials = user.email.charAt(0).toUpperCase();

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-gold/20 to-gold-dark/20 border border-gold/30 text-gold font-semibold text-sm hover:border-gold/60 transition-all"
        aria-label="Account menu"
      >
        {initials}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-56 bg-surface border border-border rounded-xl shadow-xl shadow-black/40 overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gold" />
                <p className="text-sm font-medium truncate">{user.email}</p>
              </div>
            </div>
            <div className="p-1">
              {user.isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-foreground/70 hover:text-gold hover:bg-surface-light transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Admin Panel
                </Link>
              )}
              <form action={signOut}>
                <button
                  type="submit"
                  className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
