import { config } from '@/lib/config';

const TOTAL_SEGMENTS = 1440;
const SEGMENTS_PER_PLAYLIST = 60;

/**
 * Генерирует VOD M3U8 на 60 файлов, начиная со startSegment.
 * ИМЕННО такой формат путей:
 *   ${CDN_URL}/audio/${mode}/${mode}_60s_0000.aac
 */
export async function generatePlaylist(mode: string, startSegment: number): Promise<string> {
  const start = ((startSegment ?? 0) % TOTAL_SEGMENTS + TOTAL_SEGMENTS) % TOTAL_SEGMENTS;
  const baseUrl = `${config.cdnUrl}/audio/${mode}`;

  let playlist = `#EXTM3U
#EXT-X-PLAYLIST-TYPE:VOD
#EXT-X-VERSION:3
#EXT-X-TARGETDURATION:60
#EXT-X-MEDIA-SEQUENCE:${start}
`;

  for (let i = 0; i < SEGMENTS_PER_PLAYLIST; i++) {
    const index = (start + i) % TOTAL_SEGMENTS;
    playlist += `#EXTINF:60,\n${baseUrl}/${mode}_60s_${String(index).padStart(4, '0')}.aac\n`;
  }

  playlist += '#EXT-X-ENDLIST\n';
  return playlist;
}
