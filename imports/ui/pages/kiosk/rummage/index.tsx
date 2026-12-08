import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import ReactSelect, { components, GroupBase, InputProps, StylesConfig } from "react-select";
import { uniq } from "es-toolkit";

import { FindParams } from "/imports/api/groups/groups";
import { useFindFilter } from "/imports/api/groups/publications";
import { useDetails } from "/imports/api/organizations/publications";
import * as Predicates from "/imports/utils/predicates";
import { PublicSettings } from "/imports/utils/PublicSettings";

import { useUserId } from "/imports/ui/hooks/react-meteor-data";
import { useCurrentRegionId } from "/imports/ui/hooks/useCurrentRegion";
import { useSearchParams } from "/imports/ui/hooks/react-meteor-router";
import { SortSpec } from "/imports/utils/sort-spec";
import { Filtering } from "/imports/utils/filtering";
import { CssFromQuery } from "/imports/ui/lib/css-from-query";
import { useSiteName } from "/imports/utils/getSiteName";
import { cx } from "/imports/utils/cx";

import { LoginButton } from "/imports/ui/components/navbar/LoginButton";
import { UserFrame } from "/imports/ui/components/navbar/user-frame";
import { MetaTags } from "/imports/ui/components/MetaTags";
import { AccountTasks } from "/imports/ui/components/account-tasks";
import { GroupCompact } from "/imports/ui/components/groups/compact.modern";
import { CompactPropose } from "/imports/ui/components/groups/compact.modern.propose";
import { Button } from "/imports/ui/components/Buttons";
import { LanguageSelection } from "/imports/ui/components/language-selection";
import { OrganizationName } from "/imports/ui/components/OrganizationName";

import "./styles.scss";

const NoneKeyboardInput = (
  props: React.JSX.IntrinsicAttributes & InputProps<unknown, boolean, GroupBase<unknown>>,
) => <components.Input {...props} readOnly />;

const DododoVioletColor = "#2E0D74";

export function Background({ organizationId }: { organizationId?: string | undefined }) {
  const { t } = useTranslation();

  const [isLoading, organization] = useDetails({ when: !!organizationId }, organizationId);

  if (isLoading() || !organization) {
    return null;
  }

  const organizationLogoUrl = organization.publicLogoUrl();

  return (
    <>
      <MetaTags
        title={organization.name}
        description={organization.claim}
        image={organizationLogoUrl}
      />

      <div className="position-absolute top-50 start-50 translate-middle fs-1 fw-bold text-center">
        {organizationLogoUrl ? (
          <div>
            <span
              className="d-inline-block bg-white rounded-circle"
              style={{
                backgroundImage: `url(${organizationLogoUrl})`,
                backgroundSize: "135px",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                width: "200px",
                height: "200px",
              }}
            />
          </div>
        ) : (
          <h1>{organization.name}</h1>
        )}

        {t("rummagePage.question", "Where would you like to get involved?")}
      </div>
    </>
  );
}

function Rummage({
  sorted,
  animated,
  organization,
}: {
  sorted: boolean;
  animated: boolean;
  organization: string | undefined;
}) {
  let query = useSearchParams();
  const region = useCurrentRegionId();
  query = { ...query, region };

  // Create filter with selected organization
  const filter = new Filtering(FindParams).read(query);
  if (organization) {
    filter.set("organization", organization);
  }

  const count = Number.parseInt(query.count || "", 10) || 100;
  const sort = query.sort ? SortSpec.fromString(query.sort) : SortSpec.unordered();
  const [isLoading, groups] = useFindFilter(filter.toQuery(), count, undefined, sort.spec());

  if (isLoading()) {
    return null;
  }

  return (
    <div
      className={cx(
        "col-12 d-flex align-content-baseline flex-wrap gap-3 justify-content-center rummage position-relative py-3",
        sorted && "sorted",
        animated && "animated",
      )}
    >
      <CompactPropose organization={organization} draggable={!sorted} withBorder={sorted}  />
      {groups.map((group) => (
        <GroupCompact key={group._id} group={group} draggable={!sorted} withBorder={sorted} />
      ))}
    </div>
  );
}

// These are useful for testing changes locally.
// This snippet would become a useful test helper if/when we add automated tests for the rummage page
//
//// OrganizationsIds for dev.openki.net - Projectistan ////
// const FoodMakers = "cc1165e5ed";
// const FoodMakersLinkedOrganizations = "cc1165e5ed,826adc62fb,a87213b720,f2068b0022";
// console.log(`http://localhost:3000/kiosk/rummage?teamOrganization=${FoodMakers}&linkedOrganizations=${FoodMakersLinkedOrganizations}&region=5JyFCoKwkxnf8LWoh&bgcolor=555&color=fff&lg=de&mtm_campaign=screens&mtm_source=dododo#noGoBack`);

export function KioskRummagePage() {
  const { t } = useTranslation();
  const siteName = useSiteName();

  const [sorted, setSorted] = useState(false);
  const [animated, setAnimated] = useState(false);
  const [slideOut, setSlideOut] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setSlideOut(true);
    }, 5000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSlideOut = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setSlideOut(true);
  };

  const query = useSearchParams();
  const style = new CssFromQuery(query, [
    ["color", "color", ".rummage-about-btn"],
    ["color", "border-color", ".rummage-about-btn"],
    ["color", "color", ".rummage-language-selection .btn"],
  ]).getCssRules();

  const filter = new Filtering({
    teamOrganization: Predicates.id,
    linkedOrganizations: Predicates.ids,
  }).read(query);

  const teamOrganization = filter.get("teamOrganization");
  const linkedOrganizations = filter.get("linkedOrganizations") || [];
  const allOrganizations = teamOrganization
    ? uniq([teamOrganization, ...linkedOrganizations])
    : linkedOrganizations;

  // State for selected organization
  const [selectedOrganizationId, setSelectedOrganizationId] = useState<string | undefined>(
    teamOrganization,
  );

  const [isLoadingOrganization, organization] = useDetails(
    { when: !!selectedOrganizationId },
    selectedOrganizationId,
  );

  // Create options for ReactSelect
  const options: {
    value: string;
    label: React.JSX.Element;
  }[] = allOrganizations.map((id) => ({
    value: id,
    label: <OrganizationName id={id} />,
  }));
  const userId = useUserId();

  const customStyles: StylesConfig<unknown, boolean, GroupBase<unknown>> | undefined = {
    control: (provided) => ({
      ...provided,
      backgroundColor: DododoVioletColor,
      border: "2px solid white",
      borderRadius: "50px",
      minHeight: "60px",
      boxShadow: "none",
      textAlign: "center",
      "&:hover": {
        borderColor: "white",
      },
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "white",
      fontSize: "1.75rem",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? DododoVioletColor : "white",
      color: state.isFocused ? "white" : DododoVioletColor,
      textAlign: "center",
      fontSize: "1.25rem",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: "white",
      "&:hover": {
        color: "white",
      },
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    menu: (provided) => ({
      ...provided,
      borderRadius: "20px",
      overflow: "hidden",
    }),
  };

  return (
    <>
      <style>{style}</style>
      <div
        className="position-relative"
        style={{
          /* special case for draggable: 86400000 is the top z-index over all cards and +10 more to over a open canvas */
          zIndex: 86400020,
        }}
      >
        <AccountTasks />
      </div>
      <div className="position-relative container-fluid">
        <div className="position-absolute top-0 start-0 bottom-0 col-9" style={{ zIndex: -1 }}>
          <Background organizationId={selectedOrganizationId} />
        </div>
        <div className="row">
          <div className="col-9 overflow-hidden min-vh-100">
            <Rummage sorted={sorted} animated={animated} organization={selectedOrganizationId} />
          </div>
          <div
            className="position-fixed top-0 end-0 bottom-0 col-3 text-white d-flex"
            style={{
              backgroundColor: DododoVioletColor,
              /* special case for draggable: 86400000 is the top z-index over all cards  */
              zIndex: 86400001,
            }}
          >
            <div
              className="d-flex text-white flex-column flex-grow-1"
              style={{ backgroundColor: DododoVioletColor }}
            >
              <div
                className="d-flex justify-content-end align-items-center pt-3 gap-4 px-2"
                style={{ zIndex: 1 }}
              >
                {!!userId && (
                  <div className="dropdown login-link rummage-account">
                    <LoginButton />
                    <div className="dropdown-menu dropdown-menu-end login-dropdown w-max-content">
                      <UserFrame onClose={() => void 0} />
                    </div>
                  </div>
                )}
                <div className="rummage-language-selection">
                  <LanguageSelection />
                </div>
              </div>

              {PublicSettings.rummageLogoSmall.src && (
                <div className={cx("p-4", !userId && "mt-n5")}>
                  <h5>
                    {/* a decorative logo */}
                    {PublicSettings.rummageLogoLink ? (
                      <a href={PublicSettings.rummageLogoLink}>
                        <img
                          src={PublicSettings.rummageLogoSmall.src}
                          alt=""
                          style={{ maxWidth: "200px" }}
                        />
                      </a>
                    ) : (
                      <img
                        src={PublicSettings.rummageLogoSmall.src}
                        alt=""
                        style={{ maxWidth: "200px" }}
                      />
                    )}
                    <br />
                    {/* i18next-instrument-ignore */}
                    by Openki
                  </h5>
                </div>
              )}

              <div className="d-flex flex-column justify-content-between overflow-y-auto flex-grow-1 p-4">
                <div>
                  <div className="fs-4">
                    {t(
                      "rummagePage.aboutText",
                      "DO DO DO is the platform for everyone who wants to make a difference – simply and for free. Share your idea and get started.",
                      { SITENAME: siteName },
                    )}
                  </div>
                  {!!(options?.length > 1) && (
                    <div className="fs-5 mt-5">
                      {t("rummagePage.togetherWith", "Together with")}
                      <ReactSelect
                        className="mt-1 fs-3"
                        value={options.find((opt) => opt.value === selectedOrganizationId)}
                        options={options}
                        styles={customStyles}
                        components={{ Input: NoneKeyboardInput }}
                        onChange={(newValue) => {
                          if (newValue) {
                            setSelectedOrganizationId((newValue as (typeof options)[number]).value);
                          }
                        }}
                      />
                      {selectedOrganizationId !== teamOrganization &&
                        !isLoadingOrganization() &&
                        !!organization && (
                          <p
                            className="lead m-1"
                            dangerouslySetInnerHTML={{ __html: organization.description }}
                          />
                        )}
                    </div>
                  )}
                </div>

                <Button
                  block
                  className="btn-outline-light fs-3 rounded-pill border-2"
                  size="large"
                  id="rummage-sort-btn"
                  onClick={() => {
                    if (sorted) {
                      setTimeout(() => {
                        setAnimated(false);
                      }, 500);
                    } else {
                      setAnimated(true);
                    }
                    setSorted(!sorted);
                  }}
                >
                  {sorted
                    ? t("rummagePage.sortBtn.shuffle", "Shuffle")
                    : t("rummagePage.sortBtn.sort", "Sort")}
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className={cx(
            "position-absolute top-0 start-0 end-0 bottom-0 overflow-hidden",
            slideOut && "pointer-events-none",
          )}
          style={{
            /* special case for draggable: 86400000 is the top z-index and +3 to set it as top layer */
            zIndex: 86400003,
          }}
        >
          <div
            className={cx(
              "position-absolute top-0 start-0 end-0 bottom-0 text-white fs-1 overflow-hidden",
              slideOut && "slide-out",
            )}
            style={{ backgroundColor: DododoVioletColor }}
            onClick={handleSlideOut}
          >
            <div className="position-absolute top-50 start-50 translate-middle fs-1 fw-bold text-center">
              {/* a decorative logo */}
              {PublicSettings.rummageLogoBig.src && (
                <img src={PublicSettings.rummageLogoBig.src} alt="" style={{ maxWidth: "800px" }} />
              )}
              <div className="mt-5">{t("rummagePage.touchMe", "You can touch me :)")}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// for Blaze

Template.registerHelper("KioskRummagePage", () => KioskRummagePage);
