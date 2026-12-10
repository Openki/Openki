import { useState } from "react";
import { Router } from "meteor/iron:router";
import { useTranslation } from "react-i18next";

import { ScssVars } from "/imports/ui/lib/scss-vars";
import { useViewportSize } from "/imports/ui/hooks/useViewportSize";
import { cx } from "/imports/utils/cx";

interface Size {
  mobile: number;
  desktop: number;
}

const sizes: Record<"md" | "sm", Size> = {
  md: { mobile: 270, desktop: 320 },
  sm: { mobile: 240, desktop: 280 },
};

export interface Props {
  organization: string | undefined;
  size?: keyof typeof sizes | undefined;
  withBorder?: boolean | undefined;
}

export function Thumb({ organization, size = "md", withBorder = false }: Props) {
  const { t } = useTranslation();
  const viewport = useViewportSize();
  const isMobileScreen = viewport.width <= ScssVars.screenSM;
  const { mobile, desktop } = sizes[size];
  const width = isMobileScreen ? mobile : desktop;
  const [title, setTitle] = useState("");

  return (
    <div
      className={cx("card min-h-full", !withBorder && "border-none")}
      style={{ width, minWidth: width }}
    >
      <div className="card-body d-flex align-items-center">
        <form
          onSubmit={(event) => {
            event.preventDefault();

            Router.go("proposeGroup", undefined, {
              query: organization ? { title, organization } : { title },
            });
          }}
        >
          <label className="px-2 lead">
            {t(
              "group.compact.propose.description",
              "Start your own group, whether as a mentor or participant. You decide what you want to learn.",
            )}
          </label>
          <div className="input-group input-group-lg p-2">
            <input
              type="text"
              className="form-control"
              placeholder={t("group.compact.propose.titlePlaceholder", "My proposal")}
              onChange={(event) => {
                setTitle(event.currentTarget.value);
              }}
            />
            <button className="btn btn-success" type="submit">
              {t("group.compact.propose.button", "Go!")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
