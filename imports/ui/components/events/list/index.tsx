import { EventModel } from "/imports/api/events/events";

import { EventCompact } from "/imports/ui/components/events/compact";

import "./styles.scss";

export interface Props {
  dataEvents: EventModel[];
  withDate?: boolean | undefined;
  withImage?: boolean | undefined;
  withVenue?: boolean | undefined;
}

export function EventList({ dataEvents, withDate, withImage, withVenue }: Props) {
  return (
    <div className="container-fluid">
      <div className="row">
        {dataEvents.map((event) => (
          <div key={event._id} className="event-compact-wrap">
            <EventCompact
              event={event}
              withDate={withDate}
              withImage={withImage}
              withVenue={withVenue}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
