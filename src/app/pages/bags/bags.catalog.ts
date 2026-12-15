import { GalleryItem } from '../../gallery/gallery-carousel.component';

export interface BagEntry extends GalleryItem {
  index: number;
  modelTitle: string;
  modelDescription: string;
}

export interface BagGroup {
  id: string;
  label: string;
  items: BagEntry[];
}

interface RawBagGroup {
  id: string;
  label: string;
  prefix: string;
  cardTitle: string;
  cardDescription: string;
  files: string[];
}

const BAG_GROUPS_RAW: RawBagGroup[] = [
  {
    id: 'clutch',
    label: 'Clutch',
    prefix: 'Clutch',
    cardTitle: 'Borse Clutch',
    cardDescription: 'Eleganti e compatte, perfette per le occasioni speciali e le serate fuori.',
    files: [
      'PHOTO-2026-12-03-15-12-09-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-09 2-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-09 4-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-09 5-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-10-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-10 4-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-10 5-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-10 7-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-10 10-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-11 2-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-12-11 3-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-15-01 4-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-16-05-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-16-05 2-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-16-06 2-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-16-06 3-CLUTCH.jpg',
      'PHOTO-2026-12-03-15-16-06 5-CLUTCH.jpg'
    ]
  },
  {
    id: 'small',
    label: 'Small',
    prefix: 'Small',
    cardTitle: 'Borse Small',
    cardDescription: 'Piccole, pratiche e curate nei dettagli, ideali per portare con te l’essenziale.',
    files: [
      'PHOTO-2026-12-03-15-12-09 3-SMALL.jpg',
      'PHOTO-2026-12-03-15-12-10 3-SMALL.jpg'
    ]
  },
  {
    id: 'big',
    label: 'Big',
    prefix: 'Big',
    cardTitle: 'Borse Big',
    cardDescription: 'Capienti e versatili, pensate per accompagnarti ogni giorno con stile.',
    files: [
      'PHOTO-2026-12-03-15-12-10 2-BIG.jpg'
    ]
  },
  {
    id: 'conchiglia',
    label: 'Conchiglia',
    prefix: 'Conchiglia',
    cardTitle: 'Borse Conchiglia',
    cardDescription: 'Linee morbide e originali ispirate alla forma a conchiglia, lavorate a mano.',
    files: [
      'PHOTO-2026-12-03-15-12-10 13-CONCHIGLIA.jpg'
    ]
  },
  {
    id: 'altre',
    label: 'Altre creazioni',
    prefix: 'Borsa',
    cardTitle: 'Borse Artigianali',
    cardDescription: 'Creazioni uniche lavorate a mano, tutte da scoprire nel catalogo.',
    files: [
      'PHOTO-2026-12-03-15-12-10 6.jpg',
      'PHOTO-2026-12-03-15-12-10 8.jpg',
      'PHOTO-2026-12-03-15-12-10 9.jpg',
      'PHOTO-2026-12-03-15-12-10 11.jpg',
      'PHOTO-2026-12-03-15-12-10 12.jpg',
      'PHOTO-2026-12-03-15-12-11.jpg',
      'PHOTO-2026-12-03-15-12-11 4.jpg',
      'PHOTO-2026-12-03-15-15-01.jpg',
      'PHOTO-2026-12-03-15-15-01 2.jpg',
      'PHOTO-2026-12-03-15-15-01 3.jpg',
      'PHOTO-2026-12-03-15-16-06.jpg',
      'PHOTO-2026-12-03-15-16-06 4.jpg',
      'PHOTO-2026-12-14-09-53-24 3.jpg'
    ]
  }
];

export function buildBagCatalog(): { groups: BagGroup[]; works: BagEntry[] } {
  const works: BagEntry[] = [];
  const sorted = [...BAG_GROUPS_RAW].sort((a, b) => b.files.length - a.files.length);
  const groups: BagGroup[] = sorted.map(group => ({
    id: group.id,
    label: group.label,
    items: group.files.map((file, i) => {
      const entry: BagEntry = {
        src: `/borse/${encodeURIComponent(file)}`,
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

export function pickRandomBag(): BagEntry {
  const { works } = buildBagCatalog();
  return works[Math.floor(Math.random() * works.length)];
}
