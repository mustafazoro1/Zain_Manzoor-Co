import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ProjectCategory, Project } from "@workspace/api-client-react/src/generated/api.schemas";
import { useListProjects, getListProjectsQueryKey } from "@workspace/api-client-react";
import { ProjectCard } from "./ProjectCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface ProjectCarouselProps {
  category: ProjectCategory;
  onEdit?: (project: any) => void;
}

export function ProjectCarousel({ category, onEdit }: ProjectCarouselProps) {
  const { data: projects, isLoading } = useListProjects(
    { category }, 
    { query: { queryKey: getListProjectsQueryKey({ category }) } }
  );
  const normalizedProjects: Project[] = Array.isArray(projects)
    ? projects
    : Array.isArray((projects as { data?: unknown })?.data)
      ? ((projects as { data: Project[] }).data ?? [])
      : Array.isArray((projects as { projects?: unknown })?.projects)
        ? ((projects as { projects: Project[] }).projects ?? [])
        : Array.isArray((projects as { items?: unknown })?.items)
          ? ((projects as { items: Project[] }).items ?? [])
          : [];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true, skipSnaps: false },
    [Autoplay({ delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true })]
  );

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  if (isLoading) {
    return (
      <div className="flex gap-4 overflow-hidden py-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex-none w-full sm:w-1/2 md:w-1/3 lg:w-1/4 min-w-0">
            <Skeleton className="h-96 w-full rounded-xl" />
          </div>
        ))}
      </div>
    );
  }

  if (normalizedProjects.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground border border-dashed rounded-xl bg-muted/20">
        <p>No projects found in this category.</p>
      </div>
    );
  }

  return (
    <div className="relative group/carousel">
      <div className="overflow-hidden py-4 -mx-4 px-4" ref={emblaRef}>
        <div className="flex flex-row gap-4 sm:gap-6 touch-pan-y" style={{ backfaceVisibility: "hidden" }}>
          {normalizedProjects.map((project) => (
            <div 
              key={project.id} 
              className="flex-none w-full sm:w-1/2 md:w-1/3 lg:w-1/4 min-w-0 transform-gpu"
            >
              <ProjectCard project={project} onEdit={onEdit} />
            </div>
          ))}
        </div>
      </div>

      {normalizedProjects.length > 1 && (
        <>
          <div className="hidden sm:block absolute top-1/2 -left-4 -translate-y-1/2 z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity">
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-full shadow-md bg-background/90 backdrop-blur-sm border-border"
              onClick={scrollPrev}
              disabled={!prevBtnEnabled}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="hidden sm:block absolute top-1/2 -right-4 -translate-y-1/2 z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity">
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-full shadow-md bg-background/90 backdrop-blur-sm border-border"
              onClick={scrollNext}
              disabled={!nextBtnEnabled}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}