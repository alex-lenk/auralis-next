import AudioStore from '@/stores/audioStore';
import AuthStore from '@/stores/AuthStore';
import DeviceFingerprintStore from '@/stores/deviceFingerprintStore';
import ThemeToggleStore from '@/stores/themeToggleStore';

export class RootStore {
  audioStore: AudioStore;
  authStore: AuthStore;
  deviceFingerprintStore: DeviceFingerprintStore;
  themeToggleStore: ThemeToggleStore;

  constructor() {
    this.deviceFingerprintStore = new DeviceFingerprintStore(this);
    this.authStore = new AuthStore(this);
    this.audioStore = new AudioStore(this);
    this.themeToggleStore = new ThemeToggleStore(this);
  }
}

const root = new RootStore();

export default root;
