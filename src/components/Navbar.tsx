import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <BookOpen className="w-6 h-6 text-primary" />
            </motion.div>
            <span className="text-xl font-heading font-bold gradient-text">
              QuranAPI
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === "/" ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Home
            </Link>
            <Link
              to="/docs"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === "/docs" ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Documentation
            </Link>
            <Link
              to="/quran/1/al-fatihah"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname.startsWith("/quran") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Read Quran
            </Link>
            <Button size="sm" className="bg-primary hover:bg-primary-glow transition-all glow">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
