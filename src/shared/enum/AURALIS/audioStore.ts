import Hls from 'hls.js';
import { musicMode } from '@/shared/enum/AURALIS/playlist';

export interface IAudioStore {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  mode: musicMode;
  startSegment: number;
  hls: Hls | null;
  audio: HTMLAudioElement | null;
  isInitialized: boolean;
  error: string | null;
  audioCtx: AudioContext | null;
  analyser: AnalyserNode | null;

  _sourceNode: MediaElementAudioSourceNode | null;
  _isPlaylistLoaded: boolean;
  _refreshTimer: ReturnType<typeof setTimeout> | null;

  initialize: () => Promise<void>;
  initAudioAnalysis: () => void;
  initHLS: () => Promise<void>;
  getPlaylistUrl: () => string;
  updatePlaylist: () => void;
  togglePlay: () => void;
  nextSegment: () => void;
  scheduleAutoRefresh: () => void;
  clearAutoRefresh: () => void;
  setMode: (mode: musicMode) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  setError: (message: string) => void;
}
