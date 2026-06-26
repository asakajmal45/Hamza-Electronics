"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Trash2, Check } from "lucide-react";
import type { Enquiry } from "@/lib/types";
import { markEnquiryRead, markEnquiryUnread, deleteEnquiry } from "@/lib/actions";
import { formatDate } from "@/lib/utils";

interface EnquiriesListProps {
  enquiries: Enquiry[];
}

export function EnquiriesList({ enquiries }: EnquiriesListProps) {
  const [items, setItems] = useState(enquiries);

  async function handleMarkRead(id: string) {
    await markEnquiryRead(id);
    setItems((prev) =>
      prev.map((e) => (e.id === id ? { ...e, is_read: true } : e))
    );
  }

  async function handleMarkUnread(id: string) {
    await markEnquiryUnread(id);
    setItems((prev) =>
      prev.map((e) => (e.id === id ? { ...e, is_read: false } : e))
    );
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this enquiry?")) return;
    await deleteEnquiry(id);
    setItems((prev) => prev.filter((e) => e.id !== id));
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-16 text-foreground/30">
        No enquiries yet. They will appear here when customers submit the contact form.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((enquiry) => (
        <motion.div
          key={enquiry.id}
          layout
          className={`bg-surface border rounded-2xl p-5 ${
            enquiry.is_read ? "border-border" : "border-gold/30 gold-glow"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold">{enquiry.customer_name}</h3>
                {!enquiry.is_read && (
                  <span className="px-2 py-0.5 rounded-full bg-gold/10 text-gold text-xs font-medium">
                    New
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-foreground/40 mb-3">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {enquiry.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" />
                  {formatDate(enquiry.created_at)}
                </span>
              </div>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {enquiry.message}
              </p>
            </div>
            <div className="flex gap-1 shrink-0">
              {!enquiry.is_read ? (
                <button
                  onClick={() => handleMarkRead(enquiry.id)}
                  className="p-2 rounded-lg hover:bg-green-500/10 text-foreground/50 hover:text-green-400 transition-colors"
                  title="Mark as read"
                >
                  <Check className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => handleMarkUnread(enquiry.id)}
                  className="p-2 rounded-lg hover:bg-gold/10 text-foreground/50 hover:text-gold transition-colors text-xs px-2"
                  title="Mark as unread"
                >
                  Unread
                </button>
              )}
              <button
                onClick={() => handleDelete(enquiry.id)}
                className="p-2 rounded-lg hover:bg-red-500/10 text-foreground/50 hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
