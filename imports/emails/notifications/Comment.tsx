import { ReactNode } from "react";
import { GroupDiscussionEntity } from "/imports/api/group-discussions/group-discussions";
import { UserModel } from "/imports/api/users/users";
import { useTranslation } from "react-i18next";
import { Footer } from "./components/Footer";
import { Props as UnsubscribeLinkProps } from "./components/UnsubscribeLink";
import { getFragmentsWithKeys } from "/imports/ui/lib/getFragmentsWithKeys";

export interface Props {
  username: string;
  group: ReactNode;
  commentLink: string;
  subject: string;
  comment: GroupDiscussionEntity;
  commenter: UserModel | undefined;
  commenterLink: string;
  commenterName: string | undefined;
  userNotificationRoles: string[];
  customSiteName: string;
  unsubscribe: Omit<UnsubscribeLinkProps, "lng">;
  campaign: string;
  lng: string;
}

export function Comment({
  username,
  group,
  commentLink,
  comment,
  commenter,
  commenterLink,
  commenterName,
  userNotificationRoles,
  customSiteName,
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
            {commenter
              ? t("notification.comment.mail.intro", "There was a comment by {USER} on {GROUP}:", {
                  USER: <a href={commenterLink}>{commenterName}</a>,
                  GROUP: group,
                })
              : t(
                  "notification.comment.mail.intro.anon",
                  "There was an anonymous comment on {GROUP}:",
                  { GROUP: group },
                )}
          </p>
          <table className="comment-box">
            <tr>
              <td>
                <h5 className="title">{comment.title}</h5>
                <p dangerouslySetInnerHTML={{ __html: comment.text }}></p>
              </td>
            </tr>
          </table>
          <p>
            <a href={commentLink}>
              {t("notification.comment.mail.linktext", "➜ See comment on {SITENAME}", {
                SITENAME: customSiteName,
              })}
            </a>
            {!!commenter && (
              <>
                <br />
                <a href={commenterLink}>
                  {t("notification.comment.mail.commenterlink", "➜ See profile from {USER}", {
                    USER: commenterName,
                  })}
                </a>
              </>
            )}
          </p>
        </td>
      </tr>
      <Footer
        receiveNote={
          comment.notifyAll
            ? t("notification.event.mail.notice", { GROUP: group })
            : t("email.base.receiveNote.groupRole", {
                GROUP: group,
                ROLES: userNotificationRoles.join(", "),
              })
        }
        unsubscribe={unsubscribe}
        campaign={campaign}
        lng={lng}
      />
    </>
  );
}
