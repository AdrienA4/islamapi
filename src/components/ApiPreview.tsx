import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const sampleResponses = [
  {
    endpoint: "GET /v1/surah/1",
    description: "Get Surah Al-Fatihah",
    data: {
      number: 1,
      name: "Al-Fatihah",
      englishName: "The Opening",
      revelationType: "Meccan",
      numberOfAyahs: 7,
      ayahs: [
        {
          number: 1,
          text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful."
        }
      ]
    }
  },
  {
    endpoint: "GET /v1/hadith/bukhari/1",
    description: "Get Hadith from Sahih Bukhari",
    data: {
      collection: "Sahih Bukhari",
      bookNumber: 1,
      hadithNumber: 1,
      narrator: "Umar bin Al-Khattab",
      text: "I heard Allah's Messenger saying, 'The reward of deeds depends upon the intentions...'",
      grade: "Sahih"
    }
  },
  {
    endpoint: "GET /v1/page/1",
    description: "Get Quran page 1",
    data: {
      page: 1,
      juz: 1,
      ayahs: [
        {
          surah: 1,
          ayah: 1,
          text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful."
        }
      ]
    }
  }
];

const ApiPreview = () => {
  const [currentSample, setCurrentSample] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setCurrentSample((prev) => (prev + 1) % sampleResponses.length);
      setIsRefreshing(false);
    }, 500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(sampleResponses[currentSample].data, null, 2));
    toast.success("Copied to clipboard!");
  };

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
            See It In <span className="gradient-text">Action</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Try out our API right here. Click refresh to see different responses.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="glass p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-heading font-semibold mb-1">
                  {sampleResponses[currentSample].endpoint}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {sampleResponses[currentSample].description}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="glass"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={copyToClipboard}
                  className="glass"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <motion.div
              key={currentSample}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-background/50 p-6 rounded-lg border border-border/50"
            >
              <pre className="font-mono text-sm overflow-x-auto">
                <code className="text-foreground">
                  {JSON.stringify(sampleResponses[currentSample].data, null, 2)}
                </code>
              </pre>
            </motion.div>

            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Response time: 8ms</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ApiPreview;
