import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Code2, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent-teal/10 to-accent-gold/20" />
      
      {/* Animated orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 right-20 w-96 h-96 bg-primary/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-accent-gold/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <BookOpen className="w-4 h-4 text-accent-teal" />
            <span className="text-sm font-medium">Free & Comprehensive Islamic API</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl md:text-7xl font-heading font-bold mb-6 leading-tight"
          >
            Complete Islamic Content
            <br />
            <span className="gradient-text">In One API</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            Access the complete Quran with multiple translations, authentic Hadith
            collections, high-quality audio recitations, and more through our simple
            REST API. Perfect for Islamic apps and websites.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/docs">
              <Button size="lg" className="bg-primary hover:bg-primary-glow transition-all glow group">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/quran/1/al-fatihah">
              <Button size="lg" variant="outline" className="glass">
                <BookOpen className="w-4 h-4 mr-2" />
                Read Quran
              </Button>
            </Link>
          </motion.div>

          {/* Code preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 glass p-6 rounded-xl max-w-2xl mx-auto text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground font-mono">GET Request</span>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
            </div>
            <pre className="font-mono text-sm overflow-x-auto">
              <code className="text-accent-teal">fetch</code>
              <code className="text-foreground">(</code>
              <code className="text-green-400">'https://api.quranapi.dev/v1/surah/1'</code>
              <code className="text-foreground">)</code>
              <br />
              <code className="text-muted-foreground">  .</code>
              <code className="text-accent-teal">then</code>
              <code className="text-foreground">(</code>
              <code className="text-orange-400">res</code>
              <code className="text-muted-foreground"> =&gt; </code>
              <code className="text-orange-400">res</code>
              <code className="text-muted-foreground">.</code>
              <code className="text-accent-teal">json</code>
              <code className="text-foreground">())</code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
