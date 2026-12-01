import React from 'react';

const el = (tag, props, ...children) => React.createElement(tag, props, ...children);

/**
 * Bản đồ đường dẫn SVG 24x24 (stroke-based, tối giản) thay thế hoàn toàn icon font & emoji.
 * Mỗi entry là hàm trả về mảng phần tử SVG con dùng cho viewBox="0 0 24 24".
 */
const ICON_RENDERERS = {
  account_tree: () => [
    el('rect', { key: 'a', x: 3, y: 3, width: 6, height: 6, rx: 1.5 }),
    el('rect', { key: 'b', x: 15, y: 3, width: 6, height: 6, rx: 1.5 }),
    el('rect', { key: 'c', x: 15, y: 15, width: 6, height: 6, rx: 1.5 }),
    el('path', { key: 'd', d: 'M9 6h6M6 9v9h9' })
  ],
  add: () => [
    el('path', { key: 'a', d: 'M12 5v14M5 12h14' })
  ],
  add_circle: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('path', { key: 'b', d: 'M12 8v8M8 12h8' })
  ],
  add_task: () => [
    el('path', { key: 'a', d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14' }),
    el('path', { key: 'b', d: 'M9 11l3 3L22 4' })
  ],
  arrow_back: () => [
    el('path', { key: 'a', d: 'M19 12H5M12 19l-7-7 7-7' })
  ],
  arrow_forward: () => [
    el('path', { key: 'a', d: 'M5 12h14M12 5l7 7-7 7' })
  ],
  assignment_turned_in: () => [
    el('rect', { key: 'a', x: 8, y: 2, width: 8, height: 4, rx: 1 }),
    el('path', { key: 'b', d: 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2' }),
    el('path', { key: 'c', d: 'M9 14l2 2 4-4' })
  ],
  attach_file: () => [
    el('path', { key: 'a', d: 'M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48' })
  ],
  auto_awesome: () => [
    el('path', { key: 'a', d: 'M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z' }),
    el('path', { key: 'b', d: 'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z' }),
    el('path', { key: 'c', d: 'M5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6L5 16z' })
  ],
  badge: () => [
    el('rect', { key: 'a', x: 3, y: 4, width: 18, height: 16, rx: 2.5 }),
    el('circle', { key: 'b', cx: 9, cy: 11, r: 2 }),
    el('path', { key: 'c', d: 'M6.5 16.5a3.5 3.5 0 0 1 5 0M14 10h4M14 14h4' })
  ],
  bolt: () => [
    el('path', { key: 'a', d: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z' })
  ],
  bookmark_added: () => [
    el('path', { key: 'a', d: 'M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h6' }),
    el('path', { key: 'b', d: 'M16 5l2 2 4-4' })
  ],
  build: () => [
    el('path', { key: 'a', d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' })
  ],
  calculate: () => [
    el('rect', { key: 'a', x: 4, y: 2, width: 16, height: 20, rx: 2.5 }),
    el('path', { key: 'b', d: 'M8 6h8v4H8zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01' })
  ],
  calendar_add_on: () => [
    el('rect', { key: 'a', x: 3, y: 4, width: 18, height: 17, rx: 2.5 }),
    el('path', { key: 'b', d: 'M8 2v4M16 2v4M3 9h18M12 12v6M9 15h6' })
  ],
  calendar_month: () => [
    el('rect', { key: 'a', x: 3, y: 4, width: 18, height: 17, rx: 2.5 }),
    el('path', { key: 'b', d: 'M8 2v4M16 2v4M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01' })
  ],
  calendar_today: () => [
    el('rect', { key: 'a', x: 3, y: 4, width: 18, height: 17, rx: 2.5 }),
    el('path', { key: 'b', d: 'M8 2v4M16 2v4M3 9h18' })
  ],
  calendar_view_week: () => [
    el('rect', { key: 'a', x: 3, y: 4, width: 18, height: 16, rx: 2.5 }),
    el('path', { key: 'b', d: 'M3 9h18M9 9v11M15 9v11' })
  ],
  cancel: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('path', { key: 'b', d: 'M15 9l-6 6M9 9l6 6' })
  ],
  check: () => [
    el('path', { key: 'a', d: 'M20 6L9 17l-5-5' })
  ],
  check_circle: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('path', { key: 'b', d: 'M8.5 12.5l2.5 2.5 4.5-5' })
  ],
  checklist: () => [
    el('path', { key: 'a', d: 'M4 7l1.5 1.5L8.5 5.5M4 13l1.5 1.5L8.5 11.5M4 19l1.5 1.5L8.5 17.5' }),
    el('path', { key: 'b', d: 'M11 7h9M11 13h9M11 19h9' })
  ],
  chevron_left: () => [
    el('path', { key: 'a', d: 'M15 18l-6-6 6-6' })
  ],
  chevron_right: () => [
    el('path', { key: 'a', d: 'M9 18l6-6-6-6' })
  ],
  close: () => [
    el('path', { key: 'a', d: 'M18 6L6 18M6 6l12 12' })
  ],
  cloud_done: () => [
    el('path', { key: 'a', d: 'M17.5 19H7a5 5 0 0 1-.5-9.97A6.5 6.5 0 0 1 19.3 10a4.5 4.5 0 0 1-1.8 9z' }),
    el('path', { key: 'b', d: 'M9.5 13.5l2 2 3.5-3.5' })
  ],
  cloud_off: () => [
    el('path', { key: 'a', d: 'M22 14.5A4.5 4.5 0 0 0 19.3 10 6.5 6.5 0 0 0 9.6 5.4M7 19h10.5M2 2l20 20' }),
    el('path', { key: 'b', d: 'M5.5 9.3A5 5 0 0 0 7 19' })
  ],
  cloud_upload: () => [
    el('path', { key: 'a', d: 'M16 16l-4-4-4 4M12 12v9' }),
    el('path', { key: 'b', d: 'M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3' })
  ],
  content_copy: () => [
    el('rect', { key: 'a', x: 9, y: 9, width: 11, height: 11, rx: 2 }),
    el('path', { key: 'b', d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' })
  ],
  dark_mode: () => [
    el('path', { key: 'a', d: 'M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z' })
  ],
  database: () => [
    el('ellipse', { key: 'a', cx: 12, cy: 5, rx: 8, ry: 3 }),
    el('path', { key: 'b', d: 'M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5' }),
    el('path', { key: 'c', d: 'M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3' })
  ],
  delete: () => [
    el('path', { key: 'a', d: 'M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2' }),
    el('path', { key: 'b', d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6' })
  ],
  delete_forever: () => [
    el('path', { key: 'a', d: 'M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2' }),
    el('path', { key: 'b', d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11l4 4M14 11l-4 4' })
  ],
  delete_sweep: () => [
    el('path', { key: 'a', d: 'M3 6h11M3 12h8M3 18h6M16 11l5 5M21 11l-5 5' })
  ],
  description: () => [
    el('path', { key: 'a', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
    el('path', { key: 'b', d: 'M14 2v6h6M8 13h8M8 17h6M8 9h2' })
  ],
  device_hub: () => [
    el('circle', { key: 'a', cx: 12, cy: 5, r: 2.5 }),
    el('circle', { key: 'b', cx: 6, cy: 18, r: 2.5 }),
    el('circle', { key: 'c', cx: 18, cy: 18, r: 2.5 }),
    el('path', { key: 'd', d: 'M12 7.5v4.5M12 12l-4.5 4M12 12l4.5 4' })
  ],
  domain: () => [
    el('path', { key: 'a', d: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-4' }),
    el('path', { key: 'b', d: 'M9 9h.01M9 13h.01M9 17h.01M15 14h.01M15 17h.01' })
  ],
  download: () => [
    el('path', { key: 'a', d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3' })
  ],
  edit_note: () => [
    el('path', { key: 'a', d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' }),
    el('path', { key: 'b', d: 'M18.5 2.5a2.12 2.12 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z' })
  ],
  error: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('path', { key: 'b', d: 'M12 8v5M12 16h.01' })
  ],
  event_note: () => [
    el('rect', { key: 'a', x: 3, y: 4, width: 18, height: 17, rx: 2.5 }),
    el('path', { key: 'b', d: 'M8 2v4M16 2v4M3 9h18M7 13h10M7 17h6' })
  ],
  expand_more: () => [
    el('path', { key: 'a', d: 'M6 9l6 6 6-6' })
  ],
  fact_check: () => [
    el('rect', { key: 'a', x: 3, y: 4, width: 18, height: 16, rx: 2.5 }),
    el('path', { key: 'b', d: 'M7 9h5M7 13h5M7 17h3M15 10l1.5 1.5L19 9' })
  ],
  file_download: () => [
    el('path', { key: 'a', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
    el('path', { key: 'b', d: 'M14 2v6h6M12 11v6M9.5 14.5L12 17l2.5-2.5' })
  ],
  flag: () => [
    el('path', { key: 'a', d: 'M4 21V4M4 4h13l-2 4.5L17 13H4' })
  ],
  folder_open: () => [
    el('path', { key: 'a', d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3V7z' }),
    el('path', { key: 'b', d: 'M3 10h18l-1.5 8a2 2 0 0 1-2 1.5H6.5a2 2 0 0 1-2-1.5L3 10z' })
  ],
  grade: () => [
    el('path', { key: 'a', d: 'M12 2.5l2.9 5.88 6.5.94-4.7 4.58 1.1 6.46L12 17.3l-5.8 3.06 1.1-6.46-4.7-4.58 6.5-.94L12 2.5z' })
  ],
  grid_view: () => [
    el('rect', { key: 'a', x: 3, y: 3, width: 7.5, height: 7.5, rx: 1.5 }),
    el('rect', { key: 'b', x: 13.5, y: 3, width: 7.5, height: 7.5, rx: 1.5 }),
    el('rect', { key: 'c', x: 3, y: 13.5, width: 7.5, height: 7.5, rx: 1.5 }),
    el('rect', { key: 'd', x: 13.5, y: 13.5, width: 7.5, height: 7.5, rx: 1.5 })
  ],
  groups: () => [
    el('circle', { key: 'a', cx: 9, cy: 8, r: 3 }),
    el('path', { key: 'b', d: 'M3 19a6 6 0 0 1 12 0' }),
    el('circle', { key: 'c', cx: 16.5, cy: 9.5, r: 2.5 }),
    el('path', { key: 'd', d: 'M16.5 14a4.5 4.5 0 0 1 4.5 4.5' })
  ],
  help_outline: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('path', { key: 'b', d: 'M9.5 9.5a2.5 2.5 0 0 1 4.8.9c0 1.6-2.3 2.1-2.3 3.6M12 17h.01' })
  ],
  history: () => [
    el('path', { key: 'a', d: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' }),
    el('path', { key: 'b', d: 'M3 3v5h5M12 7v5l4 2' })
  ],
  home: () => [
    el('path', { key: 'a', d: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5z' })
  ],
  how_to_reg: () => [
    el('circle', { key: 'a', cx: 9, cy: 7.5, r: 3.5 }),
    el('path', { key: 'b', d: 'M3 20a6 6 0 0 1 10-4.4M15 16l2 2 4-4' })
  ],
  id_card: () => [
    el('rect', { key: 'a', x: 2.5, y: 4.5, width: 19, height: 15, rx: 2.5 }),
    el('circle', { key: 'b', cx: 8.5, cy: 10.5, r: 2 }),
    el('path', { key: 'c', d: 'M5.5 16a3.5 3.5 0 0 1 6 0M14 10h4.5M14 14h4.5' })
  ],
  info: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('path', { key: 'b', d: 'M12 16v-4M12 8h.01' })
  ],
  insights: () => [
    el('path', { key: 'a', d: 'M3 17l5-5 4 3 6-7' }),
    el('path', { key: 'b', d: 'M15 8h3v3M19 3l.6 1.4L21 5l-1.4.6L19 7l-.6-1.4L17 5l1.4-.6L19 3z' })
  ],
  layers: () => [
    el('path', { key: 'a', d: 'M12 3L2 8l10 5 10-5-10-5zM2 12.5l10 5 10-5M2 17l10 5 10-5' })
  ],
  light_mode: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 4 }),
    el('path', { key: 'b', d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41' })
  ],
  lightbulb: () => [
    el('path', { key: 'a', d: 'M9 18h6M10 21h4M15 14c.8-.9 2-2.2 2-4.5a5 5 0 1 0-10 0c0 2.3 1.2 3.6 2 4.5.4.5.7 1 .8 1.6h4.4c.1-.6.4-1.1.8-1.6z' })
  ],
  lock: () => [
    el('rect', { key: 'a', x: 5, y: 11, width: 14, height: 10, rx: 2 }),
    el('path', { key: 'b', d: 'M8 11V7a4 4 0 0 1 8 0v4' })
  ],
  lock_open: () => [
    el('rect', { key: 'a', x: 5, y: 11, width: 14, height: 10, rx: 2 }),
    el('path', { key: 'b', d: 'M8 11V7a4 4 0 0 1 7.6-1.7' })
  ],
  login: () => [
    el('path', { key: 'a', d: 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3' })
  ],
  logout: () => [
    el('path', { key: 'a', d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9' })
  ],
  mail: () => [
    el('rect', { key: 'a', x: 3, y: 5, width: 18, height: 14, rx: 2 }),
    el('path', { key: 'b', d: 'M3 7l9 6 9-6' })
  ],
  menu: () => [
    el('path', { key: 'a', d: 'M4 6h16M4 12h16M4 18h16' })
  ],
  menu_book: () => [
    el('path', { key: 'a', d: 'M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2V5zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7V5z' })
  ],
  menu_open: () => [
    el('path', { key: 'a', d: 'M3 6h12M3 12h9M3 18h12M19 8l-4 4 4 4' })
  ],
  mic: () => [
    el('rect', { key: 'a', x: 9, y: 2, width: 6, height: 11, rx: 3 }),
    el('path', { key: 'b', d: 'M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8' })
  ],
  notification_important: () => [
    el('path', { key: 'a', d: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0M12 7v4M12 14h.01' })
  ],
  notifications: () => [
    el('path', { key: 'a', d: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0' })
  ],
  notifications_active: () => [
    el('path', { key: 'a', d: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0M2 8a10 10 0 0 1 2-4M22 8a10 10 0 0 0-2-4' })
  ],
  open_in_new: () => [
    el('path', { key: 'a', d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3' })
  ],
  person: () => [
    el('circle', { key: 'a', cx: 12, cy: 8, r: 4 }),
    el('path', { key: 'b', d: 'M4.5 20a7.5 7.5 0 0 1 15 0' })
  ],
  person_add: () => [
    el('circle', { key: 'a', cx: 9, cy: 8, r: 3.5 }),
    el('path', { key: 'b', d: 'M3 20a6 6 0 0 1 12 0M19 8v6M16 11h6' })
  ],
  photo_camera: () => [
    el('path', { key: 'a', d: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z' }),
    el('circle', { key: 'b', cx: 12, cy: 13, r: 4 })
  ],
  picture_as_pdf: () => [
    el('path', { key: 'a', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
    el('path', { key: 'b', d: 'M14 2v6h6M8 14h2a1.5 1.5 0 0 0 0-3H8v6M14 17v-6h1.5a2.5 2.5 0 0 1 0 5H14z' })
  ],
  play_circle: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('polygon', { key: 'b', points: '10 8.5 16 12 10 15.5 10 8.5' })
  ],
  post_add: () => [
    el('path', { key: 'a', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M8 10h6M8 14h6M18 3v6M15 6h6' })
  ],
  print: () => [
    el('path', { key: 'a', d: 'M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }),
    el('rect', { key: 'b', x: 6, y: 14, width: 12, height: 7, rx: 1 })
  ],
  progress_activity: () => [
    el('path', { key: 'a', d: 'M21 12a9 9 0 1 1-6.22-8.56' })
  ],
  psychology: () => [
    el('path', { key: 'a', d: 'M9.5 3a4.5 4.5 0 0 0-4.5 4.5c0 1 .3 1.9.9 2.6A4 4 0 0 0 5 16a3.5 3.5 0 0 0 3.5 3.5H11v-15A1.5 1.5 0 0 0 9.5 3zM14.5 3a4.5 4.5 0 0 1 4.5 4.5c0 1-.3 1.9-.9 2.6A4 4 0 0 1 19 16a3.5 3.5 0 0 1-3.5 3.5H13v-15A1.5 1.5 0 0 1 14.5 3z' })
  ],
  query_stats: () => [
    el('path', { key: 'a', d: 'M3 3v18h18M7 15l4-4 3 3 5-6' }),
    el('circle', { key: 'b', cx: 18, cy: 17, r: 2.5 }),
    el('path', { key: 'c', d: 'M20 19l1.5 1.5' })
  ],
  refresh: () => [
    el('path', { key: 'a', d: 'M21 12a9 9 0 1 1-2.64-6.36' }),
    el('path', { key: 'b', d: 'M21 3v6h-6' })
  ],
  replay: () => [
    el('path', { key: 'a', d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }),
    el('path', { key: 'b', d: 'M3 3v5h5' })
  ],
  save: () => [
    el('path', { key: 'a', d: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z' }),
    el('path', { key: 'b', d: 'M17 21v-8H7v8M7 3v5h8' })
  ],
  school: () => [
    el('path', { key: 'a', d: 'M22 10L12 5 2 10l10 5 10-5z' }),
    el('path', { key: 'b', d: 'M6 12.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5M22 10v6' })
  ],
  science: () => [
    el('path', { key: 'a', d: 'M9 3h6M10 3v5.5L5.2 17.6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-2.9L14 8.5V3M7.5 14h9' })
  ],
  search: () => [
    el('circle', { key: 'a', cx: 11, cy: 11, r: 7 }),
    el('path', { key: 'b', d: 'M20 20l-3.5-3.5' })
  ],
  security: () => [
    el('path', { key: 'a', d: 'M12 2.5l8 3.5v6c0 5.25-3.4 9.5-8 10.5-4.6-1-8-5.25-8-10.5V6l8-3.5z' })
  ],
  send: () => [
    el('path', { key: 'a', d: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z' })
  ],
  settings: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 3 }),
    el('path', { key: 'b', d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' })
  ],
  shield_person: () => [
    el('path', { key: 'a', d: 'M12 2.5l8 3.5v6c0 5.25-3.4 9.5-8 10.5-4.6-1-8-5.25-8-10.5V6l8-3.5z' }),
    el('circle', { key: 'b', cx: 12, cy: 10, r: 2 }),
    el('path', { key: 'c', d: 'M8.5 16.5a3.5 3.5 0 0 1 7 0' })
  ],
  show_chart: () => [
    el('path', { key: 'a', d: 'M3 17l6-6 4 4 8-8' })
  ],
  smart_toy: () => [
    el('rect', { key: 'a', x: 4, y: 7, width: 16, height: 12, rx: 3 }),
    el('path', { key: 'b', d: 'M12 3v4M9 12h.01M15 12h.01M9 15.5h6M2 13h2M20 13h2' })
  ],
  support_agent: () => [
    el('path', { key: 'a', d: 'M4 13v-1a8 8 0 0 1 16 0v1' }),
    el('rect', { key: 'b', x: 2, y: 12, width: 3.5, height: 6, rx: 1.5 }),
    el('rect', { key: 'c', x: 18.5, y: 12, width: 3.5, height: 6, rx: 1.5 }),
    el('path', { key: 'd', d: 'M20 18v1a3 3 0 0 1-3 3h-4' })
  ],
  sync: () => [
    el('path', { key: 'a', d: 'M20 11a8 8 0 0 0-13.66-5.66L4 7.7M4 4v4h4M4 13a8 8 0 0 0 13.66 5.66L20 16.3M20 20v-4h-4' })
  ],
  target: () => [
    el('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
    el('circle', { key: 'b', cx: 12, cy: 12, r: 5 }),
    el('circle', { key: 'c', cx: 12, cy: 12, r: 1.5, fill: 'currentColor', stroke: 'none' })
  ],
  task_alt: () => [
    el('path', { key: 'a', d: 'M21 12a9 9 0 1 1-4.5-7.79' }),
    el('path', { key: 'b', d: 'M9 12l2.5 2.5L21 5' })
  ],
  thumb_down: () => [
    el('path', { key: 'a', d: 'M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10zM17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17' })
  ],
  thumb_up: () => [
    el('path', { key: 'a', d: 'M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3' })
  ],
  trending_up: () => [
    el('path', { key: 'a', d: 'M22 7l-8.5 8.5-4-4L2 19' }),
    el('path', { key: 'b', d: 'M16 7h6v6' })
  ],
  tune: () => [
    el('path', { key: 'a', d: 'M4 6h16M4 12h16M4 18h16' }),
    el('circle', { key: 'b', cx: 9, cy: 6, r: 2, fill: 'var(--color-paper, #ffffff)' }),
    el('circle', { key: 'c', cx: 15, cy: 12, r: 2, fill: 'var(--color-paper, #ffffff)' }),
    el('circle', { key: 'd', cx: 8, cy: 18, r: 2, fill: 'var(--color-paper, #ffffff)' })
  ],
  upload_file: () => [
    el('path', { key: 'a', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
    el('path', { key: 'b', d: 'M14 2v6h6M12 18v-6M9.5 14.5L12 12l2.5 2.5' })
  ],
  verified: () => [
    el('path', { key: 'a', d: 'M12 2.5l2.3 1.7 2.8-.2 1.1 2.6 2.5 1.4-.4 2.8 1.5 2.4-1.5 2.4.4 2.8-2.5 1.4-1.1 2.6-2.8-.2L12 21.5l-2.3-1.7-2.8.2-1.1-2.6-2.5-1.4.4-2.8-1.5-2.4 1.5-2.4-.4-2.8 2.5-1.4 1.1-2.6 2.8.2L12 2.5z' }),
    el('path', { key: 'b', d: 'M9 12l2 2 4-4' })
  ],
  verified_user: () => [
    el('path', { key: 'a', d: 'M12 2.5l8 3.5v6c0 5.25-3.4 9.5-8 10.5-4.6-1-8-5.25-8-10.5V6l8-3.5z' }),
    el('path', { key: 'b', d: 'M9 12l2 2 4-4' })
  ],
  view_list: () => [
    el('path', { key: 'a', d: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01' })
  ],
  visibility: () => [
    el('path', { key: 'a', d: 'M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z' }),
    el('circle', { key: 'b', cx: 12, cy: 12, r: 3 })
  ],
  visibility_off: () => [
    el('path', { key: 'a', d: 'M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.2 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4.5c6.2 0 10 7.5 10 7.5a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24M2 2l20 20' })
  ],
  warning: () => [
    el('path', { key: 'a', d: 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z' }),
    el('path', { key: 'b', d: 'M12 9v4M12 17h.01' })
  ]
};

// Alias các tên icon tương đương
ICON_RENDERERS.lock_outline = ICON_RENDERERS.lock;
ICON_RENDERERS.restart_alt = ICON_RENDERERS.replay;

/**
 * Shared inline SVG Icon component — thay thế hoàn toàn icon font / emoji.
 * Tự động kế thừa màu (`currentColor`) và hỗ trợ truyền `size` hoặc `style.fontSize`.
 */
export function SvgIcon({
  name,
  size,
  className = '',
  style,
  'aria-hidden': ariaHidden = true,
  strokeWidth = 1.8,
  ...rest
}) {
  const renderPaths = ICON_RENDERERS[name] || ICON_RENDERERS.info;
  const resolvedSize = size ?? (style?.fontSize !== undefined ? style.fontSize : '1em');
  const mergedStyle = {
    display: 'inline-block',
    flexShrink: 0,
    verticalAlign: 'middle',
    ...style
  };

  return el(
    'svg',
    {
      width: resolvedSize,
      height: resolvedSize,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: `haui-svg-icon ${className}`.trim(),
      style: mergedStyle,
      'aria-hidden': ariaHidden,
      ...rest
    },
    ...(renderPaths() || [])
  );
}

export default SvgIcon;
