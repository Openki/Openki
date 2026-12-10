import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useDetails } from "/imports/api/organizations/publications";

import { name } from "../../lib/organization-name-helpers";

export interface Props {
  organizationId: string;
  confirmHint: string;
  onClick: () => void;
}

export function MakeTeam({ organizationId, confirmHint, onClick }: Props) {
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
        className="btn btn-success"
        onClick={(e) => {
          e.stopPropagation();
          setIsExpanded(true);
        }}
      >
        <i className="fa-solid fa-bullhorn fa-fw" />{" "}
        {t("group.organizationList.addOrgText", "Give editing rights")}
      </button>
    );
  }

  return (
    <div className="organization-tool-dialog add">
      {t("group.organizationList.confirmOrgText", {
        NAME: name(organization),
      })}{" "}
      {confirmHint}
      <button type="button" className="btn btn-success" onClick={onClick}>
        {t("group.organizationList.makeTeam.confirmOrgButton", "Give editing rights")}
      </button>
    </div>
  );
}
