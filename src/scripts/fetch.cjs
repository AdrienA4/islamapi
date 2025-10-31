const axios = require("axios");
const fs = require("fs");
const path = require("path");

async function fetchQuranData() {
  const dataDir = path.resolve(__dirname, "../data");
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const quranData = [];

  // First, get all surahs information - using the correct endpoint
  try {
    const surahsRes = await axios.get("https://api.alquran.cloud/v1/surah");
    const surahs = surahsRes.data.data;

    for (const surah of surahs) {
      console.log(`Fetching surah ${surah.number}: ${surah.englishName}...`);

      try {
        // 1️⃣ Fetch Arabic text with audio
        const arabicRes = await axios.get(
          `https://api.alquran.cloud/v1/surah/${surah.number}/editions/quran-uthmani,ar.alafasy`
        );
        const arabicData = arabicRes.data.data;

        // Extract Arabic text and audio from the response
        const uthmaniEdition = arabicData.find(ed => ed.edition.identifier === 'quran-uthmani');
        const audioEdition = arabicData.find(ed => ed.edition.identifier === 'ar.alafasy');

        const arabicVerses = uthmaniEdition ? uthmaniEdition.ayahs : [];
        const audioVerses = audioEdition ? audioEdition.ayahs : [];

        // 2️⃣ Fetch English translation
        let englishVerses = [];
        try {
          const englishRes = await axios.get(
            `https://api.alquran.cloud/v1/surah/${surah.number}/en.sahih`
          );
          englishVerses = englishRes.data.data.ayahs || [];
        } catch (error) {
          console.log(`  No English translation available for surah ${surah.number}`);
        }

        // Create maps for translations and audio
        const translationMap = {};
        englishVerses.forEach(verse => {
          translationMap[verse.numberInSurah] = verse.text;
        });

        const audioMap = {};
        audioVerses.forEach(verse => {
          audioMap[verse.numberInSurah] = verse.audio;
        });

        // 3️⃣ Build ayahs array
        const ayahs = arabicVerses.map((ayah) => ({
          number: ayah.numberInSurah,
          arabic: ayah.text,
          tajweed: ayah.text, // AlQuran.cloud doesn't provide separate tajweed text
          translation: translationMap[ayah.numberInSurah] || "",
          audio: audioMap[ayah.numberInSurah] || null
        }));

        // Full surah audio (array of ayah audios)
        const surahAudio = ayahs.map(a => a.audio).filter(Boolean);

        quranData.push({
          number: surah.number,
          name: surah.name,
          englishName: surah.englishName,
          ayahCount: surah.numberOfAyahs,
          audio: surahAudio,
          ayahs
        });

        console.log(`✓ Fetched surah ${surah.number}: ${surah.englishName} with ${ayahs.length} ayahs`);
        console.log(`  Sample - Ayah 1: Arabic: ${ayahs[0].arabic ? '✓' : '✗'}, Translation: ${ayahs[0].translation ? '✓' : '✗'}, Audio: ${ayahs[0].audio ? '✓' : '✗'}`);

      } catch (error) {
        console.error(`✗ Failed to fetch surah ${surah.number}:`, error.message);
        continue;
      }

      // Add delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }

  } catch (error) {
    console.error("Failed to fetch surah list:", error.message);
    return;
  }

  // Sort by surah number
  quranData.sort((a, b) => a.number - b.number);

  fs.writeFileSync(path.join(dataDir, "quran.json"), JSON.stringify(quranData, null, 2));
  console.log(`✅ Quran data saved to ../data/quran.json (${quranData.length} surahs)`);
  
  // Print summary
  const totalAyahs = quranData.reduce((sum, surah) => sum + surah.ayahs.length, 0);
  const ayahsWithTranslation = quranData.reduce((sum, surah) => 
    sum + surah.ayahs.filter(ayah => ayah.translation).length, 0);
  const ayahsWithAudio = quranData.reduce((sum, surah) => 
    sum + surah.ayahs.filter(ayah => ayah.audio).length, 0);
  
  console.log(`📊 Summary: ${totalAyahs} total ayahs, ${ayahsWithTranslation} with translations, ${ayahsWithAudio} with audio`);
}

fetchQuranData().catch(console.error);