import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  MessageCircle,
  Send,
  Shield,
  Headphones,
  FileText,
  Users
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support",
      subtitle: "24/7 Customer Helpline",
      contact: "+1-800-SECURE",
      description: "Call us anytime for immediate assistance with your insurance needs.",
      color: "insurance-health"
    },
    {
      icon: Mail,
      title: "Email Support",
      subtitle: "Quick Response Team",
      contact: "support@securelife.com",
      description: "Send us your queries and we'll respond within 2 hours during business hours.",
      color: "insurance-life"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      subtitle: "Instant Help",
      contact: "Chat Now",
      description: "Get real-time assistance from our customer service representatives.",
      color: "insurance-vehicle"
    },
    {
      icon: MapPin,
      title: "Visit Our Office",
      subtitle: "Meet Us in Person",
      contact: "123 Insurance Plaza, NY 10001",
      description: "Visit our main office for personalized consultation and support.",
      color: "insurance-home"
    }
  ];

  const departments = [
    {
      title: "New Policies",
      icon: Shield,
      phone: "+1-800-NEW-POL",
      email: "newbusiness@securelife.com",
      hours: "Mon-Sat: 9 AM - 7 PM"
    },
    {
      title: "Claims Support",
      icon: FileText,
      phone: "+1-800-CLAIMS",
      email: "claims@securelife.com",
      hours: "24/7 Available"
    },
    {
      title: "Customer Service",
      icon: Headphones,
      phone: "+1-800-SUPPORT",
      email: "support@securelife.com",
      hours: "24/7 Available"
    },
    {
      title: "Corporate Sales",
      icon: Users,
      phone: "+1-800-CORP-INS",
      email: "corporate@securelife.com",
      hours: "Mon-Fri: 9 AM - 6 PM"
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully! 📧",
        description: "We've received your message and will respond within 2 hours.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        category: "",
        message: ""
      });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover">
        <div className="container text-center text-white">
          <Badge className="mb-4 bg-white/20 text-white border-white/20">
            📞 Get in Touch
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            We're Here to Help
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Have questions about insurance? Need help with your policy? Our expert team is ready to assist you 24/7.
          </p>
        </div>
      </section>

      {/* Quick Contact Methods */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <Badge className="mb-4">Contact Options</Badge>
            <h2 className="text-3xl font-bold mb-4">Choose Your Preferred Way to Reach Us</h2>
            <p className="text-muted-foreground">Multiple ways to get the help you need, when you need it.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-6">
                  <method.icon className={`h-12 w-12 text-${method.color} mx-auto mb-4`} />
                  <h3 className="font-semibold text-lg mb-1">{method.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{method.subtitle}</p>
                  <p className="font-medium text-primary mb-3">{method.contact}</p>
                  <p className="text-xs text-muted-foreground">{method.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Select value={formData.category} onValueChange={(value) => handleSelectChange("category", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new-policy">New Policy Inquiry</SelectItem>
                            <SelectItem value="existing-policy">Existing Policy Support</SelectItem>
                            <SelectItem value="claims">Claims Related</SelectItem>
                            <SelectItem value="billing">Billing & Payments</SelectItem>
                            <SelectItem value="complaint">Complaint</SelectItem>
                            <SelectItem value="feedback">Feedback</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Brief description of your inquiry"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please provide details about your inquiry..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Department Contacts */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">Department Contacts</h2>
                <p className="text-muted-foreground mb-6">
                  Reach out directly to the right department for faster assistance.
                </p>
              </div>

              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <dept.icon className="h-8 w-8 text-primary mt-1" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{dept.title}</h3>
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">{dept.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <span>{dept.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span>{dept.hours}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Information */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Visit Us</Badge>
              <h2 className="text-3xl font-bold mb-6">Our Main Office</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      SecureLife Insurance Building<br />
                      123 Insurance Plaza, Suite 100<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Office Hours</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: Closed (Emergency support available)</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Emergency Contact</h3>
                    <p className="text-muted-foreground">
                      24/7 Emergency Claims: +1-800-EMERGENCY<br />
                      Available for urgent claims and policy emergencies
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Card className="p-8 bg-secondary/30">
                <div className="text-center space-y-4">
                  <MapPin className="h-16 w-16 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">Need Directions?</h3>
                  <p className="text-muted-foreground">
                    Our office is conveniently located in the heart of the financial district, 
                    easily accessible by public transportation.
                  </p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full">
                      Get Directions
                    </Button>
                    <Button variant="outline" className="w-full">
                      Schedule Appointment
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-16 bg-secondary/30">
        <div className="container text-center">
          <h2 className="text-2xl font-bold mb-4">Looking for Quick Answers?</h2>
          <p className="text-muted-foreground mb-8">
            Check our frequently asked questions or browse our help center for instant solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg">
              Browse FAQ
            </Button>
            <Button variant="outline" size="lg">
              Help Center
            </Button>
            <Button size="lg">
              Download Mobile App
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;