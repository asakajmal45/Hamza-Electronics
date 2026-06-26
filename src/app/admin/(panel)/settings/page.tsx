import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/data";

export const metadata = { title: "Settings | Admin" };

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Settings</h1>
      <p className="text-foreground/40 text-sm mb-8">
        Update shop information and branding
      </p>
      <SettingsForm settings={settings} />
    </div>
  );
}
