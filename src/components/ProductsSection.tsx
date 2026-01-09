import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const products = [
  {
    name: "SafeVault One",
    price: "$69",
    description: "Perfect for beginners entering the crypto space",
    features: [
      "Supports 1,000+ cryptocurrencies",
      "2.4\" color touchscreen",
      "USB-C connectivity",
      "Secure Element chip",
      "Basic firmware updates",
    ],
    popular: false,
  },
  {
    name: "SafeVault Pro",
    price: "$149",
    description: "For serious holders who demand the best security",
    features: [
      "Everything in SafeVault One",
      "3.5\" HD touchscreen",
      "Bluetooth & NFC connectivity",
      "Fingerprint scanner",
      "Air-gapped QR signing",
      "Premium metal casing",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "SafeVault Elite",
    price: "$249",
    description: "Enterprise-grade for institutions & high-net-worth",
    features: [
      "Everything in SafeVault Pro",
      "Multi-signature support",
      "Shamir backup scheme",
      "Tamper-evident packaging",
      "Hardware attestation",
      "24/7 priority support",
      "Extended 5-year warranty",
    ],
    popular: false,
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Choose Your <span className="text-gradient">SafeVault</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From beginners to institutions, we have the perfect hardware wallet 
            to secure your digital future.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <div
              key={product.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover-lift ${
                product.popular
                  ? "gradient-border bg-card glow-subtle"
                  : "glass-card"
              }`}
            >
              {/* Popular Badge */}
              {product.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Product Info */}
              <div className="text-center mb-8">
                <h3 className="font-display text-2xl font-bold mb-2">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-display text-4xl font-bold text-foreground">
                    {product.price}
                  </span>
                  <span className="text-muted-foreground">USD</span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                variant={product.popular ? "hero" : "hero-outline"}
                className="w-full"
                size="lg"
              >
                Order Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
