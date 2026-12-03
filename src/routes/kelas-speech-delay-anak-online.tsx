import { createFileRoute } from "@tanstack/react-router";
import { EventPage } from "@/components/EventPage";
import { SPEECH_DELAY_ONLINE_EVENT } from "@/lib/event-speech-delay-online";
import speechDelayPoster from "@/lib/speech-delay-poster";

const URL = "https://kelas.gaiaparenting.com/kelas-speech-delay-anak-online";

export const Route = createFileRoute("/kelas-speech-delay-anak-online")({
  head: () => ({
    meta: [
      { title: "Kelas Speech Delay Anak 3 Bulan–3 Tahun | Gaia Parenting" },
      {
        name: "description",
        content:
          "Kelas online 2 sesi via Zoom bareng Dokter Anak untuk anak 3 bulan–3 tahun: tahapan bicara, tanda awal speech delay, terapi wicara, stimulasi di rumah. Rekaman 6 bulan.",
      },
      { property: "og:title", content: "Kelas Speech Delay Anak 3 Bulan–3 Tahun | Gaia Parenting" },
      {
        property: "og:description",
        content:
          "Kelas online 2 sesi via Zoom bareng Dokter Anak untuk anak 3 bulan–3 tahun: kenali tahapan bicara, tanda awal speech delay, dan cara stimulasi di rumah.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { property: "og:image", content: speechDelayPoster.absoluteUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: speechDelayPoster.absoluteUrl },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: () => <EventPage event={SPEECH_DELAY_ONLINE_EVENT} />,
});
