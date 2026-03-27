import { motion } from "framer-motion";
import heroImg from "@/assets/hero-portrait.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-16 bg-gradient-warm">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="flex gap-6 text-sm font-semibold text-muted-foreground">
            <div>
              <span className="text-gradient-gold text-2xl font-serif font-bold block">1500+</span>
              SAT Score
            </div>
            <div>
              <span className="text-gradient-gold text-2xl font-serif font-bold block">3.9</span>
              GPA at UVA
            </div>
          </div>
          <p className="text-sm font-semibold tracking-widest uppercase text-accent">Tutor & Mentor</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-foreground">
            Hello<br />
            <span className="text-muted-foreground font-normal text-2xl md:text-3xl leading-relaxed block mt-2">
              — I'm Annan, your guide to academic excellence and career success.
            </span>
          </h1>
          <a
            href="#booking"
            className="inline-block mt-4 px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Book A Session
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src={heroImg} alt="Annan Zulfiqar - Tutor & Mentor" className="w-full h-auto object-cover" />
          </div>
          <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-accent/20 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
