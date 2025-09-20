import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Code, Wrench, Heart } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="outline" className="mb-4" data-testid="badge-about">About Me</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold">
              Passionate About Technology & Innovation
            </h2>
            <p className="text-xl text-muted-foreground">
              Combining software expertise with hands-on hardware skills to deliver complete tech solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                With over 5 years of experience in software development and computer repair, 
                I've built a unique skill set that bridges the gap between digital solutions 
                and physical hardware expertise.
              </p>
              
              <p className="text-lg leading-relaxed">
                My journey started with a fascination for how things work – both in code and 
                in circuits. Today, I help businesses and individuals by creating custom software 
                applications and solving their most challenging hardware problems.
              </p>

              <p className="text-lg leading-relaxed">
                Whether you need a modern web application, mobile app, or your computer needs 
                expert repair, I bring the same attention to detail and commitment to quality 
                to every project.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="p-6 hover-elevate">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Code className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Software Development</h3>
                    <p className="text-muted-foreground">
                      Full-stack web applications, mobile apps, and custom software solutions 
                      built with modern technologies and best practices.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-elevate">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-chart-2" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Computer Repair</h3>
                    <p className="text-muted-foreground">
                      Expert diagnosis and repair of laptops, desktops, and mobile devices. 
                      Hardware upgrades and performance optimization.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-elevate">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-chart-3" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Customer Focus</h3>
                    <p className="text-muted-foreground">
                      Dedicated to understanding your needs and delivering solutions that 
                      exceed expectations with ongoing support and maintenance.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}