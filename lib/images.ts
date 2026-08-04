/**
 * Central image manifest.
 *
 * These are placeholder Unsplash frames chosen for a warm, dusk, glass-and-skyline
 * register. Swap the ids here for licensed / client photography and every surface
 * on the site updates at once — no component edits required.
 */
const UNSPLASH = 'https://images.unsplash.com';

export function unsplash(id: string, w = 1400, q = 72) {
  return `${UNSPLASH}/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const img = {
  heroSkyline: 'photo-1486406146926-c627a92ad1ab',
  boardroom: 'photo-1497366754035-f200968a6e72',
  towerDusk: 'photo-1541888946425-d81bb19240f5',
  towerAbstract: 'photo-1449157291145-7efd050a4d0e',
  cityNight: 'photo-1504384308090-c894fdcc538d',
  facade: 'photo-1560179707-f14e90ef3623',
  atrium: 'photo-1493397212122-2b85dda8106b',
  curveFacade: 'photo-1431576901776-e539bd916ba2',
  whiteBuilding: 'photo-1518005020951-eccb494ad742',
  officeFloor: 'photo-1497215728101-856f4ea42174',
  officeGlass: 'photo-1568992687947-868a62a9f521',
  meeting: 'photo-1521737604893-d14cc237f11d',
  meetingWide: 'photo-1517048676732-d65bc937f952',
  charts: 'photo-1454165804606-c3d57bc86b40',
  desk: 'photo-1450101499163-c8848c66ca85',
  laptop: 'photo-1486312338219-ce68d2c6f44d',
  invoice: 'photo-1554224155-6726b3ff858f',
  advisor: 'photo-1573164713988-8665fc963095',
  logistics: 'photo-1578575437130-527eed3abbec',
  harbour: 'photo-1449034446853-66c86144b0ad',
  solarRoof: 'photo-1509391366360-2e959784a276',
  solarFarm: 'photo-1466611653911-95081537e5b7',
  solarPanel: 'photo-1479839672679-a46483c0e7c8',
  farmland: 'photo-1500382017468-9049fed747ef',
  tractor: 'photo-1444628838545-ac4016a5418a',
  home: 'photo-1560518883-ce09059eeffa',
  house: 'photo-1580587771525-78b9dba3b914',
  structure: 'photo-1487958449943-2429e8be8625',
  interior: 'photo-1516156008625-3a9d6067fab5',
  workspace: 'photo-1590247813693-5541d1c609fd',
} as const;

export type ImageKey = keyof typeof img;
