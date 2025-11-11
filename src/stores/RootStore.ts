import AudioStore from '@/stores/audioStore';
import DeviceStore from '@/stores/deviceStore';

export class RootStore {
  audioStore: AudioStore;
  deviceStore: DeviceStore;

  constructor() {
    this.deviceStore = new DeviceStore(this);
    this.audioStore = new AudioStore(this);
  }
}

const root = new RootStore();

export default root;
