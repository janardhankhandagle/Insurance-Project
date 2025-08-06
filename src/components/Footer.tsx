import { Shield, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">SecureLife</span>
            </div>
            <p className="text-muted-foreground">
              Protecting your future with comprehensive insurance solutions. 
              Your trusted partner for life, health, vehicle, and home insurance.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/plans" className="hover:text-primary transition-colors">Insurance Plans</Link></li>
              <li><Link to="/quote" className="hover:text-primary transition-colors">Get Quote</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Customer Portal</Link></li>
            </ul>
          </div>

          {/* Insurance Types */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Insurance Types</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/plans?type=health" className="hover:text-primary transition-colors">🏥 Health Insurance</Link></li>
              <li><Link to="/plans?type=life" className="hover:text-primary transition-colors">❤️ Life Insurance</Link></li>
              <li><Link to="/plans?type=vehicle" className="hover:text-primary transition-colors">🚗 Vehicle Insurance</Link></li>
              <li><Link to="/plans?type=home" className="hover:text-primary transition-colors">🏠 Home Insurance</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1-800-SECURE</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>support@securelife.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>123 Insurance Plaza, NY 10001</span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium">🕒 24/7 Customer Support</p>
                <p className="text-sm">✅ ISO Certified</p>
                <p className="text-sm">🛡️ 10,000+ Happy Customers</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2024 SecureLife Insurance. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link to="/claims" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              File a Claim
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;