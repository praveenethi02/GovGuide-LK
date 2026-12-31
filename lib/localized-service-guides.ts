import type { Language } from "./translations";
import type { ServiceGuide } from "./service-guides";
import { si } from "./service-guide-translations-si";
import { ta } from "./service-guide-translations-ta";
export function getLocalizedGuide(guide: ServiceGuide, language: Language): ServiceGuide {
  if (language === "en") return guide;
  const localized = (language === "si" ? si : ta)[guide.slug];
  if (!localized) return guide;
  return {
    ...guide,
    ...localized,
    resources: guide.resources.map((resource, index) => ({
      ...resource,
      label: localized.resourceLabels[index] ?? resource.label,
    })),
  };
}

