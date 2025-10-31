import React, { useState, useRef, useEffect } from 'react';
import { Button } from './button';
import { Slider } from './slider';
import { Volume2, Pause, Play, RotateCcw, Volume1, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AudioPlayerProps {
  playlist: string | string[];
  onEnded?: () => void;
  className?: string;
  autoPlay?: boolean;
}

export function AudioPlayer({ playlist, onEnded, className, autoPlay = false }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioUrls = Array.isArray(playlist) ? playlist.filter(Boolean) : (playlist ? [playlist] : []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    // reset to first track when playlist changes
    setCurrentTrackIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(!!autoPlay);
  }, [playlist, autoPlay]);

  useEffect(() => {
    // whenever the currentTrackIndex changes, load and optionally play
    if (!audioRef.current) return;
    audioRef.current.load();
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrackIndex]);

  const handleTrackEnd = () => {
    if (currentTrackIndex < audioUrls.length - 1) {
      setCurrentTrackIndex((i) => i + 1);
    } else {
      setIsPlaying(false);
      if (onEnded) onEnded();
    }
  };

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

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSliderChange = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const restart = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      audioRef.current.play().catch(() => setIsPlaying(false));
      setIsPlaying(true);
    }
  };

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className={cn("flex items-center gap-2 min-w-[300px]", className)}>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleTrackEnd}
      >
        {audioUrls[currentTrackIndex] && (
          <source src={audioUrls[currentTrackIndex]} />
        )}
      </audio>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={togglePlay}
        className="h-8 w-8 p-0"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4" />
        )}
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={restart}
        className="h-8 w-8 p-0"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>

      <div className="flex-1 flex items-center gap-2">
        <span className="text-sm w-12 text-muted-foreground">
          {formatTime(currentTime)}
        </span>
        <Slider
          value={[currentTime]}
          max={duration}
          step={0.1}
          onValueChange={handleSliderChange}
          className="flex-1"
        />
        <span className="text-sm w-12 text-muted-foreground">
          {formatTime(duration)}
        </span>
      </div>

      <div className="relative"
        onMouseEnter={() => setShowVolumeSlider(true)}
        onMouseLeave={() => setShowVolumeSlider(false)}
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setVolume(volume === 0 ? 1 : 0)}
          className="h-8 w-8 p-0"
        >
          <VolumeIcon className="h-4 w-4" />
        </Button>
        {showVolumeSlider && (
          <div className="absolute bottom-full right-0 mb-2 p-2 bg-background border rounded-lg shadow-lg z-50">
            <Slider
              orientation="vertical"
              value={[volume]}
              max={1}
              step={0.01}
              onValueChange={handleVolumeChange}
              className="h-24"
            />
          </div>
        )}
      </div>
    </div>
  );
}