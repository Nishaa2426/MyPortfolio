import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "JavaScript", "HTML/CSS", "SQL"],
      gradient: "from-primary to-primary-glow"
    },
    {
      title: "Frameworks & Libraries",
      skills: ["Django", "React.js", "RESTful API", "Bootstrap"],
      gradient: "from-accent to-primary"
    },
    {
      title: "Database & Cloud",
      skills: ["SQL Databases", "RDBMS", "Azure", "CI/CD", "Jenkins", "GitHub Actions"],
      gradient: "from-primary-glow to-accent"
    },
    {
      title: "Core Skills",
      skills: ["Data Structures", "OOP", "Problem Solving", "Project Management"],
      gradient: "from-accent to-primary-glow"
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
          Skills & Technologies
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title}
              className="p-8 bg-gradient-to-br from-card to-muted/50 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-glow"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className={`inline-block p-3 rounded-xl bg-gradient-to-r ${category.gradient} mb-6`}>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill}
                    variant="secondary"
                    className="bg-background/50 hover:bg-primary/20 hover:text-primary transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;