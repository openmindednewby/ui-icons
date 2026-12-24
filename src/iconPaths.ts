/**
 * SVG path definitions for all application icons.
 * Each icon is defined as one or more SVG path strings rendered inside
 * a 24x24 viewBox.
 */
const enum FillRule {
  EvenOdd = 'evenodd',
}

interface IconPath {
  d: string;
  fillRule?: FillRule;
}

import { IconStyle } from './IconStyle';
import { WORK_LINE_ICONS } from './workLineIcons';

interface IconDefinition {
  paths: IconPath[];
  style?: IconStyle;
}

// Navigation
const menu: IconDefinition = { paths: [{ d: 'M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z' }] };
const home: IconDefinition = { paths: [{ d: 'M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z' }] };
const logout: IconDefinition = { paths: [{ d: 'M16 13v-2H7V8l-5 4 5 4v-3h9z' }, { d: 'M20 3H11v2h8v14h-8v2h9a1 1 0 001-1V4a1 1 0 00-1-1z' }] };

// Actions
const close: IconDefinition = { paths: [{ d: 'M18.3 5.71a1 1 0 00-1.41 0L12 10.59 7.11 5.7a1 1 0 10-1.41 1.42L10.59 12l-4.89 4.88a1 1 0 101.41 1.42L12 13.41l4.89 4.89a1 1 0 001.41-1.42L13.41 12l4.89-4.88a1 1 0 000-1.41z' }] };
const edit: IconDefinition = { paths: [{ d: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z' }] };
const trash: IconDefinition = { paths: [{ d: 'M6 19a2 2 0 002 2h8a2 2 0 002-2V7H6v12zM8 9h8v10H8V9zm7.5-5l-1-1h-5l-1 1H5v2h14V4h-3.5z' }] };
const eye: IconDefinition = { paths: [{ d: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5a5 5 0 110-10 5 5 0 010 10zm0-8a3 3 0 100 6 3 3 0 000-6z' }] };
const link: IconDefinition = { paths: [{ d: 'M3.9 12a3.1 3.1 0 013.1-3.1h4V7H7a5 5 0 000 10h4v-1.9H7A3.1 3.1 0 013.9 12zm4.6 1h7v-2h-7v2zM17 7h-4v1.9h4a3.1 3.1 0 010 6.2h-4V17h4a5 5 0 000-10z' }] };
const refresh: IconDefinition = { paths: [{ d: 'M17.65 6.35A7.96 7.96 0 0012 4a8 8 0 108 8h-2a6 6 0 11-1.76-4.24L14 10h6V4l-2.35 2.35z' }] };
const sync: IconDefinition = { paths: [{ d: 'M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z' }] };
const lightning: IconDefinition = { paths: [{ d: 'M13 2L3 14h7v8l10-12h-7V2z' }] };

// Notifications & Media
const bell: IconDefinition = { paths: [{ d: 'M12 22c1.1 0 2-.9 2-2h-4a2 2 0 002 2zm6-6V10c0-3.07-1.63-5.64-4.5-6.32V3a1.5 1.5 0 00-3 0v.68C7.64 4.36 6 6.92 6 10v6l-2 2v1h16v-1l-2-2z' }] };
const play: IconDefinition = { paths: [{ d: 'M8 5v14l11-7L8 5z' }] };

// Chevrons & Arrows
const chevronDown: IconDefinition = { paths: [{ d: 'M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z' }] };
const chevronUp: IconDefinition = { paths: [{ d: 'M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z' }] };
const chevronLeft: IconDefinition = { paths: [{ d: 'M15.41 7.41L10.83 12l4.58 4.59L14 18l-6-6 6-6 1.41 1.41z' }] };
const chevronRight: IconDefinition = { paths: [{ d: 'M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z' }] };
const arrowUp: IconDefinition = { paths: [{ d: 'M12 4l-7 7h4v9h6v-9h4l-7-7z' }] };
const arrowDown: IconDefinition = { paths: [{ d: 'M12 20l7-7h-4V4H9v9H5l7 7z' }] };

// Layout Templates
const grid: IconDefinition = { paths: [{ d: 'M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z' }] };
const list: IconDefinition = { paths: [{ d: 'M3 4h18v2H3V4zm0 5h18v2H3V9zm0 5h18v2H3v-2zm0 5h18v2H3v-2z' }] };
const cards: IconDefinition = { paths: [{ d: 'M3 3h18v18H3V3zm2 2v14h14V5H5z' }] };
const compact: IconDefinition = { paths: [{ d: 'M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2zm0 4h18v2H3v-2z' }] };
const diamond: IconDefinition = { paths: [{ d: 'M12 2L2 12l10 10 10-10L12 2zm0 3.41L18.59 12 12 18.59 5.41 12 12 5.41z' }] };
const squareFill: IconDefinition = { paths: [{ d: 'M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v10H7V7z' }] };

// Module Icons
const document: IconDefinition = { paths: [{ d: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM8 13h8v2H8v-2zm0 4h8v2H8v-2zm0-8h3v2H8V9z' }] };
const checkmark: IconDefinition = { paths: [{ d: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z' }] };
const memo: IconDefinition = { paths: [{ d: 'M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm0 16H5V5h14v14zM7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z' }] };
const forkKnife: IconDefinition = { paths: [{ d: 'M8.1 13.34l2.83-2.83L3.91 3.5a4.008 4.008 0 000 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z' }] };
const building: IconDefinition = { paths: [{ d: 'M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm4 4H9v-2h2v2zm0-4H9V9h2v2zm0-4H9V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 12h-2v-2h2v2zm0-4h-2v-2h2v2z' }] };
const people: IconDefinition = { paths: [{ d: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z' }] };
const circle: IconDefinition = { paths: [{ d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z' }] };

// Chart and status icons
const barChart: IconDefinition = { paths: [{ d: 'M5 9.2h3V19H5V9.2zM10.6 5h2.8v14h-2.8V5zm5.6 8H19v6h-2.8v-6z' }] };
const trendingUp: IconDefinition = { paths: [{ d: 'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z' }] };
const target: IconDefinition = { paths: [{ d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z' }] };
const crosshair: IconDefinition = { paths: [{ d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L11 15v1c0 1.1.9 2 2 2v1.93zM17.9 17.39A7.96 7.96 0 0020 12c0-4.42-3.58-8-8-8-.74 0-1.45.1-2.14.28L12.72 7H15c1.1 0 2 .9 2 2v2l-3.07 3.07c-.09.01-.18-.07-.18-.07L13 13v-2h-2.5l-.16-.16L13 8.16V5.04c3.47.47 6.17 3.36 6.37 6.93l-1.97 2.03.5 3.39z' }] };
const fileText: IconDefinition = { paths: [{ d: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM8 13h8v2H8v-2zm0 4h8v2H8v-2zm0-8h3v2H8V9z' }] };
const monitor: IconDefinition = { paths: [{ d: 'M20 3H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h6v2H8v2h8v-2h-2v-2h6c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 12H4V5h16v10z' }] };
const server: IconDefinition = { paths: [{ d: 'M20 2H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 6H4V4h16v4zm0 4H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zm0 6H4v-4h16v4zM6 7h2V5H6v2zm0 10h2v-2H6v2z' }] };
const triangle: IconDefinition = { paths: [{ d: 'M12 2L2 22h20L12 2zm0 4.21L18.53 20H5.47L12 6.21z' }] };
const sliders: IconDefinition = { paths: [{ d: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z' }] };
const shield: IconDefinition = { paths: [{ d: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z' }] };
const keyIcon: IconDefinition = { paths: [{ d: 'M12.65 10A5.99 5.99 0 007 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 005.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z' }] };
const settings: IconDefinition = { paths: [{ d: 'M19.14 12.94a7.07 7.07 0 000-1.88l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96a7.04 7.04 0 00-1.62-.94l-.36-2.54a.48.48 0 00-.48-.41h-3.84a.48.48 0 00-.48.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87a.48.48 0 00.12.61l2.03 1.58a7.07 7.07 0 000 1.88l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.61 3.61 0 0112 15.6z' }] };
const qrCode: IconDefinition = { paths: [{ d: 'M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm8-2h2v2h-2v-2zm4 0h2v2h-2v-2zm-4 4h2v2h-2v-2zm4 0h2v2h-2v-2zm2-4h2v2h-2v-2zm0 4h2v2h-2v-2z' }] };
const code: IconDefinition = { paths: [{ d: 'M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z' }] };
const download: IconDefinition = { paths: [{ d: 'M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z' }] };
const copy: IconDefinition = { paths: [{ d: 'M16 1H4a2 2 0 00-2 2v14h2V3h12V1zm3 4H8a2 2 0 00-2 2v14a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2zm0 16H8V7h11v14z' }] };

// Theme mode icons
const sun: IconDefinition = { paths: [{ d: 'M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm-1-4h2v3h-2V3zm0 15h2v3h-2v-3zM5.99 4.58l1.42 1.42-1.42 1.41L4.58 5.99 5.99 4.58zm12.02 12.02l1.42 1.42-1.42 1.41-1.41-1.42 1.41-1.41zM3 11h3v2H3v-2zm15 0h3v2h-3v-2zM4.58 18.01l1.42-1.42 1.41 1.42-1.42 1.41-1.41-1.41zm12.02-12.02l1.42-1.42 1.41 1.42-1.42 1.41-1.41-1.41z' }] };
const moon: IconDefinition = { paths: [{ d: 'M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 01-4.4 2.26 5.403 5.403 0 01-3.14-9.8c-.44-.06-.9-.1-1.36-.1z' }] };

// Console-surface icons (hint bars, mood chips, view toggles, store links, error wells)
const gamepad: IconDefinition = { paths: [{ d: 'M7 6h10c2.8 0 4.5 2 5 5l.9 5.6c.3 2-1.2 3.4-2.9 3.4-1 0-1.9-.5-2.5-1.4L16 17H8l-1.5 1.6C5.9 19.5 5 20 4 20c-1.7 0-3.2-1.4-2.9-3.4L2 11c.5-3 2.2-5 5-5zM6 9v2H4v2h2v2h2v-2h2v-2H8V9H6zm10.7 4a1.2 1.2 0 10-2.4 0 1.2 1.2 0 002.4 0zm2.5-2.5a1.2 1.2 0 10-2.4 0 1.2 1.2 0 002.4 0z', fillRule: FillRule.EvenOdd }] };
const keyboard: IconDefinition = { paths: [{ d: 'M4 5h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2zm0 2v10h16V7H4zm1 1h2v2H5V8zm3 0h2v2H8V8zm3 0h2v2h-2V8zm3 0h2v2h-2V8zm3 0h2v2h-2V8zM5 11h2v2H5v-2zm3 0h2v2H8v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zM8 14h8v2H8v-2z', fillRule: FillRule.EvenOdd }] };
const touch: IconDefinition = { paths: [{ d: 'M9 7.5a1.5 1.5 0 013 0V12l5.2 1.1c1.1.25 1.8 1.3 1.6 2.4l-.9 5.1c-.15.8-.85 1.4-1.7 1.4h-6.1c-.55 0-1.05-.3-1.35-.75L5.1 16.5c-.4-.6-.25-1.45.35-1.85.55-.4 1.3-.35 1.8.1L9 16.2V7.5z' }, { d: 'M5 7.5a5.5 5.5 0 0111 0h-2a3.5 3.5 0 00-7 0H5z' }] };
const checkCircle: IconDefinition = { paths: [{ d: 'M12 2a10 10 0 110 20 10 10 0 010-20zm0 2a8 8 0 100 16 8 8 0 000-16zm-1.5 12.2l-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z', fillRule: FillRule.EvenOdd }] };
const star: IconDefinition = { paths: [{ d: 'M12 2l2.9 6.26 6.85.74-5.1 4.64 1.43 6.76L12 16.97 5.92 20.4l1.43-6.76L2.25 9l6.85-.74L12 2z' }] };
const trophy: IconDefinition = { paths: [{ d: 'M7 3h10v2h3v3a4 4 0 01-3.6 3.98A5 5 0 0113 14.9V18h4v3H7v-3h4v-3.1a5 5 0 01-3.4-2.92A4 4 0 014 8V5h3V3zM6 7v1a2 2 0 001 1.73V7H6zm11 0v2.73A2 2 0 0018 8V7h-1z', fillRule: FillRule.EvenOdd }] };
const search: IconDefinition = { paths: [{ d: 'M10 3a7 7 0 015.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10z', fillRule: FillRule.EvenOdd }] };
const plus: IconDefinition = { paths: [{ d: 'M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5z' }] };
const minus: IconDefinition = { paths: [{ d: 'M5 11h14v2H5v-2z' }] };
const lock: IconDefinition = { paths: [{ d: 'M17 9V7A5 5 0 007 7v2H6a2 2 0 00-2 2v9a2 2 0 002 2h12a2 2 0 002-2v-9a2 2 0 00-2-2h-1zM9 7a3 3 0 016 0v2H9V7zm-3 4v9h12v-9H6zm6 2a2 2 0 00-1 3.73V18h2v-1.27A2 2 0 0012 13z', fillRule: FillRule.EvenOdd }] };
const external: IconDefinition = { paths: [{ d: 'M14 3h7v7h-2V6.41l-8.29 8.3-1.42-1.42L17.59 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z' }] };
const listView: IconDefinition = { paths: [{ d: 'M3 4h4v4H3V4zm6 1h12v2H9V5zm-6 5h4v4H3v-4zm6 1h12v2H9v-2zm-6 5h4v4H3v-4zm6 1h12v2H9v-2z' }] };
const railsView: IconDefinition = { paths: [{ d: 'M3 3h6v2H3V3zm0 3h5v5H3V6zm7 0h5v5h-5V6zm7 0h4v5h-4V6zM3 13h6v2H3v-2zm0 3h5v5H3v-5zm7 0h5v5h-5v-5zm7 0h4v5h-4v-5z' }] };
const mood: IconDefinition = { paths: [{ d: 'M2 16a10 10 0 0120 0h-2a8 8 0 00-16 0H2z' }, { d: 'M11.29 15.29l5-5 1.42 1.42-5 5-1.42-1.42z' }, { d: 'M12 14a2 2 0 110 4 2 2 0 010-4z' }] };
const clock: IconDefinition = { paths: [{ d: 'M12 2a10 10 0 110 20 10 10 0 010-20zm0 2a8 8 0 100 16 8 8 0 000-16zm-1 3h2v4.59l3.2 3.2-1.41 1.42L11 12.41V7z', fillRule: FillRule.EvenOdd }] };
const upload: IconDefinition = { paths: [{ d: 'M19 10h-4v6H9v-6H5l7-7 7 7zm-8-2v6h2V8h1.17L12 5.83 9.83 8H11zm-6 10h14v2H5v-2z' }] };
const alert: IconDefinition = { paths: [{ d: 'M12 2a10 10 0 110 20 10 10 0 010-20zm0 2a8 8 0 100 16 8 8 0 000-16zm-1 3h2v6h-2V7zm0 8h2v2h-2v-2z', fillRule: FillRule.EvenOdd }] };

// Row-action icons (D5 redesign — replaces the emoji glyphs that ignored `color`)
const chat: IconDefinition = { paths: [{ d: 'M4 4h16a2 2 0 012 2v9a2 2 0 01-2 2h-9l-6 4v-4H4a2 2 0 01-2-2V6a2 2 0 012-2zm0 2h16v9h-9.7L7 17.8V15H4V6z', fillRule: FillRule.EvenOdd }] };
const ticket: IconDefinition = { paths: [{ d: 'M22 10V6a2 2 0 00-2-2H4a2 2 0 00-2 2v4a2 2 0 010 4v4a2 2 0 002 2h16a2 2 0 002-2v-4a2 2 0 010-4zm-8-2h2v8h-2V8z', fillRule: FillRule.EvenOdd }] };
const archive: IconDefinition = {
  paths: [
    { d: 'M2 4a1 1 0 011-1h18a1 1 0 011 1v3a1 1 0 01-1 1H3a1 1 0 01-1-1V4z' },
    { d: 'M4 9.5h16V19a2 2 0 01-2 2H6a2 2 0 01-2-2V9.5zm8 9l4-4h-2.5v-2.5h-3V14.5H8l4 4z', fillRule: FillRule.EvenOdd },
  ],
};
const restore: IconDefinition = {
  paths: [
    { d: 'M2 4a1 1 0 011-1h18a1 1 0 011 1v3a1 1 0 01-1 1H3a1 1 0 01-1-1V4z' },
    { d: 'M4 9.5h16V19a2 2 0 01-2 2H6a2 2 0 01-2-2V9.5zm8 2.5l-4 4h2.5v2.5h3V16H16l-4-4z', fillRule: FillRule.EvenOdd },
  ],
};
const share: IconDefinition = {
  paths: [
    { d: 'M12 2l5 5-1.41 1.41L13 5.83V15h-2V5.83L8.41 8.41 7 7l5-5z' },
    { d: 'M4 11h4v2H6v7h12v-7h-2v-2h4v11H4V11z' },
  ],
};
const eyeOff: IconDefinition = { paths: [{ d: 'M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z' }] };
const dots: IconDefinition = { paths: [{ d: 'M12 4a2 2 0 110 4 2 2 0 010-4zm0 6a2 2 0 110 4 2 2 0 010-4zm0 6a2 2 0 110 4 2 2 0 010-4z' }] };

const personAdd: IconDefinition = { paths: [{ d: 'M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' }] };
const flowTree: IconDefinition = { paths: [{ d: 'M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3h7z' }] };
const arrowRight: IconDefinition = { paths: [{ d: 'M20 12l-7-7v4H4v6h9v4l7-7z' }] };
const webhook: IconDefinition = { paths: [{ d: 'M10 15h5.88c.27-.31.67-.5 1.12-.5.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5c-.44 0-.84-.19-1.12-.5H11.9c-.46 2.28-2.48 4-4.9 4-2.76 0-5-2.24-5-5 0-2.42 1.72-4.44 4-4.9v2.07c-1.16.41-2 1.53-2 2.83 0 1.65 1.35 3 3 3s3-1.35 3-3v-1zm2.5-11c1.65 0 3 1.35 3 3h2c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 1.43.6 2.71 1.55 3.62l-2.35 3.9c-.68.14-1.2.75-1.2 1.48 0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5c0-.16-.02-.31-.07-.45l3.38-5.63C10.49 9.61 9.5 8.42 9.5 7c0-1.65 1.35-3 3-3zm4.5 9c-.64 0-1.23.2-1.72.54l-3.05-5.07C11.53 8.35 11 7.74 11 7c0-.83.67-1.5 1.5-1.5S14 6.17 14 7c0 .15-.02.29-.06.43l2.19 3.65c.28-.05.57-.08.87-.08 2.76 0 5 2.24 5 5s-2.24 5-5 5c-1.85 0-3.47-1.01-4.33-2.5h2.67c.48.32 1.05.5 1.66.5 1.65 0 3-1.35 3-3s-1.35-3-3-3z' }] };
const dot: IconDefinition = { paths: [{ d: 'M12 8a4 4 0 110 8 4 4 0 010-8z' }] };
const idCard: IconDefinition = {
  paths: [
    { d: 'M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zM9 8a2 2 0 110 4 2 2 0 010-4zm4 9H5v-1c0-1.33 2.67-2 4-2s4 .67 4 2v1zm6-2h-4v-2h4v2zm0-4h-4V9h4v2z', fillRule: FillRule.EvenOdd },
  ],
};

const exclamation: IconDefinition = { paths: [{ d: 'M10 3H14V15H10ZM12 17A2 2 0 1 1 12 21A2 2 0 1 1 12 17Z' }] };
const info: IconDefinition = { paths: [{ d: 'M12 3A2 2 0 1 1 12 7A2 2 0 1 1 12 3ZM10 10H14V21H10Z' }] };
// Line icons (stroked, no fill): checks and status glyphs
const idCardLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z' }, { d: 'M8.5 8.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z' }, { d: 'M5.5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h4M14 13h3' }] };
const faceScanLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16' }, { d: 'M12 7.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z' }, { d: 'M7.5 17c1-2 2.6-3 4.5-3s3.5 1 4.5 3' }] };
const focusRingLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M12 5a7 7 0 1 1 0 14 7 7 0 0 1 0-14z' }, { d: 'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z' }, { d: 'M12 2v3M12 19v3M2 12h3M19 12h3' }] };
const homeLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z' }] };
const listSearchLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M4 6h11M4 10h8M4 14h5' }, { d: 'M16 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6z' }, { d: 'm18.2 17.2 2.3 2.3' }] };
const tickLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'm7.5 12.5 3 3 6-6.5' }] };
const clockLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M12 7v5l3 2' }] };
const crossLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M8 8l8 8M16 8l-8 8' }] };
const dashLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M8 12h8' }] };
const gridLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M5.5 4h3A1.5 1.5 0 0 1 10 5.5v3A1.5 1.5 0 0 1 8.5 10h-3A1.5 1.5 0 0 1 4 8.5v-3A1.5 1.5 0 0 1 5.5 4z' }, { d: 'M15.5 4h3A1.5 1.5 0 0 1 20 5.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 14 8.5v-3A1.5 1.5 0 0 1 15.5 4z' }, { d: 'M5.5 14h3a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 8.5 20h-3A1.5 1.5 0 0 1 4 18.5v-3A1.5 1.5 0 0 1 5.5 14z' }, { d: 'M15.5 14h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5z' }] };
const historyLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z' }, { d: 'M12 7v5l3 2' }] };
const swapLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M4.5 7.5H18l-3-3M19.5 16.5H6l3 3' }] };
const playLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M7.5 4.5l12 7.5-12 7.5z' }] };
const flagLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M6 21V3M6 4.5h12l-3 4.5 3 4.5H6' }] };
const searchLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M10.5 4.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12z' }, { d: 'M15 15l5.25 5.25' }] };
const noteLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M4.5 4.5h15v12h-9l-6 4.5z' }] };
const paperclipLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M15 6l-7.5 7.5a2.25 2.25 0 0 0 3 3L18 9a4.5 4.5 0 0 0-6-6l-7.5 7.5' }] };
const personLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M12 3.75a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5z' }, { d: 'M4.5 21c0-4.5 3.75-6.75 7.5-6.75s7.5 2.25 7.5 6.75' }] };
const banLine: IconDefinition = { style: IconStyle.Line, paths: [{ d: 'M12 3.75a8.25 8.25 0 1 1 0 16.5 8.25 8.25 0 0 1 0-16.5z' }, { d: 'M6.2 6.2l11.6 11.6' }] };

// Icon Registry
export const ICON_PATHS = {
  menu, home, logout, close, edit, trash, eye, eyeOff, link, refresh, sync, lightning,
  bell, play,
  chevronDown, chevronUp, chevronLeft, chevronRight, arrowUp, arrowDown,
  grid, list, cards, compact, diamond, squareFill,
  document, checkmark, memo, forkKnife, building, people, circle,
  barChart, trendingUp, target, crosshair, fileText, monitor,
  server, triangle, sliders, shield, key: keyIcon, settings,
  qrCode, download, copy, code,
  sun, moon,
  gamepad, keyboard, touch, check: checkmark, checkCircle, star, trophy,
  search, plus, minus, lock, external, listView, railsView, mood, clock,
  upload, alert,
  chat, ticket, archive, restore, share, dots, externalLink: external,
  personAdd, flowTree, arrowRight, webhook, dot, idCard,
  exclamation, info,
  idCardLine, faceScanLine, focusRingLine, homeLine, listSearchLine, tickLine, clockLine, crossLine, dashLine, gridLine, historyLine,
  swapLine, playLine, flagLine, searchLine, noteLine, paperclipLine, personLine, banLine,
  ...WORK_LINE_ICONS,
} as const;

export type IconName = keyof typeof ICON_PATHS;
