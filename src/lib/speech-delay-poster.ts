// Poster for "Kelas Kenali dan Cegah Speech Delay" (online, master page).
// Lives in public/og/ so the same files serve the class page, the directory card and the link
// preview. Same pattern as newborn-online-poster.ts.
//
// This poster has the run's dates (8-9 Des 2026), time and price baked into the picture. For the
// next run, export a new poster and replace both files (keep the file names), or the page and the
// link preview keep showing the old dates.
const speechDelayPoster = {
  // Full portrait poster (1080x1350), shown at the top of the class page.
  url: "/og/speech-delay-poster.jpg",
  // Top 16:9 slice of the same poster (photo + title + date) for the directory card, which crops
  // to 16:9. A 16:9 file is also what WhatsApp and Facebook link previews show without cutting.
  cardUrl: "/og/speech-delay-card.jpg",
  absoluteUrl: "https://kelas.gaiaparenting.com/og/speech-delay-card.jpg",
};
export default speechDelayPoster;
