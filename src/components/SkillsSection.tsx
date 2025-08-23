import { Code2, Database, Palette, Smartphone, Globe, Zap } from 'lucide-react';

const SkillsSection = () => {
  const skills = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Frontend Development",
      description: "React, TypeScript, Next.js, Vue.js",
      percentage: 95
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Backend Development", 
      description: "Node.js, Python, PostgreSQL, MongoDB",
      percentage: 88
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Figma, Adobe XD, Sketch, Prototyping",
      percentage: 82
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description: "React Native, Flutter, iOS, Android",
      percentage: 78
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web Technologies",
      description: "HTML5, CSS3, JavaScript, WebGL",
      percentage: 92
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "DevOps & Tools",
      description: "Docker, AWS, Git, CI/CD",
      percentage: 85
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary mb-2 tracking-wider uppercase">Skills & Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            Technologies I 
            <span className="gradient-text"> work with</span>
          </h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive set of modern technologies and tools that I use to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl text-primary group-hover:text-accent transition-colors">
                  {skill.icon}
                </div>
              </div>
              
              <h4 className="text-xl font-semibold mb-2">{skill.title}</h4>
              <p className="text-muted-foreground text-sm mb-4">{skill.description}</p>
              
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Proficiency</span>
                  <span>{skill.percentage}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${skill.percentage}%`,
                      animationDelay: `${index * 0.2 + 0.5}s`
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;