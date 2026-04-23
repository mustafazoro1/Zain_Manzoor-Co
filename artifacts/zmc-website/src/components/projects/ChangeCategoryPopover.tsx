import { useState } from "react";
import { Project, ProjectCategory } from "@workspace/api-client-react/src/generated/api.schemas";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUpdateProject, getListProjectsQueryKey, getGetProjectsSummaryQueryKey, getGetProjectQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface ChangeCategoryPopoverProps {
  project: Project;
  children: React.ReactNode;
}

export function ChangeCategoryPopover({ project, children }: ChangeCategoryPopoverProps) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<ProjectCategory>(project.category);
  const updateProject = useUpdateProject();
  const queryClient = useQueryClient();

  const handleSave = () => {
    if (category === project.category) {
      setOpen(false);
      return;
    }

    const projectInput = {
      title: project.title,
      slug: project.slug,
      category,
      location: project.location,
      client: project.client,
      shortDescription: project.shortDescription,
      description: project.description,
      coverImage: project.coverImage,
      gallery: project.gallery,
      scope: project.scope,
      startDate: project.startDate,
      endDate: project.endDate,
      progress: project.progress,
      value: project.value,
    };

    updateProject.mutate({ id: project.id, data: projectInput }, {
      onSuccess: () => {
        toast.success("Project category updated");
        setOpen(false);
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetProjectsSummaryQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetProjectQueryKey(project.id) });
      },
      onError: () => toast.error("Failed to update category")
    });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {children}
      </PopoverTrigger>
      <PopoverContent className="w-60" align="end">
        <div className="space-y-4">
          <h4 className="font-medium text-sm">Change Category</h4>
          <Select value={category} onValueChange={(val) => setCategory(val as ProjectCategory)}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="upcoming">Upcoming</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" className="w-full" onClick={handleSave} disabled={updateProject.isPending}>
            {updateProject.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}