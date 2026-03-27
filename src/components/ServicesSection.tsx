import { motion } from "framer-motion";
import { BookOpen, Calculator, GraduationCap, Briefcase } from "lucide-react";

const services = [
  {
    icon: BookOpen,
    title: "SAT Prep",
    stat: "1500+",
    desc: "Scored 1500+ on the SAT. Master test strategies, timing, and content across Math and Evidence-Based Reading & Writing to maximize your score.",
  },
  {
    icon: Calculator,
    title: "STEM Tutoring",
    stat: "10+",
    desc: "Calculus, Statistics, Data Structures, Discrete Math, Economics — from foundational concepts to advanced problem solving with real coursework guidance.",
  },
  {
    icon: GraduationCap,
    title: "College Application Prep",
    stat: "50+",
    desc: "Essay editing, school selection strategy, extracurricular positioning, and interview prep. Navigate admissions with someone who earned Echols Scholar status at UVA.",
  },
  {
    icon: Briefcase,
    title: "Career & Job Prep",
    stat: "3+",
    desc: "Resume building, LinkedIn optimization, interview preparation, offer negotiation. I secured 3+ offers above $90K — I'll teach you how to do the same.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">What I Help With</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From high school to your first job offer, I provide personalized guidance at every stage. Quick turnaround, affordable rates.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background rounded-xl p-8 border border-border hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-start justify-between mb-4">
                <s.icon className="w-8 h-8 text-accent" />
                <span className="text-gradient-gold text-3xl font-serif font-bold">{s.stat}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
