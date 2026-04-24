import { useState, useCallback } from "react";
import { Link } from "wouter";
import { useListProjects, getListProjectsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFormDialog } from "@/components/projects/ProjectFormDialog";
import { Project } from "@workspace/api-client-react/src/generated/api.schemas";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectsIndexPage() {
  const { isAdmin } = useAdmin();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: projects, isLoading } = useListProjects({}, {
    query: { queryKey: getListProjectsQueryKey() }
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

  const completed = normalizedProjects.filter(p => p.category === "completed");
  const inProgress = normalizedProjects.filter(p => p.category === "in_progress");
  const upcoming = normalizedProjects.filter(p => p.category === "upcoming");

  const ProjectGrid = ({ items, limit = 6 }: { items: Project[], limit?: number }) => {
    if (isLoading) {
      return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-96 w-full rounded-xl" />)}
        </div>
      );
    }
    
    if (items.length === 0) {
      return <p className="text-muted-foreground italic py-8">No projects found in this category.</p>;
    }

    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.slice(0, limit).map(p => (
          <ProjectCard key={p.id} project={p} onEdit={handleEdit} />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col pb-24">
      <div className="bg-primary pt-32 pb-16 px-4">
        <div className="container max-w-5xl flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Our Projects
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl text-lg">
              A comprehensive portfolio of our engineering and construction achievements across Pakistan.
            </p>
          </div>
          {isAdmin && (
            <Button onClick={handleCreate} className="bg-accent text-white hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-2" /> Add Project
            </Button>
          )}
        </div>
      </div>

      <div className="container px-4 mt-16 space-y-24 max-w-7xl">
        <section>
          <div className="flex justify-between items-end mb-8 border-b pb-4">
            <h2 className="text-3xl font-bold tracking-tight">Completed Projects</h2>
            <Link href="/projects/completed">
              <Button variant="ghost" className="text-accent group">
                View All <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <ProjectGrid items={completed} />
        </section>

        <section>
          <div className="flex justify-between items-end mb-8 border-b pb-4">
            <h2 className="text-3xl font-bold tracking-tight">In Progress</h2>
            <Link href="/projects/in_progress">
              <Button variant="ghost" className="text-accent group">
                View All <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <ProjectGrid items={inProgress} />
        </section>

        <section>
          <div className="flex justify-between items-end mb-8 border-b pb-4">
            <h2 className="text-3xl font-bold tracking-tight">Upcoming Projects</h2>
            <Link href="/projects/upcoming">
              <Button variant="ghost" className="text-accent group">
                View All <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <ProjectGrid items={upcoming} />
        </section>
      </div>

      <ProjectFormDialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen} 
        project={editingProject} 
      />
    </div>
  );
}