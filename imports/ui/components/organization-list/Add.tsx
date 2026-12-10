import { Router } from "meteor/iron:router";
import { useTranslation } from "react-i18next";

import { useDetails } from "/imports/api/organizations/publications";

import { name } from "../../lib/organization-name-helpers";

function OrganizationToAdd({
  organizationId,
  onClick,
}: {
  organizationId: string;
  onClick: () => void;
}) {
  const [isLoading, organization] = useDetails(organizationId);

  if (isLoading()) {
    return null;
  }

  return (
    <li>
      <button className="btn btn-link" type="button" value={organizationId} onClick={onClick}>
        {name(organization)}
      </button>
    </li>
  );
}

export interface Props {
  organizations: string[];
  onClick: (organizationId: string) => void;
}

export function Add({ organizations, onClick }: Props) {
  const { t } = useTranslation();

  return (
    <div className="btn-group tag-btn organization-tag-btn align-top">
      <button
        type="button"
        className="dropdown-toggle fw-light"
        aria-expanded="false"
        aria-haspopup="true"
        data-bs-toggle="dropdown"
      >
        <i className="fa-solid fa-plus fa-fw fw-light" />
        {t("groups.organizationList.addText", "Link organization")}
      </button>
      <ul className="dropdown-menu dropdown-menu-end dialog-dropdown">
        <li className="dropdown-header">
          {t("groups.organizationList.add.addOrganization", "Add organization")}
          <button type="button" className="btn-close" aria-label={t("_button.close")} />
        </li>
        <li>
          <hr className="dropdown-divider" />
        </li>
        {organizations.map((organizationId) => (
          <OrganizationToAdd
            key={organizationId}
            onClick={() => onClick(organizationId)}
            organizationId={organizationId}
          />
        ))}
        <li className="dialog-dropdown-btn">
          <a
            href={Router.path("organizationDetails", { _id: "create" })}
            className="btn btn-success"
          >
            {t("profile.createNewOrganization.button")}
          </a>
        </li>
      </ul>
    </div>
  );
}
