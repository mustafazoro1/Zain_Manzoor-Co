import { useParams, Link } from "wouter";
import { useGetProject, getGetProjectQueryKey } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, CheckCircle2, ChevronLeft, Building, CircleDollarSign } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const category = params.category;

  const { data: project, isLoading, isError } = useGetProject(id, {
    query: { enabled: !!id, queryKey: getGetProjectQueryKey(id) }
  });

  if (isLoading) {
    return (
      <div className="w-full min-h-[80vh] flex flex-col">
        <Skeleton className="h-[60vh] w-full rounded-none" />
        <div className="container max-w-6xl mt-12 px-4 grid md:grid-cols-[1fr_300px] gap-12">
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-3xl font-bold mb-4">Project not found</h1>
        <Link href="/projects"><Button>Back to Projects</Button></Link>
      </div>
    );
  }

  const getStatusLabel = (cat: string) => {
    return cat.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  };

  const getStatusColor = (cat: string) => {
    switch (cat) {
      case "completed": return "bg-green-500 text-white";
      case "in_progress": return "bg-accent text-white";
      case "upcoming": return "bg-orange-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="w-full flex flex-col pb-24">
      {/* Hero Image Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end">
        <div className="absolute inset-0">
          <img 
            src={project.coverImage || "/seed/excavators.jpg"} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-black/20" />
        </div>
        
        <div className="container relative z-10 px-4 pb-12">
          <Link href={`/projects/${category}`}>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-6 -ml-3 backdrop-blur-sm">
              <ChevronLeft className="h-4 w-4 mr-1" /> Back to {getStatusLabel(category || "completed")}
            </Button>
          </Link>
          
          <Badge className={`mb-4 ${getStatusColor(project.category)} border-0 px-3 py-1 text-xs tracking-wider uppercase`}>
            {getStatusLabel(project.category)}
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl">
            {project.title}
          </h1>
          
          {project.location && (
            <div className="flex items-center text-white/80 mt-4 text-lg">
              <MapPin className="h-5 w-5 mr-2 shrink-0 text-accent" />
              <span>{project.location}</span>
            </div>
          )}
        </div>
      </section>

      <div className="container px-4 mt-16 max-w-6xl">
        <div className="grid lg:grid-cols-[1fr_350px] gap-16">
          {/* Main Content */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">Project Overview</h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {project.description}
              </div>
            </div>

            {project.scope && project.scope.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Scope of Work</h2>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {project.scope.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 bg-muted/30 p-4 rounded-xl border border-border/50">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Project Gallery</h2>
                <div className="grid grid-cols-2 gap-4">
                  {project.gallery.map((img, i) => (
                    <div key={i} className="rounded-xl overflow-hidden aspect-video bg-muted border border-border/50">
                      <img src={img} alt={`Gallery ${i+1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-muted/20 p-8 rounded-2xl border border-border/50">
              <h3 className="font-bold text-xl mb-6 pb-4 border-b">Project Details</h3>
              
              <div className="space-y-6">
                {project.client && (
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                      <Building className="h-4 w-4" /> Client
                    </div>
                    <div className="font-medium text-lg">{project.client}</div>
                  </div>
                )}
                
                {(project.startDate || project.endDate) && (
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> Timeline
                    </div>
                    <div className="font-medium text-lg">
                      {project.startDate ? new Date(project.startDate).toLocaleDateString(undefined, {month: 'short', year: 'numeric'}) : "TBD"} 
                      {" - "} 
                      {project.endDate ? new Date(project.endDate).toLocaleDateString(undefined, {month: 'short', year: 'numeric'}) : "Present"}
                    </div>
                  </div>
                )}

                {project.value && (
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                      <CircleDollarSign className="h-4 w-4" /> Project Value
                    </div>
                    <div className="font-medium text-lg">{project.value}</div>
                  </div>
                )}

                {project.category === "in_progress" && project.progress !== undefined && (
                  <div className="pt-4 border-t">
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span>Completion Status</span>
                      <span className="text-accent">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2.5" />
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-primary text-primary-foreground p-8 rounded-2xl text-center">
              <h3 className="font-bold text-xl mb-3">Discuss a Project?</h3>
              <p className="text-primary-foreground/70 mb-6 text-sm">Our team is ready to deliver excellence for your next infrastructure need.</p>
              <Link href="/contact"><Button variant="secondary" className="w-full">Contact Us</Button></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}