import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Code2, 
  Database, 
  Smartphone, 
  Monitor, 
  Server, 
  Wrench,
  Cpu,
  HardDrive
} from "lucide-react";
import type { Skill } from "@shared/schema";

// Icon mapping for skills
const getSkillIcon = (category: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    "Frontend Development": <Code2 className="w-5 h-5" />,
    "Backend Development": <Server className="w-5 h-5" />,
    "Database": <Database className="w-5 h-5" />,
    "Mobile Development": <Smartphone className="w-5 h-5" />,
    "Computer Repair": <Wrench className="w-5 h-5" />,
    "Hardware": <Monitor className="w-5 h-5" />,
    "Data Recovery": <HardDrive className="w-5 h-5" />,
    "Performance": <Cpu className="w-5 h-5" />,
  };
  return iconMap[category] || <Code2 className="w-5 h-5" />;
};

const categoryColors: Record<string, string> = {
  "Frontend Development": "primary",
  "Backend Development": "chart-2", 
  "Mobile Development": "chart-3",
  "Computer Repair": "chart-4",
  "Database": "chart-5",
};

export function Skills() {
  const { data: skills = [], isLoading } = useQuery<Skill[]>({ queryKey: ["/api/skills"] });

  // Group skills by category
  const skillCategories = skills.reduce((acc, skill) => {
    const category = skill.category;
    if (!acc[category]) {
      acc[category] = {
        title: category,
        color: categoryColors[category] || "primary",
        skills: []
      };
    }
    acc[category].skills.push({
      ...skill,
      icon: getSkillIcon(category)
    });
    return acc;
  }, {} as Record<string, { title: string; color: string; skills: (Skill & { icon: React.ReactNode })[] }>);

  const skillCategoryList = Object.values(skillCategories);

  if (isLoading) {
    return (
      <section id="skills" className="py-20">
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <Badge variant="outline" className="mb-4">Skills & Expertise</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Technical Skills
              </h2>
              <p className="text-xl text-muted-foreground">
                Loading skills...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-20">
      <div className="container">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="outline" className="mb-4" data-testid="badge-skills">Skills & Expertise</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold">
              Technical Skills & Capabilities
            </h2>
            <p className="text-xl text-muted-foreground">
              A comprehensive skill set spanning software development and hardware repair
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {skillCategoryList.map((category, categoryIndex) => (
              <Card key={category.title} className="p-6 hover-elevate">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 bg-${category.color}/10 rounded-lg flex items-center justify-center`}>
                      {category.skills[0].icon}
                    </div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <span className={`text-${category.color}`}>
                              {skill.icon}
                            </span>
                            <span className="font-medium" data-testid={`text-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                              {skill.name}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground font-medium">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress 
                          value={skill.level} 
                          className="h-2"
                          data-testid={`progress-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}