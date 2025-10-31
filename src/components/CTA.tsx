import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent-teal/20 to-accent-gold/30" />
      
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center glass p-12 rounded-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Build Your <span className="gradient-text">Islamic App</span>?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of developers using QuranAPI to bring Islamic content
            to Muslims around the world.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/docs">
              <Button size="lg" className="bg-primary hover:bg-primary-glow transition-all glow group">
                Read Documentation
                <BookOpen className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="glass group">
              View on GitHub
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
