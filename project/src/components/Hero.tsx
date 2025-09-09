import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles, Zap, Target, Rocket } from "lucide-react";
import { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const clientLogos = [
    "TechCorp", "InnovateLab", "DesignHub", "FutureAI", "NextGen"
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-hero-gradient"></div>
      
      {/* Animated background orbs */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/5 rounded-full blur-2xl animate-glow-pulse" style={{ animationDelay: "3s" }}></div>
      </div>

      {/* Enhanced Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          animation: "pulse 4s ease-in-out infinite"
        }}></div>
      </div>

      {/* Floating icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Zap className="absolute top-1/4 right-1/4 w-8 h-8 text-primary/20 animate-bounce" style={{ animationDelay: "0.5s" }} />
        <Target className="absolute bottom-1/3 left-1/5 w-6 h-6 text-accent/20 animate-bounce" style={{ animationDelay: "1.5s" }} />
        <Rocket className="absolute top-1/3 right-1/5 w-7 h-7 text-primary/20 animate-bounce" style={{ animationDelay: "2.5s" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Enhanced Badge */}
        <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 mb-8 transition-all duration-1000 ${
          isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          <span className="text-sm font-medium text-foreground">Redefining User Experiences</span>
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
        </div>

        {/* Enhanced Main Heading with staggered animation */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-8 leading-tight">
          <span className={`block transition-all duration-1000 ${
            isVisible ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ animationDelay: "0.2s" }}>
            Design
          </span>
          <span className={`block text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-clip-text animate-text-shimmer bg-[length:200%_auto] transition-all duration-1000 ${
            isVisible ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ animationDelay: "0.4s" }}>
            Transform
          </span>
          <span className={`block transition-all duration-1000 ${
            isVisible ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ animationDelay: "0.6s" }}>
            Accelerate
          </span>
        </h1>

        {/* Enhanced Tagline */}
        <div className={`max-w-4xl mx-auto mb-12 transition-all duration-1000 ${
          isVisible ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ animationDelay: "0.8s" }}>
          <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed mb-4">
            Redefining user experiences through{" "}
            <span className="text-accent font-semibold relative">
              Behavioural Science
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-accent/50 to-transparent"></div>
            </span>{" "}
            &{" "}
            <span className="text-primary font-semibold relative">
              AI
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent"></div>
            </span>
          </p>
          <p className="text-lg text-muted-foreground/80">
            We craft digital experiences that drive engagement, conversion, and growth
          </p>
        </div>

        {/* Enhanced CTA Buttons */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-6 mb-20 transition-all duration-1000 ${
          isVisible ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ animationDelay: "1s" }}>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground px-10 py-6 text-lg font-semibold shadow-glow-primary hover:shadow-glow-accent transition-all duration-300 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Explore Services
              <Sparkles className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-2 border-border hover:border-primary text-foreground hover:text-primary px-10 py-6 text-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
          >
            View Our Work
            <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
          </Button>
        </div>

        {/* Enhanced Client Logos Section */}
        <div className={`transition-all duration-1000 ${
          isVisible ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ animationDelay: "1.2s" }}>
          <p className="text-sm text-muted-foreground mb-8 font-medium">
            Trusted by innovative companies worldwide
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {clientLogos.map((logo, i) => (
              <div 
                key={logo} 
                className={`px-6 py-3 bg-card/50 backdrop-blur-sm rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 ${
                  isVisible ? 'animate-fade-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${1.4 + i * 0.1}s` }}
              >
                <span className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${
        isVisible ? 'animate-bounce opacity-100' : 'opacity-0'
      }`} style={{ animationDelay: "1.5s" }}>
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs text-muted-foreground font-medium">Scroll to explore</span>
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;