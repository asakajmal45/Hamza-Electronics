import { EnquiriesList } from "@/components/admin/EnquiriesList";
import { getEnquiries } from "@/lib/data";

export const metadata = { title: "Enquiries | Admin" };

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiries();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Enquiries</h1>
      <p className="text-foreground/40 text-sm mb-8">
        Customer messages from the contact form
      </p>
      <EnquiriesList enquiries={enquiries} />
    </div>
  );
}
