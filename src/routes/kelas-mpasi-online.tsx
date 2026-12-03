import { createFileRoute } from "@tanstack/react-router";
import { EventPage } from "@/components/EventPage";
import { MPASI_EVENT } from "@/lib/event-mpasi";
import mpasiPoster from "@/lib/mpasi-poster";

export const Route = createFileRoute("/kelas-mpasi-online")({
  head: () => ({
    meta: [
      { title: "Kelas Intensif MPASI 7 Hari | Gaia Parenting" },
      {
        name: "description",
        content:
          "Kelas online 7 sesi via Zoom bareng dokter spesialis anak: panduan WHO/IDAI, deteksi alergi, menu BB booster, sampai koreksi tekstur MPASI langsung dari dokter. Akses rekaman 6 bulan.",
      },
      { property: "og:title", content: "Kelas Intensif MPASI 7 Hari | Gaia Parenting" },
      {
        property: "og:description",
        content:
          "Kelas online 7 sesi via Zoom: panduan WHO/IDAI, deteksi alergi, menu BB booster, sampai koreksi tekstur MPASI langsung dari dokter spesialis anak.",
      },
      { property: "og:url", content: "https://kelas.gaiaparenting.com/kelas-mpasi-online" },
      { property: "og:type", content: "article" },
      { property: "og:image", content: mpasiPoster.absoluteUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: mpasiPoster.absoluteUrl },
    ],
    links: [{ rel: "canonical", href: "https://kelas.gaiaparenting.com/kelas-mpasi-online" }],
  }),
  component: () => <EventPage event={MPASI_EVENT} />,
});
