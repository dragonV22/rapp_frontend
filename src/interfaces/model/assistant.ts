import type { Document } from './document';

export interface AssistantModel {
  id: string;
  name: string;
  description: string;
  instruction: string;
  model_type: string; // none, summary, accounting, idea_generation
  documents: Document[];
  created_by: string;
  created_at: string;

}
