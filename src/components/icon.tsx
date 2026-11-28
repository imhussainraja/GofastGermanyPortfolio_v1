const paths = {
  graduation: "m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6M22 9v7",
  passport: "M6 3h12a2 2 0 0 1 2 2v15H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 17h14M8 16h8M9 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm3-3v6M9 9h6",
  users: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20v-2a6 6 0 0 1 12 0v2H3Zm13-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v2h-3",
  calendar: "M5 5h14a2 2 0 0 1 2 2v13H3V7a2 2 0 0 1 2-2ZM7 3v5m10-5v5M3 10h18M8 14h2m4 0h2m-8 3h2m4 0h2",
  chat: "M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.3-5a9 9 0 1 1 16.7-4.5ZM8 11h.01M12 11h.01M16 11h.01",
  layers: "m3 7 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5",
  clipboard: "M9 5H5v16h14V5h-4M9 3h6v4H9V3Zm-2 9 2 2 3-3m-5 7 2 2 3-3m2-5h2m-2 6h2",
  calculator: "M5 2h14v20H5V2Zm3 3h8v4H8V5Zm0 8h1m3 0h1m3 0h.01M8 17h1m3 0h1m3 0h.01",
  building: "m2 9 10-6 10 6H2Zm2 12h16M6 10v8m6-8v8m6-8v8M3 18h18v3H3",
  gear: "m9 3 1-1h4l1 3 3 1 3-1 2 4-2 2v3l2 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 2-2v-3L1 9l2-4 3 1 3-1V3Zm-1 9a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z",
  briefcase: "M3 7h18v14H3V7Zm5 0V3h8v4M3 12a22 22 0 0 0 18 0m-11 0h4v4h-4v-4",
  card: "M3 4h18v16H3V4Zm4 4h3v4H7V8Zm7 0h3m-3 4h3M7 16h10",
  person: "M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0ZM4 22v-3a8 8 0 0 1 16 0v3H4Z",
  document: "M5 2h9l5 5v15H5V2Zm9 0v6h5M8 12h8m-8 4h8m-8 3h5",
  rocket: "M14 5c3-3 7-3 7-3s0 4-3 7l-6 6-5-5 7-5Zm-7 5-4 1-1 5 6-1m4 0 1 6 5-1 1-4M4 20l-2 2m14-15h.01",
  plane: "m22 2-7 20-4-8-9-4L22 2ZM11 14 22 2M7 17l-2 4",
  check: "m5 12 4 4L19 6",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z",
  phone: "m5 3 4 4-2 3a15 15 0 0 0 7 7l3-2 4 4-2 3C10 22 2 14 2 5l3-2Z",
  mail: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
  chevron: "m8 10 4 4 4-4",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M6 18 18 6",
} as const;

export type IconName = keyof typeof paths;
export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
