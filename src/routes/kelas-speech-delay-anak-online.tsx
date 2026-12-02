import { createFileRoute } from "@tanstack/react-router";
import { EventPage } from "@/components/EventPage";
import { SPEECH_DELAY_ONLINE_EVENT } from "@/lib/event-speech-delay-online";
import speechDelayPoster from "@/lib/speech-delay-poster";

const URL = "https://kelas.gaiaparenting.com/kelas-speech-delay-anak-online";

export const Route = createFileRoute("/kelas-speech-delay-anak-online")({
  head: () => ({
    meta: [
      { title: "Kelas Kenali dan Cegah Speech Delay | Gaia Parenting" },
      {
        name: "description",
        content:
          "Kelas online 2 sesi via Zoom bareng Dokter Anak: tahapan bicara anak, tanda awal speech delay, terapi wicara, dan stimulasi di rumah. Rekaman 6 bulan.",
      },
      { property: "og:title", content: "Kelas Kenali dan Cegah Speech Delay | Gaia Parenting" },
      {
        property: "og:description",
        content:
          "Kelas online 2 sesi via Zoom bareng Dokter Anak: kenali tahapan bicara anak, tanda awal speech delay, dan cara stimulasi di rumah.",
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
