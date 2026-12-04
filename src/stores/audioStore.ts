import { create } from 'zustand';
import Hls from 'hls.js';
import { musicMode, SEGMENTS_PER_PLAYLIST, TOTAL_SEGMENTS } from '@/shared/enum/AURALIS/playlist';
import { useDeviceStore } from '@/stores/deviceStore';
import { IAudioStore } from '@/shared/enum/AURALIS/audioStore';

const API_BASE_URL = '/api/v1';

/** Плейлист звучит SEGMENTS_PER_PLAYLIST минут — перезапрашиваем его за минуту до конца. */
const REFRESH_DELAY_MS = (SEGMENTS_PER_PLAYLIST - 1) * 60_000;

export const useAudioStore = create<IAudioStore>((set, get) => ({
  isPlaying: false,
  volume: 75,
  isMuted: false,
  mode: musicMode.Focus,
  startSegment: 0,
  hls: null,
  audio: null,
  isInitialized: false,
  error: null,
  audioCtx: null,
  analyser: null,
  _sourceNode: null,
  _isPlaylistLoaded: false,
  _refreshTimer: null,

  initialize: async () => {
    const state = get();
    if (state.isInitialized) return;

    try {
      if (typeof window === 'undefined') {
        console.warn('Audio API недоступен на сервере');
        return;
      }

      const audio = new Audio();
      audio.volume = state.volume / 100;

      set({ audio });

      await get().initHLS();
      set({ isInitialized: true });
    } catch (error) {
      get().setError('Не удалось инициализировать аудиоплеер');
      console.error(error);
    }
  },

  initAudioAnalysis: () => {
    const { audio, audioCtx, analyser, _sourceNode } = get();
    if (!audio || audioCtx || analyser || _sourceNode) return;

    const newAudioCtx = new AudioContext();
    if (newAudioCtx.state === 'suspended') {
      newAudioCtx.resume().catch(() => {});
    }
    const newAnalyser = newAudioCtx.createAnalyser();
    const newSourceNode = newAudioCtx.createMediaElementSource(audio);

    newSourceNode.connect(newAnalyser);
    newAnalyser.connect(newAudioCtx.destination);
    newAnalyser.fftSize = 256;

    set({
      audioCtx: newAudioCtx,
      analyser: newAnalyser,
      _sourceNode: newSourceNode,
    });
  },

  initHLS: async () => {
    const { audio } = get();
    if (!audio) return;

    if (!Hls.isSupported()) {
      console.error('HLS не поддерживается в этом браузере');
      return;
    }

    const hls = new Hls();
    hls.attachMedia(audio);

    hls.on(Hls.Events.ERROR, (_event, data) => {
      console.error('HLS error:', data);
    });

    set({ hls });
  },

  getPlaylistUrl: () => {
    const { mode, startSegment } = get();
    const deviceId = useDeviceStore.getState().getDeviceId();

    if (!deviceId) {
      console.error('Нет deviceId, не можем получить плейлист');
      return '';
    }

    const params = new URLSearchParams({
      start: startSegment.toString(),
      deviceId: deviceId,
    });

    return `${API_BASE_URL}/playlist/${mode}.m3u8?${params.toString()}`;
  },

  updatePlaylist: () => {
    const { hls } = get();
    if (!hls) {
      console.error('HLS не инициализирован');
      return;
    }

    const playlistUrl = get().getPlaylistUrl();
    if (!playlistUrl) return;

    hls.loadSource(playlistUrl);
    set({ _isPlaylistLoaded: true });
  },

  togglePlay: () => {
    const { audio, isInitialized, hls, isPlaying, _isPlaylistLoaded } = get();
    if (!audio) return;

    if (!isInitialized || !hls) {
      console.warn('Плеер не инициализирован');
      return;
    }

    if (isPlaying) {
      audio.pause();
      get().clearAutoRefresh();
      set({ isPlaying: false });
      return;
    }

    get().initAudioAnalysis();
    if (!_isPlaylistLoaded) {
      get().updatePlaylist();
    }

    set({ isPlaying: true });
    get().scheduleAutoRefresh();

    // Браузер может отклонить play() (автоплей, сеть) — тогда возвращаем состояние обратно.
    audio.play().catch(err => {
      console.error('Ошибка Play:', err);
      get().clearAutoRefresh();
      set({ isPlaying: false });
    });
  },

  nextSegment: () => {
    const { audio, hls, isPlaying, startSegment } = get();
    if (!audio) return;

    if (!hls) {
      console.warn('HLS не инициализирован');
      return;
    }

    const newStartSegment = (startSegment + SEGMENTS_PER_PLAYLIST) % TOTAL_SEGMENTS;
    set({
      startSegment: newStartSegment,
      _isPlaylistLoaded: false
    });

    if (isPlaying) {
      get().updatePlaylist();
      audio.play().catch(err => console.error('Ошибка play:', err));
      get().scheduleAutoRefresh();
    }
  },

  scheduleAutoRefresh: () => {
    get().clearAutoRefresh();
    const timer = setTimeout(() => {
      if (get().isPlaying) {
        get().nextSegment();
      }
    }, REFRESH_DELAY_MS);
    set({ _refreshTimer: timer });
  },

  clearAutoRefresh: () => {
    const { _refreshTimer } = get();
    if (_refreshTimer) {
      clearTimeout(_refreshTimer);
      set({ _refreshTimer: null });
    }
  },

  setMode: (mode: musicMode) => {
    const { audio, mode: currentMode, isPlaying } = get();
    if (!audio) return;

    if (currentMode !== mode) {
      set({
        mode,
        startSegment: 0,
        _isPlaylistLoaded: false
      });

      if (isPlaying) {
        get().updatePlaylist();
        audio.play().catch(err => console.error('Play error:', err));
        get().scheduleAutoRefresh();
      }
    }
  },

  setVolume: (volume: number) => {
    const { audio, isMuted } = get();
    if (!audio) return;
    set({ volume });
    audio.volume = isMuted ? 0 : volume / 100;
  },

  toggleMute: () => {
    const { audio, isMuted, volume } = get();
    if (!audio) return;
    const newMuted = !isMuted;
    set({ isMuted: newMuted });
    audio.volume = newMuted ? 0 : volume / 100;
  },

  setError: (message: string) => {
    set({ error: message });
    setTimeout(() => set({ error: null }), 5000);
  },
}));
