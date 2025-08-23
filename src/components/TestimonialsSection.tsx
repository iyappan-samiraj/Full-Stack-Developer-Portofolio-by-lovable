import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "Tech Innovators Inc",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face&auto=format",
      text: "Working with this developer was exceptional. The attention to detail and technical expertise delivered results beyond our expectations. The project was completed on time and exceeded all requirements.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Student",
      company: "Easto Academy",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format",
      text: "The AI and Blockchain courses were incredibly comprehensive. The teaching style made complex concepts easy to understand. I landed my dream job thanks to the skills I learned!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Startup Founder",
      company: "NextGen Solutions",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format",
      text: "The full-stack development services transformed our startup vision into reality. The scalable architecture and modern tech stack gave us a competitive edge in the market.",
      rating: 5
    },
    {
      name: "David Kim",
      role: "CTO",
      company: "Digital Dynamics",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format",
      text: "Outstanding problem-solving skills and ability to work with cutting-edge technologies. The blockchain integration was flawless and the AI features added tremendous value to our platform.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary mb-2 tracking-wider uppercase">Client Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            What people 
            <span className="gradient-text"> say about my work</span>
          </h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't take my word for it - hear from clients and students who have experienced exceptional results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4 mb-4">
                <Quote className="w-8 h-8 text-primary/60 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-background"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;