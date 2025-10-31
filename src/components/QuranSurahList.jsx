import React, { useEffect, useState } from 'react';

function QuranSurahList({ onSelectSurah }) {
  const [surahs, setSurahs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/quran')
      .then(res => res.json())
      .then(data => setSurahs(data))
      .catch(error => console.error('Error fetching surahs:', error));
  }, []);

  return (
    <div>
      <h2>Surah List</h2>
      <ul>
        {surahs.map(surah => (
          <li key={surah.number}>
            <button onClick={() => onSelectSurah(surah.number)}>
              {surah.name} ({surah.ayahCount} ayahs)
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuranSurahList;