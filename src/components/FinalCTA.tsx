import { useInView } from '@/hooks/useInView';

const FinalCTA = () => {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <section
      id="visit"
      ref={ref}
      className="relative overflow-hidden bg-background py-32 lg:py-48"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-heading text-[20vw] font-bold text-foreground/[0.02]">
          BOULEVARD
        </span>
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center lg:px-12">
        {/* Decorative line */}
        <div
          className={`mx-auto mb-12 h-px w-24 bg-foreground/30 transition-all duration-1000 ${
            isInView ? 'w-24 opacity-100' : 'w-0 opacity-0'
          }`}
        />

        {/* Headline */}
        <h2
          className={`font-heading text-5xl font-semibold text-foreground transition-all duration-700 md:text-6xl lg:text-7xl xl:text-8xl ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          Your Table
          <br />
          <span className="italic">Is Waiting.</span>
        </h2>

        {/* Subtext */}
        <p
          className={`mx-auto mt-8 max-w-md font-body text-lg text-muted-foreground transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.4s' }}
        >
          Once you come, you always come back.
        </p>

        {/* CTA Button */}
        <div
          className={`mt-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <a href="#" className="btn-luxury-filled inline-block">
            <span>Visit Boulevard</span>
          </a>
        </div>

        {/* Decorative line */}
        <div
          className={`mx-auto mt-12 h-px w-24 bg-foreground/30 transition-all duration-1000 ${
            isInView ? 'w-24 opacity-100' : 'w-0 opacity-0'
          }`}
          style={{ transitionDelay: '0.8s' }}
        />
      </div>
    </section>
  );
};

export default FinalCTA;
