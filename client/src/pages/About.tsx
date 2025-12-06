import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Award, Clock, Heart, Leaf, Target, Users } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "We never compromise on quality. Every print is inspected to ensure it meets our high standards.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "We understand deadlines matter. Most orders are ready within 7-9 business days.",
  },
  {
    icon: Heart,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We work closely with you to bring your vision to life.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "We offer sustainable printing options to help reduce environmental impact.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "State-of-the-art printing technology ensures crisp, accurate results every time.",
  },
  {
    icon: Users,
    title: "Local Support",
    description: "Based in Singapore, we provide personalized service and quick communication.",
  },
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "5000+", label: "Happy Customers" },
  { value: "50000+", label: "Projects Completed" },
  { value: "24hrs", label: "Quote Response" },
];

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-16 lg:py-20">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Tommy Print</h1>
            <p className="text-white/80 text-lg">
              Singapore's trusted partner for custom sticker printing and labeling solutions since 2012.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Tommy Print was founded with a simple mission: to make high-quality custom printing accessible to businesses of all sizes in Singapore. What started as a small operation has grown into a trusted name in the printing industry.
                </p>
                <p>
                  Over the years, we've helped thousands of businesses, from startups to established brands, create stunning stickers, labels, and printed materials that help them stand out in the market.
                </p>
                <p>
                  Our commitment to quality, fast turnaround, and exceptional customer service has made us the go-to choice for custom printing in Singapore. We take pride in being part of our customers' success stories.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 lg:p-12">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do at Tommy Print.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <Card key={value.title}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Tommy Print?</h2>
            <div className="space-y-4 text-muted-foreground text-left">
              <p>
                <strong className="text-foreground">No GST, No Hidden Costs:</strong> We believe in transparent pricing. What you see is what you pay, with no surprise charges at checkout.
              </p>
              <p>
                <strong className="text-foreground">Easy Online Ordering:</strong> Our streamlined process makes it simple to place orders, upload designs, and track your projects.
              </p>
              <p>
                <strong className="text-foreground">Bulk Savings:</strong> The more you print, the more you save. We offer competitive rates for bulk orders without compromising on quality.
              </p>
              <p>
                <strong className="text-foreground">Free Dielines:</strong> Download dielines instantly, 24/7. No waiting, no design delays.
              </p>
              <p>
                <strong className="text-foreground">Expert Support:</strong> Our team is always ready to help you choose the right materials, finishes, and specifications for your project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 gradient-hero text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Ready to bring your printing project to life? Get in touch with us today for a free consultation and quote.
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
