import { useState } from "react";
import { useListServices, getListServicesQueryKey } from "@workspace/api-client-react";
import { Service } from "@workspace/api-client-react/src/generated/api.schemas";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceFormDialog } from "@/components/services/ServiceFormDialog";
import { Skeleton } from "@/components/ui/skeleton";

export default function ServicesPage() {
  const { isAdmin } = useAdmin();
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: services, isLoading } = useListServices({}, {
    query: { queryKey: getListServicesQueryKey() }
  });
  const normalizedServices: Service[] = Array.isArray(services)
    ? services
    : Array.isArray((services as { data?: unknown })?.data)
      ? ((services as { data: Service[] }).data ?? [])
      : Array.isArray((services as { services?: unknown })?.services)
        ? ((services as { services: Service[] }).services ?? [])
        : Array.isArray((services as { items?: unknown })?.items)
          ? ((services as { items: Service[] }).items ?? [])
          : [];

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setIsDialogOpen(true);
  };

  const handleCreate = () => {
    setEditingService(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="w-full flex flex-col pb-24">
      <div className="bg-primary pt-32 pb-16 px-4">
        <div className="container max-w-7xl flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Our Services
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl text-lg">
              Comprehensive construction and engineering solutions delivered with precision, safety, and excellence.
            </p>
          </div>
          {isAdmin && (
            <Button onClick={handleCreate} className="bg-accent text-white hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-2" /> Add Service
            </Button>
          )}
        </div>
      </div>

      <div className="container px-4 mt-16 max-w-7xl">
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-96 w-full rounded-xl" />)}
          </div>
        ) : normalizedServices.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {normalizedServices.map(s => (
              <ServiceCard key={s.id} service={s} onEdit={handleEdit} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-muted/20 border border-dashed rounded-xl mt-8">
            <h3 className="text-xl font-semibold mb-2">No services found</h3>
            <p className="text-muted-foreground mb-6">There are currently no services defined.</p>
            {isAdmin && (
              <Button onClick={handleCreate}>Add the first service</Button>
            )}
          </div>
        )}
      </div>

      <ServiceFormDialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen} 
        service={editingService} 
      />
    </div>
  );
}