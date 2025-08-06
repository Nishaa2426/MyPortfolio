import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
          About Me
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl rotate-6 opacity-20" />
              <img 
                src="/lovable-uploads/3cc67008-903e-419d-b725-52ec3d15dab9.png" 
                alt="Nishaa Senthil Kumar" 
                className="relative w-full h-full object-cover rounded-2xl shadow-card hover:shadow-glow transition-all duration-500"
              />
            </div>
          </div>
          
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate Computer Science graduate with internship experience in Python development 
              at Shiash Info Tech Solutions. I specialize in building scalable applications using Python, 
              Django, and modern web technologies, with a strong foundation in data structures and algorithms.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm skilled in full-stack development, cloud computing, and have hands-on experience with 
              facial recognition systems, blockchain verification, and accessibility solutions. I'm always 
              eager to learn new technologies and contribute to meaningful projects.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <Card className="p-6 bg-gradient-to-br from-card to-muted/50 border-primary/20 hover:border-primary/40 transition-all duration-300">
                <div className="text-3xl font-bold text-primary">3</div>
                <div className="text-sm text-muted-foreground">Major Projects</div>
              </Card>
              <Card className="p-6 bg-gradient-to-br from-card to-muted/50 border-accent/20 hover:border-accent/40 transition-all duration-300">
                <div className="text-3xl font-bold text-accent">82%</div>
                <div className="text-sm text-muted-foreground">Academic Score</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;