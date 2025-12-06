import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import {
  Leaf,
  Shapes,
  Sparkles,
  Shield,
  FileDown,
  Truck,
  ArrowRight,
  Star,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Eco-Friendly Options",
    description: "Choose from eco-friendly kraft or uncoated woodfree stickers.",
  },
  {
    icon: Shapes,
    title: "Custom Shapes & Sizes",
    description: "Circles, squares, ovals, bursts, decorative or jar seal stickers.",
  },
  {
    icon: Sparkles,
    title: "Finish it Your Way",
    description: "Gloss, matte, foil, holographic, transparent or kraft.",
  },
  {
    icon: Shield,
    title: "Stick with Confidence",
    description: "From normal to extra stronghold for refrigerated products.",
  },
  {
    icon: FileDown,
    title: "Free Dielines",
    description: "Instant download 24/7, no design delays.",
  },
  {
    icon: Truck,
    title: "Fast Turnaround",
    description: "Ready for delivery in 7-9 business days.",
  },
];

const materials = [
  { name: "Kraft Stickers", type: "Uncoated", color: "bg-amber-100" },
  { name: "Metallic Stickers", type: "PP", color: "bg-gray-200" },
  { name: "Mirrorkote Stickers", type: "Coated", color: "bg-white" },
  { name: "Transparent Stickers", type: "Clear PP", color: "bg-blue-50" },
  { name: "White PP Stickers", type: "PP", color: "bg-white" },
  { name: "Woodfree Stickers", type: "Uncoated", color: "bg-yellow-50" },
];

const shapes = [
  { name: "Round", price: "$20" },
  { name: "Square", price: "$20" },
  { name: "Rectangle", price: "$20" },
  { name: "Oval", price: "$20" },
  { name: "Heart", price: "$20" },
  { name: "Medal", price: "$25" },
  { name: "Decorative", price: "$26" },
  { name: "Jar Seal", price: "$26" },
];

const benefits = [
  {
    title: "No GST",
    description: "Transparent prices with no GST & no hidden costs.",
  },
  {
    title: "Easy Ordering",
    description: "Place your order in minutes with our streamlined checkout.",
  },
  {
    title: "Save More with Bulk",
    description: "The more you print, the more you save!",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative gradient-hero text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-white/80 text-sm font-medium uppercase tracking-wider mb-4">
              Custom Sticker Printing in Singapore
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Make Your Message{" "}
              <span className="underline decoration-4 decoration-secondary">STICK</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4">
              Elevate your Brand, Product & Packaging
            </p>
            <p className="text-white/70 mb-8 max-w-2xl">
              Whether you're building a brand, launching a campaign, labeling products, or adding a creative touch to packaging — our custom stickers and labels are designed to make a lasting impression.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/quote">
                <Button size="lg" variant="secondary" className="gap-2 text-foreground">
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="https://wa.me/6597603601" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20">
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-secondary/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-1/4 w-48 h-48 bg-accent/20 rounded-full blur-3xl"></div>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Tommy Print?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bring your creativity to life with stickers that go the extra mile – without going over budget!
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover the Right Material for Your Brand
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Not just one-size-fits-all — pick the finish and texture that tells your story.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {materials.map((material) => (
              <Card key={material.name} className={`${material.color} border-2 hover:border-primary transition-colors cursor-pointer`}>
                <CardContent className="p-4 text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{material.name}</h3>
                  <p className="text-xs text-muted-foreground">{material.type}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Shapes Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Personalised Stickers in Every Shape
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From round to square or custom shapes, TommyPrint delivers high-quality results for businesses, SOHOs, events and personal projects.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {shapes.map((shape) => (
              <Card key={shape.name} className="hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                    <Shapes className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-medium text-sm">{shape.name}</h3>
                  <p className="text-primary font-semibold text-sm">{shape.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/quote">
              <Button variant="outline" className="gap-2">
                Request Custom Quote
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Reliable Print, Made Simple
              </h2>
              <div className="space-y-6">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 lg:p-12">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
              <blockquote className="text-lg mb-4">
                "Tommy Print delivered exactly what we needed for our product launch. The quality was outstanding and the turnaround was faster than expected!"
              </blockquote>
              <p className="text-muted-foreground text-sm">— Happy Customer</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 gradient-hero text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Join thousands of satisfied customers who trust Tommy Print for their custom sticker needs. Get a free quote today!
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
