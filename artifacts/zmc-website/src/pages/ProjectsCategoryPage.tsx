import { useState, useCallback } from "react";
import { useParams, Link, Redirect } from "wouter";
import { useListProjects, getListProjectsQueryKey } from "@workspace/api-client-react";
import { ProjectCategory, Project } from "@workspace/api-client-react/src/generated/api.schemas";
import { Button } from "@/components/ui/button";
import { Plus, ChevronLeft } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFormDialog } from "@/components/projects/ProjectFormDialog";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectsCategoryPage() {
  const params = useParams();
  const categoryStr = params.category;
  
  // Validate category
  if (categoryStr !== "completed" && categoryStr !== "in_progress" && categoryStr !== "upcoming") {
    return <Redirect to="/not-found" />;
  }
  
  const category = categoryStr as ProjectCategory;
  const { isAdmin } = useAdmin();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: projects, isLoading } = useListProjects({ category }, {
    query: { queryKey: getListProjectsQueryKey({ category }) }
  });
  const normalizedProjects: Project[] = Array.isArray(projects)
    ? projects
    : Array.isArray((projects as { data?: unknown })?.data)
      ? ((projects as { data: Project[] }).data ?? [])
      : Array.isArray((projects as { projects?: unknown })?.projects)
        ? ((projects as { projects: Project[] }).projects ?? [])
        : Array.isArray((projects as { items?: unknown })?.items)
          ? ((projects as { items: Project[] }).items ?? [])
          : [];

  const handleEdit = useCallback((project: Project) => {
    setEditingProject(project);
    setIsDialogOpen(true);
  }, []);

  const handleCreate = useCallback(() => {
    setEditingProject(null);
    setIsDialogOpen(true);
  }, []);

  const titleMap = {
    completed: "Completed Projects",
    in_progress: "In Progress Projects",
    upcoming: "Upcoming Projects"
  };

  return (
    <div className="w-full flex flex-col pb-24">
      <div className="bg-primary pt-32 pb-16 px-4">
        <div className="container max-w-7xl">
          <Link href="/projects">
            <Button variant="ghost" size="sm" className="text-primary-foreground/70 hover:text-white mb-6 -ml-3">
              <ChevronLeft className="h-4 w-4 mr-1" /> Back to All Projects
            </Button>
          </Link>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              {titleMap[category]}
            </h1>
            {isAdmin && (
              <Button onClick={handleCreate} className="bg-accent text-white hover:bg-accent/90">
                <Plus className="h-4 w-4 mr-2" /> Add Project
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="container px-4 mt-12 max-w-7xl">
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-96 w-full rounded-xl" />)}
          </div>
        ) : normalizedProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {normalizedProjects.map(p => (
              <ProjectCard key={p.id} project={p} onEdit={handleEdit} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-muted/20 border border-dashed rounded-xl mt-8">
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-6">There are currently no projects in this category.</p>
            {isAdmin && (
              <Button onClick={handleCreate}>Add the first project</Button>
            )}
          </div>
        )}
      </div>

      <ProjectFormDialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen} 
        project={editingProject} 
      />
    </div>
  );
}