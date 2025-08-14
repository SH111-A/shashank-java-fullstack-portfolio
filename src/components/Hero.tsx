import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import profileImage from "/lovable-uploads/2cbb0673-cc9e-4845-9aaa-b2855e7b48fa.png";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-secondary flex items-center justify-center px-4 py-20">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left animate-fadeInUp">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Shashank H N
            </h1>
            <h2 className="text-2xl lg:text-3xl text-muted-foreground mb-6 font-medium">
              Full Stack Developer
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Passionate about creating innovative software solutions with expertise in Java, 
              web development, and database management. Always eager to learn and tackle new challenges.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" className="bg-gradient-primary hover:shadow-medium transition-all duration-300 hover:scale-105">
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
              <Button variant="outline" size="lg" className="hover:shadow-soft transition-all duration-300 hover:scale-105" asChild>
                <a href="mailto:shashankhn111@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Get In Touch
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <Button 
                variant="outline" 
                size="icon" 
                className="hover:shadow-soft transition-all duration-300 hover:scale-110"
                asChild
              >
                <a href="https://github.com/SH111-A" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="hover:shadow-soft transition-all duration-300 hover:scale-110"
                asChild
              >
                <a href="https://www.linkedin.com/in/shashank-h-n-b873a5298/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end animate-fadeInUp">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-20 animate-pulse-glow"></div>
              <img
                src={profileImage}
                alt="Shashank H N"
                className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-strong hover:shadow-strong hover:scale-105 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;