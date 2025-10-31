import React, { useEffect, useState } from 'react';

function QuranList() {
  const [surahs, setSurahs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/quran')
      .then(res => res.json())
      .then(data => setSurahs(data));
  }, []);

  return (
    <div>
      <h1>Quran Surahs</h1>
      <ul>
        {surahs.map(surah => (
          <li key={surah.number}>
            {surah.name} ({surah.ayahCount} ayahs)
            {/* Link to surah details or audio */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuranList;