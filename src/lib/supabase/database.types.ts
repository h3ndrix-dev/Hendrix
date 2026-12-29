export type GardenStatus = "draft" | "published";

export type GardenEntryRow = {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  tags: string[] | null;
  status: GardenStatus;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

export type Database = {
  public: {
    Tables: {
      garden_entries: {
        Row: GardenEntryRow;
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          slug: string;
          summary: string;
          content: string;
          tags?: string[] | null;
          status?: GardenStatus;
          created_at?: string;
          updated_at?: string;
          published_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          slug?: string;
          summary?: string;
          content?: string;
          tags?: string[] | null;
          status?: GardenStatus;
          created_at?: string;
          updated_at?: string;
          published_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
