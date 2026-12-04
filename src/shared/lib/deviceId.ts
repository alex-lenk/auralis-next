const STORAGE_KEY = 'deviceId';

/**
 * Получить или создать deviceId
 */
export const getOrCreateDeviceId = (): string => {
  try {
    let deviceId = localStorage.getItem(STORAGE_KEY);

    if (!deviceId) {
      deviceId = crypto.randomUUID();
      localStorage.setItem(STORAGE_KEY, deviceId);
    }

    return deviceId;
  } catch (error) {
    console.error('Ошибка при работе с deviceId:', error);
    // Fallback - генерируем временный ID для сессии
    return crypto.randomUUID();
  }
};
