export enum musicMode {
  Focus = 'focus',
  AlanWatts = 'alanwatts',
  Grimes = 'grimes',
  JamesBlake = 'jamesblake',
  PlastikMan = 'plastikman',
  Recovery = 'recovery',
  Relax = 'relax',
  Sleep = 'sleep',
  SleepRain = 'sleep_rain',
  SpatialOrbit = 'spatial_orbit',
  Study = 'study',
  WinterSleep = 'wintersleep',
}

/** Сколько 60-секундных сегментов записано на CDN для каждого режима. */
export const TOTAL_SEGMENTS = 1440;

/** Сколько сегментов попадает в один сгенерированный плейлист. */
export const SEGMENTS_PER_PLAYLIST = 60;
