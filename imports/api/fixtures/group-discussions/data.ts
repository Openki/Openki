import { type groups } from "../groups/data";

export interface FixtureGroupWithDiscussions {
  /** Used to find the right group */
  groupName: (typeof groups)[number]["name"] | string;
  /**
   * The discussions (top-level comments) to add to the group, newest first.
   *
   * The IDs are deterministic (created with `ensure.fixedId`) because tests
   * reference them through the `data-test` attributes of the discussion posts.
   * Keep them in sync with the titles.
   */
  discussions: {
    _id: string;
    title: string;
    text: string;
    user: string;
    createdAt: string;
    /** Answers to this discussion, oldest first */
    replies?: {
      _id: string;
      text: string;
      user: string;
      createdAt: string;
    }[];
  }[];
}

export const fixtureGroupDiscussions = [
  {
    groupName: "Elektronik",
    discussions: [
      {
        _id: "0949e94822",
        title: "Breadboard meetup",
        text: "We could do some breadboarding at the makerspace on Friday evening. Who is in?",
        user: "Lalo",
        createdAt: "2026-10-19T18:30:00.000Z",
        replies: [
          {
            _id: "a9280f2ba2",
            text: "Count me in!",
            user: "greg",
            createdAt: "2026-10-19T18:45:00.000Z",
          },
          {
            _id: "a59ce32941",
            text: "I will bring the oscilloscope.",
            user: "LeOnI",
            createdAt: "2026-10-19T19:02:00.000Z",
          },
        ],
      },
      {
        _id: "6bec7b7a24",
        title: "Multimeter buying advice",
        text: "I need a new multimeter. Should I get a proper one with True RMS right away, or will a simple one do?",
        user: "Barbie92",
        createdAt: "2026-10-19T15:12:00.000Z",
      },
      {
        _id: "71f1ca7b98",
        title: "Oscilloscope at the makerspace",
        text: "The oscilloscope at the makerspace has new probes now. Feel free to use it.",
        user: "greg",
        createdAt: "2026-10-18T20:15:00.000Z",
      },
      {
        _id: "26ff3833b3",
        title: "Power supply with current limiting",
        text: "For your first attempts, a power supply with adjustable current limiting is enough. It saves you from the odd puff of smoke.",
        user: "LeOnI",
        createdAt: "2026-10-17T09:40:00.000Z",
      },
      {
        _id: "7a3b8d171d",
        title: "Electrolytic capacitor kit",
        text: "I ordered an electrolytic capacitor kit, it will be on the shelf after the meetup.",
        user: "IvanZ",
        createdAt: "2026-10-16T21:05:00.000Z",
      },
    ],
  },
] as const satisfies FixtureGroupWithDiscussions[];
