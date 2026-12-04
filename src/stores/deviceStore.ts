import { create } from 'zustand';
import { getOrCreateDeviceId } from '@/shared/lib/deviceId';

interface DeviceStore {
  deviceId: string;
  initialize: () => void;
  getDeviceId: () => string;
}

export const useDeviceStore = create<DeviceStore>((set, get) => ({
  deviceId: '',

  initialize: () => {
    if (typeof window === 'undefined') return;
    set({ deviceId: getOrCreateDeviceId() });
  },

  getDeviceId: () => get().deviceId,
}));
