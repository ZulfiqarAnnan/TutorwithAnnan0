import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-foreground">About Me</h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I'm Annan Zulfiqar — a UVA McIntire graduate (B.S. Commerce, CS Minor, 3.9 GPA) and Echols Scholar recognized in the top 5% of my class. As a member of the Echols Council, I've guided fellow scholars through resume writing, LinkedIn optimization, and career strategy. I've worked in strategy consulting, M&A, and fintech, giving me a unique lens on both academic and professional development.
            </p>
            <p>
              I scored 1500+ on the SAT and have deep expertise in STEM subjects including Calculus, Statistics, Data Structures, and Economics. Through my leadership roles, I've helped peers and students craft winning college applications, optimize their professional profiles, and navigate job searches — culminating in 3+ offers above $90K.
            </p>
            <p>
              My approach is personal, structured, and results-driven. Whether you're aiming for a top SAT score, navigating college admissions, or landing your dream job, I bring the same analytical rigor from my consulting career to every tutoring session.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Education</h3>
            <p className="text-sm text-muted-foreground font-semibold">University of Virginia, McIntire School of Commerce</p>
            <p className="text-sm text-muted-foreground">B.S. Commerce (Management & IT) | CS Minor</p>
          </div>
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Experience</h3>
            <p className="text-sm text-muted-foreground">Strategy & M&A Analyst at Flagship Advisory Partners</p>
            <p className="text-sm text-muted-foreground">Management Consultant at Curtis & Co</p>
          </div>
          <div className="md:col-span-2 bg-card rounded-xl p-6 border border-border">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Awards & Certifications</h3>
            <p className="text-sm text-muted-foreground">Echols Scholar (Top 5%) • Dean's List • AWS, Agile, MySQL Certified</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
