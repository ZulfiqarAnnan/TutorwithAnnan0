import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Annan helped me raise my SAT score by 200 points. His strategies for the math section were game-changing. I got into my dream school!",
    name: "Sarah M.",
    role: "SAT Student",
  },
  {
    quote: "After working with Annan on my resume and interview prep, I landed three offers in consulting. His negotiation tips alone were worth it — I got a $15K bump.",
    name: "James K.",
    role: "Career Coaching Client",
  },
  {
    quote: "Annan's guidance on my college essays was incredible. He helped me find my authentic voice and craft a narrative that stood out. Accepted to 4 out of 5 target schools.",
    name: "Priya R.",
    role: "College Applicant",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">People Talk About Us</h2>
          <p className="text-muted-foreground">What students and clients say about working with me.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-card rounded-xl p-8 border border-border relative"
            >
              <Quote className="w-8 h-8 text-accent/40 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.quote}"</p>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
