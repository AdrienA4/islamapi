const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());

const quranData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/quran.json'), 'utf8'));
const CACHE_FILE = path.join(__dirname, 'tajweed-cache.json');
let tajweedCache = {};
try {
  if (fs.existsSync(CACHE_FILE)) {
    const raw = fs.readFileSync(CACHE_FILE, 'utf8');
    tajweedCache = JSON.parse(raw) || {};
    console.log(`Loaded tajweed cache (${Object.keys(tajweedCache).length} entries)`);
  }
} catch (err) {
  console.error('Failed to load tajweed cache:', err);
  tajweedCache = {};
}

function saveTajweedCache() {
  try {
    const tmp = CACHE_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(tajweedCache));
    fs.renameSync(tmp, CACHE_FILE);
  } catch (err) {
    console.error('Failed to save tajweed cache:', err);
  }
}

const https = require('https');

function fetchQuraniTajweed(location) {
  return new Promise((resolve, reject) => {
    const apiKey = process.env.QURANI_API_KEY || null;
    const url = `https://api.qurani.ai/gw/qh/v1/word/tajweed?location=${encodeURIComponent(location)}`;
    const options = new URL(url);
    const reqOpts = {
      hostname: options.hostname,
      path: options.pathname + options.search,
      method: 'GET',
      headers: {}
    };
    if (apiKey) {
      reqOpts.headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const req = https.request(reqOpts, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(json);
        } catch (err) {
          reject(err);
        }
      });
    });
    req.on('error', (err) => reject(err));
    req.end();
  });
}

// Returns tajweed rules for every word in the given ayah (surah:ayah:index)
app.get('/api/tajweed/surah/:surah/ayah/:ayah', async (req, res) => {
  const surahNum = parseInt(req.params.surah, 10);
  const ayahNum = parseInt(req.params.ayah, 10);
  const surah = quranData.find(s => s.number === surahNum);
  if (!surah || !surah.ayahs || !surah.ayahs[ayahNum - 1]) {
    return res.status(404).json({ error: 'Ayah not found' });
  }

  const ayah = surah.ayahs[ayahNum - 1];
  // naive split into words by whitespace; this is what the external API expects for position
  const words = ayah.arabic.trim().split(/\s+/).filter(Boolean);

  try {
    const results = await Promise.all(words.map(async (_word, idx) => {
      const location = `${surahNum}:${ayahNum}:${idx + 1}`;
      if (tajweedCache[location]) return { location, data: tajweedCache[location] };
      const json = await fetchQuraniTajweed(location);
      tajweedCache[location] = json;
      // persist cache to disk so repeated server restarts keep results
      try { saveTajweedCache(); } catch (err) { console.error('Error saving tajweed cache:', err); }
      return { location, data: json };
    }));
    res.json({ location: `${surahNum}:${ayahNum}`, words: results });
  } catch (err) {
    console.error('Error fetching tajweed from qurani.ai:', err);
    res.status(500).json({ error: 'Failed to fetch tajweed rules' });
  }
});

app.get('/api/quran', (req, res) => {
  res.json(quranData);
});

app.get('/api/quran/:number', (req, res) => {
  const surah = quranData.find(s => s.number === parseInt(req.params.number));
  if (surah) {
    res.json(surah);
  } else {
    res.status(404).json({ error: 'Surah not found' });
  }
});

app.get('/api/audio/bismillah', (req, res) => {
  try {
    const bismillahUrl = 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3'
    res.redirect(bismillahUrl);
  } catch (err) {
    console.error('Error resolving bismillah audio:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/audio/surah/:number', (req, res) => {
  const surah = quranData.find(s => s.number === parseInt(req.params.number));
  if (surah) {
    const reciterFull = "mishari-rashid-alafasy"; 
    const surahNum = surah.number.toString().padStart(3, '0');
    const fullSurahUrl = `https://download.quranicaudio.com/quran/${reciterFull}/${surahNum}.mp3`;

    if (surah.audio && surah.audio.length > 0) {
      const audioUrls = surah.audio;
      const bismillahUrl = quranData[0].ayahs[0].audio;
      if (surah.number === 9) {
        res.json({
          audio: fullSurahUrl,
          audioList: audioUrls,
          hasBismillah: false
        });
      } else {
        res.json({
          audio: fullSurahUrl,
          audioList: audioUrls,
          bismillah: bismillahUrl,
          hasBismillah: true
        });
      }
    } else {
      res.status(404).json({ error: 'Audio not found' });
    }
  } else {
    res.status(404).json({ error: 'Surah not found' });
  }
});

app.get('/api/audio/surah/:number/ayah/:ayah', (req, res) => {
  const surah = quranData.find(s => s.number === parseInt(req.params.number));
  if (surah) {
    const ayahNum = parseInt(req.params.ayah);
    if (ayahNum && surah.ayahs && surah.ayahs[ayahNum - 1]) {
      const audioUrl = surah.ayahs[ayahNum - 1].audio;
      res.json({ audio: audioUrl });
    } else {
      res.status(404).json({ error: 'Ayah audio not found' });
    }
  } else {
    res.status(404).json({ error: 'Surah not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Quran API server running on http://localhost:${PORT}`);
});