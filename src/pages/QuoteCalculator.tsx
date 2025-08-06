import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { 
  Calculator, 
  Heart, 
  Shield, 
  Car, 
  Home, 
  ArrowRight,
  CheckCircle,
  Star,
  Download,
  Phone
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const QuoteCalculator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedInsurance, setSelectedInsurance] = useState("");
  const [quoteData, setQuoteData] = useState({
    // Personal Details
    age: [30],
    gender: "",
    occupation: "",
    income: [500000],
    
    // Health Insurance
    familyMembers: [2],
    existingConditions: false,
    
    // Life Insurance
    lifeGoal: "",
    dependents: [2],
    
    // Vehicle Insurance
    vehicleType: "",
    vehicleAge: [2],
    vehicleValue: [800000],
    
    // Home Insurance
    homeType: "",
    homeValue: [5000000],
    homeAge: [5],
    
    // Coverage preferences
    coverageAmount: [1000000],
    deductible: [10000],
    
    // Contact
    name: "",
    email: "",
    phone: ""
  });

  const [calculatedQuotes, setCalculatedQuotes] = useState<any[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);

  const insuranceTypes = [
    {
      id: "health",
      title: "Health Insurance",
      icon: Heart,
      description: "Medical coverage for you and your family",
      color: "insurance-health"
    },
    {
      id: "life",
      title: "Life Insurance",
      icon: Shield,
      description: "Financial security for your loved ones",
      color: "insurance-life"
    },
    {
      id: "vehicle",
      title: "Vehicle Insurance",
      icon: Car,
      description: "Protection for your car or bike",
      color: "insurance-vehicle"
    },
    {
      id: "home",
      title: "Home Insurance",
      icon: Home,
      description: "Coverage for your home and belongings",
      color: "insurance-home"
    }
  ];

  const updateQuoteData = (key: string, value: any) => {
    setQuoteData(prev => ({ ...prev, [key]: value }));
  };

  const calculateQuotes = () => {
    setIsCalculating(true);
    
    // Simulate quote calculation
    setTimeout(() => {
      const basePrice = selectedInsurance === "health" ? 150 : 
                       selectedInsurance === "life" ? 75 :
                       selectedInsurance === "vehicle" ? 200 : 250;
      
      const ageMultiplier = quoteData.age[0] > 40 ? 1.3 : quoteData.age[0] > 30 ? 1.1 : 1.0;
      const coverageMultiplier = quoteData.coverageAmount[0] / 1000000;
      
      const quotes = [
        {
          planName: "Basic Plan",
          monthlyPremium: Math.round(basePrice * ageMultiplier * 0.8),
          yearlyPremium: Math.round(basePrice * ageMultiplier * 0.8 * 12 * 0.9),
          coverage: `₹${(quoteData.coverageAmount[0] * 0.5 / 100000).toFixed(0)} Lakhs`,
          features: ["Basic Coverage", "24/7 Support", "Easy Claims"],
          recommended: false
        },
        {
          planName: "Standard Plan",
          monthlyPremium: Math.round(basePrice * ageMultiplier * coverageMultiplier),
          yearlyPremium: Math.round(basePrice * ageMultiplier * coverageMultiplier * 12 * 0.9),
          coverage: `₹${(quoteData.coverageAmount[0] / 100000).toFixed(0)} Lakhs`,
          features: ["Comprehensive Coverage", "No Waiting Period", "Cashless Network", "Annual Health Check"],
          recommended: true
        },
        {
          planName: "Premium Plan",
          monthlyPremium: Math.round(basePrice * ageMultiplier * coverageMultiplier * 1.5),
          yearlyPremium: Math.round(basePrice * ageMultiplier * coverageMultiplier * 1.5 * 12 * 0.9),
          coverage: `₹${(quoteData.coverageAmount[0] * 1.5 / 100000).toFixed(0)} Lakhs`,
          features: ["Premium Coverage", "Global Treatment", "Concierge Services", "Zero Deductible", "Wellness Benefits"],
          recommended: false
        }
      ];
      
      setCalculatedQuotes(quotes);
      setIsCalculating(false);
      setCurrentStep(4);
    }, 2000);
  };

  const handleBuyNow = (plan: any) => {
    toast({
      title: "Plan Selected! 🎉",
      description: `${plan.planName} has been added to your cart. Redirecting to checkout...`,
    });
    
    setTimeout(() => {
      navigate("/register");
    }, 1500);
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-hover">
        <div className="container text-center text-white">
          <Badge className="mb-4 bg-white/20 text-white border-white/20">
            <Calculator className="mr-2 h-4 w-4" />
            Free Quote Calculator
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get Your Insurance Quote
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Answer a few simple questions and get personalized insurance quotes in minutes.
          </p>
        </div>
      </section>

      <div className="container py-12">
        {/* Progress Indicator */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span>Step {currentStep} of 4</span>
            <span>{Math.round((currentStep / 4) * 100)}% Complete</span>
          </div>
          <Progress value={(currentStep / 4) * 100} className="h-3" />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Step 1: Insurance Type Selection */}
          {currentStep === 1 && (
            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">What type of insurance do you need?</CardTitle>
                <CardDescription>Select the type of insurance you want to get quotes for</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {insuranceTypes.map((type) => (
                    <Card 
                      key={type.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedInsurance === type.id ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => setSelectedInsurance(type.id)}
                    >
                      <CardContent className="p-6 text-center">
                        <type.icon className={`h-12 w-12 mx-auto mb-4 text-${type.color}`} />
                        <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
                        <p className="text-muted-foreground text-sm">{type.description}</p>
                        {selectedInsurance === type.id && (
                          <CheckCircle className="h-6 w-6 text-primary mx-auto mt-4" />
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="flex justify-end mt-8">
                  <Button 
                    onClick={nextStep} 
                    disabled={!selectedInsurance}
                    size="lg"
                  >
                    Continue
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Personal Information */}
          {currentStep === 2 && (
            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Personal Information</CardTitle>
                <CardDescription>Tell us about yourself to get accurate quotes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Age</Label>
                    <Slider
                      value={quoteData.age}
                      onValueChange={(value) => updateQuoteData("age", value)}
                      max={70}
                      min={18}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>18</span>
                      <span className="font-medium">{quoteData.age[0]} years</span>
                      <span>70</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <Select value={quoteData.gender} onValueChange={(value) => updateQuoteData("gender", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Occupation</Label>
                    <Select value={quoteData.occupation} onValueChange={(value) => updateQuoteData("occupation", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select occupation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="salaried">Salaried Employee</SelectItem>
                        <SelectItem value="business">Business Owner</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="retired">Retired</SelectItem>
                        <SelectItem value="homemaker">Homemaker</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Annual Income</Label>
                    <Slider
                      value={quoteData.income}
                      onValueChange={(value) => updateQuoteData("income", value)}
                      max={5000000}
                      min={100000}
                      step={50000}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>₹1L</span>
                      <span className="font-medium">₹{(quoteData.income[0] / 100000).toFixed(1)}L</span>
                      <span>₹50L+</span>
                    </div>
                  </div>
                </div>

                {/* Insurance-specific fields */}
                {selectedInsurance === "health" && (
                  <div className="space-y-4 border-t pt-6">
                    <h3 className="font-semibold">Health Insurance Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Number of Family Members</Label>
                        <Slider
                          value={quoteData.familyMembers}
                          onValueChange={(value) => updateQuoteData("familyMembers", value)}
                          max={6}
                          min={1}
                          step={1}
                          className="w-full"
                        />
                        <div className="text-center">
                          <span className="font-medium">{quoteData.familyMembers[0]} members</span>
                        </div>
                      </div>
                      <div className="space-y-2 flex items-center">
                        <Checkbox
                          id="existingConditions"
                          checked={quoteData.existingConditions}
                          onCheckedChange={(checked) => updateQuoteData("existingConditions", checked)}
                        />
                        <Label htmlFor="existingConditions" className="ml-2">
                          I have pre-existing medical conditions
                        </Label>
                      </div>
                    </div>
                  </div>
                )}

                {selectedInsurance === "life" && (
                  <div className="space-y-4 border-t pt-6">
                    <h3 className="font-semibold">Life Insurance Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Primary Goal</Label>
                        <Select value={quoteData.lifeGoal} onValueChange={(value) => updateQuoteData("lifeGoal", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select primary goal" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="family-protection">Family Protection</SelectItem>
                            <SelectItem value="loan-protection">Loan Protection</SelectItem>
                            <SelectItem value="wealth-creation">Wealth Creation</SelectItem>
                            <SelectItem value="retirement-planning">Retirement Planning</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Number of Dependents</Label>
                        <Slider
                          value={quoteData.dependents}
                          onValueChange={(value) => updateQuoteData("dependents", value)}
                          max={6}
                          min={0}
                          step={1}
                          className="w-full"
                        />
                        <div className="text-center">
                          <span className="font-medium">{quoteData.dependents[0]} dependents</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <Button variant="outline" onClick={prevStep}>Previous</Button>
                  <Button onClick={nextStep}>Continue</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Coverage Details */}
          {currentStep === 3 && (
            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Coverage Preferences</CardTitle>
                <CardDescription>Customize your coverage amount and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Desired Coverage Amount</Label>
                    <Slider
                      value={quoteData.coverageAmount}
                      onValueChange={(value) => updateQuoteData("coverageAmount", value)}
                      max={10000000}
                      min={100000}
                      step={100000}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>₹1L</span>
                      <span className="font-medium">₹{(quoteData.coverageAmount[0] / 100000).toFixed(0)} Lakhs</span>
                      <span>₹1Cr</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Deductible (Amount you pay before insurance kicks in)</Label>
                    <Slider
                      value={quoteData.deductible}
                      onValueChange={(value) => updateQuoteData("deductible", value)}
                      max={50000}
                      min={0}
                      step={5000}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>₹0</span>
                      <span className="font-medium">₹{quoteData.deductible[0].toLocaleString()}</span>
                      <span>₹50,000</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Higher deductible = Lower premium
                    </p>
                  </div>
                </div>

                <div className="border-t pt-6 space-y-4">
                  <h3 className="font-semibold">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={quoteData.name}
                        onChange={(e) => updateQuoteData("name", e.target.value)}
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={quoteData.email}
                        onChange={(e) => updateQuoteData("email", e.target.value)}
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={quoteData.phone}
                        onChange={(e) => updateQuoteData("phone", e.target.value)}
                        placeholder="Enter your phone"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={prevStep}>Previous</Button>
                  <Button 
                    onClick={calculateQuotes}
                    disabled={!quoteData.name || !quoteData.email || !quoteData.phone}
                  >
                    Calculate Quotes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Quote Results */}
          {currentStep === 4 && (
            <div className="space-y-8">
              {isCalculating ? (
                <Card className="shadow-lg">
                  <CardContent className="p-12 text-center">
                    <Calculator className="h-16 w-16 mx-auto text-primary mb-6 animate-pulse" />
                    <h2 className="text-2xl font-bold mb-4">Calculating Your Quotes...</h2>
                    <p className="text-muted-foreground mb-6">
                      We're analyzing your information to find the best insurance plans for you.
                    </p>
                    <Progress value={65} className="w-full max-w-md mx-auto" />
                  </CardContent>
                </Card>
              ) : (
                <>
                  <div className="text-center">
                    <Badge className="mb-4">🎉 Your Personalized Quotes</Badge>
                    <h2 className="text-3xl font-bold mb-4">
                      Great! We found {calculatedQuotes.length} plans for you
                    </h2>
                    <p className="text-muted-foreground">
                      Compare plans and choose the one that best fits your needs and budget.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {calculatedQuotes.map((quote, index) => (
                      <Card 
                        key={index} 
                        className={`relative hover:shadow-lg transition-all ${
                          quote.recommended ? 'ring-2 ring-primary scale-105' : ''
                        }`}
                      >
                        {quote.recommended && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <Badge className="bg-primary text-white">
                              <Star className="mr-1 h-3 w-3" />
                              Recommended
                            </Badge>
                          </div>
                        )}
                        
                        <CardHeader className="text-center">
                          <CardTitle className="text-xl">{quote.planName}</CardTitle>
                          <div className="space-y-2">
                            <div className="text-3xl font-bold text-primary">
                              ₹{quote.monthlyPremium.toLocaleString()}
                              <span className="text-sm font-normal text-muted-foreground">/month</span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              ₹{quote.yearlyPremium.toLocaleString()}/year (Save 10%)
                            </div>
                            <Badge variant="outline">Coverage: {quote.coverage}</Badge>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="space-y-4">
                          <ul className="space-y-2">
                            {quote.features.map((feature: string, featureIndex: number) => (
                              <li key={featureIndex} className="flex items-center text-sm">
                                <CheckCircle className="h-4 w-4 text-success mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                          
                          <div className="space-y-2 pt-4">
                            <Button 
                              className="w-full" 
                              variant={quote.recommended ? "default" : "outline"}
                              onClick={() => handleBuyNow(quote)}
                            >
                              Buy Now
                            </Button>
                            <Button variant="ghost" className="w-full" size="sm">
                              <Download className="mr-2 h-4 w-4" />
                              Download Quote
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="bg-secondary/30">
                    <CardContent className="p-6 text-center">
                      <h3 className="font-semibold mb-2">Need Help Choosing?</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Speak with our insurance experts for personalized advice
                      </p>
                      <Button variant="outline">
                        <Phone className="mr-2 h-4 w-4" />
                        Schedule Consultation
                      </Button>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuoteCalculator;