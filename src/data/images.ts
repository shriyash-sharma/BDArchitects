const unsplash = (id: string, width = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

// Replace these remote image URLs with final licensed project photography when available.
export const siteImages = {
  hero: unsplash("photo-1600585154340-be6161a56a0c", 2200),
  studio: unsplash("photo-1497366754035-f200968a6e72", 1600),
  contact: unsplash("photo-1486406146926-c627a92ad1ab", 1600),
};

export const serviceImages = {
  architectural: unsplash("photo-1486406146926-c627a92ad1ab"),
  residential: unsplash("photo-1600607687920-4e2a09cf159d"),
  commercial: unsplash("photo-1497366811353-6870744d04b2"),
  interior: unsplash("photo-1616486338812-3dadae4b4ace"),
  visualization: unsplash("photo-1503387762-592deb58ef4e"),
  construction: unsplash("photo-1504917595217-d4dc5ebe6122"),
  approval: unsplash("photo-1450101499163-c8848c66ca85"),
  renovation: unsplash("photo-1504307651254-35680f356dfd"),
  landscape: unsplash("photo-1558904541-efa843a96f01"),
  turnkey: unsplash("photo-1600566753190-17f0baa2a6c3"),
};

export const projectImages = {
  courtyardHouse: unsplash("photo-1600607687939-ce8a6c25118c"),
  atelierOffice: unsplash("photo-1497366754035-f200968a6e72"),
  urbanVilla: unsplash("photo-1600585154526-990dced4db0d"),
  gardenTerrace: unsplash("photo-1558904541-efa843a96f01"),
  heritageApartment: unsplash("photo-1618220179428-22790b461013"),
  galleryRetail: unsplash("photo-1441986300917-64674bd600d8"),
  interiorLoft: unsplash("photo-1615873968403-89e068629265"),
  before: unsplash("photo-1504307651254-35680f356dfd"),
  after: unsplash("photo-1600607687644-c7171b42498b"),
};

export const teamImages = {
  principal: unsplash("photo-1500648767791-00dcc994a43e", 900),
  interiorLead: unsplash("photo-1494790108377-be9c29b29330", 900),
  constructionManager: unsplash("photo-1507003211169-0a1dd7228f2d", 900),
};

export const blogImages = {
  approvals: unsplash("photo-1450101499163-c8848c66ca85"),
  lighting: unsplash("photo-1616486338812-3dadae4b4ace"),
  commercialPlanning: unsplash("photo-1497366811353-6870744d04b2"),
  terraceLandscape: unsplash("photo-1558904541-efa843a96f01"),
  renovation: unsplash("photo-1504307651254-35680f356dfd"),
  turnkey: unsplash("photo-1600566753190-17f0baa2a6c3"),
  siteQuality: unsplash("photo-1504917595217-d4dc5ebe6122"),
  customHome: unsplash("photo-1600585154340-be6161a56a0c"),
  visualization: unsplash("photo-1503387762-592deb58ef4e"),
  materials: unsplash("photo-1618220179428-22790b461013"),
};