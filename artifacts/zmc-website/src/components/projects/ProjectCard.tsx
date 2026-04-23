import { memo } from "react";
import { Link } from "wouter";
import { Project } from "@workspace/api-client-react/src/generated/api.schemas";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, CheckCircle2, ArrowRight, Edit, Trash, Settings2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/hooks/useAdmin";
import { useDeleteProject, getListProjectsQueryKey, getGetProjectsSummaryQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ChangeCategoryPopover } from "./ChangeCategoryPopover";

interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
}

function ProjectCardImpl({ project, onEdit }: ProjectCardProps) {
  const { isAdmin } = useAdmin();
  const queryClient = useQueryClient();
  const deleteProject = useDeleteProject();

  const getStatusColor = (category: string) => {
    switch (category) {
      case "completed": return "bg-green-500/20 text-white border border-green-400/70 rounded-full px-3 backdrop-blur-md";
      case "in_progress": return "bg-blue-500/20 text-white border border-blue-400/70 rounded-full px-3 backdrop-blur-md";
      case "upcoming": return "bg-orange-500/20 text-white border border-orange-400/70 rounded-full px-3 backdrop-blur-md";
      default: return "bg-gray-500/20 text-white border border-gray-400/70 rounded-full px-3 backdrop-blur-md";
    }
  };

  const getStatusLabel = (category: string) => {
    return category.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${project.title}?`)) {
      deleteProject.mutate({ id: project.id }, {
        onSuccess: () => {
          toast.success("Project deleted");
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetProjectsSummaryQueryKey() });
        },
        onError: () => toast.error("Failed to delete project")
      });
    }
  };

  return (
    <Card className="flex flex-col h-full border-border/50 hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="h-56 overflow-hidden relative bg-muted">
        <img
          src={project.coverImage || "/seed/excavators.jpg"}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute top-4 left-4 z-10">
          <Badge className={`${getStatusColor(project.category)} backdrop-blur-md`}>
            {getStatusLabel(project.category)}
          </Badge>
        </div>
        {isAdmin && (
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            {onEdit && (
              <Button size="icon" className="h-9 w-9 bg-white text-gray-900 hover:bg-gray-100 shadow-md border border-gray-200" onClick={() => onEdit(project)} title="Edit">
                <Edit className="h-4 w-4" />
              </Button>
            )}
            <ChangeCategoryPopover project={project}>
              <Button size="icon" className="h-9 w-9 bg-blue-600 text-white hover:bg-blue-700 shadow-md" title="Change category">
                <Settings2 className="h-4 w-4" />
              </Button>
            </ChangeCategoryPopover>
            <Button size="icon" className="h-9 w-9 bg-red-600 text-white hover:bg-red-700 shadow-md" onClick={handleDelete} title="Delete">
              <Trash className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      
      <CardHeader className="flex-none p-5 pb-2">
        <h3 className="text-xl font-bold tracking-tight line-clamp-1">{project.title}</h3>
        {project.location && (
          <div className="flex items-center text-sm text-muted-foreground mt-1.5">
            <MapPin className="h-3.5 w-3.5 mr-1.5 shrink-0" />
            <span className="truncate">{project.location}</span>
          </div>
        )}
      </CardHeader>
      
      <CardContent className="flex-1 p-5 pt-3">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {project.shortDescription}
        </p>
        
        {project.category === "in_progress" && project.progress !== undefined && (
          <div className="mt-auto space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span>Completion</span>
              <span>{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-1.5" />
          </div>
        )}
      </CardContent>
      
      <CardFooter className="p-5 pt-0 mt-auto">
        <Link href={`/projects/${project.category}/${project.id}`} className="w-full">
          <Button variant="outline" className="w-full justify-between group/btn hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors">
            View Details
            <ArrowRight className="h-4 w-4 opacity-70 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export const ProjectCard = memo(ProjectCardImpl, (prev, next) => {
  return (
    prev.onEdit === next.onEdit &&
    prev.project.id === next.project.id &&
    prev.project.title === next.project.title &&
    prev.project.coverImage === next.project.coverImage &&
    prev.project.shortDescription === next.project.shortDescription &&
    prev.project.location === next.project.location &&
    prev.project.category === next.project.category &&
    prev.project.progress === next.project.progress
  );
});