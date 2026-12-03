import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Sparkles,
  ShieldCheck,
  LineChart,
  Handshake,
  Building2,
  Gavel,
  Banknote,
  Repeat,
  MapPin,
  Menu,
  X,
  Phone,
  Mail,
  User as UserIcon,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle,
  ArrowRight,
  Check,
} from "lucide-react";
import corpoImage from "@/assets/icaro-corpo-inteiro2.jpg";
import heroImage from "@/assets/icaro-foto-perfil.jpg";
import heroImageWebp384 from "@/assets/icaro-foto-perfil-384.webp";
import heroImageWebp768 from "@/assets/icaro-foto-perfil-768.webp";
import regionMap from "@/assets/mapa-vale-do-paraiba.png";
import regionMapWebp from "@/assets/mapa-vale-do-paraiba.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Corretor de Imóveis em São José dos Campos | Leilão e Caixa" },
      {
        name: "description",
        content: "Corretor em São José dos Campos: imóveis Caixa, leilões e oportunidades abaixo do mercado, com análise de risco. Fale no WhatsApp.",
      },
      { name: "robots", content: "index,follow" },
      { property: "og:url", content: "https://www.icaroimoveis.com.br/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@icaroimoveis" },
      { property: "og:title", content: "Corretor de Imóveis em São José dos Campos | Leilão e Caixa" },
      { property: "og:description", content: "Corretor em São José dos Campos: imóveis Caixa, leilões e oportunidades abaixo do mercado, com análise de risco. Fale no WhatsApp." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Ícaro Imóveis" },
      { property: "og:image", content: `https://www.icaroimoveis.com.br${heroImage}` },
      { name: "twitter:title", content: "Corretor de Imóveis em São José dos Campos | Leilão e Caixa" },
      { name: "twitter:description", content: "Corretor em São José dos Campos: imóveis Caixa, leilões e oportunidades abaixo do mercado, com análise de risco. Fale no WhatsApp." },
      { name: "twitter:image", content: `https://www.icaroimoveis.com.br${heroImage}` },
      { name: "theme-color", content: "#111111" },
    ],
    links: [
      { rel: "canonical", href: "https://www.icaroimoveis.com.br/" },
      {
        rel: "preload",
        as: "image",
        href: heroImageWebp768,
        type: "image/webp",
        imageSrcSet: `${heroImageWebp384} 384w, ${heroImageWebp768} 768w`,
        imageSizes: "(min-width: 1024px) 40vw, 100vw",
        fetchPriority: "high",
      },
    ],
  }),
  component: Index,
});

const WHATSAPP_NUMBER = "5512991968709";
const WHATSAPP_MSG = encodeURIComponent(
  "Olá Ícaro, gostaria de conhecer as oportunidades de investimento imobiliário.",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;
const SUPABASE_BASE_URL = "https://yvzhiejargcejzjgrqwx.supabase.co";
const SUPABASE_API_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "";
const SUPABASE_PROPERTIES_URL =
  `${SUPABASE_BASE_URL}/rest/v1/homepage_property_cards_public?select=position,property_id,title,price,city,state,images,listing_type,auction_modality,type,bedrooms,bathrooms,area&order=position.asc&limit=4`;
const SUPABASE_HEADERS = {
  apikey: SUPABASE_API_KEY,
  Authorization: `Bearer ${SUPABASE_API_KEY}`,
};
const IMOVEIS_PORTAL_URL = "https://imoveis.icaroimoveis.com.br";
const CALC_BASE_URL = "https://calc.icaroimoveis.com.br";

type PropertyItem = {
  position: number;
  property_id: string;
  title: string;
  price?: number | string | null;
  city?: string;
  state?: string;
  images?: Array<string | { url?: string; image_url?: string; src?: string }> | null;
  listing_type?: string | null;
  auction_modality?: string | null;
  type?: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area?: number | null;
};

const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Imóveis", href: "https://imoveis.icaroimoveis.com.br" },
  { label: "Simulação", href: "https://calc.icaroimoveis.com.br" },
  { label: "Oportunidades", href: "#oportunidades" },
  { label: "Vídeos", href: "#beneficios" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "#contato" },
];

const opportunityLinks = [
  { label: "Caixa", href: "/imoveis-caixa-sao-jose-dos-campos" },
  { label: "Leilão", href: "/assessoria-leilao-imoveis-sao-jose-dos-campos" },
  { label: "Renda", href: "/imoveis-para-renda-sao-jose-dos-campos" },
  { label: "Revenda", href: "/imoveis-para-revenda-sao-jose-dos-campos" },
];

const categories = [
  "Licitações",
  "Análise de investimento",
  "Abaixo do valor de mercado",
  "Imóveis Caixa",
  "Leilões Judiciais",
  "Venda direta",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

const leadSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(80),
  telefone: z.string().trim().min(8, "Telefone inválido").max(20),
  email: z.string().trim().email("E-mail inválido").max(120),
});
type LeadForm = z.infer<typeof leadSchema>;

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Authority />
        <Benefits />
        <QuickAuctionTeaser />
        <OpportunityTeaser />
        <Opportunities />
        <Region />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-border bg-foreground text-background text-[10px] uppercase tracking-[0.28em]">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-6 lg:px-10">
          <span>Curadoria de oportunidades Caixa e leilões · Vale do Paraíba</span>
          <span className="hidden items-center gap-2 text-background/80 sm:flex">
            Resposta em até 24h
          </span>
        </div>
      </div>
      <div className={`border-b border-border bg-background/95 transition-all duration-500 ${scrolled ? "backdrop-blur-xl shadow-sm" : ""}`}>
        <div className="mx-auto grid h-20 max-w-[1440px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 px-6 lg:px-10">
          <a href="#inicio" className="group flex shrink-0 items-baseline gap-3 whitespace-nowrap">
            <span className="font-display text-3xl tracking-tight text-foreground">Ícaro</span>
            <span className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">Imóveis</span>
          </a>
          <nav className="hidden min-w-0 items-center justify-center gap-5 whitespace-nowrap 2xl:flex 2xl:gap-7">
            {nav.map((n) =>
              n.label === "Oportunidades" ? (
                <details key={n.href} className="group relative">
                  <summary className="cursor-pointer list-none text-sm uppercase tracking-[0.18em] text-graphite transition-colors hover:text-foreground">
                    Oportunidades
                  </summary>
                  <div className="absolute left-0 top-full z-50 mt-3 min-w-48 border border-border bg-background p-2 shadow-xl">
                    {opportunityLinks.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-3 text-xs uppercase tracking-[0.14em] text-graphite hover:bg-secondary hover:text-foreground"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </details>
              ) : (
                <a
                  key={n.href}
                  href={n.href}
                  className="text-sm uppercase tracking-[0.18em] text-graphite transition-colors hover:text-foreground"
                >
                  {n.label}
                </a>
              ),
            )}
          </nav>
          <div className="hidden shrink-0 pl-2 2xl:block">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-foreground px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-background transition hover:bg-graphite"
            >
              Falar com Especialista
            </a>
          </div>
          <button aria-label="Abrir menu" className="2xl:hidden" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-5 w-5 text-foreground" /> : <Menu className="h-5 w-5 text-foreground" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-border bg-background 2xl:hidden">
            <nav className="flex flex-col gap-1 px-6 py-4">
              {nav.map((n) =>
                n.label === "Oportunidades" ? (
                  <div key={n.href} className="border-b border-border py-3">
                    <a href={n.href} onClick={() => setOpen(false)} className="text-sm font-medium text-foreground">
                      Oportunidades
                    </a>
                    <div className="mt-2 grid grid-cols-2 gap-x-4">
                      {opportunityLinks.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="py-2 text-sm text-graphite"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-3 text-sm text-graphite"
                  >
                    {n.label}
                  </a>
                ),
              )}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-sm bg-foreground px-5 py-3 text-xs uppercase tracking-[0.18em] text-background"
              >
                Falar com Especialista
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-graphite">
      <span className="h-px w-8 bg-gold" />
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-background py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <motion.div {...fadeUp} className="max-w-2xl">
            <h1 className="text-[14px] uppercase tracking-[0.45em] text-muted-foreground font-semibold font-sans">
              Corretor de Imóveis - São José dos Campos
            </h1>
            <h2 className="mt-8 text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.94] tracking-[-0.04em] text-foreground">
              Invista em imóveis com <span className="italic text-gold">inteligência</span>
              <br />e <span className="italic text-gold">segurança</span>.
            </h2>
            <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground lg:text-lg">
              Especialista em imóveis Caixa, oportunidades abaixo do valor de mercado e
              investimentos imobiliários no Vale do Paraíba.
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] text-background transition hover:bg-graphite"
              >
                Quero receber oportunidades
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] text-foreground transition hover:bg-foreground hover:text-background"
              >
                <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
              </a>
            </div>
            <dl className="mt-16 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-8 text-left">
              {[
                ["+10", "Cidades atendidas"],
                ["100%", "Análise consultiva"],
                ["24h", "Resposta ágil"],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="font-display text-3xl text-foreground">{k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-[0_40px_120px_-80px_rgba(16,16,16,0.16)]">
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${heroImageWebp384} 384w, ${heroImageWebp768} 768w`}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <img
                  src={heroImage}
                  srcSet={`${heroImage} 768w`}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  alt="Ícaro, corretor de imóveis em São José dos Campos e especialista em investimentos imobiliários"
                  width={768}
                  height={1024}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </picture>
            </div>
            <div className="absolute -top-6 right-4 hidden w-56 rounded border border-border bg-background/95 px-4 py-3 text-xs shadow-xl sm:block">
              <div className="text-[9px] uppercase tracking-[0.32em] text-muted-foreground">
                Especialista
              </div>
              <div className="mt-1 font-medium text-foreground">Imóveis Caixa</div>
            </div>
            <div className="absolute left-1/2 bottom-4 hidden -translate-x-1/2 rounded border border-border bg-background/95 px-4 py-3 text-xs shadow-xl sm:block">
              <div className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">Corretor de Imóveis</div>
              <div className="mt-1 font-medium text-foreground">CRECI/SP 324595-F</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Authority() {
  const indicators = [
    "Imóveis abaixo do mercado",
    "Oportunidades Caixa",
    "Análise de investimento",
    "Atendimento personalizado",
  ];
  return (
    <section id="sobre" className="border-t border-border bg-background py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-10">
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-[0_40px_80px_-44px_rgba(16,16,16,0.16)]"
        >
          <img
            src={corpoImage}
            alt="Ícaro, corretor de imóveis em São José dos Campos e especialista em investimentos imobiliários"
            width={768}
            height={1024}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div {...fadeUp} className="relative flex flex-col justify-center">
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold">Sobre</div>
          <h2 className="mt-6 text-4xl leading-tight lg:text-5xl">
            Seu especialista em <span className="italic text-gold">investimentos</span> imobiliários.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
            Atuo auxiliando investidores e compradores a encontrar imóveis com
            alto potencial de valorização, oportunidades Caixa e imóveis de
            leilão Extrajudicial, além de oferecer serviços de consultoria — com foco em geração de patrimônio e rentabilidade.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {indicators.map((item) => (
              <div key={item} className="rounded-[0.75rem] border border-border bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3 text-sm text-foreground">
                  <span className="mt-1 h-4 w-4 rounded border border-gold bg-gold/10" />
                  <span>{item}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-xl text-sm italic text-graphite">
            “Patrimônio se constrói com critério, dados e oportunidades certas.”
          </p>
          <span className="pointer-events-none absolute right-0 top-0 text-[9rem] font-display font-light text-foreground/5">
            01
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function Benefits() {
  return BenefitsImpl();
}

function BenefitsImpl() {
  const videos = [
    {
      title: "TERRENO EM LEILÃO NO URBANOVA VII: OPORTUNIDADE OU RISCO? | SÃO JOSÉ DOS CAMPOS",
      description: "Análise prática sobre risco, oportunidade e decisão na compra de terrenos em leilão.",
      href: "https://www.youtube.com/watch?v=Xlmifm7DDKA&t=27s&pp=0gcJCRsMAYcqIYzv",
      thumbnail: "https://i.ytimg.com/vi/Xlmifm7DDKA/hqdefault.jpg",
    },
    {
      title: "IMÓVEL CAIXA de R$ 280 MIL por R$ 117 MIL! Valeu a Pena? | SÃO JOSÉ DOS CAMPOS",
      description: "Análise prática sobre se vale a pena comprar um imóvel Caixa com desconto tão expressivo.",
      href: "https://www.youtube.com/watch?v=JhHOpUfQ2vI",
      thumbnail: "https://i.ytimg.com/vi/JhHOpUfQ2vI/hqdefault.jpg",
    },
    {
      title: "Apartamento de R$ 350 MIL por R$ 180 MIL em São José dos Campos... Vale a Pena?",
      description: "Avaliação prática sobre a viabilidade de comprar um apartamento em desconto no mercado local.",
      href: "https://www.youtube.com/watch?v=-ESoci64-RU&t=5s",
      thumbnail: "https://i.ytimg.com/vi/-ESoci64-RU/hqdefault.jpg",
    },
    {
      title: "LBO Imobiliário: A Estratégia de Wall Street Aplicada aos Imóveis",
      description: "Análise prática sobre como aplicar a lógica do LBO imobiliário e avaliar oportunidades com visão financeira e estratégica.",
      href: "https://www.youtube.com/watch?v=oMnYLe1b_FI&t=2s",
      thumbnail: "https://i.ytimg.com/vi/oMnYLe1b_FI/hqdefault.jpg",
    },
  ];

  return (
    <section id="beneficios" className="border-t border-border bg-background py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp} className="max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold">Vídeos</div>
          <h2 className="mt-6 text-4xl leading-tight lg:text-5xl">
            Conteúdos em vídeo para você decidir melhor.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video, idx) => (
            <motion.a
              key={video.title}
              href={video.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group block overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-[0_30px_80px_-44px_rgba(16,16,16,0.12)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-foreground/5">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  width={480}
                  height={360}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>

              <div className="space-y-4 p-6">
                <div className="text-[10px] uppercase tracking-[0.22em] text-gold">YouTube</div>
                <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground">
                  {video.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {video.description}
                </p>
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground">
                  Assistir
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickAuctionTeaser() {
  const [marketValue, setMarketValue] = useState("");
  const [offerValue, setOfferValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!marketValue || !offerValue) {
      setError("Preencha ambos os valores antes de seguir para a calculadora.");
      return;
    }

    setError("");
    const params = new URLSearchParams({
      valorMercado: marketValue,
      valorLance: offerValue,
    });

    window.location.href = `${CALC_BASE_URL}/?${params.toString()}`;
  };

  return (
    <section className="border-t border-border bg-background py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp} className="max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold">Simulador</div>
          <h2 className="mt-6 text-4xl leading-tight lg:text-5xl">
            Verifique a viabilidade do leilão em segundos.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Informe o valor de mercado estimado e o valor do lance para acessar a calculadora já com os campos preenchidos.
          </p>
        </motion.div>

        <motion.form
          {...fadeUp}
          onSubmit={handleSubmit}
          className="mt-12 grid gap-6 rounded-[1.75rem] border border-border bg-white p-8 shadow-[0_30px_80px_-40px_rgba(16,16,16,0.12)] sm:grid-cols-[1fr_0.9fr]"
        >
          <div className="grid gap-6">
            <label className="block">
              <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Valor de Mercado Estimado
              </span>
              <input
                type="number"
                min="0"
                step="1000"
                value={marketValue}
                onChange={(event) => setMarketValue(event.target.value)}
                placeholder="500000"
                className="w-full rounded-lg border border-border bg-background px-4 py-4 text-sm outline-none transition focus:border-gold"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Valor de Lance Proposto
              </span>
              <input
                type="number"
                min="0"
                step="1000"
                value={offerValue}
                onChange={(event) => setOfferValue(event.target.value)}
                placeholder="300000"
                className="w-full rounded-lg border border-border bg-background px-4 py-4 text-sm outline-none transition focus:border-gold"
              />
            </label>
          </div>
          <div className="flex flex-col justify-between rounded-[1.5rem] border border-border bg-foreground/5 p-6">
            <div>
              <p className="text-sm text-muted-foreground">
                Ao enviar, você será direcionado para a calculadora com os valores já preenchidos.
              </p>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center rounded-sm bg-foreground px-6 py-4 text-xs uppercase tracking-[0.2em] text-background transition hover:bg-graphite"
            >
              Calcular Viabilidade
            </button>
            {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function OpportunityTeaser() {
  const [properties, setProperties] = useState<PropertyItem[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "loaded" | "error">("idle");

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setStatus("error");
    }, 2000);

    setStatus("loading");

    fetch(SUPABASE_PROPERTIES_URL, { signal: controller.signal, headers: SUPABASE_HEADERS })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Falha ao buscar propriedades");
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Dados inválidos");
        }
        setProperties(data.slice(0, 4));
        setStatus("loaded");
      })
      .catch(() => {
        setStatus("error");
      })
      .finally(() => {
        window.clearTimeout(timeout);
      });

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const isError = status === "error" || (status === "loaded" && properties.length === 0);

  return (
    <div className="mt-14 rounded-[1.75rem] border border-border bg-white p-8 shadow-[0_30px_80px_-40px_rgba(16,16,16,0.12)]">
      <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold">Portal de Imóveis</div>
          <h3 className="mt-4 text-3xl leading-tight text-foreground lg:text-4xl">
            Veja as melhores oportunidades no momento.
          </h3>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Use o botão abaixo para acessar o portal e conferir as melhores oportunidades disponíveis agora.
          </p>
        </div>
        <div className="flex items-center justify-end">
          <a
            href={`${IMOVEIS_PORTAL_URL}/buscar?type=sale`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-sm border border-foreground bg-foreground/5 px-5 py-3 text-xs uppercase tracking-[0.2em] text-foreground transition hover:bg-foreground hover:text-background"
          >
            Ver todas as oportunidades no mapa
          </a>
        </div>
      </div>

      {status === "loading" && (
        <div className="mt-10 rounded-[1.5rem] border border-border bg-background/80 p-8 text-sm text-muted-foreground">
          Carregando oportunidades...
        </div>
      )}

      {!isError && status === "loaded" && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((property) => {
            const firstImage = property.images?.[0];
            const image =
              typeof firstImage === "string"
                ? firstImage
                : firstImage?.url || firstImage?.image_url || firstImage?.src;
            const title = property.title || property.type || "Imóvel";
            const location = [property.city, property.state].filter(Boolean).join(", ") || "Brasil";
            const numericPrice = Number(property.price);
            const price =
              property.price !== null &&
              property.price !== undefined &&
              Number.isFinite(numericPrice)
                ? new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                    maximumFractionDigits: 0,
                  }).format(numericPrice)
                : "Sob consulta";
            const label = property.auction_modality || property.listing_type || "À venda";
            const details = [
              property.bedrooms ? `${property.bedrooms} quartos` : null,
              property.bathrooms ? `${property.bathrooms} banheiros` : null,
              property.area ? `${property.area} m²` : null,
            ].filter(Boolean);
            return (
              <a
                key={property.property_id}
                href={`${IMOVEIS_PORTAL_URL}/imovel/${property.property_id}`}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-[0_30px_80px_-44px_rgba(16,16,16,0.12)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-foreground/5">
                  {image ? (
                    <img
                      src={image}
                      alt={`${title} — imóvel em ${location}`}
                      width={640}
                      height={360}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-foreground/10 text-center text-sm text-muted-foreground">
                      Imagem do imóvel
                    </div>
                  )}
                  <span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-foreground shadow-sm">
                    {label}
                  </span>
                </div>
                <div className="space-y-2.5 p-4">
                  <div className="line-clamp-2 min-h-10 font-display text-xl leading-tight text-foreground">{title}</div>
                  <div className="text-base font-semibold text-foreground">{price}</div>
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
                    <span>{location}</span>
                  </div>
                  {details.length > 0 && (
                    <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-border pt-2.5 text-[10px] text-muted-foreground">
                      {details.map((detail) => <span key={detail}>{detail}</span>)}
                    </div>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Opportunities() {
  const items = [
    { icon: Building2, title: "Imóveis Caixa", text: "Acesso a imóveis com condições especiais e descontos da Caixa Econômica.", href: "/imoveis-caixa-sao-jose-dos-campos", cta: "Conheça imóveis Caixa" },
    { icon: Gavel, title: "Leilões Imobiliários", text: "Análise e seleção de imóveis em leilão com alto potencial.", href: "/assessoria-leilao-imoveis-sao-jose-dos-campos", cta: "Conheça a assessoria" },
    { icon: Banknote, title: "Imóveis para Renda", text: "Ativos selecionados para rentabilidade mensal consistente.", href: "/imoveis-para-renda-sao-jose-dos-campos", cta: "Conheça imóveis para renda" },
    { icon: Repeat, title: "Imóveis para Revenda", text: "Oportunidades de curto prazo com margem de valorização.", href: "/imoveis-para-revenda-sao-jose-dos-campos", cta: "Conheça compra para revenda" },
  ];
  return (
    <section id="oportunidades" className="relative overflow-hidden bg-foreground py-28 text-background lg:py-36">
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.16),transparent_32%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp} className="max-w-2xl">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold-soft">
            <span className="h-px w-8 bg-gold" /> Oportunidades
          </div>
          <h2 className="mt-6 text-4xl leading-tight lg:text-5xl">
            Oportunidades que podem <span className="italic text-gold">gerar patrimônio</span>.
          </h2>
        </motion.div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, idx) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 p-8 text-background transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <it.icon className="h-7 w-7 text-gold-soft" strokeWidth={1.4} />
                <span className="font-display text-sm text-gold/60">0{idx + 1}</span>
              </div>
              <h3 className="mt-10 text-xl">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-background/75">{it.text}</p>
              <a
                href={it.href}
                className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-gold-soft underline underline-offset-4 hover:text-background"
              >
                {it.cta} <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Region() {
  const cities = [
    "São José dos Campos",
    "Jacareí",
    "Caçapava",
    "Estado de São Paulo",
  ];
  return (
    <section className="border-t border-border py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <motion.div {...fadeUp}>
          <Eyebrow>Região de atuação</Eyebrow>
          <h2 className="mt-6 text-4xl leading-tight lg:text-5xl">
            Atuação em todo o{" "}
            <span className="italic">Estado de São Paulo</span>.
          </h2>
          <p className="mt-5 text-base text-muted-foreground">
            Conectando investidores às melhores oportunidades imobiliárias em
            São José dos Campos, Jacareí, Caçapava e em todo o Estado de São
            Paulo.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Atuamos na prospecção e análise de oportunidades imobiliárias em
            todo o Estado de São Paulo, com especialização em imóveis Caixa,
            imóveis abaixo do valor de mercado, leilões e investimentos
            patrimoniais. Nossa atuação possui forte presença em São José dos
            Campos, Jacareí e Caçapava, além do restante do mercado paulista.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {cities.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-2 border border-border bg-secondary/50 px-4 py-2 text-xs tracking-wide text-graphite"
              >
                <MapPin className="h-3 w-3 text-gold" /> {c}
              </span>
            ))}
          </div>
          <p className="mt-8 font-display text-lg italic text-graphite">
            “Identificamos oportunidades com potencial de valorização em todo o
            Estado de São Paulo.”
          </p>
        </motion.div>

        <motion.div {...fadeUp} className="relative flex items-center justify-center">
          <StateMap />
        </motion.div>
      </div>
    </section>
  );
}

function StateMap() {
  // Use a provided raster image for the State map. Place the image at src/assets/mapa-vale-do-paraiba.png
  return (
    <div className="relative aspect-square w-full max-w-lg">
      <picture>
        <source srcSet={regionMapWebp} type="image/webp" />
        <img
          src={regionMap}
          alt="Mapa da atuação de Ícaro Imóveis em São José dos Campos, Jacareí, Caçapava e no Vale do Paraíba"
          width={1536}
          height={1024}
          className="h-full w-full object-contain"
          loading="lazy"
          decoding="async"
        />
      </picture>
    </div>
  );
}

function Testimonials() {
  const items = [
    {
      quote:
        "Consegui adquirir um imóvel abaixo do valor de mercado com total segurança.",
      name: "Investidor",
      role: "São José dos Campos",
    },
    {
      quote: "Excelente suporte durante todo o processo de compra.",
      name: "Cliente Caixa",
      role: "Jacareí",
    },
    {
      quote:
        "Atendimento consultivo e oportunidades que realmente fazem sentido.",
      name: "Empresário",
      role: "Taubaté",
    },
  ];
  return (
    <section className="border-t border-border bg-secondary/40 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp} className="max-w-2xl">
          <Eyebrow>Depoimentos</Eyebrow>
          <h2 className="mt-6 text-4xl leading-tight lg:text-5xl">
            Resultados que falam por si.
          </h2>
        </motion.div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((t, idx) => (
            <motion.figure
              key={t.quote}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex h-full flex-col justify-between border border-border bg-background p-8"
            >
              <span className="font-display text-5xl leading-none text-gold">“</span>
              <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-border pt-5">
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {t.role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const { register, handleSubmit, formState, reset } = useForm<LeadForm>({
    resolver: zodResolver(leadSchema),
  });
  const [sent, setSent] = useState(false);

  const onSubmit = (data: LeadForm) => {
    const msg = encodeURIComponent(
      `Olá Ícaro! Sou ${data.nome} (${data.telefone} · ${data.email}) e gostaria de receber oportunidades de investimento imobiliário.`,
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setSent(true);
    reset();
  };

  return (
    <section id="contato" className="bg-background py-28 lg:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[0.95fr_0.85fr] lg:gap-20 lg:px-10">
        <motion.div {...fadeUp} className="flex flex-col justify-center">
          <div className="text-[11px] uppercase tracking-[0.32em] text-gold">Cadastre-se</div>
          <h2 className="mt-6 text-4xl leading-tight lg:text-5xl">
            Receba oportunidades imobiliárias <span className="italic text-gold">antes do mercado</span>.
          </h2>
          <p className="mt-6 max-w-xl text-base text-muted-foreground">
            Cadastre-se para receber oportunidades selecionadas diretamente no
            WhatsApp, com curadoria e análise de potencial.
          </p>
          <ul className="mt-8 space-y-4 text-sm text-graphite">
            {[
              "Sem spam — apenas oportunidades reais",
              "Análise de valorização incluída",
              "Atendimento humano e consultivo",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 h-px w-8 flex-shrink-0 bg-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form
          {...fadeUp}
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-[1.75rem] border border-border bg-white p-10 shadow-[0_40px_90px_-70px_rgba(16,16,16,0.25)]"
        >
          <div className="mb-8 border-b border-border pb-6 text-sm uppercase tracking-[0.28em] text-muted-foreground">
            Preencha seus dados
          </div>
          <Field
            icon={<UserIcon className="h-4 w-4" />}
            label="Nome"
            error={formState.errors.nome?.message}
            {...register("nome")}
          />
          <Field
            icon={<Phone className="h-4 w-4" />}
            label="Telefone"
            type="tel"
            placeholder="(12) 99999-9999"
            error={formState.errors.telefone?.message}
            {...register("telefone")}
          />
          <Field
            icon={<Mail className="h-4 w-4" />}
            label="E-mail"
            type="email"
            error={formState.errors.email?.message}
            {...register("email")}
          />
          <button
            type="submit"
            className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-foreground px-7 py-4 text-xs uppercase tracking-[0.2em] text-background transition-transform hover:-translate-y-0.5"
          >
            Quero receber oportunidades
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          {sent && (
            <p className="mt-4 text-center text-xs text-gold">
              Quase lá — finalize o envio pelo WhatsApp.
            </p>
          )}
          <p className="mt-4 text-center text-[11px] text-muted-foreground">
            Seus dados são tratados com confidencialidade.
          </p>
        </motion.form>
      </div>
    </section>
  );
}

const Field = ({
  icon,
  label,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  icon: React.ReactNode;
  label: string;
  error?: string;
}) => (
  <label className="mb-6 block">
    <span className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
      {icon} {label}
    </span>
    <input
      {...props}
      className="w-full border-b border-border bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold"
    />
    {error && <span className="mt-2 block text-xs text-destructive">{error}</span>}
  </label>
);

function Footer() {
  return (
    <footer className="border-t border-border bg-foreground py-16 text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl">Ícaro</span>
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">
              Imóveis
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm text-background/65">
            Especialista em investimentos imobiliários, imóveis Caixa e
            oportunidades imobiliárias no Vale do Paraíba.
          </p>
        </div>
        <div>
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-background/75">
            {nav.filter((n) => n.label !== "Oportunidades").map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-gold-soft">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">
            Oportunidades
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-background/75">
            {opportunityLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-gold-soft">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">
            Contato
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-background/75">
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold-soft"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/icarocorretordeimoveis/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold-soft"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
            {/* URL pessoal do LinkedIn fornecida pelo proprietário; manter este destino explícito. */}
            <li>
              <a
                href="https://www.linkedin.com/in/%C3%ADcaro-carlos-ribeiro-silva-712056366/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold-soft"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@icarocorretordeimoveis_sjc"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold-soft"
              >
                <Youtube className="h-4 w-4" /> YouTube
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-start gap-2 border-t border-background/10 px-6 pt-6 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <span>© {new Date().getFullYear()} Ícaro Imóveis. Todos os direitos reservados.</span>
        <span>Vale do Paraíba · São Paulo · Brasil</span>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3"
    >
      <span className="hidden rounded-full bg-foreground px-4 py-2 text-xs uppercase tracking-[0.18em] text-background opacity-0 transition-opacity group-hover:opacity-100 sm:inline-block">
        Falar com especialista
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-foreground text-background shadow-[0_20px_40px_-12px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
    </a>
  );
}
