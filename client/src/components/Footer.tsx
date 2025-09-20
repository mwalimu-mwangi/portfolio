import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t">
      <div className="container py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold">TP</span>
              </div>
              <span className="font-bold text-xl">TechPro Solutions</span>
            </div>
            <p className="text-muted-foreground">
              Professional software development and computer repair services. 
              Bringing your digital ideas to life with quality and innovation.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" data-testid="footer-github">
                <Github className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="footer-linkedin">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="footer-twitter">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-about"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-skills"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-projects"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>Computer Repair</li>
              <li>Data Recovery</li>
              <li>Performance Optimization</li>
              <li>Technical Consulting</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Info</h4>
            <div className="space-y-2 text-muted-foreground">
              <div data-testid="footer-email">hello@techprosolutions.com</div>
              <div data-testid="footer-phone">+1 (555) 123-4567</div>
              <div data-testid="footer-location">San Francisco, CA</div>
            </div>
            <Badge variant="outline" className="text-xs">
              Available for Projects
            </Badge>
          </div>
        </div>

        <div className="border-t pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm">
            © 2024 TechPro Solutions. All rights reserved.
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="mt-4 sm:mt-0"
            data-testid="button-scroll-top"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
}