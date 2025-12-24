import type { SourceItem } from "./sources";

export type TimelineBlock = TimelineEventBlock | TimelineImageBlock;

export interface TimelineEventBlock {
  type: "event";
  id: string;
  date?: string; // YYYY-MM-DD (optional for legacy)
  title: string;
  description?: string;
  significance?: number;
  sources?: SourceItem[];
  factStatus?: "consensus" | "debated" | "partially_debated";
  factNote?: string;
  factUpdatedAt?: string | number;
}

export interface TimelineImageBlock {
  type: "image";
  id: string;
  url: string;
  caption?: string;
  credit?: string;
  aspectRatio?: number;
  sources?: SourceItem[];
}
