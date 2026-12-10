import { useDateTimeFormat } from "/imports/ui/hooks/useDateTimeFormat";

import { GroupModel } from "/imports/api/groups/groups";

import "./styles.scss";

export function GroupCompactEvent({ event }: { event: NonNullable<GroupModel["nextEvent"]> }) {
  const { dateShort, timeFormat, dateToRelativeString } = useDateTimeFormat();

  // use short name if available, otherwise use full name
  const name = (event.venue && "short" in event.venue && event.venue.short) || event.venue?.name;

  return (
    <div className="group-compact-next-event col">
      {!!name && (
        <div className="truncate" title={name}>
          {name}
        </div>
      )}
      <div
        className="truncate"
        title={`${dateShort(event?.startLocal)} ${timeFormat(event?.startLocal)}`}
      >
        {dateToRelativeString(event?.startLocal)}
      </div>
    </div>
  );
}
