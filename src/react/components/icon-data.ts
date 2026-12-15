/* Exact glyph geometry from lucide-static@1.85.0 (ISC; Feather-derived icons under MIT).
 * See THIRD_PARTY_NOTICES.md. Keep this file dependency-free. */
export type IconGlyphTag = 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon' | 'ellipse';

export interface IconGlyphNode {
  tag: IconGlyphTag;
  attributes: Record<string, string>;
}

export const iconGlyphs: Record<string, readonly IconGlyphNode[]> = {
  "building-2": [{"tag":"path","attributes":{"d":"M10 12h4"}},{"tag":"path","attributes":{"d":"M10 8h4"}},{"tag":"path","attributes":{"d":"M14 21v-3a2 2 0 0 0-4 0v3"}},{"tag":"path","attributes":{"d":"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}},{"tag":"path","attributes":{"d":"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}}],
  "check": [{"tag":"path","attributes":{"d":"M20 6 9 17l-5-5"}}],
  "chevron-down": [{"tag":"path","attributes":{"d":"m6 9 6 6 6-6"}}],
  "chevron-left": [{"tag":"path","attributes":{"d":"m15 18-6-6 6-6"}}],
  "chevron-right": [{"tag":"path","attributes":{"d":"m9 18 6-6-6-6"}}],
  "chevron-up": [{"tag":"path","attributes":{"d":"m18 15-6-6-6 6"}}],
  "chevrons-up-down": [{"tag":"path","attributes":{"d":"m7 15 5 5 5-5"}},{"tag":"path","attributes":{"d":"m7 9 5-5 5 5"}}],
  "circle-check-big": [{"tag":"path","attributes":{"d":"M21.801 10A10 10 0 1 1 17 3.335"}},{"tag":"path","attributes":{"d":"m9 11 3 3L22 4"}}],
  "circle-user-round": [{"tag":"path","attributes":{"d":"M17.925 20.056a6 6 0 0 0-11.851.001"}},{"tag":"circle","attributes":{"cx":"12","cy":"11","r":"4"}},{"tag":"circle","attributes":{"cx":"12","cy":"12","r":"10"}}],
  "circle-x": [{"tag":"circle","attributes":{"cx":"12","cy":"12","r":"10"}},{"tag":"path","attributes":{"d":"m15 9-6 6"}},{"tag":"path","attributes":{"d":"m9 9 6 6"}}],
  "circle": [{"tag":"circle","attributes":{"cx":"12","cy":"12","r":"10"}}],
  "clock": [{"tag":"circle","attributes":{"cx":"12","cy":"12","r":"10"}},{"tag":"path","attributes":{"d":"M12 6v6l4 2"}}],
  "copy": [{"tag":"rect","attributes":{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}},{"tag":"path","attributes":{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}}],
  "download": [{"tag":"path","attributes":{"d":"M12 15V3"}},{"tag":"path","attributes":{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}},{"tag":"path","attributes":{"d":"m7 10 5 5 5-5"}}],
  "external-link": [{"tag":"path","attributes":{"d":"M15 3h6v6"}},{"tag":"path","attributes":{"d":"M10 14 21 3"}},{"tag":"path","attributes":{"d":"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}}],
  "folder-git-2": [{"tag":"path","attributes":{"d":"M18 19a5 5 0 0 1-5-5v8"}},{"tag":"path","attributes":{"d":"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"}},{"tag":"circle","attributes":{"cx":"13","cy":"12","r":"2"}},{"tag":"circle","attributes":{"cx":"20","cy":"19","r":"2"}}],
  "git-branch": [{"tag":"path","attributes":{"d":"M15 6a9 9 0 0 0-9 9V3"}},{"tag":"circle","attributes":{"cx":"18","cy":"6","r":"3"}},{"tag":"circle","attributes":{"cx":"6","cy":"18","r":"3"}}],
  "git-fork": [{"tag":"circle","attributes":{"cx":"12","cy":"18","r":"3"}},{"tag":"circle","attributes":{"cx":"6","cy":"6","r":"3"}},{"tag":"circle","attributes":{"cx":"18","cy":"6","r":"3"}},{"tag":"path","attributes":{"d":"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"}},{"tag":"path","attributes":{"d":"M12 12v3"}}],
  "globe": [{"tag":"circle","attributes":{"cx":"12","cy":"12","r":"10"}},{"tag":"path","attributes":{"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}},{"tag":"path","attributes":{"d":"M2 12h20"}}],
  "info": [{"tag":"circle","attributes":{"cx":"12","cy":"12","r":"10"}},{"tag":"path","attributes":{"d":"M12 16v-4"}},{"tag":"path","attributes":{"d":"M12 8h.01"}}],
  "key-round": [{"tag":"path","attributes":{"d":"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}},{"tag":"circle","attributes":{"cx":"16.5","cy":"7.5","r":".5","fill":"currentColor"}}],
  "layout-grid": [{"tag":"rect","attributes":{"width":"7","height":"7","x":"3","y":"3","rx":"1"}},{"tag":"rect","attributes":{"width":"7","height":"7","x":"14","y":"3","rx":"1"}},{"tag":"rect","attributes":{"width":"7","height":"7","x":"14","y":"14","rx":"1"}},{"tag":"rect","attributes":{"width":"7","height":"7","x":"3","y":"14","rx":"1"}}],
  "list": [{"tag":"path","attributes":{"d":"M3 5h.01"}},{"tag":"path","attributes":{"d":"M3 12h.01"}},{"tag":"path","attributes":{"d":"M3 19h.01"}},{"tag":"path","attributes":{"d":"M8 5h13"}},{"tag":"path","attributes":{"d":"M8 12h13"}},{"tag":"path","attributes":{"d":"M8 19h13"}}],
  "loader-circle": [{"tag":"path","attributes":{"d":"M21 12a9 9 0 1 1-6.219-8.56"}}],
  "log-out": [{"tag":"path","attributes":{"d":"m16 17 5-5-5-5"}},{"tag":"path","attributes":{"d":"M21 12H9"}},{"tag":"path","attributes":{"d":"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}}],
  "menu": [{"tag":"path","attributes":{"d":"M4 5h16"}},{"tag":"path","attributes":{"d":"M4 12h16"}},{"tag":"path","attributes":{"d":"M4 19h16"}}],
  "minus": [{"tag":"path","attributes":{"d":"M5 12h14"}}],
  "moon": [{"tag":"path","attributes":{"d":"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}}],
  "plus": [{"tag":"path","attributes":{"d":"M5 12h14"}},{"tag":"path","attributes":{"d":"M12 5v14"}}],
  "search": [{"tag":"path","attributes":{"d":"m21 21-4.34-4.34"}},{"tag":"circle","attributes":{"cx":"11","cy":"11","r":"8"}}],
  "shield-alert": [{"tag":"path","attributes":{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}},{"tag":"path","attributes":{"d":"M12 8v4"}},{"tag":"path","attributes":{"d":"M12 16h.01"}}],
  "sun": [{"tag":"circle","attributes":{"cx":"12","cy":"12","r":"4"}},{"tag":"path","attributes":{"d":"M12 2v2"}},{"tag":"path","attributes":{"d":"M12 20v2"}},{"tag":"path","attributes":{"d":"m4.93 4.93 1.41 1.41"}},{"tag":"path","attributes":{"d":"m17.66 17.66 1.41 1.41"}},{"tag":"path","attributes":{"d":"M2 12h2"}},{"tag":"path","attributes":{"d":"M20 12h2"}},{"tag":"path","attributes":{"d":"m6.34 17.66-1.41 1.41"}},{"tag":"path","attributes":{"d":"m19.07 4.93-1.41 1.41"}}],
  "triangle-alert": [{"tag":"path","attributes":{"d":"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}},{"tag":"path","attributes":{"d":"M12 9v4"}},{"tag":"path","attributes":{"d":"M12 17h.01"}}],
  "x": [{"tag":"path","attributes":{"d":"M18 6 6 18"}},{"tag":"path","attributes":{"d":"m6 6 12 12"}}],
};
