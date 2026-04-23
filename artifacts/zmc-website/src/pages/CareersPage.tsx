import { useState } from "react";
import { useGetContent, getGetContentQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Edit2, Mail } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { ContentEditor } from "@/components/admin/ContentEditor";

export default function CareersPage() {
  const { isAdmin } = useAdmin();
  const [isEditing, setIsEditing] = useState(false);
  const { data: careersData } = useGetContent("careers", { query: { queryKey: getGetContentQueryKey("careers") }});

  const content = careersData?.data || {
    title: "Build Your Career With Us",
    intro: "At ZMC, we are always looking for talented engineers, project managers, and skilled professionals who are passionate about building the future. Join a team that values hard work, safety, and innovation.",
    applicationEmail: "careers@zmc.com.pk",
    ctaLabel: "Submit Your Resume"
  };

  const introParagraphs = (content.intro || "").split("\n").filter(Boolean);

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

      <div className="container px-4 mt-16 max-w-4xl">
        <div className="bg-card border border-border/50 rounded-2xl p-8 md:p-12 shadow-sm text-center space-y-8">
          <div className="prose prose-lg dark:prose-invert mx-auto text-muted-foreground leading-relaxed">
            {introParagraphs.map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-border/50">
            <h3 className="text-2xl font-bold mb-6">Ready to apply?</h3>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(content.applicationEmail || "")}&su=${encodeURIComponent("Job Application — ZMC")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent text-white hover:bg-accent/90 h-14 px-8 text-base">
                <Mail className="mr-2 h-5 w-5" /> {content.ctaLabel}
              </Button>
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Send your resume to{" "}
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(content.applicationEmail || "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-accent transition-colors"
              >{content.applicationEmail}</a>
            </p>
          </div>
        </div>
      </div>

      {isEditing && (
        <ContentEditor 
          blockKey="careers" 
          open={isEditing} 
          onOpenChange={setIsEditing} 
        />
      )}
    </div>
  );
}