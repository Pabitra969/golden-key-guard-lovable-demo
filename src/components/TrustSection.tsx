import { Star } from "lucide-react";

const stats = [
  { value: "2M+", label: "Active Users" },
  { value: "$10B+", label: "Assets Secured" },
  { value: "99.99%", label: "Uptime" },
  { value: "0", label: "Security Breaches" },
];

const testimonials = [
  {
    quote: "Finally, a hardware wallet that takes security seriously without sacrificing user experience. The air-gapped signing is a game changer.",
    author: "Alex Chen",
    role: "Crypto Fund Manager",
    rating: 5,
  },
  {
    quote: "I've tried every hardware wallet on the market. SafeVault Pro is the only one I trust with my long-term holdings.",
    author: "Maria Santos",
    role: "Bitcoin Educator",
    rating: 5,
  },
  {
    quote: "The open-source firmware and security audits give me complete peace of mind. This is how crypto security should be.",
    author: "David Kim",
    role: "Security Researcher",
    rating: 5,
  },
];

const TrustSection = () => {
  return (
    <section id="security" className="py-24 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl lg:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Trusted by <span className="text-gradient">Experts</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              See what security professionals and crypto enthusiasts say about SafeVault.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.author}
                className="glass-card rounded-2xl p-6 lg:p-8 hover-lift"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-primary fill-primary"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
