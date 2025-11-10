import AudioStore from '@/stores/audioStore';
import DeviceStore from '@/stores/deviceStore';
import ThemeToggleStore from '@/stores/themeToggleStore';

export class RootStore {
  audioStore: AudioStore;
  deviceStore: DeviceStore;
  themeToggleStore: ThemeToggleStore;

  constructor() {
    this.deviceStore = new DeviceStore(this);
    this.audioStore = new AudioStore(this);
    this.themeToggleStore = new ThemeToggleStore(this);
  }
}

const root = new RootStore();

export default root;
