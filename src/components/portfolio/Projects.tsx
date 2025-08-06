import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Attendance System with Facial Recognition",
      description: "Created an advanced attendance system that employs facial recognition technology for accurate monitoring and management of attendance, leading to increased productivity and efficient operations.",
      image: project1,
      tech: ["Python", "OpenCV", "Machine Learning", "Facial Recognition"],
      github: "#",
      live: "#"
    },
    {
      title: "Support for Individuals with Disabilities",
      description: "Developed a comprehensive platform focused on improving quality of life for individuals with disabilities, providing awareness, early detection, and intervention resources.",
      image: project2,
      tech: ["Python", "Django", "Accessibility", "Web Development"],
      github: "#",
      live: "#"
    },
    {
      title: "Banking System with Blockchain Verification",
      description: "Enhanced banking and exchange security with a three-stage blockchain verification process, reducing fraud and cyberattacks while ensuring transparency and trust.",
      image: project3,
      tech: ["Python", "Blockchain", "Security", "Cryptography"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
          Featured Projects
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="group overflow-hidden bg-gradient-to-br from-card to-muted/50 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-glow hover:-translate-y-2"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tech.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="outline" 
                      className="text-xs border-primary/30 hover:border-primary hover:bg-primary/10"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 border-primary/30 hover:border-primary hover:bg-primary/10">
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;