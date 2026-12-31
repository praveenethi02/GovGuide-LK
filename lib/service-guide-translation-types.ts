import type { ServiceGuide } from "./service-guides";

export type LocalizedGuideContent = Pick<ServiceGuide, "title" | "category" | "summary" | "beforeYouStart" | "steps"> & {
  resourceLabels: string[];
};
