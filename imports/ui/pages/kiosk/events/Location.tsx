import { Router } from "meteor/iron:router";
import { EventModel } from "/imports/api/events/events";
import { isUrl } from "/imports/utils/url-tools";

export function Location({ event }: { event: EventModel }) {
  // The location is shown when we have a location name and the location is not used as a filter
  const showLocation = !!event.venue?.name && !Router.current().params.query.venue;

  return (
    <div className="kiosk-event-location">
      {showLocation && (
        <>
          <i className="fa-solid fa-house fa-fw" /> {event.venue?.name}
        </>
      )}
      {!!event.room && !isUrl(event.room) && (
        <>
          {showLocation ? (
            <> - </>
          ) : (
            <>
              <i className="fa-solid fa-signs-post fa-fw" />{" "}
            </>
          )}
          {event.room}
        </>
      )}
    </div>
  );
}
