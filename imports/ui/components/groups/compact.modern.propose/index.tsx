import { Panel } from "../../panel";
import { Full } from "./Full";
import { Thumb } from "./Thumb";

export interface Props {
  organization: string | undefined;
  draggable?: boolean | undefined;
  withBorder?: boolean | undefined;
}

export function CompactPropose({ organization, draggable, withBorder }: Props) {
  return (
    <Panel
      id="propose"
      className="rounded-2 h-100"
      thumb={<Thumb organization={organization} withBorder={withBorder} />}
      full={<Full organization={organization} />}
      draggable={draggable}
    />
  );
}
