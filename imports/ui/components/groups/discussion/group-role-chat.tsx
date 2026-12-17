import { useEffect, useRef, useState } from "react";

import { type GroupRole, type GroupModel } from "/imports/api/groups/groups";
import { sendGroupChatMessage } from "/imports/api/group-chat-messages/methods";
import { AutoGrowTextArea } from "../../form-control/AutoGrowTextArea";
import { useGroupChatMessages } from "/imports/api/group-chat-messages/publications";
import { useEventListener } from "/imports/ui/hooks/useEventListener";
import { useRegionRoles } from "/imports/ui/hooks/useRegionRoles";
import { GroupChatMessage } from "./group-chat-message";
import { ProfileLink } from "../../profile-link";
import { useTranslation } from "react-i18next";

interface Props {
  group: GroupModel;
  roleId: GroupRole["id"];
}

/**
 * A sequence of messages are sent by the same user, and within a short time.
 */
const messageSequenceTimeLimit = 1000 * 60 * 15; // 15 min

export function GroupRoleChat({ group, roleId }: Props) {
  const [isLoading, messages] = useGroupChatMessages(group._id, roleId);
  const [isRegionRolesLoading, regionRoles] = useRegionRoles(group.region);

  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();
  const role = group.roles.find((groupRole) => groupRole.id === roleId);
  if (!role) {
    throw new Error(`Expected role to exist in group: ${roleId}`);
  }

  async function sendMessage() {
    // Don't allow sending messages if no other participants in the chat
    if (!hasOtherParticipantsWithSameRole) {
      return;
    }
    const element = messageInputRef.current;
    const content = element?.value;

    if (!element || !content) {
      // Abort if message input not resolved, or the message has no content.
      return;
    }
    setIsSubmitting(true);
    await sendGroupChatMessage({ content, groupId: group._id, roleId })
      .then(() => {
        // Clear input after successfully sending the message
        element.value = "";
        // Show your new message
        if (messagesContainerRef.current) {
          messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
        }
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }

  const allChatParticipants = group.getGroupChatParticipants(regionRoles, role);
  const hasOtherParticipantsWithSameRole = group.membersWithRole(role).length >= 2;

  // Allow sending messages with a keyboard shortcut
  useEventListener(document, "keydown", async (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      await sendMessage();
    }
  });

  useEffect(() => {
    const container = messagesContainerRef.current;
    // Don't do anything until the messages have been rendered
    if (!container || hasScrolled || isLoading()) {
      return;
    }

    // Scroll to bottom to show the most recent group chat message.
    // This only happens the first time the group chat tab becomes visible,
    // because we want to preserve the user's scroll position if they close
    // the group chat tab and then come back to it later.
    const observer = new IntersectionObserver(
      ([{ isIntersecting, target }], observerInstance) => {
        if (isIntersecting) {
          target.scrollTop = target.scrollHeight;
          // Prevent scrolling even if the messages reload
          setHasScrolled(true);
          // Stop as soon as scroll position has been updated once.
          observerInstance.disconnect();
        }
      },
      // Use a small threshold because we want to detect when the container shows the first time
      { threshold: 0.0001 },
    );

    observer.observe(container);

    // Abort when the component unmounts
    return () => observer.disconnect();
  }, [hasScrolled, isLoading]);

  if (isRegionRolesLoading()) {
    return null;
  }

  return (
    <div className="max-h-75vh">
      {hasOtherParticipantsWithSameRole && (
        <header className="small border-bottom border-secondary">
          <details>
            <summary className="d-flex justify-content-between align-items-center p-2">
              <span>
                {t(
                  "group.roleChats.description",
                  "Group chat with you and {NUM, plural, =0{currently no one else} one{one other user} other{# others}}.",
                  { NUM: allChatParticipants.length - 1 },
                )}
              </span>
              <span className="btn btn-sm btn-light">
                {t("group.roleChats.showParticipants", "Show participants")}
              </span>
            </summary>

            <ul className="m-0 pe-2 pb-2">
              {allChatParticipants.map((participant) => (
                <li key={participant.user}>
                  <ProfileLink userId={participant.user} />
                </li>
              ))}
            </ul>
          </details>
        </header>
      )}

      {!isLoading() && (
        <div
          className="chat-messages p-3 max-h-50vh overflow-y-auto overflow-anchor-none"
          ref={messagesContainerRef}
        >
          {messages.map((message, i) => {
            const previousMessage = messages.at(i - 1);
            const nextMessage = messages.at(i + 1);
            const isFirstInSequence =
              previousMessage?.userId !== message.userId ||
              Math.abs(previousMessage.createdAt.getTime() - message.createdAt.getTime()) >
                messageSequenceTimeLimit;
            const isLastInSequence =
              nextMessage?.userId !== message.userId ||
              Math.abs(nextMessage.createdAt.getTime() - message.createdAt.getTime()) >
                messageSequenceTimeLimit;
            return (
              <GroupChatMessage
                message={message}
                key={message._id}
                isFirstInSequence={isFirstInSequence}
                isLastInSequence={isLastInSequence}
              />
            );
          })}
          {(messages.length === 0 || !hasOtherParticipantsWithSameRole) && (
            <div className="fst-italic fst-bold">
              {t(
                "group.roleChats.emptyMessage",
                "Tip: Invite others and use this chat to organize.",
              )}
            </div>
          )}
          {/*
            Preserve scroll position when messages are re-rendered due to a data change.
            The height: 1 is important to make it work.
            Learn more: https://css-tricks.com/books/greatest-css-tricks/pin-scrolling-to-bottom/

            NOTE: The `overflow-anchor` CSS property is baseline newly available in September 2026,
            but it's only Safari that has weak support right now.

            We might need a better solution for iOS devices.
            Or just wait for more Apple devices to update to Safari 27.

            Check browser support: https://caniuse.com/mdn-css_properties_overflow-anchor
          */}
          <div className="overflow-anchor-auto" style={{ height: 1 }}></div>
        </div>
      )}

      <div className="d-flex gap-2 p-2">
        <AutoGrowTextArea
          ref={messageInputRef}
          className="form-control flex-fill pt-2"
          placeholder={t("group.roleChats.inputPlaceholder", "Message")}
          // oxlint-disable jsx-a11y/no-autofocus
          autoFocus={true}
          disabled={!hasOtherParticipantsWithSameRole}
        />

        <button
          className="btn btn-primary btn-sm justify-self-end align-self-end aspect-square rounded-circle"
          onClick={sendMessage}
          disabled={!hasOtherParticipantsWithSameRole || isSubmitting}
          id="send-group-chat-message"
          aria-label={t("group.roleChats.sendMessage", "Send message")}
          data-bs-title={t("group.roleChats.sendMessage", "Send message")}
        >
          <span className="fa-solid fa-paper-plane cursor-pointer fa-xl fa-fw"></span>
        </button>
      </div>
    </div>
  );
}
