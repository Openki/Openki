import { GroupModel } from "/imports/api/groups/groups";

import { ScssVars } from "/imports/ui/lib/scss-vars";
import { useViewportSize } from "../../../hooks/useViewportSize";

import { ImagePlaceholder } from "/imports/ui/components/ImagePlaceholder";
import { cx } from "/imports/utils/cx";
import { IdeaIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const DododoYellowColor = "#E4FF6B";

interface Size {
  mobile: number;
  desktop: number;
  /** Set for sizes that are used outside the panel, which otherwise sets the header height. */
  headerHeight: number;
}

const sizes: Record<"md" | "sm", Size> = {
  md: { mobile: 270, desktop: 320, headerHeight: 260 },
  sm: { mobile: 240, desktop: 280, headerHeight: 200 },
};

export interface Props {
  group: GroupModel;
  withArrow?: boolean | undefined;
  withBorder?: boolean | undefined;
  size?: keyof typeof sizes | undefined;
  iconPosition?: "corner" | "middle" | undefined;
}

export function Thumb({
  group,
  withArrow = true,
  withBorder = false,
  size = "md",
  iconPosition = "corner",
}: Props) {
  const viewport = useViewportSize();
  const isMobileScreen = viewport.width <= ScssVars.screenSM;
  const { mobile, desktop, headerHeight } = sizes[size];
  const width = isMobileScreen ? mobile : desktop;

  return (
    <div className={cx("card", !withBorder && "border-none")} style={{ width, minWidth: width }}>
      {group?.publicUrlForCompactImage() ? (
        <div
          className="position-relative card-header bg-img-cover border-bottom"
          style={{
            height: headerHeight,
            backgroundImage: `url('${group.publicUrlForCompactImage()}')`,
          }}
        />
      ) : (
        <ImagePlaceholder
          seed={group._id}
          regionId={group.region}
          style={{ height: headerHeight }}
        />
      )}

      {group.hasState("proposal") && (
        <span
          className={cx(
            "position-absolute z-1",
            iconPosition === "middle"
              ? "start-50 bottom-50 translate-middle-x"
              : "top-0 start-100 translate-middle",
          )}
          style={{
            opacity: 0.8,
            color: DododoYellowColor,
            filter: `drop-shadow(0 0 8px ${DododoYellowColor})`,
          }}
        >
          <HugeiconsIcon icon={IdeaIcon} size={90} />
        </span>
      )}

      <div
        className={cx("card-body rounded-bottom-1", group.hasState("upcomingEvent") && "bg-group")}
      >
        <h3 className="card-title line-clamp-2 min-h-[2lh] fw-bold">{group.name}</h3>
        {withArrow && <i className="fs-4 fa-solid fa-arrow-right-long" />}
      </div>
    </div>
  );
}
