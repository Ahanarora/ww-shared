// packages/shared/src/sources.ts

export interface SourceItem {
  title: string;
  link: string;
  sourceName: string;

  imageUrl: string | null;
  pubDate: string | null;

  provider: "serper" | "manual" | "sonar"; // ✅ add sonar
}
