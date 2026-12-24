/* Visible names live in i18n.js (appBooks, appCalculator, ...).
 * ids are the current slugs and match assets/apps/<id>.svg and #hashes.
 * Old hashes still resolve: alarms/alarm, explorer, launcher, note, player,
 * reader, and the previous slugs book-reader, file-manager, game-launcher,
 * music-player.
 */
window.BRUTALISTSUITE_APPS = [
  { id: "books", nameKey: "appBooks", name: "Books" },
  { id: "calculator", nameKey: "appCalculator", name: "Calculator" },
  { id: "calendar", nameKey: "appCalendar", name: "Calendar" },
  { id: "camera", nameKey: "appCamera", name: "Camera" },
  { id: "clock", nameKey: "appClock", name: "Clock" },
  { id: "files", nameKey: "appFiles", name: "Files" },
  { id: "gallery", nameKey: "appGallery", name: "Gallery" },
  { id: "games", nameKey: "appGames", name: "Games" },
  { id: "home", nameKey: "appHome", name: "Home" },
  { id: "keyboard", nameKey: "appKeyboard", name: "Keyboard" },
  { id: "music", nameKey: "appMusic", name: "Music" },
  { id: "notes", nameKey: "appNotes", name: "Notes" },
  { id: "paint", nameKey: "appPaint", name: "Paint" },
  { id: "recorder", nameKey: "appRecorder", name: "Recorder" },
  { id: "cinema", nameKey: "appCinema", name: "Cinema", comingSoon: true },
  { id: "maps", nameKey: "appMaps", name: "Maps", comingSoon: true },
];
