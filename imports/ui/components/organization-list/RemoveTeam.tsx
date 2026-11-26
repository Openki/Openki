import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useDetails } from "/imports/api/organizations/publications";

import { name } from "../../lib/organization-name-helpers";

export interface Props {
  organizationId: string;
  onClick: () => void;
}

export function RemoveTeam({ organizationId, onClick }: Props) {
  const { t } = useTranslation();
  const [isLoading, organization] = useDetails(organizationId);
  const [isExpanded, setIsExpanded] = useState(false);

  if (isLoading()) {
    return null;
  }

  if (!isExpanded) {
    return (
      <button
        type="button"
        className="btn btn-danger"
        onClick={(e) => {
          e.stopPropagation();
          setIsExpanded(true);
        }}
      >
        <i className="fa-solid fa-xmark fa-fw" />
        {t("group.organizationList.removeTeam.removeOrgText")}
      </button>
    );
  }

  return (
    <div className="organization-tool-dialog danger">
      {t("group.organizationList.removeTeam.confirmRemoveOrgText", {
        NAME: name(organization),
      })}
      <button
        type="button"
        className="btn btn-danger"
        onClick={() => {
          onClick();

          setIsExpanded(false);
        }}
      >
        {t("group.organizationList.removeTeam.confirmRemoveOrgButton")}
      </button>
    </div>
  );
}
