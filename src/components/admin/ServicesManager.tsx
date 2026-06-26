"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, X } from "lucide-react";
import type { Service } from "@/lib/types";
import { saveService, toggleServiceActive } from "@/lib/actions";
import { getServiceIcon } from "@/lib/services";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";

interface ServicesManagerProps {
  services: Service[];
}

export function ServicesManager({ services }: ServicesManagerProps) {
  const router = useRouter();
  const [editing, setEditing] = useState<Service | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleToggle(id: string, current: boolean) {
    await toggleServiceActive(id, !current);
    router.refresh();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;

    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.set("id", editing.id);
    formData.set("is_active", editing.is_active ? "true" : "false");

    const result = await saveService(formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setEditing(null);
    router.refresh();
  }

  return (
    <div>
      <p className="text-foreground/50 text-sm mb-6">
        Manage electrical services shown on the home page and services page.
      </p>

      <div className="space-y-4">
        {services.map((service) => {
          const Icon = getServiceIcon(service.icon);
          return (
            <div
              key={service.id}
              className={`bg-surface border rounded-2xl p-5 ${
                service.is_active ? "border-border" : "border-border/50 opacity-60"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-semibold">{service.name}</h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        service.is_active
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {service.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/50 mt-1">{service.description}</p>
                  <p className="text-xs text-foreground/30 mt-2 truncate">
                    WhatsApp: {service.whatsapp_message}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleToggle(service.id, service.is_active)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-surface-light border border-border hover:border-gold/50 transition-colors"
                  >
                    {service.is_active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => setEditing(service)}
                    className="p-2 rounded-lg hover:bg-gold/10 text-foreground/50 hover:text-gold transition-colors"
                    aria-label={`Edit ${service.name}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-surface border border-border rounded-2xl w-full max-w-lg my-8">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-bold">Edit Service</h2>
              <button
                onClick={() => setEditing(null)}
                className="p-2 rounded-lg hover:bg-surface-light"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}
              <Input label="Service Name" name="name" defaultValue={editing.name} required />
              <Textarea
                label="Description"
                name="description"
                defaultValue={editing.description}
                rows={3}
              />
              <Input
                label="WhatsApp Message"
                name="whatsapp_message"
                defaultValue={editing.whatsapp_message}
                placeholder={`Hi, I need a quote for ${editing.name}`}
              />
              <div className="flex gap-3 pt-2">
                <Button type="submit" loading={loading}>
                  Save Changes
                </Button>
                <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
