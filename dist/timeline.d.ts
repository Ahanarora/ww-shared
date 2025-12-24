import type { SourceItem } from "./sources";

export type TimelineBlock = TimelineEventBlock | TimelineImageBlock;

export interface TimelineEventBlock {
    type: "event";
    id: string;
    date?: string;
    title: string;
    description?: string;
    significance?: number;
    sources?: SourceItem[];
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
