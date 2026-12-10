import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BottomCta } from "@/components/BottomCta";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Esettanulmány: négy SEO-első oldal egy ingatlanfelvásárlónak | NEZOR",
  description:
    "Négy különálló, keresőoptimalizált weboldal egy ingatlanfelvásárló cégnek: haszonélvezettel terhelt, végrehajtással terhelt, örökölt és osztatlan közös tulajdonú ingatlanok. Mit építettünk, és mit mértünk.",
};

// Ügyfélnév: ha az ügyfél nem járul hozzá a névvel való szerepléshez, itt egy helyen átírható.
const CLIENT = "Aurum Estates";

type Project = {
  img: string;
  url: string;
  host: string;
  title: string;
  segment: string;
  /** a szövegbe ágyazott link szövege (oldalanként más) */
  anchor: string;
  before: string;
  after: string;
  features: string[];
};

const projects: Project[] = [
  {
    img: "aurum-terhelt",
    url: "https://terheltingatlan.hu/",
    host: "terheltingatlan.hu",
    title: "Terhelt ingatlan",
    segment: "Végrehajtással vagy jelzáloggal terhelt ingatlan",
    anchor: "végrehajtással vagy jelzáloggal terhelt ingatlan eladása",
    before: "Árverés előtt álló vagy jelzáloggal terhelt ingatlan: mit lehet tenni, és mennyi marad az eladásból?",
    after:
      "A cikkek a hatályos törvényszövegre hivatkoznak, a „Mennyi marad?” kalkulátor a tartozás levonása után mutatja a maradékot, a statisztikai oldal pedig hivatalos MBVK-, KSH- és MNB-adatokat köt össze egy helyen.",
    features: ["„Mennyi marad?” kalkulátor", "Végrehajtási és hitelstatisztika", "Törvényi hivatkozások", "Ajánlatkérés"],
  },
  {
    img: "aurum-haszon",
    url: "https://haszonelvezetes.hu/",
    host: "haszonelvezetes.hu",
    title: "Haszonélvezet",
    segment: "Haszonélvezettel terhelt ingatlan",
    anchor: "haszonélvezettel terhelt ingatlan eladása",
    before: "Az idős tulajdonos vagy a haszonélvező élete végéig az ingatlanban marad. Eladható-e így a lakás, és mennyit ér maga a haszonélvezet?",
    after:
      "Az oldal a törvényi illetékalapot és a KSH halandósági adatait állítja egymás mellé, a kalkulátor pedig kiszámolja a haszonélvezet értékét. A cikkek az eladás három útját (eladás haszonélvezettel, lemondás után, várakozás) külön végigviszik.",
    features: ["Haszonélvezet-kalkulátor", "KSH-adatokra épülő adatoldal", "Tudástár", "Ajánlatkérés"],
  },
  {
    img: "aurum-orokolt",
    url: "https://orokoltingatlan.hu/",
    host: "orokoltingatlan.hu",
    title: "Örökölt ingatlan",
    segment: "Örökölt ingatlan",
    anchor: "örökölt ingatlan eladása és az utána fizetendő adó",
    before: "Az örökös azt kérdezi, mennyi az adó, eladható-e a hagyatéki eljárás alatt, és mi van, ha többen örököltek.",
    after:
      "Az oldal szja-kalkulátort ad az eladás évéhez és az árhoz, a több örökös helyzetét és az illetéket külön témakörben kezeli, az öröklési statisztikák pedig hivatalos adatokból mutatják a hátteret.",
    features: ["Szja-kalkulátor", "Öröklési statisztikák", "Több örökös", "Adó és illeték"],
  },
  {
    img: "aurum-osztatlan",
    url: "https://resztulajdon-felvasarlo.hu/",
    host: "resztulajdon-felvasarlo.hu",
    title: "Osztatlan közös tulajdon",
    segment: "Osztatlan közös tulajdon",
    anchor: "osztatlan közös tulajdon és tulajdoni hányad eladása",
    before: "Eladható-e a saját hányad a többi tulajdonos nélkül, és mennyit ér egy 1/2 vagy 1/4 rész?",
    after:
      "Az oldal az elővásárlási jogot, a közös eladást és a bírósági utat magyarázza, a kalkulátor a hányad arányos értékét mutatja, a „A közös tulajdon számai” adatoldal pedig KSH-adatokból ad hátteret.",
    features: ["Tulajdonrész-kalkulátor", "A közös tulajdon számai", "Elővásárlási jog", "Ajánlatkérés"],
  },
];

const stats = [
  { n: "4", label: "önálló oldal, saját domainnel" },
  { n: "129", label: "oldal az indulásnál" },
  { n: "100+", label: "cikk, kérdésekre építve" },
  { n: "12", label: "nap az ügyfél kulcsszó-irányaitól az indexelhető, éles oldalakig" },
];

const method = [
  ["Kérdésekre épülő tartalom", "A címsorok azok a kérdések, amelyeket az emberek ténylegesen feltesznek, a válasz pedig a cikk elején van."],
  ["Ellenőrzött jogi hivatkozások", "A törvényi helyek a hatályos szövegből ellenőrzöttek, és ügyvéd is átnézte őket."],
  ["Kalkulátor mindegyiken", "Az olvasó a saját helyzetére kap számot, és onnan jut el az ajánlatkérésig."],
  ["Saját adatoldal hivatalos adatokból", "KSH, MBVK, MNB: olyan összekapcsolt adatok egy helyen, amelyeket máshol külön-külön kell keresni."],
  ["Technikai alapok", "Strukturált adatok (séma), impresszum és adatkezelés, gyors betöltés, mobilra tervezve."],
  ["Mérés és CRM", "Az ajánlatkérések az ügyfél CRM-rendszerébe futnak, a látogatottság süti-hozzájárulással mérhető."],
];

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold tracking-widest text-black/50">{children}</p>;
}

export default function AurumEstatesEsettanulmany() {
  return (
    <>
      <Header />
      <main className="bg-[#f8f9fa] text-black">
        {/* fejléc */}
        <section className="flex flex-col items-center gap-5 px-6 pt-32 pb-12 text-center">
          <p className="text-xs font-semibold tracking-widest text-accent">WEBOLDAL ÉS SEO · ESETTANULMÁNY</p>
          <h1 className="font-display max-w-4xl text-[clamp(1.5rem,7vw,2.25rem)] leading-[1.15] sm:text-6xl">
            NÉGY SEO-ELSŐ OLDAL EGY INGATLANFELVÁSÁRLÓNAK.
          </h1>
          <p className="max-w-2xl text-sm text-[#5a5a5a] sm:text-base">
            Haszonélvezet, végrehajtás, öröklés, osztatlan közös tulajdon: minden nehéz ingatlan-helyzetnek saját,
            kérdésekre épülő oldalt építettünk az {CLIENT} számára, kalkulátorral és ajánlatkéréssel.
          </p>
          <Link href="/weboldalak" className="text-sm font-medium text-black/60 transition-colors hover:text-accent">
            ← Összes weboldal-referencia
          </Link>
        </section>

        {/* számok */}
        <section className="px-6 pb-16">
          <Reveal>
            <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label} className="rounded-3xl border border-black/10 bg-white p-6 text-center">
                  <p className="font-display text-5xl text-accent sm:text-6xl">{s.n}</p>
                  <p className="mt-2 text-sm leading-snug text-[#4a4a4a]">{s.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* háttér és terv */}
        <section className="px-6 pb-20">
          <Reveal>
            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
              <div>
                <Label>HÁTTÉR</Label>
                <p className="mt-3 text-lg leading-relaxed text-[#2e2e2e]">
                  Az {CLIENT} ingatlanfelvásárló cég. Olyan ingatlanokat vásárol, amelyeket a tulajdonos hagyományos úton
                  nehezen tud eladni: terheltet, örököltet, haszonélvezettel terheltet vagy osztatlan közös tulajdonban lévőt.
                </p>
                <p className="mt-4 leading-relaxed text-[#4a4a4a]">
                  Az érintettek ritkán úgy keresnek, hogy „ingatlant szeretnék eladni”. Kérdéseket tesznek fel: eladható-e,
                  mennyi marad, mennyi az adó, kell-e a többi tulajdonos beleegyezése?
                </p>
              </div>
              <div>
                <Label>A TERV</Label>
                <p className="mt-3 text-lg leading-relaxed text-[#2e2e2e]">Egy helyzet, egy oldal.</p>
                <p className="mt-4 leading-relaxed text-[#4a4a4a]">
                  Mind a négy helyzet külön domaint és külön oldalrendszert kapott. Mindegyik a saját kérdéseire válaszol,
                  a saját kalkulátorával, a saját témakörein belül, és az ajánlatkérésig viszi az olvasót. A szövegek
                  oldalanként önállóak, nem másolják egymást.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* a négy oldal */}
        <section className="px-6 pb-20">
          <div className="mx-auto grid max-w-6xl gap-8">
            {projects.map((p) => (
              <Reveal key={p.host}>
                <article className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-[0_30px_70px_-45px_rgba(8,102,255,0.55)] sm:p-10">
                  <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.host} megnyitása`}
                      className="group relative block aspect-[5/4] w-full overflow-hidden rounded-3xl border border-black/10 bg-card"
                    >
                      <Image
                        src={`/images/weboldalak/${p.img}.webp`}
                        alt={`${p.title}: a ${p.host} főoldala`}
                        fill
                        sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold leading-relaxed tracking-widest text-accent">
                        {p.segment.toUpperCase()}
                      </p>
                      <h2 className="font-display mt-3 text-4xl uppercase leading-[1.15] sm:text-5xl">{p.title}</h2>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block py-1.5 text-sm text-black/60 transition-colors hover:text-accent"
                      >
                        {p.host} <span aria-hidden>↗</span>
                      </a>

                      <div className="mt-6 grid gap-6">
                        <div>
                          <Label>A KÉRDÉS, AMIVEL JÖNNEK</Label>
                          <p className="mt-2 leading-relaxed text-[#4a4a4a]">{p.before}</p>
                        </div>
                        <div>
                          <Label>AMIT ÉPÍTETTÜNK</Label>
                          <p className="mt-2 leading-relaxed text-[#4a4a4a]">
                            {p.after} Az oldal a{" "}
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-accent underline-offset-4 hover:underline"
                            >
                              {p.anchor}
                            </a>{" "}
                            témakörét viszi végig.
                          </p>
                        </div>
                        <ul className="flex flex-wrap gap-2">
                          {p.features.map((f) => (
                            <li key={f} className="rounded-full border border-black/10 bg-[#f8f9fa] px-3.5 py-1.5 text-sm font-medium">
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* módszer */}
        <section className="bg-white px-6 py-20">
          <Reveal>
            <div className="mx-auto max-w-5xl">
              <Label>MI VAN A HÁTTÉRBEN</Label>
              <h2 className="font-display mt-3 max-w-3xl text-3xl leading-[1.15] sm:text-5xl">
                A KERESŐOPTIMALIZÁLÁS NEM TRÜKK, HANEM RENDES MUNKA.
              </h2>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {method.map(([t, d]) => (
                  <li key={t} className="rounded-3xl border border-black/10 bg-[#f8f9fa] p-6">
                    <p className="font-semibold">{t}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a]">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* mért eredmények */}
        <section className="px-6 py-20">
          <Reveal>
            <div className="mx-auto max-w-5xl">
              <Label>AMIT MÉRTÜNK</Label>
              <h2 className="font-display mt-3 max-w-3xl text-3xl leading-[1.15] sm:text-5xl">CSAK AZ, AMI TÉNYLEG MÉRHETŐ.</h2>
              <ul className="mt-10 grid gap-4 sm:grid-cols-3">
                <li className="rounded-3xl border border-black/10 bg-white p-6">
                  <p className="font-display text-5xl text-accent">11/15</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a]">
                    A célzott kulcsszavas oldalak közül 11 már a Google-ben volt az indexelés bekapcsolása utáni napon
                    (2026. december 4.).
                  </p>
                </li>
                <li className="rounded-3xl border border-black/10 bg-white p-6">
                  <p className="font-display text-5xl text-accent">3×100</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a]">Lighthouse-pontszám a kisegítő lehetőségekre, az ajánlott gyakorlatokra és a SEO-ra, mind a négy oldalon, mobilon és asztalin is (2026. december 10.). Az asztali teljesítmény 96–99 pont.</p>
                </li>
                <li className="rounded-3xl border border-black/10 bg-white p-6">
                  <p className="font-display text-5xl text-accent">1 hét</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a]">
                    Az éles indulást követő héten megérkezett az első valódi ajánlatkérés az űrlapon keresztül.
                  </p>
                </li>
              </ul>
              <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#5a5a5a]">
                Rangsor-ígéretet nem adunk. A keresőoptimalizálás hetek, hónapok alatt érik: a pozíciókat folyamatosan
                mérjük, és a mérés alapján finomítunk.
              </p>
            </div>
          </Reveal>
        </section>
      </main>
      <BottomCta service="web" />
      <Footer />
    </>
  );
}
