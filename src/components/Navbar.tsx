import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Experience', href: '#experience' },
    { label: 'Menu', href: '#menu' },
    { label: 'Lounge', href: '#lounge' },
    { label: 'Reviews', href: '#reviews' },
  ];

  return (
    <>
      <nav
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-700 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6 lg:px-12">
          {/* Logo */}
          <a
            href="#"
            className="font-heading text-2xl font-bold tracking-wide text-foreground md:text-3xl"
          >
            BOULEVARD
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-12 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative font-body text-sm uppercase tracking-[0.15em] text-foreground/80 transition-colors hover:text-foreground"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="#visit"
            className="btn-luxury hidden lg:block"
          >
            <span>Reserve</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative z-50 p-2 text-foreground lg:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-background transition-all duration-700 lg:hidden ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="font-heading text-4xl font-light text-foreground transition-opacity hover:opacity-60"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#visit"
            onClick={() => setIsMenuOpen(false)}
            className="btn-luxury mt-8"
          >
            <span>Reserve Now</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
