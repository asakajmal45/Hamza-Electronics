import { ServicesManager } from "@/components/admin/ServicesManager";
import { getServices } from "@/lib/data";

export default async function AdminServicesPage() {
  const services = await getServices(false);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Services</h1>
      <ServicesManager services={services} />
    </div>
  );
}
