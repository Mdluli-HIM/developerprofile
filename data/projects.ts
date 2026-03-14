// data/projects.ts
export type ProjectMediaItem = {
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  roles: string[];
  stack: string[];
  synopsis: string;
  statement: string;
  cover: string;
  poster: string;
  gallery: ProjectMediaItem[];
};

function makeGallery(title: string, urls: string[]): ProjectMediaItem[] {
  return urls.map((src, index) => ({
    src,
    alt: `${title} frame ${index + 1}`,
  }));
}

export const projects: Project[] = [
  {
    slug: "ard",
    title: "ARD",
    category: "Web & Interactive",
    year: "2025",
    client: "ARD Studio",
    roles: ["Creative Direction", "UI Design", "Development"],
    stack: ["Next.js", "GSAP", "Three.js"],
    synopsis:
      "A monochrome portfolio experience built around list navigation, overscaled image rhythm, and editorial spacing.",
    statement:
      "Built as a quiet interface shell where movement feels deliberate, not decorative, and each image lands with more weight.",
    cover:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("ARD", [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "pierre-cathala",
    title: "Pierre Cathala",
    category: "Photography",
    year: "2025",
    client: "Pierre Cathala",
    roles: ["Design", "Creative Development"],
    stack: ["Next.js", "GSAP", "Lenis"],
    synopsis:
      "An image-first portfolio with stillness, asymmetry, and a restrained monochrome shell that lets the work breathe.",
    statement:
      "The layout treats photography like editorial material, using sequence, silence, and scale to guide the eye.",
    cover:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Pierre Cathala", [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "jean-khamkwan",
    title: "Jean Khamkwan",
    category: "Portfolio",
    year: "2024",
    client: "Jean Khamkwan",
    roles: ["Art Direction", "Motion Design"],
    stack: ["Next.js", "GSAP"],
    synopsis:
      "A list-led personal portfolio with clean typography, delicate reveals, and a premium sense of negative space.",
    statement:
      "The system stays minimal so the change in scale, position, and timing carries the emotion of the interface.",
    cover:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Jean Khamkwan", [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "yeng",
    title: "Yeng",
    category: "Design Agencies",
    year: "2024",
    client: "Yeng Studio",
    roles: ["Visual System", "Frontend"],
    stack: ["Next.js", "GSAP", "Three.js"],
    synopsis:
      "A studio site shaped through sculptural whitespace, sharp pacing, and quiet technical polish.",
    statement:
      "Every section is built to feel composed rather than busy, with motion used to sharpen hierarchy instead of distract from it.",
    cover:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Yeng", [
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "prada-beauty",
    title: "Prada Beauty",
    category: "UI Design",
    year: "2024",
    client: "Prada Beauty",
    roles: ["UX Direction", "Build"],
    stack: ["Next.js", "GSAP"],
    synopsis:
      "A luxury launch experience using shadow, reflection, and controlled motion to frame product storytelling.",
    statement:
      "The visual language leans on contrast and texture so the interface can feel premium without becoming heavy-handed.",
    cover:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Prada Beauty", [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "klsr",
    title: "KLSR",
    category: "Web & Interactive",
    year: "2023",
    client: "KLSR",
    roles: ["System Design", "Interaction"],
    stack: ["Next.js", "GSAP", "Lenis"],
    synopsis:
      "A technical portfolio system where typography and spatial rhythm do more work than graphic ornament.",
    statement:
      "The design favors precision and tempo, creating a feeling of control that matches the work being showcased.",
    cover:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("KLSR", [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "michael-bardou",
    title: "Michael Bardou",
    category: "Photography",
    year: "2023",
    client: "Michael Bardou",
    roles: ["Website Design", "Creative Development"],
    stack: ["Next.js", "GSAP"],
    synopsis:
      "An image-led archive using dense close-ups, slow reveals, and clean monochrome framing.",
    statement:
      "The work is presented almost like a printed sequence, with each frame earning space before the next arrives.",
    cover:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Michael Bardou", [
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "zhong-lin",
    title: "Zhong Lin",
    category: "Portfolio",
    year: "2023",
    client: "Zhong Lin",
    roles: ["Art Direction", "Development"],
    stack: ["Next.js", "GSAP", "Three.js"],
    synopsis:
      "A sparse personal archive shaped through scale shifts, stillness, and monochrome contrast.",
    statement:
      "The experience uses restraint to make each layout change feel intentional, precise, and quietly dramatic.",
    cover:
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Zhong Lin", [
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "aishy",
    title: "Aishy",
    category: "UI Design",
    year: "2022",
    client: "Aishy",
    roles: ["Interface Design", "Motion Design"],
    stack: ["Next.js", "GSAP"],
    synopsis:
      "A modular launch system with sharp composition, monochrome UI, and precise interaction feedback.",
    statement:
      "The visual direction stays crisp and minimal so the refinement shows up in timing, spacing, and edge control.",
    cover:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Aishy", [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "folio-template",
    title: "Folio Template",
    category: "Portfolio",
    year: "2022",
    client: "Open Edition",
    roles: ["System Design", "Frontend"],
    stack: ["Next.js", "GSAP"],
    synopsis:
      "A reusable portfolio foundation for photographers and studios that need editorial structure with flexibility.",
    statement:
      "The template is designed to feel premium by default, with most of the strength coming from proportion and rhythm.",
    cover:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Folio Template", [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "elie-leber",
    title: "Elie Leber",
    category: "Creative Direction",
    year: "2021",
    client: "Elie Leber",
    roles: ["Identity", "Direction", "Code"],
    stack: ["Next.js", "GSAP", "Three.js"],
    synopsis:
      "A dark-light duality system using image rhythm, minimal chrome, and bold editorial pacing.",
    statement:
      "The interface is intentionally spare so contrast and sequencing can produce most of the tension.",
    cover:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Elie Leber", [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
  {
    slug: "rue-saint-abel",
    title: "Rue Saint Abel",
    category: "Editorial",
    year: "2021",
    client: "Rue Saint Abel",
    roles: ["Website", "Motion", "Content Structure"],
    stack: ["Next.js", "GSAP"],
    synopsis:
      "An elegant digital archive with text-led navigation, oversized media, and frictionless browsing.",
    statement:
      "The pacing is closer to a publication than a conventional portfolio, which makes the browsing experience feel more refined.",
    cover:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=80",
    poster:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80",
    gallery: makeGallery("Rue Saint Abel", [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80",
    ]),
  },
];