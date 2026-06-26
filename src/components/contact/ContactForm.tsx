"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CircleCheck } from "lucide-react";
import { submitEnquiry } from "@/lib/actions";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/Animations";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await submitEnquiry(formData);

    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    }
  }

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <CircleCheck className="w-16 h-16 text-green-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-foreground">Message Sent!</h3>
        <p className="text-foreground/50 mt-2">
          Thank you for reaching out. We&apos;ll get back to you soon.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setSuccess(false)}
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <FadeIn>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Your Name"
          name="customer_name"
          placeholder="Enter your name"
          required
        />
        <Input
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="+91 XXXXX XXXXX"
          required
        />
        <Textarea
          label="Message"
          name="message"
          placeholder="How can we help you?"
          rows={5}
          required
        />
        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 px-4 py-2 rounded-lg">
            {error}
          </p>
        )}
        <Button type="submit" loading={loading} className="w-full">
          <Send className="w-4 h-4" />
          Send Message
        </Button>
      </form>
    </FadeIn>
  );
}
