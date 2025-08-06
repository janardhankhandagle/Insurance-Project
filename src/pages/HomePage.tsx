import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Heart, 
  Car, 
  Home, 
  Star, 
  CheckCircle, 
  Users, 
  Award,
  Clock,
  ArrowRight,
  Calculator,
  Phone
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-insurance.jpg";
import healthImage from "@/assets/health-insurance.jpg";
import lifeImage from "@/assets/life-insurance.jpg";
import vehicleImage from "@/assets/vehicle-insurance.jpg";
import homeImage from "@/assets/home-insurance.jpg";

const HomePage = () => {
  const navigate = useNavigate();

  const insuranceTypes = [
    {
      title: "Health Insurance",
      description: "Comprehensive medical coverage for you and your family",
      icon: Heart,
      image: healthImage,
      color: "insurance-health",
      features: ["Hospital Bills Coverage", "Preventive Care", "Emergency Services", "Prescription Drugs"],
      startingPrice: "$99/month"
    },
    {
      title: "Life Insurance",
      description: "Secure your family's financial future",
      icon: Shield,
      image: lifeImage,
      color: "insurance-life",
      features: ["Term & Whole Life", "Death Benefit", "Cash Value", "Flexible Premiums"],
      startingPrice: "$25/month"
    },
    {
      title: "Vehicle Insurance",
      description: "Complete protection for your automobile",
      icon: Car,
      image: vehicleImage,
      color: "insurance-vehicle",
      features: ["Collision Coverage", "Liability Protection", "Comprehensive Coverage", "Roadside Assistance"],
      startingPrice: "$75/month"
    },
    {
      title: "Home Insurance",
      description: "Protect your home and personal belongings",
      icon: Home,
      image: homeImage,
      color: "insurance-home",
      features: ["Property Damage", "Personal Property", "Liability Coverage", "Additional Living Expenses"],
      startingPrice: "$150/month"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      comment: "SecureLife helped me get the perfect health insurance plan. The process was smooth and the support team was amazing!",
      plan: "Family Health Plan"
    },
    {
      name: "Michael Chen",
      rating: 5,
      comment: "After my car accident, SecureLife processed my claim quickly. No hassles, just excellent service.",
      plan: "Comprehensive Auto"
    },
    {
      name: "Emily Davis",
      rating: 5,
      comment: "Their life insurance gave me peace of mind knowing my family is protected. Highly recommended!",
      plan: "Term Life Insurance"
    }
  ];

  const stats = [
    { label: "Happy Customers", value: "10,000+", icon: Users },
    { label: "Claims Processed", value: "$50M+", icon: CheckCircle },
    { label: "Years of Experience", value: "15+", icon: Award },
    { label: "Response Time", value: "< 24hrs", icon: Clock }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})` }}
      >
        <div className="container text-center text-white">
          <Badge className="mb-4 bg-primary/20 text-white border-white/20">
            🛡️ Trusted by 10,000+ Families
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Insurance that actually <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              cares for you ❤️
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
            Protect your family, your car, your health – All in one place with comprehensive coverage you can trust.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary-hover text-white shadow-lg"
              onClick={() => navigate("/quote")}
            >
              <Calculator className="mr-2 h-5 w-5" />
              Get Free Quote
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              onClick={() => navigate("/plans")}
            >
              View Plans
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-12 w-12 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Plans Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Insurance Plans</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Complete Protection for Every Aspect of Your Life
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our comprehensive insurance plans designed to give you peace of mind and financial security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {insuranceTypes.map((insurance, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={insurance.image} 
                    alt={insurance.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90">
                      {insurance.startingPrice}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <insurance.icon className={`h-6 w-6 text-${insurance.color}`} />
                    <CardTitle className="text-xl">{insurance.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm">
                    {insurance.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {insurance.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-success mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" onClick={() => navigate("/plans")}>
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="mb-4">Customer Reviews</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Real stories from real customers who trust SecureLife.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <Badge variant="outline" className="w-fit">{testimonial.plan}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover">
        <div className="container text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Protect Your Future?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get personalized insurance quotes in minutes. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => navigate("/quote")}
            >
              <Calculator className="mr-2 h-5 w-5" />
              Calculate Premium
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <Phone className="mr-2 h-5 w-5" />
              Talk to Advisor
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;