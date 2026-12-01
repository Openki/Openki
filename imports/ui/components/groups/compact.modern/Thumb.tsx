import { GroupModel } from "/imports/api/groups/groups";

import { ScssVars } from "/imports/ui/lib/scss-vars";
import { useViewportSize } from "../../../hooks/useViewportSize";

import { ImagePlaceholder } from "/imports/ui/components/ImagePlaceholder";
import { cx } from "/imports/utils/cx";
import { IdeaIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const DododoYellowColor = "#E4FF6B";

export interface Props {
  group: GroupModel;
}

export function Thumb({ group }: Props) {
  const viewport = useViewportSize();
  const isMobileScreen = viewport.width <= ScssVars.screenSM;

  return (
    <div
      className="card border-none"
      style={isMobileScreen ? { width: 270, minWidth: 270 } : { width: 320, minWidth: 320 }}
    >
      {group?.publicUrlForCompactImage() ? (
        <div
          className="position-relative card-header bg-img-cover border-bottom"
          style={{ backgroundImage: `url('${group.publicUrlForCompactImage()}')` }}
        />
      ) : (
        <ImagePlaceholder seed={group._id} regionId={group.region} />
      )}

      {group.hasState("proposal") && (
        <span
          className="position-absolute top-0 start-100 translate-middle"
          style={{
            opacity: 0.8,
            color: DododoYellowColor,
            top: "-10px",
            left: "calc(100% + -30px)",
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
        <i className="fs-4 fa-solid fa-arrow-right-long" />
      </div>
    </div>
  );
}
