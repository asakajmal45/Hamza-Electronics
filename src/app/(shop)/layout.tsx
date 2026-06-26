import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AdminQuickAccess } from "@/components/layout/AdminQuickAccess";
import { getSettings } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/auth";

export default async function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const navUser = user?.email
    ? { email: user.email, isAdmin: isAdminEmail(user.email) }
    : null;

  return (
    <>
      <Navbar shopName={settings.shop_name} logo={settings.logo} user={navUser} />
      <AdminQuickAccess isAdmin={navUser?.isAdmin ?? false} />
      <main className="flex-1 pt-16 lg:pt-20">{children}</main>
      <Footer
        shopName={settings.shop_name}
        tagline={settings.tagline}
        address={settings.address}
        phone={settings.phone}
        whatsapp={settings.whatsapp}
        instagram={settings.instagram}
      />
      <FloatingButtons />
    </>
  );
}
