import Link from "next/link";
import { Package, Tags, MessageSquare, Eye, Plus } from "lucide-react";
import { getDashboardStats, getRecentEnquiries } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboard() {
  const [stats, recentEnquiries] = await Promise.all([
    getDashboardStats(),
    getRecentEnquiries(5),
  ]);

  const cards = [
    {
      label: "Total Products",
      value: stats.totalProducts,
      icon: Package,
      color: "text-gold",
      bg: "bg-gold/10",
    },
    {
      label: "Total Categories",
      value: stats.totalCategories,
      icon: Tags,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Total Enquiries",
      value: stats.totalEnquiries,
      icon: MessageSquare,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Unread Enquiries",
      value: stats.unreadEnquiries,
      icon: Eye,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
  ];

  const quickActions = [
    { href: "/admin/products/new", label: "Add Product", icon: Plus },
    { href: "/admin/categories", label: "Add Category", icon: Tags },
    { href: "/admin/enquiries", label: "View Enquiries", icon: MessageSquare },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
      <p className="text-foreground/40 text-sm mb-8">
        Welcome to Hamza Electronics Admin Panel
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-surface border border-border rounded-2xl p-6 card-hover"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}
              >
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <p className="text-3xl font-bold">{card.value}</p>
            <p className="text-sm text-foreground/40 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface border border-border hover:border-gold/50 hover:text-gold transition-all text-sm font-medium"
              >
                <action.icon className="w-4 h-4" />
                {action.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Enquiries</h2>
            <Link
              href="/admin/enquiries"
              className="text-sm text-gold hover:text-gold-light"
            >
              View all
            </Link>
          </div>
          <div className="bg-surface border border-border rounded-2xl divide-y divide-border">
            {recentEnquiries.length === 0 ? (
              <p className="p-6 text-sm text-foreground/30 text-center">
                No enquiries yet
              </p>
            ) : (
              recentEnquiries.map((enquiry) => (
                <div
                  key={enquiry.id}
                  className={`p-4 ${!enquiry.is_read ? "bg-gold/5" : ""}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-sm">{enquiry.customer_name}</p>
                    <span className="text-xs text-foreground/30">
                      {formatDate(enquiry.created_at)}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/50 mt-1 line-clamp-2">
                    {enquiry.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
