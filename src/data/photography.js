/** Royalty-free educational photography via the Unsplash CDN. */
const u = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photos = {
  campus: u("photo-1562774053-701939374585", 2000),
  lawn: u("photo-1498243691581-b145c3f54a5a", 1600),
  graduation: u("photo-1523050854058-8df90110c9f1", 1400),
  lecture: u("photo-1427504494785-3a9ca7044f45", 1400),
  library: u("photo-1521587760476-6c12a4b040da", 1400),
  collaborate: u("photo-1522202176988-66273c2fd55f", 1400),
  study: u("photo-1434030216411-0b793f4b4173", 1200),
  classroom: u("photo-1509062522246-3755977927d7", 1400),
  seminar: u("photo-1552664730-d307ca884978", 1400),
  research: u("photo-1532094349884-543bc11b234d", 1400),
  desk: u("photo-1454165804606-c3d57bc86b40", 1400),
  hall: u("photo-1541339907198-e08756dedf3f", 1600),
  books: u("photo-1481627834876-b7833e8f5570", 1200),
  discussion: u("photo-1517486808906-6ca8b3f04846", 1400),
  architecture: u("photo-1607237138185-eedd9c632b0b", 1600),
};
