import { useTranslation } from "react-i18next";

import { useAll } from "/imports/api/regions/publications";
import { useCurrentRegionId } from "/imports/ui/hooks/useCurrentRegion";

import "./styles.scss";

export function Tag({ region }: { region: string }) {
  const { t } = useTranslation();
  const currentRegionId = useCurrentRegionId();
  const [isLoading, regions] = useAll();

  // do not show region name if the current selected region is the same as the one being displayed or
  // if only one region exists
  if (currentRegionId === region || isLoading() || regions.length < 2) {
    return null;
  }

  const regionName = regions.find((r) => r._id === region)?.name;

  return (
    <div className="region-tag p-2 text-light d-flex align-items-center gap-1 small">
      <i className="fa-solid fa-location-dot" />
      {t("regionTag.inRegion", "in {REGION}", { REGION: regionName })}
    </div>
  );
}
