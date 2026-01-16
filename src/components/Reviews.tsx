import { useInView } from '@/hooks/useInView';
import { Star } from 'lucide-react';

const Reviews = () => {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  const reviews = [
    {
      quote: "The service here is unmatched. Ahmed remembered my order from a year ago.",
      author: "Nour M.",
      rating: 5,
      highlight: "Service",
    },
    {
      quote: "Best shisha in Cairo, hands down. The atmosphere is always perfect.",
      author: "Karim A.",
      rating: 5,
      highlight: "Shisha",
    },
    {
      quote: "Feels like home. We've been coming every weekend for 3 years now.",
      author: "Layla & Omar",
      rating: 5,
      highlight: "Loyalty",
    },
    {
      quote: "The pistachio cookie dough is legendary. Worth the trip alone.",
      author: "Dina S.",
      rating: 5,
      highlight: "Desserts",
    },
    {
      quote: "Consistent quality every single time. That's rare.",
      author: "Youssef H.",
      rating: 5,
      highlight: "Quality",
    },
    {
      quote: "The managers actually care. They check on you, they remember you.",
      author: "Mariam K.",
      rating: 5,
      highlight: "Care",
    },
  ];

  return (
    <section
      id="reviews"
      ref={ref}
      className="section-luxury bg-secondary"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center lg:mb-24">
          <span
            className={`mb-4 block font-body text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            What They Say
          </span>
          <h2
            className={`font-heading text-4xl font-semibold text-foreground transition-all duration-700 md:text-5xl lg:text-6xl ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Words From Our <span className="italic">Family</span>
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.author}
              className={`group border border-foreground/10 bg-background p-8 transition-all duration-500 hover:border-foreground/30 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${0.15 + index * 0.1}s` }}
            >
              {/* Rating */}
              <div className="mb-6 flex items-center gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-foreground text-foreground"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mb-6 font-heading text-lg font-light leading-relaxed text-foreground">
                "{review.quote}"
              </blockquote>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <cite className="font-body text-sm not-italic text-muted-foreground">
                  — {review.author}
                </cite>
                <span className="font-body text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                  {review.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className={`mt-20 grid grid-cols-3 gap-8 border-t border-foreground/10 pt-16 text-center lg:mt-24 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '0.8s', transition: 'opacity 0.7s' }}
        >
          {[
            { value: '5.0', label: 'Average Rating' },
            { value: '3+', label: 'Years of Trust' },
            { value: '∞', label: 'Return Visits' },
          ].map((stat) => (
            <div key={stat.label}>
              <span className="block font-heading text-4xl font-light text-foreground md:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
