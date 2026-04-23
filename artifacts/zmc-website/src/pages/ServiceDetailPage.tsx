import { useParams, Link } from "wouter";
import { useGetService, getGetServiceQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ServiceDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  const { data: service, isLoading, isError } = useGetService(id, {
    query: { enabled: !!id, queryKey: getGetServiceQueryKey(id) }
  });

  if (isLoading) {
    return (
      <div className="w-full min-h-[80vh] flex flex-col">
        <Skeleton className="h-[40vh] w-full rounded-none" />
        <div className="container max-w-4xl mt-12 px-4 space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    );
  }

  if (isError || !service) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-3xl font-bold mb-4">Service not found</h1>
        <Link href="/services"><Button>Back to Services</Button></Link>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col pb-24">
      {/* Hero Image Section */}
      <section className="relative w-full h-[40vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <img 
            src={service.image || "/seed/fleet.jpg"} 
            alt={service.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4 pb-12 max-w-5xl">
          <Link href="/services">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-6 -ml-3 backdrop-blur-sm">
              <ChevronLeft className="h-4 w-4 mr-1" /> Back to Services
            </Button>
          </Link>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl">
            {service.title}
          </h1>
          <p className="text-xl text-white/80 mt-4 max-w-2xl">
            {service.shortDescription}
          </p>
        </div>
      </section>

      <div className="container px-4 mt-16 max-w-5xl">
        <div className="grid md:grid-cols-[2fr_1fr] gap-16">
          {/* Main Content */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Service Overview</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {service.description}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {service.features && service.features.length > 0 && (
              <div className="bg-muted/30 p-8 rounded-2xl border border-border/50">
                <h3 className="font-bold text-xl mb-6">Key Features</h3>
                <ul className="space-y-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="bg-primary text-primary-foreground p-8 rounded-2xl text-center">
              <h3 className="font-bold text-xl mb-3">Need this service?</h3>
              <p className="text-primary-foreground/70 mb-6 text-sm">Contact our experts to discuss how we can help with your specific requirements.</p>
              <Link href="/contact"><Button variant="accent" className="w-full">Contact Us</Button></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}