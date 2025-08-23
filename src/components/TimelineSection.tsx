import { motion } from 'framer-motion';
import { Calendar, MapPin, Award, Code, GraduationCap } from 'lucide-react';

const TimelineSection = () => {
  const timelineData = [
    {
      year: "2024",
      title: "Senior Full Stack Developer",
      company: "Tech Innovation Corp",
      location: "Remote",
      description: "Leading a team of 5 developers, architecting scalable solutions with React, Node.js, and cloud technologies. Implemented microservices reducing system load by 40%.",
      type: "work",
      icon: <Code className="w-5 h-5" />
    },
    {
      year: "2023",
      title: "AI & Blockchain Specialist",
      company: "Easto Academy",
      location: "Teaching Platform",
      description: "Developed comprehensive courses on AI integration and blockchain development. Taught 1000+ students with 95% satisfaction rate.",
      type: "education",
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      year: "2022",
      title: "Full Stack Developer",
      company: "Digital Solutions Ltd",
      location: "New York, NY",
      description: "Built enterprise-level web applications using modern frameworks. Specialized in React, Vue.js, and backend API development.",
      type: "work",
      icon: <Code className="w-5 h-5" />
    },
    {
      year: "2021",
      title: "Software Engineering Certification",
      company: "Tech University",
      location: "Online",
      description: "Completed advanced certification in software engineering with focus on modern web development and cloud computing.",
      type: "education",
      icon: <Award className="w-5 h-5" />
    }
  ];

  return (
    <section id="timeline" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary mb-2 tracking-wider uppercase">Career Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            My Professional 
            <span className="gradient-text"> Timeline</span>
          </h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A journey through my career milestones, achievements, and continuous learning path.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line - Hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary via-accent to-primary opacity-50"></div>
          
          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center ${index % 2 === 0 ? 'flex-col md:flex-row' : 'flex-col md:flex-row-reverse'}`}
              >
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 text-center md:text-right' : 'md:pl-8 text-center md:text-left'} mb-4 md:mb-0`}>
                  <div className="glass-card p-4 sm:p-6 rounded-2xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`p-2 rounded-lg ${item.type === 'work' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>
                        {item.icon}
                      </div>
                      <span className="text-sm font-medium text-primary">{item.year}</span>
                    </div>
                    
                    <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                    <div className="flex items-center gap-2 text-accent mb-3">
                      <span className="font-medium">{item.company}</span>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full border-4 border-background shadow-lg">
                  <Calendar className="w-5 h-5 text-white" />
                </div>

                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;