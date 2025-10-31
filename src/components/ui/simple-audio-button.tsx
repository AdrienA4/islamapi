import React, { useState, useRef, useEffect } from 'react';
import { Button } from './button';
import { Volume2, Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SimpleAudioButtonProps {
  audioUrl: string;
  onEnded?: () => void;
  className?: string;
}

export function SimpleAudioButton({ audioUrl, onEnded, className }: SimpleAudioButtonProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);

  // Resolve API endpoint that returns { audio: url } to the real mp3 URL
  useEffect(() => {
    let cancelled = false;
    const resolve = async () => {
      if (!audioUrl) return setResolvedUrl(null);
      try {
        // If the URL looks like our backend API, fetch the JSON to get the real URL
        if (audioUrl.includes('/api/audio/')) {
          const res = await fetch(audioUrl);
          if (!res.ok) throw new Error('Failed to fetch audio endpoint');
          const data = await res.json();
          if (!cancelled) setResolvedUrl(data.audio || null);
        } else {
          if (!cancelled) setResolvedUrl(audioUrl);
        }
      } catch (err) {
        console.error('Could not resolve audio URL', err);
        if (!cancelled) setResolvedUrl(null);
      }
    };
    resolve();
    return () => { cancelled = true; };
  }, [audioUrl]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    setIsPlaying(false);
  }, [audioUrl]);

  return (
    <div className={cn("inline-flex", className)}>
      <audio
        ref={audioRef}
        src={resolvedUrl || undefined}
        onEnded={() => {
          setIsPlaying(false);
          if (onEnded) onEnded();
        }}
      />
      
      <Button
        variant="ghost"
        size="sm"
        onClick={togglePlay}
        className="h-8 w-8 p-0"
        disabled={!resolvedUrl}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}