import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Sparkles, FileText, Package, Bookmark, Calendar, Tag } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Custom Stickers",
    description: "High-quality custom stickers in any shape, size, and finish. Perfect for branding, packaging, and promotions.",
    features: ["Multiple shapes available", "Eco-friendly options", "Custom die-cut shapes", "Bulk discounts"],
    startingPrice: "$20",
  },
  {
    icon: Tag,
    title: "Labels",
    description: "Professional labels for products, packaging, and organization. Available in various materials and adhesives.",
    features: ["Product labels", "Jar & bottle labels", "Shipping labels", "Waterproof options"],
    startingPrice: "$25",
  },
  {
    icon: FileText,
    title: "Business Cards",
    description: "Make a lasting impression with premium business cards. Multiple finishes and paper stocks available.",
    features: ["Standard & custom sizes", "Matte & gloss finishes", "Spot UV available", "Fast turnaround"],
    startingPrice: "$30",
  },
  {
    icon: Package,
    title: "Pouches",
    description: "Custom printed pouches for packaging your products. Food-safe options available.",
    features: ["Multiple sizes", "Food-grade materials", "Custom printing", "Resealable options"],
    startingPrice: "$50",
  },
  {
    icon: Bookmark,
    title: "Stationery",
    description: "Custom stationery for your business or personal use. Letterheads, envelopes, and more.",
    features: ["Letterheads", "Envelopes", "Notepads", "Folders"],
    startingPrice: "$40",
  },
  {
    icon: Calendar,
    title: "Event Materials",
    description: "Everything you need for your event. Banners, flyers, name tags, and promotional materials.",
    features: ["Banners & posters", "Flyers & brochures", "Name tags", "Promotional items"],
    startingPrice: "$35",
  },
];

const materials = [
  {
    name: "Kraft",
    description: "Eco-friendly uncoated paper with a natural, rustic look.",
    bestFor: "Organic products, artisanal brands",
  },
  {
    name: "Metallic PP",
    description: "Shiny metallic finish that catches the eye.",
    bestFor: "Premium products, luxury brands",
  },
  {
    name: "Mirrorkote",
    description: "High-gloss coated paper for vibrant colors.",
    bestFor: "Food packaging, promotional stickers",
  },
  {
    name: "Transparent PP",
    description: "Clear material for a no-label look.",
    bestFor: "Beverages, cosmetics, glass containers",
  },
  {
    name: "White PP",
    description: "Durable polypropylene with excellent print quality.",
    bestFor: "Outdoor use, waterproof applications",
  },
  {
    name: "Woodfree",
    description: "Uncoated paper with a matte, natural feel.",
    bestFor: "Eco-conscious brands, handmade products",
  },
];

export default function Services() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-16 lg:py-20">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-white/80 text-lg">
              From custom stickers to business cards, we offer a wide range of printing services to help your brand stand out.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <span className="text-sm text-muted-foreground">Starting from</span>
                      <p className="text-xl font-bold text-primary">{service.startingPrice}</p>
                    </div>
                    <Link href="/quote">
                      <Button size="sm" variant="outline" className="gap-1">
                        Get Quote
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Materials & Finishes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our wide selection of materials to find the perfect match for your brand and application.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <Card key={material.name}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{material.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{material.description}</p>
                  <p className="text-sm">
                    <span className="font-medium">Best for:</span>{" "}
                    <span className="text-muted-foreground">{material.bestFor}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Getting your custom prints is easy. Follow these simple steps to get started.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Request Quote", description: "Tell us about your project and requirements." },
              { step: "2", title: "Get Quotation", description: "Receive a detailed quote within 24 hours." },
              { step: "3", title: "Approve Design", description: "Review and approve your design proof." },
              { step: "4", title: "Receive Order", description: "Get your prints delivered in 7-9 business days." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{item.step}</span>
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 gradient-hero text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Contact us today for a free quote on your custom printing project.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote">
              <Button size="lg" variant="secondary" className="gap-2 text-foreground">
                Get Free Quote
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
