import { useInView } from '@/hooks/useInView';

const Lounge = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section
      id="lounge"
      ref={ref}
      className="section-luxury bg-background"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          {/* Content */}
          <div>
            <span
              className={`mb-4 block font-body text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              The Lounge
            </span>
            <h2
              className={`mb-8 font-heading text-4xl font-semibold text-foreground transition-all duration-700 md:text-5xl lg:text-6xl ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              Premium <span className="italic">Shisha</span>
              <br />
              Experience
            </h2>
            <p
              className={`mb-8 font-body text-lg leading-relaxed text-muted-foreground transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              Smooth, refined, and crafted to perfection. Our shisha lounge offers one of the finest experiences in the city — the perfect complement to our atmosphere.
            </p>

            {/* Features */}
            <div
              className={`space-y-4 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              {['Premium Flavors', 'Expert Preparation', 'Relaxing Ambiance'].map((feature) => (
                <div key={feature} className="flex items-center gap-4">
                  <div className="h-px w-8 bg-foreground/40" />
                  <span className="font-body text-sm uppercase tracking-[0.15em] text-foreground/80">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Quote */}
            <blockquote
              className={`mt-12 border-l border-foreground/20 pl-6 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              <p className="font-heading text-xl italic text-foreground/70">
                "Best shisha I've ever had. Period."
              </p>
              <cite className="mt-2 block font-body text-sm not-italic text-muted-foreground">
                — Loyal guest
              </cite>
            </blockquote>
          </div>

          {/* Visual Element */}
          <div
            className={`relative transition-all duration-1000 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-secondary to-muted">
              <div className="flex h-full flex-col items-center justify-center p-12 text-center">
                <span className="mb-4 font-heading text-8xl font-light text-foreground/10 lg:text-9xl">
                  ∞
                </span>
                <p className="font-body text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  Endless Relaxation
                </p>
              </div>
            </div>
            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 h-full w-full border border-foreground/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lounge;
