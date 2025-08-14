import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, Plane, UtensilsCrossed } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Airline Management System",
      description: "A comprehensive airline management application built with Java Swing and MySQL. Features include flight booking, passenger management, and administrative controls.",
      technologies: ["Java", "Swing", "MySQL", "JDBC"],
      githubUrl: "https://github.com/SH111-A/-Airline-Management-System-using-JSWINGS-MYSQL.git",
      icon: Plane,
      highlights: [
        "User-friendly GUI with Java Swing",
        "Complete CRUD operations",
        "Database integration with MySQL",
        "Admin and user role management"
      ]
    },
    {
      title: "Online Food Ordering System",
      description: "A modern web application for online food ordering with intuitive user interface and seamless ordering experience.",
      technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
      githubUrl: "https://github.com/SH111-A/FoodApp.git",
      icon: UtensilsCrossed,
      highlights: [
        "Responsive web design",
        "Interactive user interface",
        "Modern JavaScript functionality",
        "Optimized user experience"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-hero-bg">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Here are some of my key projects that demonstrate my skills in software development, 
            database management, and user interface design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <Card 
                key={project.title}
                className="group bg-gradient-card shadow-soft hover:shadow-strong transition-all duration-500 hover:scale-105 overflow-hidden"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-gradient-primary rounded-xl group-hover:shadow-medium transition-all duration-300">
                        <IconComponent className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </CardTitle>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-muted-foreground leading-relaxed mt-3">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Key Features */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge 
                          key={tech} 
                          variant="secondary"
                          className="hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button 
                      asChild 
                      size="sm" 
                      className="bg-gradient-primary hover:shadow-medium transition-all duration-300"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        View Code
                      </a>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="hover:shadow-soft transition-all duration-300"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;