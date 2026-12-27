export const photographyCollections = [
  "Street",
  "Architecture",
  "Nature",
  "Travel",
  "Everyday Moments",
] as const;

export type PhotographyCollection = (typeof photographyCollections)[number];
export type PhotographOrientation = "portrait" | "landscape" | "square";

export type Photograph = {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  collection: PhotographyCollection;
  orientation: PhotographOrientation;
  date?: string;
  location?: string;
};

// Add only owner-supplied photographs and approved metadata here.
export const photographs: Photograph[] = [];
