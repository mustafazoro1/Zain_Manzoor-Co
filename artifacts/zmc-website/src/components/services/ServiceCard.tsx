import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Service } from "@workspace/api-client-react/src/generated/api.schemas";
import { Check, Edit, Trash } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/hooks/useAdmin";
import { useDeleteService, getListServicesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface ServiceCardProps {
  service: Service;
  onEdit?: (service: Service) => void;
}

export function ServiceCard({ service, onEdit }: ServiceCardProps) {
  const { isAdmin } = useAdmin();
  const queryClient = useQueryClient();
  const deleteService = useDeleteService();

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${service.title}?`)) {
      deleteService.mutate({ id: service.id }, {
        onSuccess: () => {
          toast.success("Service deleted");
          queryClient.invalidateQueries({ queryKey: getListServicesQueryKey() });
        },
        onError: () => toast.error("Failed to delete service")
      });
    }
  };

  return (
    <Card className="flex flex-col h-full border-border/50 hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="h-48 overflow-hidden relative bg-muted">
        <img 
          src={service.image || "/seed/fleet.jpg"} 
          alt={service.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        
        {isAdmin && (
          <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/90 p-1.5 rounded-lg backdrop-blur-sm">
            {onEdit && (
              <Button size="icon" variant="ghost" className="h-8 w-8 text-secondary-foreground" onClick={() => onEdit(service)}>
                <Edit className="h-4 w-4" />
              </Button>
            )}
            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={handleDelete}>
              <Trash className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      
      <CardHeader className="p-6 pb-4">
        <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
        <CardDescription className="text-sm mt-2 line-clamp-3">
          {service.shortDescription}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="p-6 pt-0 flex-1">
        {service.features && service.features.length > 0 && (
          <ul className="space-y-2 mt-2">
            {service.features.slice(0, 3).map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
            {service.features.length > 3 && (
              <li className="text-xs text-muted-foreground italic pl-6 mt-2">
                + {service.features.length - 3} more features
              </li>
            )}
          </ul>
        )}
      </CardContent>
      
      <CardFooter className="p-6 pt-0 mt-auto">
        <Link href={`/services/${service.id}`} className="w-full">
          <Button variant="outline" className="w-full border-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors">
            Explore Service
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}