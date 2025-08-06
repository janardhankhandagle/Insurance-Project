import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { 
  Heart, 
  Shield, 
  Car, 
  Home, 
  CheckCircle, 
  Star,
  Filter,
  Calculator,
  Phone,
  Download
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import healthImage from "@/assets/health-insurance.jpg";
import lifeImage from "@/assets/life-insurance.jpg";
import vehicleImage from "@/assets/vehicle-insurance.jpg";
import homeImage from "@/assets/home-insurance.jpg";

const InsurancePlansPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") || "health";
  
  const [selectedType, setSelectedType] = useState(initialType);
  const [filters, setFilters] = useState({
    ageRange: [25],
    budgetRange: [100],
    coverage: "basic"
  });

  const insuranceData = {
    health: {
      title: "Health Insurance Plans",
      description: "Comprehensive medical coverage for you and your family",
      icon: Heart,
      image: healthImage,
      color: "insurance-health",
      plans: [
        {
          name: "Basic Health",
          price: 99,
          duration: "month",
          coverage: "₹5 Lakhs",
          features: [
            "Hospitalization Coverage",
            "Pre & Post Hospitalization",
            "Day Care Procedures",
            "Annual Health Check-up",
            "Ambulance Charges"
          ],
          popular: false
        },
        {
          name: "Family Health Plus",
          price: 199,
          duration: "month",
          coverage: "₹10 Lakhs",
          features: [
            "Family Floater Coverage",
            "Maternity Benefits",
            "Dental & Eye Care",
            "Alternative Treatments",
            "Critical Illness Cover",
            "No Claim Bonus"
          ],
          popular: true
        },
        {
          name: "Premium Health",
          price: 299,
          duration: "month",
          coverage: "₹25 Lakhs",
          features: [
            "Worldwide Coverage",
            "Unlimited Doctor Consultations",
            "Home Healthcare",
            "Mental Health Coverage",
            "Second Medical Opinion",
            "Concierge Services"
          ],
          popular: false
        }
      ]
    },
    life: {
      title: "Life Insurance Plans",
      description: "Secure your family's financial future",
      icon: Shield,
      image: lifeImage,
      color: "insurance-life",
      plans: [
        {
          name: "Term Life Basic",
          price: 25,
          duration: "month",
          coverage: "₹50 Lakhs",
          features: [
            "Pure Term Coverage",
            "Accidental Death Benefit",
            "Waiver of Premium",
            "Tax Benefits u/s 80C",
            "Online Policy Management"
          ],
          popular: false
        },
        {
          name: "Life Secure Plus",
          price: 75,
          duration: "month",
          coverage: "₹1 Crore",
          features: [
            "Term + Investment",
            "Maturity Benefit",
            "Partial Withdrawal",
            "Loan Against Policy",
            "Flexible Premium Payment",
            "Guaranteed Returns"
          ],
          popular: true
        },
        {
          name: "Wealth Builder",
          price: 150,
          duration: "month",
          coverage: "₹2 Crores",
          features: [
            "High Sum Assured",
            "Market-Linked Returns",
            "Fund Switching Options",
            "Top-up Facility",
            "Estate Planning Benefits",
            "Legacy Protection"
          ],
          popular: false
        }
      ]
    },
    vehicle: {
      title: "Vehicle Insurance Plans",
      description: "Complete protection for your automobile",
      icon: Car,
      image: vehicleImage,
      color: "insurance-vehicle",
      plans: [
        {
          name: "Third Party",
          price: 75,
          duration: "year",
          coverage: "Legal Liability",
          features: [
            "Third Party Liability",
            "Legal Cover",
            "Personal Accident",
            "24/7 Helpline",
            "Instant Policy Issuance"
          ],
          popular: false
        },
        {
          name: "Comprehensive",
          price: 150,
          duration: "year",
          coverage: "Own Damage + TP",
          features: [
            "Own Damage Coverage",
            "Third Party Liability",
            "Theft Protection",
            "Natural Calamities",
            "Zero Depreciation",
            "Roadside Assistance"
          ],
          popular: true
        },
        {
          name: "Super Comprehensive",
          price: 250,
          duration: "year",
          coverage: "Complete Protection",
          features: [
            "Bumper to Bumper Cover",
            "Engine Protection",
            "Return to Invoice",
            "Emergency Transport",
            "Key Replacement",
            "Tyre & Rim Protection"
          ],
          popular: false
        }
      ]
    },
    home: {
      title: "Home Insurance Plans",
      description: "Protect your home and personal belongings",
      icon: Home,
      image: homeImage,
      color: "insurance-home",
      plans: [
        {
          name: "Basic Home",
          price: 150,
          duration: "year",
          coverage: "₹25 Lakhs",
          features: [
            "Structure Coverage",
            "Contents Protection",
            "Fire & Lightning",
            "Burglary Protection",
            "Public Liability"
          ],
          popular: false
        },
        {
          name: "Home Plus",
          price: 250,
          duration: "year",
          coverage: "₹50 Lakhs",
          features: [
            "Comprehensive Structure",
            "High-Value Contents",
            "Natural Disasters",
            "Electronic Equipment",
            "Temporary Accommodation",
            "Identity Theft"
          ],
          popular: true
        },
        {
          name: "Premium Home",
          price: 400,
          duration: "year",
          coverage: "₹1 Crore",
          features: [
            "Luxury Home Coverage",
            "Valuable Collections",
            "Home Office Equipment",
            "Renovation Coverage",
            "Domestic Helper Insurance",
            "Concierge Services"
          ],
          popular: false
        }
      ]
    }
  };

  const currentPlans = insuranceData[selectedType as keyof typeof insuranceData];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover">
        <div className="container text-center text-white">
          <Badge className="mb-4 bg-white/20 text-white border-white/20">
            🛡️ Comprehensive Insurance Plans
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Find the Perfect Insurance Plan
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Compare and choose from our wide range of insurance plans designed to protect what matters most to you.
          </p>
        </div>
      </section>

      {/* Filters & Plans Section */}
      <section className="py-16">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-80">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filter Plans
                  </CardTitle>
                  <CardDescription>
                    Customize your search to find the best plan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Age Range</Label>
                    <Slider
                      value={filters.ageRange}
                      onValueChange={(value) => setFilters(prev => ({ ...prev, ageRange: value }))}
                      max={70}
                      min={18}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>18</span>
                      <span>{filters.ageRange[0]} years</span>
                      <span>70</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Monthly Budget</Label>
                    <Slider
                      value={filters.budgetRange}
                      onValueChange={(value) => setFilters(prev => ({ ...prev, budgetRange: value }))}
                      max={500}
                      min={25}
                      step={25}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>₹25</span>
                      <span>₹{filters.budgetRange[0]}</span>
                      <span>₹500+</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Coverage Type</Label>
                    <Select value={filters.coverage} onValueChange={(value) => setFilters(prev => ({ ...prev, coverage: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic Coverage</SelectItem>
                        <SelectItem value="comprehensive">Comprehensive</SelectItem>
                        <SelectItem value="premium">Premium</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full" onClick={() => navigate("/quote")}>
                    <Calculator className="mr-2 h-4 w-4" />
                    Get Custom Quote
                  </Button>

                  <div className="text-center p-4 bg-secondary/50 rounded-lg">
                    <Phone className="h-8 w-8 mx-auto text-primary mb-2" />
                    <p className="text-sm font-medium">Need Help?</p>
                    <p className="text-sm text-muted-foreground">Call: +1-800-SECURE</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Plans Content */}
            <div className="flex-1">
              <Tabs value={selectedType} onValueChange={setSelectedType} className="space-y-8">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="health" className="flex items-center gap-2">
                    <Heart className="h-4 w-4" />
                    <span className="hidden sm:inline">Health</span>
                  </TabsTrigger>
                  <TabsTrigger value="life" className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    <span className="hidden sm:inline">Life</span>
                  </TabsTrigger>
                  <TabsTrigger value="vehicle" className="flex items-center gap-2">
                    <Car className="h-4 w-4" />
                    <span className="hidden sm:inline">Vehicle</span>
                  </TabsTrigger>
                  <TabsTrigger value="home" className="flex items-center gap-2">
                    <Home className="h-4 w-4" />
                    <span className="hidden sm:inline">Home</span>
                  </TabsTrigger>
                </TabsList>

                {Object.entries(insuranceData).map(([type, data]) => (
                  <TabsContent key={type} value={type} className="space-y-8">
                    {/* Category Header */}
                    <div className="flex items-center gap-6 p-6 bg-secondary/30 rounded-lg">
                      <img 
                        src={data.image} 
                        alt={data.title}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div>
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                          <data.icon className={`h-6 w-6 text-${data.color}`} />
                          {data.title}
                        </h2>
                        <p className="text-muted-foreground mt-2">{data.description}</p>
                      </div>
                    </div>

                    {/* Plans Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {data.plans.map((plan, index) => (
                        <Card 
                          key={index} 
                          className={`relative hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                            plan.popular ? 'ring-2 ring-primary' : ''
                          }`}
                        >
                          {plan.popular && (
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                              <Badge className="bg-primary text-white">
                                ⭐ Most Popular
                              </Badge>
                            </div>
                          )}
                          
                          <CardHeader className="text-center">
                            <CardTitle className="text-xl">{plan.name}</CardTitle>
                            <div className="space-y-2">
                              <div className="text-3xl font-bold text-primary">
                                ₹{plan.price}
                                <span className="text-sm font-normal text-muted-foreground">
                                  /{plan.duration}
                                </span>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                Coverage: {plan.coverage}
                              </Badge>
                            </div>
                          </CardHeader>
                          
                          <CardContent className="space-y-4">
                            <ul className="space-y-2">
                              {plan.features.map((feature, featureIndex) => (
                                <li key={featureIndex} className="flex items-center text-sm">
                                  <CheckCircle className="h-4 w-4 text-success mr-2 flex-shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                            
                            <div className="space-y-2 pt-4">
                              <Button className="w-full" onClick={() => navigate("/quote")}>
                                Get Quote
                              </Button>
                              <Button variant="outline" className="w-full" size="sm">
                                <Download className="mr-2 h-4 w-4" />
                                Download Brochure
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Features Comparison */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Why Choose Our {data.title}?</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="text-center">
                            <Star className="h-12 w-12 mx-auto text-primary mb-4" />
                            <h3 className="font-semibold mb-2">Best-in-Class Coverage</h3>
                            <p className="text-sm text-muted-foreground">
                              Comprehensive protection with industry-leading coverage options.
                            </p>
                          </div>
                          <div className="text-center">
                            <CheckCircle className="h-12 w-12 mx-auto text-success mb-4" />
                            <h3 className="font-semibold mb-2">Quick Claims</h3>
                            <p className="text-sm text-muted-foreground">
                              Fast and hassle-free claim processing with 24/7 support.
                            </p>
                          </div>
                          <div className="text-center">
                            <Shield className="h-12 w-12 mx-auto text-primary mb-4" />
                            <h3 className="font-semibold mb-2">Trusted Provider</h3>
                            <p className="text-sm text-muted-foreground">
                              15+ years of experience serving thousands of satisfied customers.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Protected?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust SecureLife for their insurance needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate("/quote")}>
              <Calculator className="mr-2 h-5 w-5" />
              Get Instant Quote
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/contact")}>
              <Phone className="mr-2 h-5 w-5" />
              Speak to Advisor
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsurancePlansPage;