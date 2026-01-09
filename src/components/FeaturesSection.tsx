import { Shield, Fingerprint, Cpu, Wifi, Eye, RefreshCw } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Military-Grade Security",
    description: "Bank-level encryption with CC EAL5+ certified secure element protects your private keys from all attack vectors.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Authentication",
    description: "Advanced fingerprint sensor ensures only you can access your digital assets, adding an extra layer of protection.",
  },
  {
    icon: Cpu,
    title: "Open Source Firmware",
    description: "Fully auditable code lets security researchers verify there are no backdoors or vulnerabilities.",
  },
  {
    icon: Wifi,
    title: "Air-Gapped Transactions",
    description: "Sign transactions offline via QR codes. Your private keys never touch an internet-connected device.",
  },
  {
    icon: Eye,
    title: "Privacy First",
    description: "No account registration required. Your identity and holdings remain completely private.",
  },
  {
    icon: RefreshCw,
    title: "Easy Recovery",
    description: "Industry-standard recovery phrase lets you restore access to your funds on any compatible wallet.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Security Without <span className="text-gradient">Compromise</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every feature is designed with one goal: keeping your crypto safe 
            while giving you complete control over your digital assets.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass-card rounded-2xl p-6 lg:p-8 hover-lift cursor-default"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
