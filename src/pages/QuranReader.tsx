import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "@/styles/tajweed.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { AudioPlayer } from "@/components/ui/audio-player";
import { SimpleAudioButton } from "@/components/ui/simple-audio-button";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  Bookmark,
  Share2,
} from "lucide-react";

const TOTAL_SURAHS = 114;

const QuranReader = () => {
  const { pageNumber, surahName } = useParams();
  const navigate = useNavigate();
  const [showTajweed, setShowTajweed] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [fontSize, setFontSize] = useState("text-3xl");
  const [ayahs, setAyahs] = useState([]);
  const [surah, setSurah] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isPlayingFullSurah, setIsPlayingFullSurah] = useState(false);
  const [surahAudioUrls, setSurahAudioUrls] = useState<string[]>([]);
  const [surahAudioFullUrl, setSurahAudioFullUrl] = useState("");
  const [bismillahUrl, setBismillahUrl] = useState("");
  const [hasBismillah, setHasBismillah] = useState(true);
  const [bismillahText, setBismillahText] = useState("");
  const [tajweedHtmlByAyah, setTajweedHtmlByAyah] = useState<Record<number, string>>({});

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch(`http://localhost:3001/api/quran/${pageNumber}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch surah");
        return res.json();
      })
          .then((data) => {
        setSurah(data);
        setAyahs(data.ayahs || []);
          fetch(`http://localhost:3001/api/audio/surah/${pageNumber}`)
          .then(res => res.json())
          .then(data => {
            // backend returns `audio` (full surah mp3 string) and `audioList` (per-verse array)
            if (data.audio) {
              setSurahAudioFullUrl(typeof data.audio === 'string' ? data.audio : '');
            }
            if (data.audioList) {
              setSurahAudioUrls(Array.isArray(data.audioList) ? data.audioList : []);
            } else if (data.audio && Array.isArray(data.audio)) {
              setSurahAudioUrls(data.audio);
            }
            setBismillahUrl(data.bismillah || "");
            setHasBismillah(data.hasBismillah);

            // set bismillah text: if current surah is 1, use its first ayah text (already in data),
            // otherwise fetch surah 1 text to use for the bismillah display.
            if (parseInt(pageNumber, 10) === 1) {
              // Surah 1 includes the bismillah as the first ayah in quran.json
              const firstAyah = data.ayahs && data.ayahs[0] ? data.ayahs[0].arabic : '';
              setBismillahText(firstAyah || 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ');
            } else if (data.hasBismillah) {
              fetch('http://localhost:3001/api/quran/1')
                .then(r => r.json())
                .then(s1 => {
                  const text = s1 && s1.ayahs && s1.ayahs[0] ? s1.ayahs[0].arabic : '';
                  setBismillahText(text || 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ');
                })
                .catch(() => setBismillahText('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'));
            }
          })
          .catch(console.error);
        
        setLoading(false);
      })
      .catch((err) => {
        setError("Could not load surah.");
        setLoading(false);
      });
  }, [pageNumber]);

  const pageNum = parseInt(pageNumber, 10);
  const buildTajweedHtml = (text: string) => {
    if (!text) return '';
    const ghunnahLetters = new Set(['ن', 'م']);
    const qalqalahLetters = new Set(['ق', 'ط', 'ب', 'ج', 'د']);
    // This is a best-effort character mapping. Precise tajweed requires
    // annotated HTML or a parser; these mappings aim to improve coloring
    // compared to the previous behavior which used letter selectors in CSS.
    return Array.from(text).map((char) => {
      // Shadda (gemination) — give a distinct visual emphasis
      if (char === 'ّ') return `<span class="shadda">${char}</span>`;
      // Sukun — silent sign
      if (char === 'ْ') return `<span class="silent">${char}</span>`;
      // Madd signs — small madd or dagger alif variants
      if (char === 'ٰ' || char === 'ٓ' || char === 'ـ') return `<span class="madd">${char}</span>`;
      // Ghunnah letters (often nasalized) — highlight
      if (ghunnahLetters.has(char)) return `<span class="ghunnah">${char}</span>`;
      // Qalqalah letters — bouncing consonants
      if (qalqalahLetters.has(char)) return `<span class="qalqalah">${char}</span>`;
      // Default: output character unchanged
      return char;
    }).join('');
  };

  // Build HTML for a whole ayah from the qurani.ai word-level tajweed response
  const buildAyahHtmlFromQurani = (wordsResponse) => {
    // wordsResponse: array of { location, data }
    if (!wordsResponse || !Array.isArray(wordsResponse.words)) return '';
    const parts = wordsResponse.words.map((w) => {
      const json = w.data;
      // defensive paths: data.data.tajweed.text, data.data.tajweed.rules
      const taj = json && json.data && json.data.tajweed ? json.data.tajweed : null;
      const wordText = (taj && taj.text) ? taj.text : (json && json.data && json.data.location ? '' : '');
      if (!taj || !Array.isArray(taj.rules) || taj.rules.length === 0) return wordText;

      // create char array with classes
      const chars = Array.from(wordText).map(ch => ({ ch, classes: new Set() }));

      taj.rules.forEach((rule) => {
        const cls = rule.cls || rule.class || null;
        if (!cls || !Array.isArray(rule.spans)) return;
        rule.spans.forEach((sp) => {
          const off = typeof sp.offset === 'number' ? sp.offset : (sp.off || 0);
          const len = typeof sp.len === 'number' ? sp.len : (sp.length || sp.l || 1);
          for (let i = off; i < off + len && i < chars.length; i++) {
            chars[i].classes.add(cls);
          }
        });
      });

      // merge consecutive chars with same classes into spans
      let html = '';
      let i = 0;
      while (i < chars.length) {
        const clsList = Array.from(chars[i].classes).join(' ');
        let j = i + 1;
        while (j < chars.length && Array.from(chars[j].classes).join(' ') === clsList) j++;
        const slice = chars.slice(i, j).map(x => x.ch).join('');
        if (clsList) {
          html += `<span class="${clsList}">${slice}</span>`;
        } else {
          html += slice;
        }
        i = j;
      }
      return html;
    });
    return parts.join(' ');
  };
  const fullSurahPlaylist = (() => {
    if (surahAudioFullUrl) {
      return hasBismillah ? [bismillahUrl, surahAudioFullUrl] : [surahAudioFullUrl];
    }
    return hasBismillah ? [bismillahUrl, ...surahAudioUrls] : surahAudioUrls;
  })();

  // When tajweed toggle is enabled, fetch word-level tajweed for each ayah lazily
  useEffect(() => {
    if (!showTajweed) return;
    if (!ayahs || ayahs.length === 0) return;
    ayahs.forEach((ayah) => {
      if (tajweedHtmlByAyah[ayah.number]) return;
      fetch(`http://localhost:3001/api/tajweed/surah/${pageNum}/ayah/${ayah.number}`)
        .then(r => r.json())
        .then(data => {
          const html = buildAyahHtmlFromQurani(data);
          if (html) {
            setTajweedHtmlByAyah(prev => ({ ...prev, [ayah.number]: html }));
          }
        })
        .catch(err => {
          // fallback is already implemented in rendering
          console.error('Failed to fetch tajweed for', pageNum, ayah.number, err);
        });
    });
  }, [showTajweed, ayahs, pageNum]);

  const surahSlugs = [
    "al-fatihah", "al-baqarah", "ali-imran", "an-nisa", "al-maidah", "al-anam", "al-araf", "al-anfal", "at-tawbah", "yunus",
    "hood", "yusuf", "ar-rad", "ibrahim", "al-hijr", "an-nahl", "al-isra", "al-kahf", "maryam", "taha",
    "al-anbiya", "al-hajj", "al-muminun", "an-nur", "al-furqan", "ash-shuara", "an-naml", "al-qasas", "al-ankabut", "ar-rum",
    "luqman", "as-sajdah", "al-ahzab", "saba", "fatir", "yasin", "as-saffat", "sad", "az-zumar", "ghafir",
    "fussilat", "ash-shura", "az-zukhruf", "ad-dukhan", "al-jathiyah", "al-ahqaf", "muhammad", "al-fath", "al-hujurat", "qaf",
    "adh-dhariyat", "at-tur", "an-najm", "al-qamar", "ar-rahman", "al-waqiah", "al-hadid", "al-mujadila", "al-hashr", "al-mumtahanah",
    "as-saff", "al-jumuah", "al-munafiqun", "at-taghabun", "at-talaq", "at-tahrim", "al-mulk", "al-qalam", "al-haqqah", "al-maarij",
    "nuh", "al-jinn", "al-muzzammil", "al-muddathir", "al-qiyamah", "al-insan", "al-mursalat", "an-naba", "an-naziat", "abasa",
    "at-takwir", "al-infitar", "al-mutaffifin", "al-inshiqaq", "al-buruj", "at-tariq", "al-ala", "al-ghashiyah", "al-fajr", "al-balad",
    "ash-shams", "al-layl", "ad-duha", "ash-sharh", "at-tin", "al-alaq", "al-qadr", "al-bayyinah", "az-zalzalah", "al-adiyat",
    "al-qariah", "at-takathur", "al-asr", "al-humazah", "al-fil", "quraysh", "al-maun", "al-kawthar", "al-kafirun", "an-nasr",
    "al-masad", "al-ikhlas", "al-falaq", "an-nas"
];

  const handlePrev = () => {
    if (pageNum > 1) {
      navigate(`/quran/${pageNum - 1}/${surahSlugs[pageNum - 2]}`);
    }
  };

  const handleNext = () => {
    if (pageNum < TOTAL_SURAHS) {
      navigate(`/quran/${pageNum + 1}/${surahSlugs[pageNum]}`);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-4">
                  <div>
                    <h1 className="text-4xl font-heading font-bold mb-2 capitalize">
                      {surah?.englishName || surahName?.replace("-", " ")}
                    </h1>
                    <p className="text-muted-foreground">
                      Page {pageNumber} • {surah?.name || "Loading..."}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="glass mt-2"
                    onClick={() => setIsPlayingFullSurah(true)}
                  >
                    <Volume2 className="w-4 h-4 mr-2" />
                    Play Surah
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {pageNum > 1 && (
                  <Button variant="outline" size="sm" className="glass" onClick={handlePrev}>
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                )}
                {pageNum < TOTAL_SURAHS && (
                  <Button variant="outline" size="sm" className="glass" onClick={handleNext}>
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Controls */}
            <Card className="glass p-6">
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    id="tajweed"
                    checked={showTajweed}
                    onCheckedChange={setShowTajweed}
                  />
                  <Label htmlFor="tajweed" className="cursor-pointer">
                    Tajweed Colors
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="translation"
                    checked={showTranslation}
                    onCheckedChange={setShowTranslation}
                  />
                  <Label htmlFor="translation" className="cursor-pointer">
                    Show Translation
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Label>Font Size:</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize("text-2xl")}
                    className={fontSize === "text-2xl" ? "bg-primary/20" : ""}
                  >
                    A
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize("text-3xl")}
                    className={fontSize === "text-3xl" ? "bg-primary/20" : ""}
                  >
                    A+
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize("text-4xl")}
                    className={fontSize === "text-4xl" ? "bg-primary/20" : ""}
                  >
                    A++
                  </Button>
                </div>
                <div className="ml-auto flex gap-2">
                    <Button variant="outline" size="sm" className="glass">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="glass">
                      <Share2 className="w-4 h-4" />
                    </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Quran Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            <Card className="glass p-12">
              {loading && <div className="text-center">Loading...</div>}
              {error && <div className="text-center text-red-500">{error}</div>}
              {!loading && !error && (
                <>
                  {/* Ayahs */}
                  <div className="space-y-8">
                    {/* Render Bismillah as a separate item before verse 1 when available */}
                    {hasBismillah && bismillahUrl && (
                      <motion.div
                        key="bismillah"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="group hover:bg-primary/5 p-4 rounded-lg transition-colors"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold">
                            {/* no numeric ayah for bismillah */}
                            بِسۡ
                          </div>
                          <div className="flex-1">
                            <div className={`arabic-text ${fontSize} leading-loose mb-3 tajweed-text`}>
                              {bismillahText || 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'}
                            </div>
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <SimpleAudioButton
                              audioUrl={bismillahUrl}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {ayahs.map((ayah, index) => {
                      // If this is Surah 1 and bismillah is shown separately, skip the
                      // first ayah (which is the bismillah) to avoid duplication.
                      if (pageNum === 1 && hasBismillah && ayah.number === 1) return null;
                      return (
                        <motion.div
                          key={ayah.number}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="group hover:bg-primary/5 p-4 rounded-lg transition-colors"
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold">
                              {ayah.number}
                            </div>
                            <div className="flex-1">
                              {showTajweed ? (
                                <div
                                  className={`arabic-text ${fontSize} leading-loose mb-3 tajweed-text`}
                                  dangerouslySetInnerHTML={{
                                    __html: tajweedHtmlByAyah[ayah.number]
                                      ? tajweedHtmlByAyah[ayah.number]
                                      : (ayah.tajweed 
                                          ? (ayah.tajweed.includes('[') 
                                              ? ayah.tajweed.replace(/\[(.*?)\{(.*?)\}\]/g, '<span class="$2">$1</span>')
                                              : buildTajweedHtml(ayah.tajweed))
                                          : ayah.arabic)
                                  }}
                                />
                              ) : (
                                <div className={`arabic-text ${fontSize} leading-loose mb-3`}>
                                  {ayah.arabic}
                                </div>
                              )}
                              {showTranslation && ayah.translation && (
                                <p className="text-muted-foreground text-base">
                                  {ayah.translation}
                                </p>
                              )}
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <SimpleAudioButton
                                audioUrl={`http://localhost:3001/api/audio/surah/${pageNumber}/ayah/${ayah.number}`}
                              />
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </>
              )}
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {pageNum > 1 ? (
                <Button variant="outline" className="glass" onClick={handlePrev}>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous Surah
                </Button>
              ) : (
                <div />
              )}
              <div className="text-sm text-muted-foreground">
                Surah {pageNumber} of {TOTAL_SURAHS}
              </div>
              {pageNum < TOTAL_SURAHS ? (
                <Button variant="outline" className="glass" onClick={handleNext}>
                  Next Surah
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <div />
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />

      {/* Fixed Bottom Audio Player */}
      {isPlayingFullSurah && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t p-4 shadow-lg">
          <div className="container mx-auto max-w-5xl">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-medium">
                  Playing: {surah?.englishName || surahName?.replace("-", " ")}
                </h3>
              </div>
              <div className="flex-1">
                {(bismillahUrl || surahAudioFullUrl || surahAudioUrls.length > 0) && (
                  <AudioPlayer 
                    // prefer full surah mp3 when available
                    playlist={fullSurahPlaylist}
                    onEnded={() => setIsPlayingFullSurah(false)}
                    autoPlay={true}
                    className="flex-1"
                  />
                )}
              </div>
              <div className="flex-1 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsPlayingFullSurah(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuranReader;