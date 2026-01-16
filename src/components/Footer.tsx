import { Instagram, Facebook, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-foreground/10 bg-background py-16 lg:py-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-heading text-3xl font-bold text-foreground">
              BOULEVARD
            </h3>
            <p className="max-w-sm font-body text-sm leading-relaxed text-muted-foreground">
              Cairo's premier destination for exceptional food, premium shisha, and hospitality that feels like home.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 font-body text-xs uppercase tracking-[0.2em] text-foreground">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 font-body text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <MapPin size={16} />
                  Cairo, Egypt
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 font-body text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone size={16} />
                  +20 XXX XXX XXXX
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-6 font-body text-xs uppercase tracking-[0.2em] text-foreground">
              Follow Us
            </h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center border border-foreground/20 text-muted-foreground transition-all hover:border-foreground hover:text-foreground"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center border border-foreground/20 text-muted-foreground transition-all hover:border-foreground hover:text-foreground"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-foreground/10 pt-8 md:flex-row">
          <p className="font-body text-xs text-muted-foreground">
            © {currentYear} Boulevard. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted-foreground">
            Crafted with passion in Cairo
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
