import { useState } from "react";
import { Link } from "wouter";
import { RequireAdmin } from "@/components/admin/RequireAdmin";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, LayoutTemplate, Building2, Wrench } from "lucide-react";
import { useListProjects, useListServices } from "@workspace/api-client-react";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { ProjectFormDialog } from "@/components/projects/ProjectFormDialog";
import { ServiceFormDialog } from "@/components/services/ServiceFormDialog";
import { Project, Service } from "@workspace/api-client-react/src/generated/api.schemas";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboardPage() {
  const [editingContent, setEditingContent] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null | undefined>(undefined);
  const [editingService, setEditingService] = useState<Service | null | undefined>(undefined);

  const { data: projects } = useListProjects();
  const { data: services } = useListServices();
  const normalizedProjects: Project[] = Array.isArray(projects)
    ? projects
    : Array.isArray((projects as { data?: unknown })?.data)
      ? ((projects as { data: Project[] }).data ?? [])
      : Array.isArray((projects as { projects?: unknown })?.projects)
        ? ((projects as { projects: Project[] }).projects ?? [])
        : Array.isArray((projects as { items?: unknown })?.items)
          ? ((projects as { items: Project[] }).items ?? [])
          : [];
  const normalizedServices: Service[] = Array.isArray(services)
    ? services
    : Array.isArray((services as { data?: unknown })?.data)
      ? ((services as { data: Service[] }).data ?? [])
      : Array.isArray((services as { services?: unknown })?.services)
        ? ((services as { services: Service[] }).services ?? [])
        : Array.isArray((services as { items?: unknown })?.items)
          ? ((services as { items: Service[] }).items ?? [])
          : [];

  const handleEditProject = (p?: Project) => setEditingProject(p || null);
  const handleEditService = (s?: Service) => setEditingService(s || null);

  const getStatusLabel = (category: string) => {
    return category.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  };

  const getStatusColor = (category: string) => {
    switch (category) {
      case "completed": return "bg-green-500/20 text-white border border-green-400/70 rounded-full px-3 backdrop-blur-md";
      case "in_progress": return "bg-blue-500/20 text-white border border-blue-400/70 rounded-full px-3 backdrop-blur-md";
      case "upcoming": return "bg-orange-500/20 text-white border border-orange-400/70 rounded-full px-3 backdrop-blur-md";
      default: return "bg-gray-500/20 text-white border border-gray-400/70 rounded-full px-3 backdrop-blur-md";
    }
  };

  return (
    <RequireAdmin>
      <div className="container px-4 py-12 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage website content, projects, and services.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/">View Site</Link>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mb-8">
            <TabsTrigger value="projects"><Building2 className="h-4 w-4 mr-2 hidden sm:block" /> Projects</TabsTrigger>
            <TabsTrigger value="services"><Wrench className="h-4 w-4 mr-2 hidden sm:block" /> Services</TabsTrigger>
            <TabsTrigger value="content"><LayoutTemplate className="h-4 w-4 mr-2 hidden sm:block" /> Content</TabsTrigger>
          </TabsList>

          {/* PROJECTS TAB */}
          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-border/50">
              <div className="font-medium text-lg">Manage Projects ({normalizedProjects.length})</div>
              <Button onClick={() => handleEditProject()}>
                <Plus className="h-4 w-4 mr-2" /> Add Project
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {normalizedProjects.map(project => (
                <Card key={project.id} className="overflow-hidden flex flex-col">
                  <div className="h-32 bg-muted relative overflow-hidden">
                    <img src={project.coverImage || "/seed/excavators.jpg"} className="w-full h-full object-cover" alt="" />
                    <div className="absolute top-2 left-2 z-10">
                      <Badge className={`${getStatusColor(project.category)} backdrop-blur-md shadow-sm`}>
                        {getStatusLabel(project.category)}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold line-clamp-1 flex-1 min-w-0">{project.title}</h3>
                    <Button size="sm" variant="secondary" className="shrink-0" onClick={() => handleEditProject(project)}>
                      <Edit2 className="h-4 w-4 mr-2" /> Edit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* SERVICES TAB */}
          <TabsContent value="services" className="space-y-6">
            <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-border/50">
              <div className="font-medium text-lg">Manage Services ({normalizedServices.length})</div>
              <Button onClick={() => handleEditService()}>
                <Plus className="h-4 w-4 mr-2" /> Add Service
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {normalizedServices.map(service => (
                <Card key={service.id} className="overflow-hidden flex flex-col">
                  <div className="h-32 bg-muted relative">
                    <img src={service.image || "/seed/fleet.jpg"} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold line-clamp-1 flex-1 min-w-0">{service.title}</h3>
                    <Button size="sm" variant="secondary" className="shrink-0" onClick={() => handleEditService(service)}>
                      <Edit2 className="h-4 w-4 mr-2" /> Edit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* CONTENT TAB */}
          <TabsContent value="content" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { id: "hero", title: "Home Hero", desc: "Main title, background image, and CTA on the home page." },
                { id: "about", title: "About Section", desc: "Company description and statistics." },
                { id: "careers", title: "Careers Page", desc: "Hiring message and application email." },
                { id: "contact", title: "Contact Details", desc: "Office address, phone, and email." },
                { id: "footer", title: "Footer", desc: "Tagline and copyright text." }
              ].map(block => (
                <Card key={block.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{block.title}</CardTitle>
                    <CardDescription>{block.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="secondary" onClick={() => setEditingContent(block.id)}>
                      <Edit2 className="h-4 w-4 mr-2" /> Edit Content
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Editors */}
      {editingContent && (
        <ContentEditor 
          blockKey={editingContent} 
          open={!!editingContent} 
          onOpenChange={(open) => !open && setEditingContent(null)} 
        />
      )}
      
      {editingProject !== undefined && (
        <ProjectFormDialog 
          open={editingProject !== undefined} 
          onOpenChange={(open) => !open && setEditingProject(undefined)} 
          project={editingProject} 
        />
      )}
      
      {editingService !== undefined && (
        <ServiceFormDialog 
          open={editingService !== undefined} 
          onOpenChange={(open) => !open && setEditingService(undefined)} 
          service={editingService} 
        />
      )}
    </RequireAdmin>
  );
}