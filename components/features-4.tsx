import {
  Cpu,
  Fingerprint,
  Pencil,
  Settings2,
  Sparkles,
  Zap,
} from "lucide-react";

export default function Features() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center md:space-y-12">
          <h2 className="text-balance text-4xl font-medium lg:text-5xl">
            Built on a foundation of reliability and innovation for modern point
            of sale.
          </h2>
          <p>
            Our platform is designed to empower businesses with the tools they
            need to succeed in a rapidly changing retail environment. From
            advanced analytics to seamless integrations, we provide everything
            you need to optimize your operations and enhance customer
            experiences.
          </p>
        </div>

        <div className="relative mx-auto grid max-w-4xl divide-x divide-y border *:p-12 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Zap className="size-4" />
              <h3 className="text-sm font-medium">Fast</h3>
            </div>
            <p className="text-sm">
              It supports an entire helping businesses innovate quickly and
              efficiently.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Cpu className="size-4" />
              <h3 className="text-sm font-medium">Powerful</h3>
            </div>
            <p className="text-sm">
              Advanced processing capabilities handle high-volume transactions,
              complex inventory management, and real-time analytics with ease.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Fingerprint className="size-4" />

              <h3 className="text-sm font-medium">Security</h3>
            </div>
            <p className="text-sm">
              It supports helps businesses innovate with confidence, knowing
              their data is protected by robust security measures.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Pencil className="size-4" />

              <h3 className="text-sm font-medium">Customization</h3>
            </div>
            <p className="text-sm">
              Tailor your POS system to match your business needs with
              customizable workflows, branded interfaces, and flexible
              configuration options that adapt to any retail environment.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Settings2 className="size-4" />

              <h3 className="text-sm font-medium">Control</h3>
            </div>
            <p className="text-sm">
              Take full control of your business operations with comprehensive
              management tools, user permissions, inventory tracking, and
              detailed reporting that puts you in command of every aspect of
              your POS system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
