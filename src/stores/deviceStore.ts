import { makeAutoObservable } from 'mobx';
import { RootStore } from '@/stores/RootStore';
import { getOrCreateDeviceId } from '@/shared/lib/deviceId';

class DeviceStore {
  deviceId: string = '';
  loading: boolean = false;

  constructor(private rootStore: RootStore) {
    makeAutoObservable(this);
    this.initialize();
  }

  private initialize() {
    if (typeof window === 'undefined') return;

    this.deviceId = getOrCreateDeviceId();
  }

  getDeviceId(): string {
    return this.deviceId;
  }
}

export default DeviceStore;
