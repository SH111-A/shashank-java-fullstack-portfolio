import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shashankhn111@gmail.com",
      href: "mailto:shashankhn111@gmail.com"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Shashank H N",
      href: "https://www.linkedin.com/in/shashank-h-n-b873a5298/"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@SH111-A",
      href: "https://github.com/SH111-A"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Bangalore, India",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new opportunities, collaborating on interesting projects, 
            or just having a conversation about technology and development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {contactInfo.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Card 
                key={item.label}
                className="p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-primary rounded-xl">
                    <IconComponent className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
                    {item.href ? (
                      <a 
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="p-8 bg-gradient-card shadow-medium">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Ready to start a project?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Whether you have a specific project in mind or just want to explore possibilities, 
              I'd love to hear from you. Let's create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:shadow-medium transition-all duration-300 hover:scale-105"
                asChild
              >
                <a href="mailto:shashankhn111@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Send Message
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="hover:shadow-soft transition-all duration-300 hover:scale-105"
                asChild
              >
                <a href="https://www.linkedin.com/in/shashank-h-n-b873a5298/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-5 w-5" />
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;