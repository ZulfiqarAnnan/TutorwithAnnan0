import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

const BookingSection = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  return (
    <section id="booking" className="py-24 bg-card">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Let's Make Something<br />Amazing Together.
          </h2>
          <p className="text-muted-foreground">Pick a date and time to get started.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-background rounded-2xl border border-border p-8 md:flex gap-8"
        >
          <div className="flex-1 flex justify-center mb-6 md:mb-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(d) => d < new Date() || d.getDay() === 0}
              className="pointer-events-auto"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
              {date ? `Available on ${date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}` : "Select a date"}
            </h3>
            {date && (
              <div className="grid grid-cols-2 gap-2 mb-6">
                {timeSlots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium border transition-colors",
                      selectedTime === t
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:border-accent"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
            {date && selectedTime && (
              <button className="w-full px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity">
                Confirm Booking
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
