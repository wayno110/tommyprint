import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { CheckCircle, Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const productTypes = [
  "Custom Stickers",
  "Business Cards",
  "Labels",
  "Pouches",
  "Stationery",
  "Event Materials",
  "Other",
];

const stickerShapes = [
  "Round",
  "Square",
  "Rectangle",
  "Oval",
  "Heart",
  "Medal",
  "Decorative",
  "Jar Seal",
  "Bottle Neck",
  "Custom Shape",
];

const stickerMaterials = [
  "Kraft (Uncoated)",
  "Metallic PP",
  "Mirrorkote (Coated)",
  "Transparent (Clear PP)",
  "White PP",
  "Woodfree (Uncoated)",
];

const stickerFinishes = [
  "Gloss",
  "Matte",
  "Foil",
  "Holographic",
  "No Finish",
];

const budgetRanges = [
  "Under $50",
  "$50 - $100",
  "$100 - $250",
  "$250 - $500",
  "$500 - $1000",
  "Over $1000",
  "Not Sure",
];

const deadlineOptions = [
  "ASAP (Rush Order)",
  "Within 1 week",
  "Within 2 weeks",
  "Within 1 month",
  "Flexible",
];

export default function Quote() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    productType: "",
    quantity: "",
    stickerShape: "",
    stickerMaterial: "",
    stickerFinish: "",
    sizeWidth: "",
    sizeHeight: "",
    description: "",
    deadline: "",
    budget: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.quotation.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Quote request submitted successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit quote request. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate({
      ...formData,
      quantity: parseInt(formData.quantity) || 1,
      sizeWidth: formData.sizeWidth ? parseInt(formData.sizeWidth) : undefined,
      sizeHeight: formData.sizeHeight ? parseInt(formData.sizeHeight) : undefined,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  if (submitted) {
    return (
      <div className="flex flex-col">
        <section className="gradient-hero text-white py-16 lg:py-20">
          <div className="container">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Quote Request Submitted!</h1>
            </div>
          </div>
        </section>
        <section className="py-16 lg:py-24">
          <div className="container max-w-2xl">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
                <p className="text-muted-foreground mb-6">
                  We've received your quote request and will get back to you within 24 hours with a detailed quotation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={() => setSubmitted(false)}>
                    Submit Another Request
                  </Button>
                  <a href="https://wa.me/6597603601" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2 w-full sm:w-auto">
                      <MessageCircle className="w-4 h-4" />
                      Chat on WhatsApp
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-16 lg:py-20">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get a Free Quote</h1>
            <p className="text-white/80 text-lg">
              Tell us about your project and we'll provide a detailed quotation within 24 hours. No obligation, no hidden costs.
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16 lg:py-24">
        <div className="container max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Request a Quote</CardTitle>
              <CardDescription>
                Fill out the form below with as much detail as possible for an accurate quote.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact Information */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Contact Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        placeholder="+65 XXXX XXXX"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        name="company"
                        placeholder="Company name (optional)"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                {/* Product Details */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Product Details</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="productType">Product Type *</Label>
                      <Select
                        value={formData.productType}
                        onValueChange={(value) => handleSelectChange("productType", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select product type" />
                        </SelectTrigger>
                        <SelectContent>
                          {productTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity *</Label>
                      <Input
                        id="quantity"
                        name="quantity"
                        type="number"
                        min="1"
                        placeholder="e.g., 100"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Sticker Specifications */}
                {(formData.productType === "Custom Stickers" || formData.productType === "Labels") && (
                  <div>
                    <h3 className="font-semibold text-lg mb-4">Sticker Specifications</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="stickerShape">Shape</Label>
                        <Select
                          value={formData.stickerShape}
                          onValueChange={(value) => handleSelectChange("stickerShape", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select shape" />
                          </SelectTrigger>
                          <SelectContent>
                            {stickerShapes.map((shape) => (
                              <SelectItem key={shape} value={shape}>
                                {shape}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="stickerMaterial">Material</Label>
                        <Select
                          value={formData.stickerMaterial}
                          onValueChange={(value) => handleSelectChange("stickerMaterial", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select material" />
                          </SelectTrigger>
                          <SelectContent>
                            {stickerMaterials.map((material) => (
                              <SelectItem key={material} value={material}>
                                {material}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="stickerFinish">Finish</Label>
                        <Select
                          value={formData.stickerFinish}
                          onValueChange={(value) => handleSelectChange("stickerFinish", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select finish" />
                          </SelectTrigger>
                          <SelectContent>
                            {stickerFinishes.map((finish) => (
                              <SelectItem key={finish} value={finish}>
                                {finish}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sizeWidth">Width (mm)</Label>
                        <Input
                          id="sizeWidth"
                          name="sizeWidth"
                          type="number"
                          min="1"
                          placeholder="e.g., 50"
                          value={formData.sizeWidth}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sizeHeight">Height (mm)</Label>
                        <Input
                          id="sizeHeight"
                          name="sizeHeight"
                          type="number"
                          min="1"
                          placeholder="e.g., 50"
                          value={formData.sizeHeight}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Project Details */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Project Details</h3>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label htmlFor="deadline">Deadline</Label>
                      <Select
                        value={formData.deadline}
                        onValueChange={(value) => handleSelectChange("deadline", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          {deadlineOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget Range</Label>
                      <Select
                        value={formData.budget}
                        onValueChange={(value) => handleSelectChange("budget", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRanges.map((range) => (
                            <SelectItem key={range} value={range}>
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Project Description</Label>
                    <Textarea
                      id="description"
                      name="description"
                      placeholder="Tell us more about your project, design requirements, or any special requests..."
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    type="submit" 
                    size="lg"
                    disabled={submitMutation.isPending || !formData.productType}
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Quote Request"
                    )}
                  </Button>
                  <a href="https://wa.me/6597603601" target="_blank" rel="noopener noreferrer">
                    <Button type="button" variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
                      <MessageCircle className="w-4 h-4" />
                      Prefer WhatsApp?
                    </Button>
                  </a>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
