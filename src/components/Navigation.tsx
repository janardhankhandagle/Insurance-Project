import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Shield, Phone, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Insurance Plans", href: "/plans" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Quote Calculator", href: "/quote" }
  ];

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <Shield className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-primary">SecureLife</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="text-foreground/80 hover:text-primary transition-colors font-medium"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Contact Info & Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>+1-800-SECURE</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={handleLogin}>
              Login
            </Button>
            <Button onClick={handleRegister}>
              Register
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col h-full">
              <div className="flex items-center space-x-2 mb-8">
                <Shield className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold text-primary">SecureLife</span>
              </div>
              
              <nav className="flex flex-col space-y-4 mb-8">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>+1-800-SECURE</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>support@securelife.com</span>
                </div>
                <div className="flex flex-col space-y-2 pt-4">
                  <Button variant="outline" onClick={handleLogin} className="w-full">
                    Login
                  </Button>
                  <Button onClick={handleRegister} className="w-full">
                    Register
                  </Button>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navigation;