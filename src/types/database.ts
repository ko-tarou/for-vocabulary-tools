export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      vocabulary: {
        Row: {
          id: string;
          word: string;
          meaning: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          word: string;
          meaning: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          word?: string;
          meaning?: string;
          created_at?: string;
        };
      };
      answers: {
        Row: {
          id: string;
          vocabulary_id: string;
          correct: boolean;
          answered_at: string;
        };
        Insert: {
          id?: string;
          vocabulary_id: string;
          correct: boolean;
          answered_at?: string;
        };
        Update: {
          id?: string;
          vocabulary_id?: string;
          correct?: boolean;
          answered_at?: string;
        };
      };
    };
  };
}
