import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import CodeBlock from "@/components/CodeBlock";
import {
  BookOpen,
  Volume2,
  Languages,
  Search,
  FileText,
  Calendar,
} from "lucide-react";

const endpoints = [
  {
    icon: BookOpen,
    method: "GET",
    path: "/v1/surah/{number}",
    title: "Get Surah",
    description: "Retrieve a complete Surah with all verses, translations, and metadata.",
    example: `fetch('https://api.quranapi.dev/v1/surah/1')
  .then(res => res.json())
  .then(data => console.log(data))`,
    response: `{
  "number": 1,
  "name": "Al-Fatihah",
  "englishName": "The Opening",
  "revelationType": "Meccan",
  "numberOfAyahs": 7,
  "ayahs": [...]
}`,
  },
  {
    icon: FileText,
    method: "GET",
    path: "/v1/page/{number}",
    title: "Get Page",
    description: "Get Quran content by page number (1-604) with all verses on that page.",
    example: `fetch('https://api.quranapi.dev/v1/page/1')
  .then(res => res.json())
  .then(data => console.log(data))`,
    response: `{
  "page": 1,
  "juz": 1,
  "ayahs": [
    {
      "surah": 1,
      "number": 1,
      "text": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      "translation": "In the name of Allah..."
    }
  ]
}`,
  },
  {
    icon: Languages,
    method: "GET",
    path: "/v1/surah/{number}/translation/{lang}",
    title: "Get Translation",
    description: "Get Surah with specific translation (en, ur, fr, ar, tr, etc.).",
    example: `fetch('https://api.quranapi.dev/v1/surah/1/translation/en')
  .then(res => res.json())
  .then(data => console.log(data))`,
    response: `{
  "surah": 1,
  "name": "Al-Fatihah",
  "translation": "english",
  "translator": "Sahih International",
  "verses": [...]
}`,
  },
  {
    icon: Volume2,
    method: "GET",
    path: "/v1/audio/surah/{number}/{reciter}",
    title: "Get Audio URL",
    description: "Get MP3 audio URLs for Surah recitations by different reciters.",
    example: `fetch('https://api.quranapi.dev/v1/audio/surah/1/mishary')
  .then(res => res.json())
  .then(data => console.log(data))`,
    response: `{
  "surah": 1,
  "reciter": "Mishary Rashid Alafasy",
  "audioUrl": "https://cdn.quranapi.dev/audio/...",
  "format": "mp3",
  "bitrate": "128kbps"
}`,
  },
  {
    icon: Search,
    method: "GET",
    path: "/v1/hadith/{collection}/{book}/{number}",
    title: "Get Hadith",
    description: "Access authentic Hadith from major collections (bukhari, muslim, etc.).",
    example: `fetch('https://api.quranapi.dev/v1/hadith/bukhari/1/1')
  .then(res => res.json())
  .then(data => console.log(data))`,
    response: `{
  "collection": "Sahih Bukhari",
  "book": 1,
  "hadithNumber": 1,
  "narrator": "Umar bin Al-Khattab",
  "text": "I heard Allah's Messenger...",
  "grade": "Sahih"
}`,
  },
  {
    icon: Calendar,
    method: "GET",
    path: "/v1/verse-of-day",
    title: "Verse of the Day",
    description: "Get a curated verse of the day with translation (changes daily).",
    example: `fetch('https://api.quranapi.dev/v1/verse-of-day')
  .then(res => res.json())
  .then(data => console.log(data))`,
    response: `{
  "surah": 2,
  "ayah": 255,
  "text": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ...",
  "translation": "Allah - there is no deity...",
  "date": "2025-01-15"
}`,
  },
];

const Docs = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <BookOpen className="w-4 h-4 text-accent-teal" />
              <span className="text-sm font-medium">API Documentation</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              <span className="gradient-text">Documentation</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Complete Islamic content API with Quran, Hadith, translations, and audio.
              No authentication required - just start making requests!
            </p>

            <Card className="glass p-6">
              <h2 className="text-lg font-heading font-semibold mb-4">
                Base URL
              </h2>
              <code className="text-accent-teal font-mono">
                https://api.quranapi.dev
              </code>

              <div className="mt-6">
                <h3 className="text-sm font-semibold mb-2">Quick Start</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  All endpoints return JSON and require no authentication. CORS is
                  enabled for all origins. Perfect for web, mobile, and desktop apps.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full text-xs glass">
                    ✓ No API Key
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs glass">
                    ✓ No Rate Limits
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs glass">
                    ✓ CORS Enabled
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs glass">
                    ✓ Free Forever
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/30">
                <h3 className="text-sm font-semibold mb-2 text-primary">Available Features</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Complete Quran text (all 114 Surahs, 6236 verses)</li>
                  <li>• 20+ translations in multiple languages</li>
                  <li>• Page-based reading (604 pages)</li>
                  <li>• Tajweed color-coded text option</li>
                  <li>• Audio recitations from 10+ famous reciters</li>
                  <li>• Hadith from Sahih Bukhari, Muslim, Abu Dawud, etc.</li>
                  <li>• Search by Surah, Juz, Page, or verse number</li>
                </ul>
              </div>
            </Card>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-12">
            {endpoints.map((endpoint, index) => (
              <motion.div
                key={endpoint.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <endpoint.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 rounded text-xs font-mono font-semibold bg-accent-teal/20 text-accent-teal">
                          {endpoint.method}
                        </span>
                        <code className="text-sm font-mono text-foreground">
                          {endpoint.path}
                        </code>
                      </div>
                      <h3 className="text-2xl font-heading font-bold mb-2">
                        {endpoint.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {endpoint.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
                        Example Request
                      </h4>
                      <CodeBlock code={endpoint.example} />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
                        Response
                      </h4>
                      <CodeBlock code={endpoint.response} language="json" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mt-16"
          >
            <Card className="glass p-8">
              <h2 className="text-2xl font-heading font-bold mb-4">
                Available Reciters
              </h2>
              <p className="text-muted-foreground mb-4">
                High-quality audio recitations from world-renowned Qaris:
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Mishary Rashid Alafasy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Abdul Basit</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Saad Al-Ghamdi</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Maher Al-Muaiqly</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Ahmed Al-Ajmy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Hani Ar-Rifai</span>
                </div>
              </div>
            </Card>

            <Card className="glass p-8 mt-6">
              <h2 className="text-2xl font-heading font-bold mb-4">
                Need Help?
              </h2>
              <p className="text-muted-foreground mb-4">
                Have questions or suggestions? We'd love to hear from you!
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-glow transition-colors"
                >
                  GitHub →
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-glow transition-colors"
                >
                  Twitter →
                </a>
                <a
                  href="mailto:support@quranapi.dev"
                  className="text-primary hover:text-primary-glow transition-colors"
                >
                  Email →
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Docs;
