import { useInView } from '@/hooks/useInView';

const Menu = () => {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  const categories = [
    {
      title: 'Signature Dishes',
      description: 'Generous portions of fresh, flavorful cuisine crafted with passion.',
      items: ['Breakfast Classics', 'Premium Mains', 'Fresh Salads', 'Artisan Sandwiches'],
    },
    {
      title: 'Sweet Indulgence',
      description: 'Our legendary desserts, featuring the iconic pistachio cookie dough.',
      items: ['Cookie Dough Collection', 'Artisan Cakes', 'Belgian Waffles', 'Ice Cream Creations'],
    },
    {
      title: 'Crafted Drinks',
      description: 'From specialty coffees to signature mojitos and fresh juices.',
      items: ['Specialty Coffee', 'Signature Mojitos', 'Fresh Juices', 'Premium Teas'],
    },
  ];

  return (
    <section
      id="menu"
      ref={ref}
      className="section-luxury bg-secondary"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-20 text-center lg:mb-32">
          <span
            className={`mb-4 block font-body text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            The Menu
          </span>
          <h2
            className={`font-heading text-4xl font-semibold text-foreground transition-all duration-700 md:text-5xl lg:text-6xl ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Crafted to <span className="italic">Crave</span>
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-16 lg:grid-cols-3 lg:gap-8">
          {categories.map((category, index) => (
            <div
              key={category.title}
              className={`group text-center transition-all duration-700 lg:text-left ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${0.2 + index * 0.15}s` }}
            >
              <h3 className="mb-4 font-heading text-2xl font-medium text-foreground md:text-3xl">
                {category.title}
              </h3>
              <p className="mb-8 font-body text-base leading-relaxed text-muted-foreground">
                {category.description}
              </p>
              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="font-body text-sm uppercase tracking-[0.15em] text-foreground/60 transition-colors hover:text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Highlight */}
        <div
          className={`mt-24 flex flex-col items-center justify-center gap-6 text-center transition-all duration-700 lg:mt-32 ${
            isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <div className="h-px w-24 bg-foreground/20" />
          <p className="font-heading text-xl italic text-muted-foreground md:text-2xl">
            "The pistachio cookie dough changed my life."
          </p>
          <div className="h-px w-24 bg-foreground/20" />
        </div>
      </div>
    </section>
  );
};

export default Menu;
