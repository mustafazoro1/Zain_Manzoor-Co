import { useState } from "react";
import { Link } from "wouter";
import { useGetContent } from "@workspace/api-client-react";
import { Service } from "@workspace/api-client-react/src/generated/api.schemas";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { ServiceCard } from "@/components/services/ServiceCard";
import { useListServices, getGetContentQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Edit2 } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { ContentEditor } from "@/components/admin/ContentEditor";

export default function HomePage() {
  const { isAdmin } = useAdmin();
  const [editingBlock, setEditingBlock] = useState<string | null>(null);

  const { data: heroData } = useGetContent("hero", { query: { queryKey: getGetContentQueryKey("hero") }});
  const { data: aboutData } = useGetContent("about", { query: { queryKey: getGetContentQueryKey("about") }});
  const { data: services } = useListServices();
  const normalizedServices: Service[] = Array.isArray(services)
    ? services
    : Array.isArray((services as { data?: unknown })?.data)
      ? ((services as { data: Service[] }).data ?? [])
      : Array.isArray((services as { services?: unknown })?.services)
        ? ((services as { services: Service[] }).services ?? [])
        : Array.isArray((services as { items?: unknown })?.items)
          ? ((services as { items: Service[] }).items ?? [])
          : [];

  const hero = heroData?.data || {
    title: "Building the Infrastructure of Tomorrow",
    subtitle: "Excellence in Engineering",
    description: "Zain Manzoor & Co. specializes in high-end commercial construction, roads, bridges, dams, and heavy hauling across Pakistan.",
    ctaLabel: "Explore Our Work",
    backgroundImage: "/seed/fleet.jpg"
  };

  const about = aboutData?.data || {
    title: "A Legacy of Excellence",
    body: "For over two decades, ZMC has been at the forefront of Pakistan's infrastructure development. We believe in quality, safety, and delivering projects that stand the test of time.",
    stats: [
      { value: "50+", label: "Projects Completed" },
      { value: "20+", label: "Years Experience" },
      { value: "500+", label: "Professionals" }
    ]
  };

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex items-center bg-primary">
        <div className="absolute inset-0">
          <img 
            src={hero.backgroundImage} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-primary/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4">
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {isAdmin && (
              <Button size="sm" variant="secondary" onClick={() => setEditingBlock("hero")} className="mb-4">
                <Edit2 className="h-4 w-4 mr-2" /> Edit Hero
              </Button>
            )}
            <h2 className="text-accent font-semibold tracking-widest uppercase">{hero.subtitle}</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
              {hero.title}
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
              {hero.description}
            </p>
            <div className="pt-4">
              <Link href="/projects">
                <Button size="lg" className="bg-accent text-white hover:bg-accent/90 border-0 h-14 px-8 text-base">
                  {hero.ctaLabel} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-card">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              {isAdmin && (
                <Button size="sm" variant="outline" onClick={() => setEditingBlock("about")}>
                  <Edit2 className="h-4 w-4 mr-2" /> Edit About Strip
                </Button>
              )}
              <h2 className="text-4xl font-bold tracking-tight">{about.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {about.body}
              </p>
              <div className="pt-6">
                <Link href="/about">
                  <Button variant="link" className="px-0 text-accent hover:text-accent/80 group">
                    Learn more about our company
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {Array.isArray(about.stats) && about.stats.map((stat: any, i: number) => (
                <div key={i} className="flex flex-col items-center justify-center p-6 bg-muted/30 rounded-2xl border border-border/50">
                  <span className="text-4xl font-bold text-primary mb-2">{stat.value}</span>
                  <span className="text-sm font-medium text-muted-foreground text-center uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-24 bg-background">
        <div className="container px-4 space-y-24">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Completed Projects</h2>
                <p className="text-muted-foreground mt-2">Our legacy built in steel and concrete.</p>
              </div>
              <Link href="/projects/completed">
                <Button variant="ghost" className="text-accent">View All</Button>
              </Link>
            </div>
            <ProjectCarousel category="completed" />
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">In Progress</h2>
                <p className="text-muted-foreground mt-2">Actively shaping the landscape.</p>
              </div>
              <Link href="/projects/in_progress">
                <Button variant="ghost" className="text-accent">View All</Button>
              </Link>
            </div>
            <ProjectCarousel category="in_progress" />
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Upcoming Projects</h2>
                <p className="text-muted-foreground mt-2">The future we are planning.</p>
              </div>
              <Link href="/projects/upcoming">
                <Button variant="ghost" className="text-accent">View All</Button>
              </Link>
            </div>
            <ProjectCarousel category="upcoming" />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Our Expertise</h2>
            <p className="text-primary-foreground/70">Comprehensive construction and engineering services tailored to scale.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {normalizedServices.slice(0, 3).map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-primary-foreground/20 bg-transparent text-white hover:bg-white hover:text-primary">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-accent text-accent-foreground text-center">
        <div className="container px-4 max-w-3xl space-y-8">
          <h2 className="text-4xl font-bold tracking-tight text-white">Ready to start your next project?</h2>
          <p className="text-xl text-white/80">Contact our team to discuss your engineering and construction needs.</p>
          <div className="pt-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="h-14 px-8 text-base">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {editingBlock && (
        <ContentEditor 
          blockKey={editingBlock} 
          open={!!editingBlock} 
          onOpenChange={(open) => !open && setEditingBlock(null)} 
        />
      )}
    </div>
  );
}