import { GalleryItem } from '../../gallery/gallery-carousel.component';

export interface DecorationEntry extends GalleryItem {
  index: number;
  modelTitle: string;
  modelDescription: string;
}

export interface DecorationGroup {
  id: string;
  label: string;
  items: DecorationEntry[];
}

interface RawDecorationGroup {
  id: string;
  label: string;
  prefix: string;
  cardTitle: string;
  cardDescription: string;
  files: string[];
}

/**
 * Aggiungi le foto nella cartella src/imaggini/decorazioni-catalogo
 * e inserisci i nomi dei file qui sotto nei rispettivi gruppi.
 */
const DECORATION_GROUPS_RAW: RawDecorationGroup[] = [
  {
    id: 'ghirlande-natalizie',
    label: 'Ghirlande Natalizie',
    prefix: 'Ghirlanda',
    cardTitle: 'Ghirlande Natalizie',
    cardDescription: 'Ghirlande luminose e intrecciate a mano, personalizzabili per rendere magiche le feste.',
    files: [
      'PHOTO-2026-12-07-12-23-23.jpg',
      'PHOTO-2026-12-07-12-23-23 2.jpg',
      'PHOTO-2026-12-07-12-23-23 3.jpg',
      'PHOTO-2026-12-07-12-23-23 4.jpg',
      'PHOTO-2026-12-07-12-23-23 5.jpg',
      'PHOTO-2026-12-07-12-23-23 6.jpg',
      'PHOTO-2026-12-07-12-23-24.jpg',
      'PHOTO-2026-12-07-12-25-18 2.jpg',
      'PHOTO-2026-12-07-12-25-18 3.jpg',
      'PHOTO-2026-12-07-12-27-07.jpg',
      'PHOTO-2026-12-07-12-27-07 2.jpg',
      'PHOTO-2026-12-07-12-27-07 3.jpg',
      'PHOTO-2026-12-07-12-27-08 2.jpg',
      'PHOTO-2026-12-14-09-53-24.jpg',
      'PHOTO-2026-12-14-09-53-24 2.jpg',
      'PHOTO-2026-12-14-09-53-25.jpg',
      'PHOTO-2026-12-14-09-53-25 2.jpg',
      'PHOTO-2026-12-14-09-53-25 4.jpg',
      'PHOTO-2026-12-14-09-53-25 5.jpg',
      'PHOTO-2026-12-14-09-53-25 6.jpg'
    ]
  },
  {
    id: 'palline-natale',
    label: 'Palline di Natale',
    prefix: 'Pallina',
    cardTitle: 'Palline di Natale Personalizzate',
    cardDescription: 'Palline natalizie personalizzate con foto e scritte, un ricordo unico da appendere all’albero.',
    files: [
      'PHOTO-2026-12-14-09-53-25 3.jpg'
    ]
  },
  {
    id: 'fiocchi-nascita',
    label: 'Fiocchi Nascita',
    prefix: 'Fiocco nascita',
    cardTitle: 'Fiocchi Nascita',
    cardDescription: 'Fiocchi nascita personalizzati con nome e dettagli all’uncinetto realizzati a mano.',
    files: [
      'PHOTO-2026-12-07-12-25-19.jpg',
      'PHOTO-2026-12-07-12-25-19 2.jpg',
      'PHOTO-2026-12-07-12-25-19 3.jpg'
    ]
  },
  {
    id: 'fuoriporta',
    label: 'Fuoriporta & Casa',
    prefix: 'Fuoriporta',
    cardTitle: 'Fuoriporta & Decorazioni',
    cardDescription: 'Fuoriporta di benvenuto e decorazioni per la casa lavorate a mano in ogni dettaglio.',
    files: [
      'PHOTO-2026-12-07-12-25-18.jpg',
      'PHOTO-2026-12-07-12-27-08.jpg',
      'PHOTO-2026-12-07-12-27-08 3.jpg'
    ]
  }
];

export function buildDecorationCatalog(): { groups: DecorationGroup[]; works: DecorationEntry[] } {
  const works: DecorationEntry[] = [];
  const nonEmpty = DECORATION_GROUPS_RAW.filter(g => g.files.length > 0);
  const sorted = [...nonEmpty].sort((a, b) => b.files.length - a.files.length);
  const groups: DecorationGroup[] = sorted.map(group => ({
    id: group.id,
    label: group.label,
    items: group.files.map((file, i) => {
      const entry: DecorationEntry = {
        src: `/decorazioni/${encodeURIComponent(file)}`,
        title: `${group.prefix} #${i + 1}`,
        index: works.length,
        modelTitle: group.cardTitle,
        modelDescription: group.cardDescription
      };
      works.push(entry);
      return entry;
    })
  }));
  return { groups, works };
}

export function pickRandomDecoration(): DecorationEntry | null {
  const { works } = buildDecorationCatalog();
  if (!works.length) return null;
  return works[Math.floor(Math.random() * works.length)];
}
