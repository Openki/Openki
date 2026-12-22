import { Meteor } from "meteor/meteor";
import { Template as TemplateAny, TemplateStaticTyped } from "/imports/utils/templating";
import moment from "moment";

import * as Tooltips from "/imports/utils/Tooltips";

import { observeSize } from "../../lib/observeHeight";

import "/imports/ui/layouts/root.html";
import "/imports/ui/components/alerts";

const Template = TemplateAny as TemplateStaticTyped<"frameLayout">;

const template = Template.frameLayout;

// fix that the embed frame change unexpected to an other content. See: https://gitlab.com/Openki/Openki/-/work_items/2283
const frameBase = document.createElement("base");
frameBase.target = "_blank";

/** The href/url Openki was loaded. */
const initialHref = document.location.href;

template.onRendered(() => {
  document.head.appendChild(frameBase);

  // observe height changes of the frame and send it to the parent. See: https://gitlab.com/Openki/Openki/-/issues/2052
  // You can add the /plugins/iframeHeightAdjust.js into your website to adjust the size of the iframe to the size of the inner content.
  const frame = document.querySelector(".frame");
  if (frame) {
    let startTracking: moment.Moment;
    let heightFirst = 0;
    let heightSecond = 0;

    function handleResize(element: Element) {
      let scrollHeight = element.scrollHeight;

      // also check children scrollHeight, works only if the right class is set
      element
        .querySelectorAll(
          ".modal,.overflow-auto,.overflow-y-auto,.overflow-scroll,.overflow-y-scroll",
        )
        .forEach((e) => {
          scrollHeight = Math.max(scrollHeight, e.scrollHeight);
        });

      if (!scrollHeight) {
        return;
      }

      // Fix endless flickering, because of height changes based on scrollbar (hide <=> visible change). See: https://gitlab.com/Openki/Openki/-/issues/2153
      if (!startTracking || startTracking.diff(moment()) < -200) {
        // reset height tracking after 200 ms, mybe the height change is because of new user reaction
        startTracking = moment();
        heightFirst = 0;
        heightSecond = 0;
      } else {
        if (!heightFirst) {
          heightFirst = scrollHeight;
        } else if (!heightSecond) {
          heightSecond = scrollHeight;
        } else if (heightFirst === scrollHeight) {
          if (heightFirst < heightSecond) {
            // it is flackering do not send a update
            return;
          } else {
            // it is flackering, but the current size is smaller send a update, and then do not send a update.
            heightSecond = heightFirst;
            heightFirst = scrollHeight;
          }
        }
      }

      const message = {
        type: "onFrameHeightChange",
        height: scrollHeight,
        src: initialHref,
      };
      window.parent.postMessage(message, "*");
      if (Meteor.isDevelopment) {
        console.debug(`window.parent.postMessage(${JSON.stringify(message)})`);
      }
    }

    observeSize(frame, (element) => {
      handleResize(element);

      // maybe a animation has changed the height, so recheck after > 350ms
      setTimeout(() => {
        handleResize(element);
      }, 400);
    });
  }

  // fix for kiosk extension: prevent idle timeout if user make actions in iframe
  // https://stackoverflow.com/questions/667555/how-to-detect-idle-time-in-javascript
  function handleUserAction() {
    const message = {
      type: "onUserAction",
    };
    window.parent.postMessage(message, "*");
    if (Meteor.isDevelopment) {
      console.debug(`window.parent.postMessage(${JSON.stringify(message)})`);
    }
  }

  window.addEventListener("load", handleUserAction, true);
  const events = ["mousedown", "mousemove", "keypress", "scroll", "touchstart"];
  events.forEach(function (name) {
    document.addEventListener(name, handleUserAction, true);
  });

  Tooltips.enable();
});

template.onDestroyed(() => {
  frameBase.remove();
});
