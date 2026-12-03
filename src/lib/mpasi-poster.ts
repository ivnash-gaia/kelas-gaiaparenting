// Poster for "Kelas Intensif Kupas Tuntas Persiapan MPASI" (online, master page).
// Lives in public/og/ so the same files serve the class page, the directory card and the link
// preview. Same pattern as speech-delay-poster.ts.
//
// This poster has the run's dates, session order, doctors and time printed on it. For the next run,
// export a new poster and replace both files (keep the file names), or the page and the link
// preview keep showing the old dates.
const mpasiPoster = {
  // Full portrait poster (1080x1350), shown at the top of the class page.
  url: "/og/mpasi-poster.jpg",
  // Photo + the whole title banner on a 16:9 canvas for the directory card (which crops to 16:9)
  // and for link previews. The poster is scaled down a little so the banner is not cut.
  cardUrl: "/og/mpasi-card.jpg",
  absoluteUrl: "https://kelas.gaiaparenting.com/og/mpasi-card.jpg",
};
export default mpasiPoster;
