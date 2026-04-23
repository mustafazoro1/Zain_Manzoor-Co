import { useState } from "react";
import { useGetContent, getGetContentQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Edit2, Mail, Phone, MapPin, MessageSquare, ExternalLink } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { ContentEditor } from "@/components/admin/ContentEditor";

export default function ContactPage() {
  const { isAdmin } = useAdmin();
  const [isEditing, setIsEditing] = useState(false);
  const { data: contactData } = useGetContent("contact", { query: { queryKey: getGetContentQueryKey("contact") }});

  const content = contactData?.data || {};
  const title = content.title || "Get in Touch";
  const intro = content.intro || "We're here to answer any questions you may have about our services, past projects, or potential partnerships.";
  const email = content.email || "info@zmc.com.pk";
  const phone = content.phone || "+92 51 1234567";
  const address = content.address || "123 Industrial Avenue,\nIslamabad, Pakistan";
  const mapEmbedUrl = content.mapEmbedUrl || "https://www.google.com/maps?q=Islamabad,Pakistan&output=embed";
  const mapsLink = content.mapsLink || "https://maps.app.goo.gl/XEooQ4yj7sF8FX2C9";

  return (
    <div className="w-full flex flex-col pb-24">
      <div className="bg-primary pt-32 pb-24 px-4 text-center">
        <div className="container max-w-4xl">
          {isAdmin && (
            <Button size="sm" variant="secondary" onClick={() => setIsEditing(true)} className="mb-6 mx-auto">
              <Edit2 className="h-4 w-4 mr-2" /> Edit Content
            </Button>
          )}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">{title}</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">{intro}</p>
        </div>
      </div>

      <div className="container px-4 mt-[-40px] max-w-5xl relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-card p-8 rounded-2xl border border-border/50 shadow-lg text-center flex flex-col items-center group hover:border-accent/50 transition-colors">
            <div className="h-14 w-14 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">Phone</h3>
            <a href={`tel:${phone}`} className="text-muted-foreground font-medium hover:text-accent transition-colors">{phone}</a>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border/50 shadow-lg text-center flex flex-col items-center group hover:border-accent/50 transition-colors">
            <div className="h-14 w-14 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">Email</h3>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground font-medium hover:text-accent transition-colors break-all"
            >{email}</a>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border/50 shadow-lg text-center flex flex-col items-center group hover:border-accent/50 transition-colors">
            <div className="h-14 w-14 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">Office</h3>
            <p className="text-muted-foreground font-medium whitespace-pre-wrap">{address}</p>
          </div>
        </div>
      </div>

      {/* Send Message CTA */}
      <div className="container px-4 mt-16 max-w-5xl">
        <div className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-2xl p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center shadow-xl">
          <div className="flex items-start gap-5">
            <div className="h-14 w-14 rounded-full bg-accent flex items-center justify-center text-white shrink-0">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">Send us a message</h3>
              <p className="text-primary-foreground/70 max-w-xl">
                Have a project in mind, a question about our work, or a partnership opportunity? Reach our team directly — we typically respond within one business day.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent text-white hover:bg-accent/90 w-full sm:w-auto md:w-full h-12">
                <Mail className="h-4 w-4 mr-2" /> Email Us
              </Button>
            </a>
            <a href={`tel:${phone}`}>
              <Button size="lg" variant="outline" className="w-full sm:w-auto md:w-full h-12 bg-transparent text-white border-white/30 hover:bg-white hover:text-primary">
                <Phone className="h-4 w-4 mr-2" /> Call Now
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="container px-4 mt-16 max-w-5xl">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Find Our Office</h2>
            <p className="text-muted-foreground mt-2">Visit us in person — we're happy to walk you through our work.</p>
          </div>
          {mapsLink && (
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hidden sm:block">
              <Button variant="outline" className="gap-2">
                Open in Google Maps <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          )}
        </div>
        <div className="rounded-2xl overflow-hidden border border-border/50 shadow-lg bg-muted">
          <iframe
            src={mapEmbedUrl}
            title="ZMC Office Location"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {isEditing && (
        <ContentEditor 
          blockKey="contact" 
          open={isEditing} 
          onOpenChange={setIsEditing} 
        />
      )}
    </div>
  );
}
