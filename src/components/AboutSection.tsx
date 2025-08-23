import profilePhoto from '@/assets/profile-photo.jpg';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative group">
            <div className="glass-card p-2 rounded-2xl animate-float">
              <img 
                src={profilePhoto}
                alt="Profile" 
                className="w-full max-w-md mx-auto rounded-xl object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 -z-10"></div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-primary mb-2 tracking-wider uppercase">About Me</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-6">
                Passionate about creating 
                <span className="gradient-text"> digital magic</span>
              </h3>
            </div>

            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a full-stack developer with a passion for creating beautiful, functional, and user-centered digital experiences. With over 5 years of experience in the industry, I specialize in modern web technologies and innovative design solutions.
              </p>
              <p>
                My journey in web development started with a curiosity about how things work on the internet. Today, I've evolved into a versatile developer who loves tackling complex problems and turning ideas into reality through clean, efficient code.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">30+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;