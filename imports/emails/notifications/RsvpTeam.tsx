import { JSX } from "react";
import { useTranslation } from "react-i18next";
import { Footer } from "./components/Footer";
import { Props as UnsubscribeLinkProps } from "./components/UnsubscribeLink";
import { getFragmentsWithKeys } from "/imports/ui/lib/getFragmentsWithKeys";

export interface Props {
  group: string;
  event: JSX.Element;
  newParticipant: JSX.Element;
  companionsOfNewParticipant: number;
  participantsCount: number;
  userNotificationRoles: string[];
  username: string;
  unsubscribe: Omit<UnsubscribeLinkProps, "lng">;
  campaign: string;
  lng: string;
}

export function RsvpTeam({
  group,
  event,
  newParticipant,
  companionsOfNewParticipant,
  participantsCount,
  userNotificationRoles,
  username,
  unsubscribe,
  campaign,
  lng,
}: Props) {
  const { t } = useTranslation(undefined, { lng });
  return (
    <>
      <tr>
        <td>
          <h5 className="title">{t("email.base.greeting", { USER: username })}</h5>
          <p>
            {getFragmentsWithKeys(
              t(
                "notification.rsvp.team.mail.intro",
                '{COMPANIONS, plural, =0{{USER} } other{{USER} and companion } }just reserved a seat for event "{EVENT}".',
                { USER: newParticipant, COMPANIONS: companionsOfNewParticipant, EVENT: event },
              ),
            )}
          </p>
          <p className="fw-bold">
            {t("notification.rsvp.team.mail.statsOverview", "Attendees now: {PARTICIPANTS}", {
              PARTICIPANTS: participantsCount,
            })}
          </p>
        </td>
      </tr>
      <Footer
        receiveNote={
          t("email.base.receiveNote.groupRole", {
            GROUP: group,
            ROLES: userNotificationRoles.join(", "),
          }),
        }
        unsubscribe={unsubscribe}
        spamPrevention
        campaign={campaign}
        lng={lng}
      />
    </>
  );
}
