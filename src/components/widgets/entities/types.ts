export type Element = "life" | "water" | "air" | "land" | "fire";

export interface Entity {
  id: Element;
  tab: string;
  name: string;
  kind: string;
  perspective: string;
  representation: string;
  trace: string[];
}
