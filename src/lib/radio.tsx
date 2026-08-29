import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { radioShows } from "../data/content";

type RadioCtx = {
  open: boolean;
  setOpen: (v: boolean) => void;
  playing: boolean;
  toggle: () => void;
  progress: number;
  duration: number;
  seek: (ratio: number) => void;
  show: (typeof radioShows)[0];
};

const Ctx = createContext<RadioCtx | null>(null);

export function RadioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const show = radioShows[0];

  useEffect(() => {
    const audio = new Audio(show.src);
    audio.preload = "metadata";
    audioRef.current = audio;
    const onTime = () => setProgress(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnd = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
    };
  }, [show.src]);

  const value = useMemo<RadioCtx>(() => {
    const toggle = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) {
        void audio.play();
        setPlaying(true);
        setOpen(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
    };
    const seek = (ratio: number) => {
      const audio = audioRef.current;
      if (!audio || !audio.duration) return;
      audio.currentTime = ratio * audio.duration;
    };
    return { open, setOpen, playing, toggle, progress, duration, seek, show };
  }, [open, playing, progress, duration, show]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useRadio() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useRadio");
  return ctx;
}

export function formatTime(sec: number) {
  if (!sec || Number.isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}
