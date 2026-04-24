import { Link } from "wouter";
import logo from "@assets/Gemini_Generated_Image_a5dgaaa5dgaaa5dg_1776973084293.png";
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Instagram } from "lucide-react";
import { useGetContent, useListServices, getGetContentQueryKey } from "@workspace/api-client-react";
import { Service } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Footer() {
  const { data: services } = useListServices();
  const { data: contactData } = useGetContent("contact", { query: { queryKey: getGetContentQueryKey("contact") }});
  const { data: footerData } = useGetContent("footer", { query: { queryKey: getGetContentQueryKey("footer") }});

  const contact = contactData?.data || {
    email: "info@zmc.com.pk",
    phone: "+92 51 1234567",
    address: "123 Industrial Avenue,\nIslamabad, Pakistan",
  };

  const footer = footerData?.data || {};
  const tagline = footer.tagline || "Zain Manzoor & Co. builds the infrastructure of tomorrow. Specializing in high-end commercial construction, roads, bridges, dams, and heavy hauling across Pakistan.";
  const copyright = footer.copyright || `© ${new Date().getFullYear()} Zain Manzoor & Co. All rights reserved.`;
  const linkedinUrl = footer.linkedin || "";
  const facebookUrl = footer.facebook || "";
  const twitterUrl = footer.twitter || "";
  const instagramUrl = footer.instagram || "";

  const socials = [
    { url: linkedinUrl, Icon: Linkedin, label: "LinkedIn" },
    { url: facebookUrl, Icon: Facebook, label: "Facebook" },
    { url: twitterUrl, Icon: Twitter, label: "Twitter" },
    { url: instagramUrl, Icon: Instagram, label: "Instagram" },
  ].filter(s => s.url);

  const normalizedServices: Service[] = Array.isArray(services)
    ? services
    : Array.isArray((services as { data?: unknown })?.data)
      ? ((services as { data: Service[] }).data ?? [])
      : Array.isArray((services as { services?: unknown })?.services)
        ? ((services as { services: Service[] }).services ?? [])
        : Array.isArray((services as { items?: unknown })?.items)
          ? ((services as { items: Service[] }).items ?? [])
          : [];
  const topServices = normalizedServices.slice(0, 6);

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-foreground/10 py-16 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link href="/" className="inline-block hover:opacity-90 transition-opacity">
            <img src={logo} alt="ZMC Logo" className="h-16 w-auto bg-white rounded p-1" />
          </Link>
          <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
            {tagline}
          </p>
          {socials.length > 0 && (
            <div className="flex gap-4">
              {socials.map(({ url, Icon, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-10 w-10 rounded-full bg-primary-foreground/5 flex items-center justify-center text-primary-foreground/70 hover:bg-accent hover:text-white transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-bold text-lg mb-6 tracking-tight">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link href="/about"><span className="text-primary-foreground/70 hover:text-accent transition-colors cursor-pointer">About Us</span></Link></li>
            <li><Link href="/projects"><span className="text-primary-foreground/70 hover:text-accent transition-colors cursor-pointer">Our Projects</span></Link></li>
            <li><Link href="/services"><span className="text-primary-foreground/70 hover:text-accent transition-colors cursor-pointer">Services</span></Link></li>
            <li><Link href="/careers"><span className="text-primary-foreground/70 hover:text-accent transition-colors cursor-pointer">Careers</span></Link></li>
            <li><Link href="/contact"><span className="text-primary-foreground/70 hover:text-accent transition-colors cursor-pointer">Contact</span></Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-6 tracking-tight">Our Services</h3>
          <ul className="space-y-4">
            {topServices.length === 0 && (
              <li className="text-primary-foreground/50 text-sm italic">No services yet</li>
            )}
            {topServices.map(service => (
              <li key={service.id}>
                <Link href={`/services/${service.id}`}>
                  <span className="text-primary-foreground/70 hover:text-accent transition-colors cursor-pointer">{service.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-6 tracking-tight">Contact Us</h3>
          <ul className="space-y-4">
            {contact.address && (
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="whitespace-pre-line">{contact.address}</span>
              </li>
            )}
            {contact.phone && (
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a href={`tel:${contact.phone}`} className="hover:text-accent transition-colors">{contact.phone}</a>
              </li>
            )}
            {contact.email && (
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-accent transition-colors">{contact.email}</a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-primary-foreground/10 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
        <p>{copyright}</p>
        <p>Built with precision & excellence.</p>
      </div>
    </footer>
  );
}
