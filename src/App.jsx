import React, { useState } from 'react';
import QuranSurahList from './components/QuranSurahList';
import QuranSurahDetail from './components/QuranSurahDetail';

function App() {
  const [selectedSurah, setSelectedSurah] = useState(null);

  return (
    <div>
      <QuranSurahList onSelectSurah={setSelectedSurah} />
      {selectedSurah && <QuranSurahDetail surahNumber={selectedSurah} />}
    </div>
  );
}

export default App;