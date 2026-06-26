"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutDashboard } from "lucide-react";

interface AdminQuickAccessProps {
  isAdmin: boolean;
}

export function AdminQuickAccess({ isAdmin }: AdminQuickAccessProps) {
  if (!isAdmin) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="fixed top-[4.75rem] right-4 sm:right-6 z-40 lg:top-24"
    >
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gradient-to-r from-gold/20 to-gold-dark/20 px-4 py-2.5 text-sm font-semibold text-gold shadow-lg shadow-gold/10 backdrop-blur-md transition-all hover:border-gold/60 hover:from-gold/30 hover:to-gold-dark/30 hover:shadow-gold/20"
      >
        <LayoutDashboard className="h-4 w-4" />
        <span className="hidden sm:inline">Admin Dashboard</span>
        <span className="sm:hidden">Admin</span>
      </Link>
    </motion.div>
  );
}
