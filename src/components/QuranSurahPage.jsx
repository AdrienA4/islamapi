import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function QuranSurahPage() {
  const { pageNumber, surahName } = useParams();
  const [surah, setSurah] = useState(null);

  useEffect(() => {
    fetch(`/api/quran/${pageNumber}`)
      .then(res => res.json())
      .then(data => setSurah(data));
  }, [pageNumber]);

  if (!surah) return <div>Loading...</div>;

  return (
    <div>
      <h1>{surah.name}</h1>
      <ul>
        {surah.ayahs.map(ayah => (
          <li key={ayah.number}>
            {ayah.number}. {ayah.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuranSurahPage;