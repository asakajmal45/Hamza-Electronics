"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import type { Category } from "@/lib/types";
import { saveCategory, deleteCategory } from "@/lib/actions";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const ICON_OPTIONS = [
  "Cpu",
  "Smartphone",
  "Headphones",
  "Speaker",
  "Refrigerator",
  "Cable",
  "Package",
];

interface CategoriesManagerProps {
  categories: Category[];
}

export function CategoriesManager({ categories }: CategoriesManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [loading, setLoading] = useState(false);

  function openCreate() {
    setEditing(null);
    setShowForm(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    if (editing) formData.set("id", editing.id);
    await saveCategory(formData);
    setLoading(false);
    setShowForm(false);
  }

  async function handleDelete(id: string) {
    if (
      !confirm(
        "Delete this category? This will fail if products are still assigned to it."
      )
    )
      return;
    const result = await deleteCategory(id);
    if (result.error) {
      alert(result.error);
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-foreground/50 text-sm">{categories.length} categories</p>
        <Button onClick={openCreate}>
          <Plus className="w-4 h-4" />
          Add Category
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <motion.div
            key={cat.id}
            layout
            className="bg-surface border border-border rounded-2xl p-5 flex items-center justify-between card-hover"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
              >
                {cat.name.charAt(0)}
              </div>
              <div>
                <p className="font-medium">{cat.name}</p>
                <p className="text-xs text-foreground/30">{cat.icon}</p>
              </div>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => openEdit(cat)}
                className="p-2 rounded-lg hover:bg-gold/10 text-foreground/50 hover:text-gold"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(cat.id)}
                className="p-2 rounded-lg hover:bg-red-500/10 text-foreground/50 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-surface border border-border rounded-2xl w-full max-w-md"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-lg font-bold">
                  {editing ? "Edit Category" : "Add Category"}
                </h2>
                <button onClick={() => setShowForm(false)} className="p-2 rounded-lg hover:bg-surface-light">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <Input label="Name" name="name" defaultValue={editing?.name} required />
                <div>
                  <label className="block text-sm font-medium text-foreground/70 mb-1.5">
                    Icon
                  </label>
                  <select
                    name="icon"
                    defaultValue={editing?.icon || "Package"}
                    className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-foreground"
                  >
                    {ICON_OPTIONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
                <Input
                  label="Color"
                  name="color"
                  type="color"
                  defaultValue={editing?.color || "#f59e0b"}
                />
                <div className="flex gap-3 pt-2">
                  <Button type="submit" loading={loading}>
                    {editing ? "Update" : "Create"}
                  </Button>
                  <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
