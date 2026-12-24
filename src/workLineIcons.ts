import { IconStyle } from './IconStyle';

const line = (d: string): { style: IconStyle; paths: ReadonlyArray<{ d: string; fillRule?: 'evenodd' | 'nonzero' }> } => ({ style: IconStyle.Line, paths: [{ d }] });

/** Line icons for order, visit and stock work, on one 24 px grid. */
export const WORK_LINE_ICONS = {
  clipboardLine: line('M7 4h10a2 2 0 0 1 2 2v14H5V6a2 2 0 0 1 2-2zM9 9h6M9 13h6M9 17h3'),
  storeLine: line('M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5'),
  mapPinLine: line('M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'),
  boxLine: line('M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8'),
  plugLine: line('M9 8V3M15 8V3M6 8h12v4a6 6 0 0 1-12 0zM12 18v3'),
  shieldCheckLine: line('M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6zM9 12l2 2 4-4'),
  priceTagLine: line('M4 12V4h8l8 8-8 8zM8.5 8.5h.01'),
  duplicateLine: line('M8 8h11v12H8zM5 16V4h11'),
  receiptLine: line('M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'),
  pauseLine: line('M9 6v12M15 6v12'),
  arrowRightLine: line('M4 12h15M13 6l6 6-6 6'),
  envelopeLine: line('M3 6h18v12H3zM3 7l9 6 9-6'),
  pencilLine: line('M4 20l1-4L16 5l3 3L8 19zM14 7l3 3'),
  basketLine: line('M4 9h16l-2 11H6zM8 9l3-5M16 9l-3-5'),
  tickLargeLine: line('M5 12.5l4.5 4.5L19 7.5'),
  clockCircleLine: line('M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 8v4.5l3 1.8'),
};
