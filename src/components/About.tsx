import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Globe, BookOpen } from "lucide-react";

const About = () => {
  const skills = [
    { category: "Languages", items: ["Java", "JavaScript", "Python", "SQL"], icon: Code },
    { category: "Web Technologies", items: ["HTML", "CSS", "JavaScript", "React"], icon: Globe },
    { category: "Databases", items: ["MySQL", "MongoDB"], icon: Database },
    { category: "Tools & Frameworks", items: ["Git", "Spring Boot", "Hibernate"], icon: BookOpen },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a dedicated software developer with a passion for creating efficient, scalable solutions. 
            My journey in programming started with Java and has expanded to full-stack web development, 
            always focusing on writing clean, maintainable code.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Experience & Education */}
          <div className="space-y-8">
            <Card className="p-8 bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Background</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Currently pursuing my studies while actively developing personal projects 
                  that showcase my skills in software development and system design.
                </p>
                <p>
                  I enjoy solving complex problems and have experience building complete 
                  applications from database design to user interface implementation.
                </p>
                <p>
                  Always eager to learn new technologies and contribute to meaningful projects 
                  that make a positive impact.
                </p>
              </div>
            </Card>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skillGroup, index) => {
              const IconComponent = skillGroup.icon;
              return (
                <Card 
                  key={skillGroup.category} 
                  className="p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-gradient-primary rounded-lg mr-3">
                      <IconComponent className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold text-foreground">{skillGroup.category}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;