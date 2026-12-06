import { SubBabData } from '../types/curriculum';
import kurikulumJson from './kurikulum.json';
import { KurikulumMap } from '../types/curriculum';

export const kurikulumData = kurikulumJson as KurikulumMap;

const subBabModules = import.meta.glob<SubBabData>('./*/*/*.json', {
  import: 'default',
});

const cache = new Map<string, SubBabData>();

export async function loadSubBabData(dataPath: string): Promise<SubBabData | null> {
  if (cache.has(dataPath)) {
    return cache.get(dataPath)!;
  }
  const normalized = dataPath.startsWith('./') ? dataPath : `./${dataPath}`;
  const loader = subBabModules[normalized];
  if (!loader) {
    return null;
  }
  const data = await loader();
  cache.set(dataPath, data);
  return data;
}

export async function loadAllAvailableSubBabs(): Promise<SubBabData[]> {
  const results: SubBabData[] = [];
  for (const mapel of kurikulumData.mapel) {
    for (const bab of mapel.bab) {
      for (const sb of bab.subBab) {
        if (sb.tersedia && sb.dataPath) {
          const loaded = await loadSubBabData(sb.dataPath);
          if (loaded) results.push(loaded);
        }
      }
    }
  }
  return results;
}

export function findSubBabRef(subBabId: string) {
  for (const mapel of kurikulumData.mapel) {
    for (const bab of mapel.bab) {
      for (const sb of bab.subBab) {
        if (sb.id === subBabId) {
          return { mapel, bab, subBab: sb };
        }
      }
    }
  }
  return null;
}

export function getAvailableSubBabCount(): number {
  let count = 0;
  for (const mapel of kurikulumData.mapel) {
    for (const bab of mapel.bab) {
      for (const sb of bab.subBab) {
        if (sb.tersedia && sb.dataPath) count++;
      }
    }
  }
  return count;
}
