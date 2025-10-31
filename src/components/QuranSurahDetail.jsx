import React, { useEffect, useState } from 'react';

function QuranSurahDetail({ surahNumber }) {
  const [surah, setSurah] = useState(null);

  useEffect(() => {
    if (surahNumber) {
      fetch(`/api/quran/${surahNumber}`)
        .then(res => res.json())
        .then(data => setSurah(data));
    }
  }, [surahNumber]);

  if (!surah) return null;

  return (
    <div>
      <h2>{surah.name}</h2>
      <ul>
        {surah.ayahs.map(ayah => (
          <li key={ayah.number}>
            <span>{ayah.number}. {ayah.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuranSurahDetail;