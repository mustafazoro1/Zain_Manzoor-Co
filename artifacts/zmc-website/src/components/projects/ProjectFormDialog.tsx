import { useEffect, useState } from "react";
import { Project, ProjectCategory } from "@workspace/api-client-react/src/generated/api.schemas";
import { useCreateProject, useUpdateProject, getListProjectsQueryKey, getGetProjectsSummaryQueryKey } from "@workspace/api-client-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { UploadField } from "@/components/admin/UploadField";

interface ProjectFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project?: Project | null;
}

export function ProjectFormDialog({ open, onOpenChange, project }: ProjectFormDialogProps) {
  const isEditing = !!project;
  const queryClient = useQueryClient();
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("completed");
  const [location, setLocation] = useState("");
  const [client, setClient] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [gallery, setGallery] = useState("");
  const [scope, setScope] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [progress, setProgress] = useState([100]);
  const [value, setValue] = useState("");

  useEffect(() => {
    if (open) {
      if (project) {
        setTitle(project.title || "");
        setSlug(project.slug || "");
        setCategory(project.category || "completed");
        setLocation(project.location || "");
        setClient(project.client || "");
        setShortDescription(project.shortDescription || "");
        setDescription(project.description || "");
        setCoverImage(project.coverImage || "");
        setGallery(project.gallery ? project.gallery.join(", ") : "");
        setScope(project.scope ? project.scope.join("\n") : "");
        setStartDate(project.startDate || "");
        setEndDate(project.endDate || "");
        setProgress([project.progress ?? (project.category === "completed" ? 100 : 0)]);
        setValue(project.value || "");
      } else {
        setTitle("");
        setSlug("");
        setCategory("completed");
        setLocation("");
        setClient("");
        setShortDescription("");
        setDescription("");
        setCoverImage("");
        setGallery("");
        setScope("");
        setStartDate("");
        setEndDate("");
        setProgress([100]);
        setValue("");
      }
    }
  }, [open, project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      title,
      slug: slug || undefined,
      category,
      location: location || undefined,
      client: client || undefined,
      shortDescription,
      description,
      coverImage: coverImage || "/seed/excavators.jpg",
      gallery: gallery ? gallery.split(",").map(s => s.trim()).filter(Boolean) : undefined,
      scope: scope ? scope.split("\n").map(s => s.trim()).filter(Boolean) : undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      progress: progress[0],
      value: value || undefined,
    };

    if (isEditing && project) {
      updateProject.mutate({ id: project.id, data }, {
        onSuccess: () => {
          toast.success("Project updated");
          onOpenChange(false);
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetProjectsSummaryQueryKey() });
        },
        onError: (err) => {
          toast.error("Failed to update project");
        }
      });
    } else {
      createProject.mutate({ data }, {
        onSuccess: () => {
          toast.success("Project created");
          onOpenChange(false);
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetProjectsSummaryQueryKey() });
        },
        onError: (err) => {
          toast.error("Failed to create project");
        }
      });
    }
  };

  const isPending = createProject.isPending || updateProject.isPending;

  function GalleryUploader({ onAdd }: { onAdd: (url: string) => void }) {
    const [busy, setBusy] = useState(false);
    return (
      <div>
        <input
          type="file"
          accept="image/*"
          id="galleryFile"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setBusy(true);
            const fd = new FormData();
            fd.append("file", f);
            try {
              const res = await fetch("/api/uploads", { method: "POST", body: fd, credentials: "include" });
              if (!res.ok) throw new Error("Upload failed");
              const data = await res.json();
              onAdd(data.url);
              toast.success("Image added to gallery");
            } catch {
              toast.error("Upload failed");
            } finally {
              setBusy(false);
              (e.target as HTMLInputElement).value = "";
            }
          }}
        />
        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => document.getElementById("galleryFile")?.click()}>
          {busy ? "Uploading..." : "+ Upload & append to gallery"}
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Project" : "Add New Project"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" required value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug (optional)</Label>
              <Input id="slug" value={slug} onChange={e => setSlug(e.target.value)} placeholder="my-project-name" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as ProjectCategory)}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="progress">Progress: {progress[0]}%</Label>
              <div className="pt-2">
                <Slider 
                  value={progress} 
                  onValueChange={setProgress} 
                  max={100} 
                  step={1} 
                  disabled={category === "completed"} 
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" value={location} onChange={e => setLocation(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="client">Client</Label>
              <Input id="client" value={client} onChange={e => setClient(e.target.value)} />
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
              <Label htmlFor="startDate">Start Date</Label>
              <Input id="startDate" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input id="endDate" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="value">Project Value</Label>
            <Input id="value" value={value} onChange={e => setValue(e.target.value)} placeholder="e.g. $5.2M" />
          </div>

          <UploadField
            label="Cover Image"
            value={coverImage}
            onChange={setCoverImage}
            required
            placeholder="/seed/excavators.jpg"
          />

          <div className="space-y-2">
            <Label htmlFor="gallery">Gallery (comma separated URLs)</Label>
            <Textarea id="gallery" rows={2} value={gallery} onChange={e => setGallery(e.target.value)} placeholder="/api/uploads/abc.jpg, /api/uploads/def.jpg" />
            <GalleryUploader onAdd={(url) => setGallery(g => g ? `${g}, ${url}` : url)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="scope">Scope of Work (one per line)</Label>
            <Textarea id="scope" rows={4} value={scope} onChange={e => setScope(e.target.value)} placeholder="Excavation&#10;Foundation&#10;Framing" />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Save Project"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}