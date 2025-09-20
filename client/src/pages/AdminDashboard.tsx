import { useQuery } from "@tanstack/react-query";
import type { Skill, Project, PricingTier, ContactMessage } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Code,
  FolderOpen,
  DollarSign,
  MessageSquare,
  Eye,
  TrendingUp,
} from "lucide-react";

export default function AdminDashboard() {
  const { data: skills = [] } = useQuery<Skill[]>({ queryKey: ["/api/skills"] });
  const { data: projects = [] } = useQuery<Project[]>({ queryKey: ["/api/projects"] });
  const { data: pricing = [] } = useQuery<PricingTier[]>({ queryKey: ["/api/pricing"] });
  const { data: messages = [] } = useQuery<ContactMessage[]>({ queryKey: ["/api/admin/messages"] });

  // Mock analytics data - in a real app this would come from analytics API
  const monthlyInquiries = [
    { month: "Jan", inquiries: 12 },
    { month: "Feb", inquiries: 18 },
    { month: "Mar", inquiries: 15 },
    { month: "Apr", inquiries: 22 },
    { month: "May", inquiries: 28 },
    { month: "Jun", inquiries: 35 },
  ];

  const skillsDistribution = [
    { name: "Frontend", value: skills.filter(s => s.category === "Frontend Development").length, color: "#3b82f6" },
    { name: "Backend", value: skills.filter(s => s.category === "Backend Development").length, color: "#10b981" },
    { name: "Mobile", value: skills.filter(s => s.category === "Mobile Development").length, color: "#8b5cf6" },
    { name: "Repair", value: skills.filter(s => s.category === "Computer Repair").length, color: "#f59e0b" },
  ];

  const unreadMessages = messages.filter(m => m.status === "unread").length;
  const featuredProjects = projects.filter(p => p.featured).length;

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your portfolio website and admin activities
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Skills</p>
              <p className="text-2xl font-bold" data-testid="stat-total-skills">{skills.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Projects</p>
              <p className="text-2xl font-bold" data-testid="stat-total-projects">{projects.length}</p>
              {featuredProjects > 0 && (
                <Badge variant="secondary" className="mt-1">
                  {featuredProjects} featured
                </Badge>
              )}
            </div>
            <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center">
              <FolderOpen className="w-6 h-6 text-chart-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pricing Tiers</p>
              <p className="text-2xl font-bold" data-testid="stat-total-pricing">{pricing.length}</p>
            </div>
            <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-chart-3" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Messages</p>
              <p className="text-2xl font-bold" data-testid="stat-total-messages">{messages.length}</p>
              {unreadMessages > 0 && (
                <Badge variant="destructive" className="mt-1">
                  {unreadMessages} unread
                </Badge>
              )}
            </div>
            <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-chart-4" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="space-y-2 mb-6">
            <h3 className="text-lg font-semibold">Monthly Inquiries</h3>
            <p className="text-sm text-muted-foreground">
              Contact form submissions over the last 6 months
            </p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyInquiries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="inquiries" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <div className="space-y-2 mb-6">
            <h3 className="text-lg font-semibold">Skills Distribution</h3>
            <p className="text-sm text-muted-foreground">
              Breakdown of skills by category
            </p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={skillsDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {skillsDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="space-y-2 mb-6">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">
            Latest updates to your portfolio content
          </p>
        </div>
        <div className="space-y-4">
          {messages.slice(0, 5).map((message) => (
            <div key={message.id} className="flex items-center space-x-4 pb-4 border-b last:border-0">
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  New message from {message.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {message.subject} • {message.createdAt ? new Date(message.createdAt).toLocaleDateString() : 'Unknown date'}
                </p>
              </div>
              {message.status === "unread" && (
                <Badge variant="destructive" className="text-xs">
                  New
                </Badge>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}