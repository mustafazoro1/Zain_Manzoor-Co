import { useEffect, useState } from "react";
import { Service } from "@workspace/api-client-react/src/generated/api.schemas";
import { useCreateService, useUpdateService, getListServicesQueryKey } from "@workspace/api-client-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { UploadField } from "@/components/admin/UploadField";

interface ServiceFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service?: Service | null;
}

export function ServiceFormDialog({ open, onOpenChange, service }: ServiceFormDialogProps) {
  const isEditing = !!service;
  const queryClient = useQueryClient();
  const createService = useCreateService();
  const updateService = useUpdateService();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("");
  const [image, setImage] = useState("");
  const [features, setFeatures] = useState("");
  const [order, setOrder] = useState(0);

  useEffect(() => {
    if (open) {
      if (service) {
        setTitle(service.title || "");
        setSlug(service.slug || "");
        setShortDescription(service.shortDescription || "");
        setDescription(service.description || "");
        setIcon(service.icon || "");
        setImage(service.image || "");
        setFeatures(service.features ? service.features.join("\n") : "");
        setOrder(service.order || 0);
      } else {
        setTitle("");
        setSlug("");
        setShortDescription("");
        setDescription("");
        setIcon("");
        setImage("");
        setFeatures("");
        setOrder(0);
      }
    }
  }, [open, service]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      title,
      slug: slug || undefined,
      shortDescription,
      description,
      icon: icon || undefined,
      image: image || "/seed/truck1.jpg",
      features: features ? features.split("\n").map(s => s.trim()).filter(Boolean) : undefined,
      order,
    };

    if (isEditing && service) {
      updateService.mutate({ id: service.id, data }, {
        onSuccess: () => {
          toast.success("Service updated");
          onOpenChange(false);
          queryClient.invalidateQueries({ queryKey: getListServicesQueryKey() });
        },
        onError: () => toast.error("Failed to update service")
      });
    } else {
      createService.mutate({ data }, {
        onSuccess: () => {
          toast.success("Service created");
          onOpenChange(false);
          queryClient.invalidateQueries({ queryKey: getListServicesQueryKey() });
        },
        onError: () => toast.error("Failed to create service")
      });
    }
  };

  const isPending = createService.isPending || updateService.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Service" : "Add New Service"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" required value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug (optional)</Label>
              <Input id="slug" value={slug} onChange={e => setSlug(e.target.value)} placeholder="service-name" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="shortDescription">Short Description *</Label>
            <Input id="shortDescription" required value={shortDescription} onChange={e => setShortDescription(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Full Description *</Label>
            <Textarea id="description" required rows={4} value={description} onChange={e => setDescription(e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="icon">Icon Name (Lucide)</Label>
              <Input id="icon" value={icon} onChange={e => setIcon(e.target.value)} placeholder="Building" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="order">Display Order</Label>
              <Input id="order" type="number" value={order} onChange={e => setOrder(parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <UploadField
            label="Cover Image"
            value={image}
            onChange={setImage}
            required
            placeholder="/seed/fleet.jpg"
          />

          <div className="space-y-2">
            <Label htmlFor="features">Features (one per line)</Label>
            <Textarea id="features" rows={4} value={features} onChange={e => setFeatures(e.target.value)} placeholder="Feature 1&#10;Feature 2" />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Save Service"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}