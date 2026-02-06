import { LocalFileStorage } from "./local-storage";

// Singleton instance - swap to S3 or Supabase Storage later
export const fileStorage = new LocalFileStorage();
