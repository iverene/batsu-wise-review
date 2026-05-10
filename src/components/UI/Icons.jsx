export const Icons = {
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  book: "M4 19.5A2.5 2.5 0 016.5 17H20 M4 19.5V5a2.5 2.5 0 012.5-2.5H20v20H6.5a2.5 2.5 0 01-2.5-2.5z",
  help: "M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3 M12 17h.01",
  pin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 7a3 3 0 100 6 3 3 0 000-6z",
  bot: "M12 2a2 2 0 012 2v2a2 2 0 012 2h2a2 2 0 012 2v2a2 2 0 01-2 2h-.5a.5.5 0 01-.5-.5v-1a.5.5 0 00-1 0v4a.5.5 0 01-.5.5H8.5a.5.5 0 01-.5-.5v-4a.5.5 0 00-1 0v1a.5.5 0 01-.5.5H6a2 2 0 01-2-2v-2a2 2 0 012-2h2a2 2 0 012-2V4a2 2 0 012-2z",
  menu: "M3 12h18 M3 6h18 M3 18h18",
  x: "M18 6L6 18 M6 6l12 12",
  plus: "M12 5v14 M5 12h14",
  trash: "M3 6h18 M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6 M10 11v6 M14 11v6 M9 6V4h6v2",
  edit: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  chevronDown: "M6 9l6 6 6-6",
  chevronUp: "M18 15l-6-6-6 6",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  send: "M22 2L11 13 M22 2L15 22 8 13 2 9z",
  moon: "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  sun: "M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42 M12 17a5 5 0 100-10 5 5 0 000 10z",
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z",
  refresh: "M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
  check: "M20 6L9 17l-5-5",
  link: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1",
  close: "M6 18L18 6M6 6l12 12",
};

export const Icon = ({ d, size = 20, stroke = "currentColor", fill = "none", strokeWidth = 1.8, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);