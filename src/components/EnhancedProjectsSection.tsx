import { ExternalLink, Github, Star, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const EnhancedProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "AI-Powered E-commerce Platform",
      description: "A revolutionary e-commerce solution with AI recommendations, real-time inventory management, and blockchain payment integration. Features personalized shopping experiences and automated customer support.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["React", "Node.js", "AI/ML", "Blockchain", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      stats: {
        users: "10K+",
        rating: 4.9,
        performance: "99.9%"
      }
    },
    {
      id: 2,
      title: "Collaborative Task Management with AI",
      description: "Next-generation project management tool with AI-powered task prioritization, smart scheduling, and real-time collaboration features. Built for modern remote teams.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["Vue.js", "Firebase", "TypeScript", "AI", "WebRTC"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      stats: {
        users: "5K+",
        rating: 4.8,
        performance: "98.5%"
      }
    },
    {
      id: 3,
      title: "Blockchain Analytics Dashboard",
      description: "Advanced analytics platform with machine learning insights, predictive modeling, and real-time blockchain data visualization for DeFi and NFT markets.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["React", "Python", "Web3", "D3.js", "TensorFlow"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      stats: {
        users: "2K+",
        rating: 4.7,
        performance: "97.8%"
      }
    },
    {
      id: 4,
      title: "Secure Mobile Banking App",
      description: "Revolutionary mobile banking application with biometric authentication, AI fraud detection, and comprehensive financial management tools built on blockchain.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["React Native", "PostgreSQL", "Blockchain", "AI", "AWS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      stats: {
        users: "15K+",
        rating: 4.9,
        performance: "99.5%"
      }
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-sm font-semibold text-primary mb-2 tracking-wider uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Featured Work
          </motion.h2>
          <motion.h3 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Projects that 
            <span className="gradient-text"> showcase innovation</span>
          </motion.h3>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A collection of cutting-edge projects featuring AI integration, blockchain technology, and modern web development.
          </motion.p>
        </div>

        <div className="space-y-8">
          {/* Featured Projects */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.filter(p => p.featured).map((project, index) => (
              <motion.div 
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden group hover:scale-105 transition-all duration-500 relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                {/* Featured Badge */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-white text-xs font-semibold">
                  Featured
                </div>

                <div className="relative overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <motion.a 
                      href={project.liveUrl}
                      className="p-2 glass-card rounded-full hover:scale-110 transition-transform"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ExternalLink className="w-4 h-4 text-primary" />
                    </motion.a>
                    <motion.a 
                      href={project.githubUrl}
                      className="p-2 glass-card rounded-full hover:scale-110 transition-transform"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Github className="w-4 h-4 text-primary" />
                    </motion.a>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Project Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span>{project.stats.users} users</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-accent fill-accent" />
                      <span>{project.stats.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-green-500" />
                      <span>{project.stats.performance} uptime</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <Button 
                      variant="default" 
                      size="sm"
                      className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 group"
                    >
                      <ExternalLink className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                      Live Demo
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-primary/50 text-primary hover:bg-primary/10 group"
                    >
                      <Github className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                      Source Code
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.filter(p => !p.featured).map((project, index) => (
              <motion.div 
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden group hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <a 
                      href={project.liveUrl}
                      className="p-2 glass-card rounded-full hover:scale-110 transition-transform"
                    >
                      <ExternalLink className="w-3 h-3 text-primary" />
                    </a>
                    <a 
                      href={project.githubUrl}
                      className="p-2 glass-card rounded-full hover:scale-110 transition-transform"
                    >
                      <Github className="w-3 h-3 text-primary" />
                    </a>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3">{project.title}</h4>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-1 text-xs text-muted-foreground">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Project
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedProjectsSection;
