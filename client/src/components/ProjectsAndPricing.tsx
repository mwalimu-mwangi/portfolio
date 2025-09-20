import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, Github, Check, Star } from "lucide-react";
import type { Project, PricingTier } from "@shared/schema";
import dashboardImage from "@assets/generated_images/Web_dashboard_project_screenshot_40617827.png";
import mobileImage from "@assets/generated_images/Mobile_app_project_screenshot_517035a1.png";
import repairImage from "@assets/generated_images/Computer_repair_workspace_ca191950.png";

// Fallback images for projects without imageUrl
const fallbackImages = [dashboardImage, mobileImage, repairImage];

export function ProjectsAndPricing() {
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({ queryKey: ["/api/projects"] });
  const { data: pricingTiers = [], isLoading: pricingLoading } = useQuery<PricingTier[]>({ queryKey: ["/api/pricing"] });

  // Use fallback projects if none are loaded
  const displayProjects = projects.length > 0 ? projects : [
    {
      id: "1",
      title: "Analytics Dashboard",
      description: "A comprehensive analytics dashboard built with React and D3.js for real-time data visualization and business intelligence.",
      imageUrl: dashboardImage,
      techStack: ["React", "TypeScript", "D3.js", "Node.js", "PostgreSQL"],
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      createdAt: null,
      updatedAt: null,
    },
    {
      id: "2", 
      title: "E-commerce Mobile App",
      description: "Cross-platform mobile application for online shopping with payment integration and real-time order tracking.",
      imageUrl: mobileImage,
      techStack: ["React Native", "Firebase", "Stripe", "Redux"],
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      createdAt: null,
      updatedAt: null,
    },
    {
      id: "3",
      title: "Computer Repair Solutions", 
      description: "Professional computer repair and maintenance services including hardware diagnostics and performance optimization.",
      imageUrl: repairImage,
      techStack: ["Hardware", "Diagnostics", "Data Recovery", "Optimization"],
      demoUrl: null,
      githubUrl: null,
      featured: true,
      createdAt: null,
      updatedAt: null,
    }
  ];

  // Use fallback pricing if none are loaded
  const displayPricing = pricingTiers.length > 0 ? pricingTiers : [
    {
      id: "1",
      name: "Basic Website",
      description: "Perfect for small businesses and personal portfolios",
      price: "$1,200 - $2,500",
      features: [
        "Responsive design",
        "Up to 5 pages", 
        "Contact form",
        "SEO optimization",
        "1 month support"
      ],
      category: "Software Development",
      popular: false,
      displayOrder: 1,
      createdAt: null,
      updatedAt: null,
    },
    {
      id: "2",
      name: "Custom Web App",
      description: "Full-featured web applications with backend",
      price: "$3,000 - $8,000",
      features: [
        "Custom functionality",
        "Database integration", 
        "User authentication",
        "Admin dashboard",
        "3 months support",
        "API integration"
      ],
      category: "Software Development",
      popular: true,
      displayOrder: 2,
      createdAt: null,
      updatedAt: null,
    },
    {
      id: "3",
      name: "Enterprise Solution",
      description: "Large-scale applications with advanced features", 
      price: "$8,000+",
      features: [
        "Scalable architecture",
        "Advanced integrations",
        "Custom workflows", 
        "Analytics & reporting",
        "6 months support",
        "Training included"
      ],
      category: "Software Development",
      popular: false,
      displayOrder: 3,
      createdAt: null,
      updatedAt: null,
    },
    {
      id: "4",
      name: "Basic Repair",
      description: "Standard computer repair and maintenance",
      price: "$50 - $150",
      features: [
        "Hardware diagnosis",
        "Software troubleshooting",
        "Virus removal",
        "Performance optimization",
        "1 week warranty"
      ],
      category: "Computer Repair",
      popular: false,
      displayOrder: 1,
      createdAt: null,
      updatedAt: null,
    },
    {
      id: "5",
      name: "Advanced Repair",
      description: "Complex repairs and component replacement",
      price: "$150 - $400",
      features: [
        "Component replacement",
        "Data recovery",
        "Motherboard repair",
        "Screen replacement",
        "2 weeks warranty",
        "Priority service"
      ],
      category: "Computer Repair",
      popular: true,
      displayOrder: 2,
      createdAt: null,
      updatedAt: null,
    },
    {
      id: "6",
      name: "Enterprise Service",
      description: "Bulk repairs and maintenance contracts",
      price: "Custom Quote",
      features: [
        "On-site service",
        "Bulk discounts",
        "Priority support",
        "Equipment procurement",
        "Maintenance contracts",
        "24/7 emergency service"
      ],
      category: "Computer Repair",
      popular: false,
      displayOrder: 3,
      createdAt: null,
      updatedAt: null,
    }
  ];

  // Separate pricing by category for better display  
  const softwarePricing = displayPricing.filter(tier => tier.category === "Software Development");
  const repairPricing = displayPricing.filter(tier => tier.category === "Computer Repair");

  return (
    <section id="projects" className="py-20">
      <div className="container">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Projects Section */}
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <Badge variant="outline" className="mb-4" data-testid="badge-projects">Portfolio</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Featured Projects
              </h2>
              <p className="text-xl text-muted-foreground">
                A showcase of my recent work and technical capabilities
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {displayProjects.slice(0, 3).map((project, index) => (
                <Card key={project.id} className="overflow-hidden hover-elevate">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={project.imageUrl || fallbackImages[index]}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      data-testid={`img-project-${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-semibold" data-testid={`text-project-title-${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex space-x-3 pt-2">
                      {project.demoUrl && (
                        <Button variant="outline" size="sm" data-testid={`button-demo-${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </Button>
                      )}
                      {project.githubUrl && (
                        <Button variant="outline" size="sm" data-testid={`button-github-${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Pricing Section */}
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <Badge variant="outline" className="mb-4" data-testid="badge-pricing">Pricing</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Service Pricing
              </h2>
              <p className="text-xl text-muted-foreground">
                Transparent pricing for all services with no hidden fees
              </p>
            </div>

            {/* Software Development Pricing */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold text-center">Software Development</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {softwarePricing.map((tier) => (
                  <Card key={tier.id} className={`p-6 relative ${tier.popular ? 'border-primary shadow-lg' : ''} hover-elevate`}>
                    {tier.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground px-3 py-1">
                          <Star className="w-3 h-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    <div className="space-y-6">
                      <div className="text-center space-y-2">
                        <h4 className="text-xl font-semibold" data-testid={`text-pricing-name-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                          {tier.name}
                        </h4>
                        <p className="text-muted-foreground text-sm">
                          {tier.description}
                        </p>
                        <div className="text-3xl font-bold text-primary" data-testid={`text-pricing-price-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                          {tier.price}
                        </div>
                      </div>
                      <ul className="space-y-3">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-3">
                            <Check className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full" 
                        variant={tier.popular ? "default" : "outline"}
                        data-testid={`button-pricing-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      >
                        Get Started
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Computer Repair Pricing */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold text-center">Computer Repair Services</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {repairPricing.map((tier) => (
                  <Card key={tier.id} className={`p-6 relative ${tier.popular ? 'border-primary shadow-lg' : ''} hover-elevate`}>
                    {tier.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground px-3 py-1">
                          <Star className="w-3 h-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    <div className="space-y-6">
                      <div className="text-center space-y-2">
                        <h4 className="text-xl font-semibold" data-testid={`text-repair-name-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                          {tier.name}
                        </h4>
                        <p className="text-muted-foreground text-sm">
                          {tier.description}
                        </p>
                        <div className="text-3xl font-bold text-primary" data-testid={`text-repair-price-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                          {tier.price}
                        </div>
                      </div>
                      <ul className="space-y-3">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-3">
                            <Check className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full" 
                        variant={tier.popular ? "default" : "outline"}
                        data-testid={`button-repair-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      >
                        Book Service
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}