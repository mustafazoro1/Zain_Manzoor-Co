import { useState } from "react";
import { useGetContent, getGetContentQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Edit2 } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { ContentEditor } from "@/components/admin/ContentEditor";

export default function AboutPage() {
  const { isAdmin } = useAdmin();
  const [isEditing, setIsEditing] = useState(false);
  const { data: aboutData } = useGetContent("about", { query: { queryKey: getGetContentQueryKey("about") }});

  const content = aboutData?.data || {
    title: "About Zain Manzoor & Co",
    body: "Zain Manzoor & Co (ZMC) was founded with a vision to build infrastructure that matters. We bring decades of engineering excellence to every site we step on.\n\nOur team of highly qualified engineers, project managers, and skilled labor work cohesively to deliver projects on time and exceeding quality standards. Safety, integrity, and innovation are the cornerstones of our practice.",
    stats: [
      { value: "1998", label: "Year Established" },
      { value: "50+", label: "Major Projects" },
      { value: "0", label: "Lost Time Incidents" },
      { value: "500+", label: "Employees" }
    ]
  };

  const paragraphs = (content.body || "").split("\n").filter(Boolean);

  return (
    <div className="w-full flex flex-col pb-24">
      <div className="bg-primary pt-32 pb-24 px-4 text-center">
        <div className="container max-w-4xl">
          {isAdmin && (
            <Button size="sm" variant="secondary" onClick={() => setIsEditing(true)} className="mb-6 mx-auto">
              <Edit2 className="h-4 w-4 mr-2" /> Edit Content
            </Button>
          )}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            {content.title}
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>
      </div>

      <div className="container px-4 mt-16 max-w-5xl">
        <div className="grid md:grid-cols-[2fr_1fr] gap-16">
          <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
            {paragraphs.map((p: string, i: number) => (
              <p key={i} className="mb-6">{p}</p>
            ))}
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src="/seed/parked.jpg" alt="ZMC Machinery" className="w-full h-auto" />
            </div>
            
            <div className="bg-muted/30 p-8 rounded-2xl border border-border/50">
              <h3 className="font-bold text-xl mb-6">By the Numbers</h3>
              <div className="space-y-6">
                {Array.isArray(content.stats) && content.stats.map((stat: any, i: number) => (
                  <div key={i} className="border-l-2 border-accent pl-4">
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isEditing && (
        <ContentEditor 
          blockKey="about" 
          open={isEditing} 
          onOpenChange={setIsEditing} 
        />
      )}
    </div>
  );
}