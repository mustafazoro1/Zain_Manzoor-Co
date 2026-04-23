import { ReactNode } from "react";
import { Link } from "wouter";
import { Project, ProjectCategory, useGetAuthState, useDeleteProject, getListProjectsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, ArrowRight, Edit, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
}

export default function ProjectCard({ project, onEdit }: ProjectCardProps) {
  const { data: authState } = useGetAuthState();
  const deleteProject = useDeleteProject();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const getCategoryColor = (category: ProjectCategory) => {
    switch (category) {
      case "completed": return "bg-accent text-accent-foreground";
      case "in_progress": return "bg-amber-500 text-white";
      case "upcoming": return "bg-primary text-primary-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getCategoryLabel = (category: ProjectCategory) => {
    switch (category) {
      case "completed": return "Completed";
      case "in_progress": return "In Progress";
      case "upcoming": return "Upcoming";
      default: return category;
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!confirm(`Are you sure you want to delete project: ${project.title}?`)) return;
    
    try {
      await deleteProject.mutateAsync({ id: project.id });
      queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
      toast({ title: "Project deleted" });
    } catch (err) {
      toast({ title: "Error deleting project", variant: "destructive" });
    }
  };

  return (
    <Card className="group overflow-hidden border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl bg-card flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={project.coverImage || "https://placehold.co/600x400/1E1E1E/FFFFFF?text=ZMC"} 
          alt={project.title} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={`uppercase tracking-wider text-[10px] font-bold px-2 py-1 ${getCategoryColor(project.category)}`}>
            {getCategoryLabel(project.category)}
          </Badge>
        </div>
        
        {authState?.isAdmin && (
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="icon" variant="secondary" className="h-8 w-8 bg-white/90 text-primary hover:bg-accent hover:text-white" onClick={(e) => { e.preventDefault(); onEdit?.(project); }}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="destructive" className="h-8 w-8" onClick={handleDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}

        {project.category === "in_progress" && project.progress !== undefined && (
          <div className="absolute bottom-0 left-0 w-full h-1.5 bg-black/20 backdrop-blur-sm">
            <div className="h-full bg-amber-500" style={{ width: `${project.progress}%` }} />
          </div>
        )}
      </div>

      <CardContent className="flex-1 p-6 flex flex-col">
        <h3 className="font-bold text-xl mb-2 line-clamp-2 text-foreground group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        
        <div className="flex flex-col gap-2 mt-auto mb-4">
          {project.location && (
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mr-2 text-accent/70" />
              <span className="line-clamp-1">{project.location}</span>
            </div>
          )}
          {project.startDate && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-2 text-accent/70" />
              <span>
                {format(new Date(project.startDate), 'MMM yyyy')} 
                {project.endDate ? ` - ${format(new Date(project.endDate), 'MMM yyyy')}` : ' - Present'}
              </span>
            </div>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-3 mb-6">
          {project.shortDescription}
        </p>
      </CardContent>

      <CardFooter className="p-6 pt-0 mt-auto">
        <Link href={`/projects/${project.category}/${project.id}`} className="inline-flex items-center font-semibold text-sm text-accent hover:text-primary transition-colors uppercase tracking-widest w-full">
          <span>View Details</span>
          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </CardFooter>
    </Card>
  );
}