import { Code2, Database, Palette, Smartphone, Globe, Zap, Brain, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const EnhancedSkillsSection = () => {
  const skills = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Frontend Development",
      description: "React, TypeScript, Next.js, Vue.js",
      percentage: 95,
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Backend Development", 
      description: "Node.js, Python, PostgreSQL, MongoDB",
      percentage: 88,
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI & Machine Learning",
      description: "TensorFlow, PyTorch, OpenAI, LangChain",
      percentage: 85,
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Blockchain Development",
      description: "Solidity, Web3.js, Smart Contracts, DeFi",
      percentage: 82,
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description: "React Native, Flutter, iOS, Android",
      percentage: 78,
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "DevOps & Cloud",
      description: "Docker, AWS, Kubernetes, CI/CD",
      percentage: 85,
      color: "from-yellow-500 to-orange-500"
    }
  ];

  const radarData = [
    { skill: 'Frontend', value: 95 },
    { skill: 'Backend', value: 88 },
    { skill: 'AI/ML', value: 85 },
    { skill: 'Blockchain', value: 82 },
    { skill: 'Mobile', value: 78 },
    { skill: 'DevOps', value: 85 },
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-sm font-semibold text-primary mb-2 tracking-wider uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Skills & Expertise
          </motion.h2>
          <motion.h3 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Technologies I 
            <span className="gradient-text"> excel in</span>
          </motion.h3>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A comprehensive set of cutting-edge technologies and tools that I use to bring innovative ideas to life.
          </motion.p>
        </div>

        {/* Radar Chart */}
        <motion.div 
          className="mb-16 glass-card p-4 sm:p-6 md:p-8 rounded-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h4 className="text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8 gradient-text">Skills Radar</h4>
          <div className="h-64 sm:h-80 md:h-96">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid gridType="polygon" className="stroke-primary/20" />
                <PolarAngleAxis 
                  dataKey="skill" 
                  className="fill-foreground text-xs sm:text-sm font-medium"
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  className="fill-muted-foreground text-xs"
                />
                <Radar
                  name="Skills"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              className="glass-card p-4 sm:p-6 rounded-2xl hover:scale-105 transition-all duration-500 group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Gradient Background Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <motion.div 
                    className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl text-primary group-hover:text-accent transition-colors"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {skill.icon}
                  </motion.div>
                </div>
                
                <h4 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {skill.title}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  {skill.description}
                </p>
                
                {/* Interactive Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Proficiency</span>
                    <motion.span 
                      className="font-semibold text-primary"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      {skill.percentage}%
                    </motion.span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <motion.div 
                      className={`h-3 rounded-full bg-gradient-to-r ${skill.color} relative`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 1,
                        delay: index * 0.1 + 0.8,
                        ease: "easeOut"
                      }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div 
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { number: "50+", label: "Projects Completed" },
            { number: "1000+", label: "Students Taught" },
            { number: "5+", label: "Years Experience" },
            { number: "20+", label: "Technologies Mastered" }
          ].map((stat, index) => (
            <div key={index} className="text-center glass-card p-6 rounded-xl">
              <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedSkillsSection;