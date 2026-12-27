export type GardenNote = {
  slug: string;
  title: string;
  note: string;
  addedAt?: string;
  tags?: readonly string[];
};

// Keep this collection empty until real notes, ideas, or works in progress are ready to share.
export const gardenNotes: readonly GardenNote[] = [];
