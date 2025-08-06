import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Award, 
  Users, 
  Clock, 
  Heart,
  Target,
  Eye,
  TrendingUp,
  CheckCircle,
  Star
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: Shield,
      title: "Trust & Security",
      description: "We prioritize the security of your personal information and financial data with bank-level encryption."
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Every decision we make is centered around providing the best experience for our customers."
    },
    {
      icon: CheckCircle,
      title: "Transparency",
      description: "Clear, honest communication with no hidden fees or confusing terms in our policies."
    },
    {
      icon: Target,
      title: "Innovation",
      description: "We continuously improve our services using the latest technology and customer feedback."
    }
  ];

  const milestones = [
    {
      year: "2009",
      title: "Company Founded",
      description: "Started with a vision to make insurance simple and accessible for everyone."
    },
    {
      year: "2012",
      title: "10,000 Customers",
      description: "Reached our first major milestone of serving 10,000 satisfied customers."
    },
    {
      year: "2015",
      title: "Digital Platform Launch",
      description: "Launched our comprehensive digital platform for seamless online experience."
    },
    {
      year: "2018",
      title: "₹100 Cr Claims Paid",
      description: "Successfully processed and paid over ₹100 crores in claims to our customers."
    },
    {
      year: "2021",
      title: "ISO Certification",
      description: "Achieved ISO 27001 certification for information security management."
    },
    {
      year: "2024",
      title: "AI-Powered Claims",
      description: "Introduced AI-powered claims processing for faster and more accurate settlements."
    }
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      position: "CEO & Founder",
      experience: "15+ years in insurance industry",
      description: "Former VP at leading insurance company, passionate about making insurance accessible."
    },
    {
      name: "Priya Sharma",
      position: "Chief Technology Officer",
      experience: "12+ years in fintech",
      description: "Expert in digital transformation and customer experience optimization."
    },
    {
      name: "Dr. Amit Patel",
      position: "Chief Medical Officer",
      experience: "20+ years in healthcare",
      description: "Ensures our health insurance products meet the highest medical standards."
    },
    {
      name: "Sunita Reddy",
      position: "Head of Claims",
      experience: "18+ years in claims processing",
      description: "Leads our industry-leading claims team with focus on quick settlements."
    }
  ];

  const awards = [
    "Best Digital Insurance Platform 2024",
    "Customer Service Excellence Award 2023",
    "Fastest Claims Settlement Award 2023",
    "Innovation in Insurance Technology 2022",
    "Most Trusted Insurance Brand 2022"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover">
        <div className="container text-center text-white">
          <Badge className="mb-4 bg-white/20 text-white border-white/20">
            🏢 About SecureLife
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Protecting Lives, Building Trust
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            For over 15 years, SecureLife has been India's trusted insurance partner, 
            providing comprehensive coverage and exceptional service to thousands of families.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Our Purpose</Badge>
              <h2 className="text-3xl font-bold mb-6">Mission & Vision</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Target className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                    <p className="text-muted-foreground">
                      To provide comprehensive, affordable, and easily accessible insurance solutions 
                      that protect what matters most to our customers, while delivering exceptional 
                      service and support throughout their journey.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Eye className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                    <p className="text-muted-foreground">
                      To be India's most trusted and innovative insurance company, setting new standards 
                      for customer experience, digital transformation, and social impact in the 
                      insurance industry.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-primary mb-2">50,000+</div>
                  <div className="text-muted-foreground">Happy Customers</div>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <TrendingUp className="h-12 w-12 text-success mx-auto mb-4" />
                  <div className="text-3xl font-bold text-success mb-2">₹500Cr+</div>
                  <div className="text-muted-foreground">Claims Paid</div>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Clock className="h-12 w-12 text-warning mx-auto mb-4" />
                  <div className="text-3xl font-bold text-warning mb-2">24 Hours</div>
                  <div className="text-muted-foreground">Avg. Claim Time</div>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-primary mb-2">15+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Drives Us Every Day
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every service we provide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Journey */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Journey</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              15+ Years of Excellence
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From a small startup to India's trusted insurance provider - here's our story.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-border hidden md:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  <div className="flex-1">
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <Badge className="mb-3">{milestone.year}</Badge>
                        <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="hidden md:flex w-4 h-4 bg-primary rounded-full relative z-10 flex-shrink-0"></div>
                  
                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals dedicated to serving our customers with excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-primary to-primary-hover rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-2">{member.position}</p>
                  <p className="text-xs text-muted-foreground mb-3">{member.experience}</p>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="mb-4">Recognition</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Awards & Achievements
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our commitment to excellence has been recognized by industry leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg">{award}</h3>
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
            Join the SecureLife Family
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Experience the difference of working with India's most trusted insurance provider.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate("/quote")}>
              Get Free Quote
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;