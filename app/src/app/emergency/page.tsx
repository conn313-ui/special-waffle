import {
  AlertTriangle,
  Building2,
  Hospital,
  MessageCircleWarning,
  Phone,
  ShieldAlert,
} from "lucide-react";

const CORE_NUMBERS = [
  { label: "Police", number: "110", note: "Crime, theft, accidents" },
  { label: "Ambulance / Fire", number: "119", note: "Medical emergency or fire" },
  { label: "Coast Guard", number: "118", note: "Emergency at sea" },
  {
    label: "Medical advice line",
    number: "#7119",
    note: "Tokyo, English available 24/7 — not sure if it's an emergency? Call this first",
  },
  {
    label: "Japan Visitor Hotline (JNTO)",
    number: "050-3816-2787",
    note: "24/7, English/Chinese/Korean — accidents, illness, disasters, general help",
  },
];

const EMBASSIES = [
  {
    region: "Tokyo & Kanto area (incl. Hakone)",
    name: "U.S. Embassy Tokyo",
    address: "1-10-5 Akasaka, Minato-ku, Tokyo 107-8420",
    phone: "+81-3-3224-5000",
  },
  {
    region: "Kyoto, Osaka & Kansai area",
    name: "U.S. Consulate General Osaka-Kobe",
    address: "2-11-5 Nishitenma, Kita-ku, Osaka 530-8543",
    phone: "+81-6-6315-5900",
  },
];

const PHRASES = [
  { en: "Help!", jp: "助けて！", romaji: "Tasukete!" },
  { en: "Call an ambulance", jp: "救急車を呼んでください", romaji: "Kyuukyuusha wo yonde kudasai" },
  { en: "Call the police", jp: "警察を呼んでください", romaji: "Keisatsu wo yonde kudasai" },
  { en: "I'm lost", jp: "迷いました", romaji: "Mayoimashita" },
  { en: "I'm sick / I feel ill", jp: "気分が悪いです", romaji: "Kibun ga warui desu" },
  { en: "I lost my passport", jp: "パスポートをなくしました", romaji: "Pasupooto wo nakushimashita" },
  { en: "Where is the hospital?", jp: "病院はどこですか？", romaji: "Byouin wa doko desu ka?" },
  { en: "I don't speak Japanese", jp: "日本語が話せません", romaji: "Nihongo ga hanasemasen" },
];

export default function EmergencyPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-red-600 to-rose-500 p-5 text-white shadow-sm">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20">
          <ShieldAlert size={22} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Emergency Guide</h1>
          <p className="text-sm text-red-50">
            Hopefully you never need this — bookmark it just in case.
          </p>
        </div>
      </header>

      <section>
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <Phone size={14} />
          Emergency numbers
        </h2>
        <div className="flex flex-col gap-2">
          {CORE_NUMBERS.map((n) => (
            <a
              key={n.label}
              href={`tel:${n.number.replace(/[^\d+]/g, "")}`}
              className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
            >
              <div>
                <p className="font-semibold">{n.label}</p>
                <p className="text-xs text-zinc-500">{n.note}</p>
              </div>
              <span className="shrink-0 rounded-full bg-red-50 px-3 py-1 font-mono text-lg font-bold text-red-600 dark:bg-red-950/60 dark:text-red-400">
                {n.number}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <Building2 size={14} />
          U.S. embassy / consulate
        </h2>
        <p className="mb-2 text-xs text-zinc-500">
          Assumes U.S. citizenship — if that&apos;s not you, look up your own country&apos;s
          embassy in Japan before you go.
        </p>
        <div className="flex flex-col gap-2">
          {EMBASSIES.map((e) => (
            <div
              key={e.name}
              className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                {e.region}
              </p>
              <p className="mt-1 font-semibold">{e.name}</p>
              <p className="text-sm text-zinc-500">{e.address}</p>
              <a
                href={`tel:${e.phone.replace(/[^\d+]/g, "")}`}
                className="mt-1 inline-block font-mono text-sm font-medium text-blue-600 dark:text-blue-400"
              >
                {e.phone}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <AlertTriangle size={14} />
          If something happens
        </h2>
        <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <p>
            <span className="font-semibold">Lost passport:</span> report to the nearest police
            station (koban) for a report, then contact the embassy/consulate above to arrange
            an emergency travel document.
          </p>
          <p>
            <span className="font-semibold">Lost item (not passport):</span> Japan has a strong
            lost-and-found culture — check with the venue/station first, then the local koban
            (police box). Items are very often turned in.
          </p>
          <p>
            <span className="font-semibold">Earthquake:</span> drop, cover, and hold on. Move
            away from windows/glass. Japan&apos;s buildings and trains are built for this — most
            quakes you&apos;ll feel are minor. Follow staff instructions in stations/venues.
          </p>
          <p>
            <span className="font-semibold">Language barrier at 110/119:</span> operators can
            connect an interpreter — it just takes a couple of minutes. Stay on the line.
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <Hospital size={14} />
          English-speaking medical help
        </h2>
        <p className="rounded-2xl bg-white p-4 text-sm text-zinc-600 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-800">
          Call <span className="font-mono font-semibold">#7119</span> (Tokyo, free, 24/7) to
          talk through symptoms with a nurse before deciding whether to go to the ER — they can
          also help point you to a nearby English-speaking hospital.
        </p>
      </section>

      <section>
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <MessageCircleWarning size={14} />
          Emergency phrases
        </h2>
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <table className="w-full text-left text-sm">
            <tbody>
              {PHRASES.map((p) => (
                <tr
                  key={p.en}
                  className="border-t border-zinc-100 first:border-t-0 dark:border-zinc-800"
                >
                  <td className="px-3 py-2 text-zinc-600 dark:text-zinc-400">{p.en}</td>
                  <td className="px-3 py-2 font-medium">{p.jp}</td>
                  <td className="px-3 py-2 text-zinc-500">{p.romaji}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
