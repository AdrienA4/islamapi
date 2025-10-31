import React, { useState } from 'react';

function QuranAudioPlayer({ surahNumber, ayahNumber }) {
  const [audioUrl, setAudioUrl] = useState('');

  const fetchAudio = async () => {
    let url = '';
    if (ayahNumber) {
      url = `http://localhost:3001/api/audio/surah/${surahNumber}/ayah/${ayahNumber}`;
    } else {
      url = `http://localhost:3001/api/audio/surah/${surahNumber}`;
    }
    const res = await fetch(url);
    const data = await res.json();
    setAudioUrl(data.audio);
  };

  return (
    <div>
      <button onClick={fetchAudio}>
        {ayahNumber ? 'Play Ayah Audio' : 'Play Surah Audio'}
      </button>
      {audioUrl && (
        <audio controls src={audioUrl} autoPlay>
          Your browser does not support the audio element.
        </audio>
      )}
    </div>
  );
}

export default QuranAudioPlayer;