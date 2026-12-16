import Image from "next/image";
import { FileText, HeartPulse, Activity, ListOrdered } from "lucide-react";
import type { AppCatalogItem } from "@/lib/apps-catalog";

const ICON_MAP = {
  "file-text": FileText,
  "heart-pulse": HeartPulse,
  activity: Activity,
  "list-ordered": ListOrdered,
} as const;

export function AppIcon({
  iconKey,
  iconImage,
  alt,
  className = "w-6 h-6",
}: {
  iconKey: AppCatalogItem["iconKey"];
  iconImage?: string;
  alt?: string;
  className?: string;
}) {
  if (iconImage) {
    return (
      <Image
        src={iconImage}
        alt={alt || "App Icon"}
        width={56}
        height={56}
        className="w-full h-full object-cover"
      />
    );
  }

  const Icon = ICON_MAP[iconKey] || FileText;
  return <Icon className={className} />;
}
