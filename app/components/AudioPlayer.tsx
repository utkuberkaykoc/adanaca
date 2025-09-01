'use client';

import { FC, useState, useRef } from 'react';

interface AudioPlayerProps {
  audioSrc: string;
}

const AudioPlayer: FC<AudioPlayerProps> = ({ audioSrc }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  const buttonStyle = {
    backgroundColor: '#f97316',
    color: 'white',
    borderRadius: '9999px',
    padding: '0.75rem',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    marginTop: '1rem'
  };

  const textStyle = {
    marginLeft: '0.5rem',
    fontSize: '0.875rem',
    color: '#4b5563'
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={togglePlay}
        style={buttonStyle}
        aria-label={isPlaying ? 'Durdur' : 'Dinle'}
      >
        {isPlaying ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
      </button>
      <span style={textStyle}>
        {isPlaying ? 'Oynatılıyor...' : 'Telaffuzu dinle'}
      </span>
      <audio 
        ref={audioRef} 
        src={audioSrc} 
        onEnded={handleEnded}
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default AudioPlayer;