import { motion } from "framer-motion";
import { BookOpen, Volume2, Languages, Search, Zap, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "Complete Quran",
    description: "All 114 Surahs with verse-by-verse access, page numbers, and Juz divisions.",
    color: "text-primary",
  },
  {
    icon: Languages,
    title: "Multiple Translations",
    description: "20+ translations in various languages including English, Urdu, French, and more.",
    color: "text-accent-teal",
  },
  {
    icon: Volume2,
    title: "Audio Recitations",
    description: "High-quality MP3 recordings from renowned reciters like Mishary Rashid and Abdul Basit.",
    color: "text-accent-gold",
  },
  {
    icon: Search,
    title: "Hadith Collections",
    description: "Authentic Hadith from Sahih Bukhari, Sahih Muslim, and other major collections.",
    color: "text-primary-glow",
  },
  {
    icon: Zap,
    title: "Tajweed Views",
    description: "Toggle between regular text and color-coded Tajweed for proper recitation.",
    color: "text-accent-teal",
  },
  {
    icon: Heart,
    title: "Always Free",
    description: "Completely free with no rate limits for spreading Islamic knowledge.",
    color: "text-accent-gold",
  },
];

const Features = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Everything You Need for <span className="gradient-text">Islamic Apps</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive Islamic content API built for developers who want to create
            meaningful Islamic applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass p-6 h-full hover:border-primary/50 transition-all group cursor-pointer">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <feature.icon className={`w-12 h-12 mb-4 ${feature.color}`} />
                </motion.div>
                <h3 className="text-xl font-heading font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
