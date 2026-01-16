import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="grain relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      
      {/* Decorative elements */}
      <div className="absolute left-0 top-1/4 h-px w-1/4 bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
      <div className="absolute right-0 bottom-1/4 h-px w-1/4 bg-gradient-to-l from-transparent via-foreground/20 to-transparent" />

      <div className="container relative z-10 mx-auto px-6 text-center lg:px-12">
        {/* Overline */}
        <div
          className={`mb-8 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          <span className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Cairo's Premier Destination
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="overflow-hidden">
          <span
            className={`block font-heading text-5xl font-semibold leading-[1.1] text-foreground transition-all duration-1000 sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
            }`}
            style={{ transitionDelay: '0.4s' }}
          >
            Eat. Chill.
          </span>
          <span
            className={`block font-heading text-5xl font-semibold italic leading-[1.1] text-foreground transition-all duration-1000 sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
            }`}
            style={{ transitionDelay: '0.6s' }}
          >
            Belong.
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className={`mx-auto mt-8 max-w-xl font-body text-base font-light leading-relaxed text-muted-foreground transition-all duration-1000 md:text-lg lg:mt-12 lg:max-w-2xl lg:text-xl ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.8s' }}
        >
          Exceptional food, unforgettable service, and a vibe that keeps you coming back.
        </p>

        {/* CTAs */}
        <div
          className={`mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:mt-16 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '1s', transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          <a href="#visit" className="btn-luxury-filled">
            <span>Visit Us Today</span>
          </a>
          <a href="#experience" className="btn-luxury">
            <span>Explore the Experience</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1.4s' }}
      >
        <a
          href="#experience"
          className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="font-body text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
