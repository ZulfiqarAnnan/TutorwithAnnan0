import { motion } from "framer-motion";

const stats = [
  { value: "1500+", label: "SAT Score" },
  { value: "3.9", label: "GPA at McIntire" },
  { value: "$90K+", label: "Offer Negotiations" },
  { value: "50+", label: "Students Helped" },
  { value: "3+", label: "Job Offers Secured" },
  { value: "Top 5%", label: "Echols Scholar" },
];

const ResultsSection = () => {
  return (
    <section id="results" className="py-24 bg-gradient-navy">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-primary-foreground"
        >
          Results That Speak
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-serif font-bold text-gradient-gold mb-2">
                {s.value}
              </div>
              <p className="text-sm text-primary-foreground/70">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
