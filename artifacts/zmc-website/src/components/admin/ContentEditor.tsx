import { useEffect, useState } from "react";
import { useGetContent, useUpsertContent, getGetContentQueryKey } from "@workspace/api-client-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { UploadField } from "./UploadField";

interface ContentEditorProps {
  blockKey: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContentEditor({ blockKey, open, onOpenChange }: ContentEditorProps) {
  const { data: content, isLoading } = useGetContent(blockKey, {
    query: { enabled: open, queryKey: getGetContentQueryKey(blockKey) }
  });
  
  const upsertContent = useUpsertContent();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    if (content?.data) {
      setFormData(content.data);
    } else {
      // Set some defaults based on key
      if (blockKey === "about") {
        setFormData({ title: "", body: "", stats: [] });
      } else {
        setFormData({});
      }
    }
  }, [content, open, blockKey]);

  const handleChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleStatChange = (index: number, field: string, value: string) => {
    const newStats = [...(formData.stats || [])];
    if (!newStats[index]) newStats[index] = { label: "", value: "" };
    newStats[index][field] = value;
    handleChange("stats", newStats);
  };

  const addStat = () => {
    const newStats = [...(formData.stats || []), { label: "", value: "" }];
    handleChange("stats", newStats);
  };

  const removeStat = (index: number) => {
    const newStats = [...(formData.stats || [])];
    newStats.splice(index, 1);
    handleChange("stats", newStats);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    upsertContent.mutate({ key: blockKey, data: { data: formData } }, {
      onSuccess: () => {
        toast.success("Content updated successfully");
        queryClient.invalidateQueries({ queryKey: getGetContentQueryKey(blockKey) });
        onOpenChange(false);
      },
      onError: () => toast.error("Failed to update content")
    });
  };

  const renderFields = () => {
    if (isLoading) {
      return <div className="flex justify-center p-8"><Loader2 className="animate-spin h-8 w-8 text-accent" /></div>;
    }

    switch (blockKey) {
      case "hero":
        return (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={formData.title || ""} onChange={e => handleChange("title", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label>Subtitle</Label>
              <Input value={formData.subtitle || ""} onChange={e => handleChange("subtitle", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={formData.description || ""} onChange={e => handleChange("description", e.target.value)} rows={3} />
            </div>
            <div className="space-y-2">
              <Label>CTA Label</Label>
              <Input value={formData.ctaLabel || ""} onChange={e => handleChange("ctaLabel", e.target.value)} />
            </div>
            <UploadField
              label="Background Image"
              value={formData.backgroundImage || ""}
              onChange={v => handleChange("backgroundImage", v)}
            />
          </>
        );
      
      case "about":
        return (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={formData.title || ""} onChange={e => handleChange("title", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label>Body (New lines create paragraphs)</Label>
              <Textarea value={formData.body || ""} onChange={e => handleChange("body", e.target.value)} rows={6} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Stats</Label>
                <Button type="button" variant="outline" size="sm" onClick={addStat}>
                  <Plus className="h-4 w-4 mr-2" /> Add Stat
                </Button>
              </div>
              <div className="space-y-3 mt-2">
                {(formData.stats || []).map((stat: any, i: number) => (
                  <div key={i} className="flex gap-2 items-center">
                    <Input placeholder="Value (e.g. 50+)" value={stat.value || ""} onChange={e => handleStatChange(i, "value", e.target.value)} className="w-1/3" />
                    <Input placeholder="Label (e.g. Projects Completed)" value={stat.label || ""} onChange={e => handleStatChange(i, "label", e.target.value)} className="flex-1" />
                    <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeStat(i)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case "careers":
        return (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={formData.title || ""} onChange={e => handleChange("title", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label>Intro</Label>
              <Textarea value={formData.intro || ""} onChange={e => handleChange("intro", e.target.value)} rows={4} />
            </div>
            <div className="space-y-2">
              <Label>Application Email</Label>
              <Input type="email" value={formData.applicationEmail || ""} onChange={e => handleChange("applicationEmail", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>CTA Label</Label>
              <Input value={formData.ctaLabel || ""} onChange={e => handleChange("ctaLabel", e.target.value)} />
            </div>
          </>
        );

      case "contact":
        return (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={formData.title || ""} onChange={e => handleChange("title", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label>Intro</Label>
              <Textarea value={formData.intro || ""} onChange={e => handleChange("intro", e.target.value)} rows={3} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" value={formData.email || ""} onChange={e => handleChange("email", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input value={formData.phone || ""} onChange={e => handleChange("phone", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea value={formData.address || ""} onChange={e => handleChange("address", e.target.value)} rows={2} />
            </div>
            <div className="space-y-2">
              <Label>Google Maps Embed URL</Label>
              <Input
                value={formData.mapEmbedUrl || ""}
                onChange={e => handleChange("mapEmbedUrl", e.target.value)}
                placeholder="https://www.google.com/maps?q=Islamabad,Pakistan&output=embed"
              />
              <p className="text-xs text-muted-foreground">
                Paste a Google Maps embed URL. Tip: open Google Maps → Share → Embed a map → copy the <code>src</code> URL.
                Short links (maps.app.goo.gl) won't display in the iframe.
              </p>
            </div>
            <div className="space-y-2">
              <Label>Google Maps Share Link</Label>
              <Input
                value={formData.mapsLink || ""}
                onChange={e => handleChange("mapsLink", e.target.value)}
                placeholder="https://maps.app.goo.gl/..."
              />
              <p className="text-xs text-muted-foreground">Used for the "Open in Google Maps" button.</p>
            </div>
          </>
        );

      case "footer":
        return (
          <>
            <div className="space-y-2">
              <Label>Tagline</Label>
              <Textarea value={formData.tagline || ""} onChange={e => handleChange("tagline", e.target.value)} rows={3} />
            </div>
            <div className="space-y-2">
              <Label>Copyright Text</Label>
              <Input value={formData.copyright || ""} onChange={e => handleChange("copyright", e.target.value)} />
            </div>
            <div className="pt-4 border-t">
              <Label className="text-base font-semibold">Social Media Links</Label>
              <p className="text-xs text-muted-foreground mb-3">Leave a field empty to hide that icon.</p>
            </div>
            <div className="space-y-2">
              <Label>LinkedIn URL</Label>
              <Input value={formData.linkedin || ""} onChange={e => handleChange("linkedin", e.target.value)} placeholder="https://linkedin.com/company/..." />
            </div>
            <div className="space-y-2">
              <Label>Facebook URL</Label>
              <Input value={formData.facebook || ""} onChange={e => handleChange("facebook", e.target.value)} placeholder="https://facebook.com/..." />
            </div>
            <div className="space-y-2">
              <Label>Twitter / X URL</Label>
              <Input value={formData.twitter || ""} onChange={e => handleChange("twitter", e.target.value)} placeholder="https://twitter.com/..." />
            </div>
            <div className="space-y-2">
              <Label>Instagram URL</Label>
              <Input value={formData.instagram || ""} onChange={e => handleChange("instagram", e.target.value)} placeholder="https://instagram.com/..." />
            </div>
          </>
        );

      default:
        return <p>Editor for {blockKey} not implemented.</p>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="capitalize">Edit {blockKey} Content</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {renderFields()}
          
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={upsertContent.isPending || isLoading}>
              {upsertContent.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}