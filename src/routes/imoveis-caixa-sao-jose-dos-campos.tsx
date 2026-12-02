import { createFileRoute } from "@tanstack/react-router";
import profileWebp from "@/assets/icaro-foto-perfil-768.webp";

const canonicalUrl = "https://www.icaroimoveis.com.br/imoveis-caixa-sao-jose-dos-campos";
const pageTitle = "Imóveis Caixa em São José dos Campos | Compra com Assessoria";
const pageDescription =
  "Imóveis Caixa em São José dos Campos: como comprar, modalidades de venda, custos e riscos, com análise de um corretor CRECI.";
const whatsappNumber = "5512991968709";
const whatsappMessage = encodeURIComponent(
  "Olá Ícaro, quero ajuda para escolher e analisar um imóvel Caixa",
);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const faqItems = [
  {
    question: "Imóvel Caixa é seguro?",
    answer:
      "O vendedor é uma instituição financeira e as regras da oferta são publicadas, mas a segurança da compra depende de analisar a oferta, a matrícula e a ocupação de cada imóvel. Por isso a análise vem antes da proposta.",
  },
  {
    question: "Posso financiar um imóvel Caixa?",
    answer:
      "Depende da modalidade e das condições da oferta. Em alguns casos há possibilidade de financiamento; em outros, o pagamento é à vista. Confirme as condições do imóvel e a sua aprovação de crédito antes de fazer a proposta.",
  },
  {
    question: "Posso usar FGTS na compra?",
    answer:
      "Pode ser possível em determinadas situações, desde que o imóvel e o comprador atendam às regras do FGTS e da modalidade. Posso ajudar a verificar isso antes de você avançar.",
  },
  {
    question: "O imóvel Caixa pode estar ocupado?",
    answer:
      "Sim. A ocupação deve ser avaliada antes da proposta, porque a desocupação pode envolver custos, providências e prazos que variam conforme cada situação.",
  },
  {
    question: "Quais custos existem além do preço do imóvel?",
    answer:
      "Podem existir ITBI, escritura e registro, débitos atribuídos ao comprador conforme as regras da oferta, reforma e eventual corretagem. Os valores dependem do imóvel e do município.",
  },
  {
    question: "Preciso de corretor para comprar imóvel Caixa?",
    answer:
      "Dependendo da modalidade, pode ser possível participar sem intermediário. Um corretor ajuda a analisar o imóvel, comparar com o mercado e organizar a documentação.",
  },
  {
    question: "Quanto tempo leva a compra?",
    answer:
      "Varia conforme a modalidade, a forma de pagamento e a documentação. Por isso planejo os prazos com você desde o início.",
  },
];

const pageStructuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Assessoria na compra de imóveis Caixa",
      serviceType: "Assessoria para análise e compra de imóveis Caixa",
      description: pageDescription,
      url: canonicalUrl,
      areaServed: [
        { "@type": "City", name: "São José dos Campos" },
        { "@type": "City", name: "Jacareí" },
        { "@type": "City", name: "Caçapava" },
      ],
      provider: {
        "@type": "RealEstateAgent",
        name: "Ícaro Imóveis",
        url: "https://www.icaroimoveis.com.br/",
        telephone: "+55-12-99196-8709",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: "https://www.icaroimoveis.com.br/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Oportunidades",
          item: "https://www.icaroimoveis.com.br/#oportunidades",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Imóveis Caixa em São José dos Campos",
          item: canonicalUrl,
        },
      ],
    },
  ],
}).replace(/</g, "\\u003c");

export const Route = createFileRoute("/imoveis-caixa-sao-jose-dos-campos")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { name: "robots", content: "index,follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Ícaro Imóveis" },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: "https://www.icaroimoveis.com.br" + profileWebp },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
      { name: "twitter:image", content: "https://www.icaroimoveis.com.br" + profileWebp },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [{ attrs: { type: "application/ld+json" }, children: pageStructuredData }],
  }),
  component: CaixaPropertiesPage,
});

function CaixaPropertiesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="/" className="flex items-baseline gap-2" aria-label="Ícaro Imóveis — início">
            <span className="font-display text-2xl">Ícaro</span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Imóveis
            </span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-sm bg-foreground px-5 py-3 text-[10px] uppercase tracking-[0.16em] text-background transition hover:bg-graphite sm:inline-flex"
          >
            Falar no WhatsApp
          </a>
        </div>
      </header>

      <main>
        <nav
          aria-label="Breadcrumb"
          className="mx-auto max-w-7xl px-6 pt-5 text-xs text-muted-foreground lg:px-10"
        >
          <ol className="flex flex-wrap gap-2">
            <li>
              <a href="/" className="hover:text-gold">
                Início
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/#oportunidades" className="hover:text-gold">
                Oportunidades
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              Imóveis Caixa em São José dos Campos
            </li>
          </ol>
        </nav>

        <section className="relative overflow-hidden border-b border-border bg-secondary/35 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold">
                <span className="h-px w-8 bg-gold" />
                Oportunidades imobiliárias · Vale do Paraíba
              </div>
              <h1 className="mt-7 font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Imóveis Caixa em São José dos Campos: como comprar com segurança
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground lg:text-lg">
                Comprar um imóvel Caixa pode ser um bom caminho para quem busca moradia, renda de
                aluguel ou uma oportunidade de revenda em São José dos Campos. Mas “imóvel Caixa”
                não é sinônimo de bom negócio automático: cada imóvel tem uma modalidade de venda,
                um preço, uma situação de ocupação e regras próprias.
              </p>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground lg:text-lg">
                Sou Ícaro, corretor de imóveis em São José dos Campos (CRECI/SP 324595-F). Nesta
                página explico como funciona a compra de imóveis Caixa e como acompanho cada etapa,
                da escolha do imóvel até o registro, em São José dos Campos, Jacareí, Caçapava e
                região.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center justify-center rounded-sm bg-foreground px-7 py-4 text-[11px] uppercase tracking-[0.18em] text-background transition hover:bg-graphite"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Entenda a oportunidade
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                O que são imóveis Caixa
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-base leading-8 text-muted-foreground">
              <p>
                Imóveis Caixa são imóveis de propriedade da Caixa Econômica Federal que a
                instituição coloca à venda. Em geral, chegam a esse estágio quando um financiamento
                garantido pelo próprio imóvel não é pago e o bem passa a pertencer ao credor. Podem
                ser apartamentos, casas, terrenos e imóveis comerciais.
              </p>
              <p>
                Como o vendedor é uma instituição financeira, o processo costuma ser mais
                padronizado do que uma negociação entre particulares, com regras publicadas para
                cada oferta. Isso não elimina a necessidade de analisar o imóvel: preço, ocupação e
                condições variam de um para outro.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Oportunidades e cautelas
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Por que tanta gente olha para imóveis Caixa
              </h2>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                [
                  "Regras escritas para cada oferta",
                  "O comprador sabe de antemão como funciona a proposta e o pagamento daquele imóvel.",
                ],
                [
                  "Preço que pode ficar abaixo do mercado",
                  "Em alguns casos, o valor de venda é menor do que o praticado na região. Isso precisa ser conferido imóvel a imóvel, comparando com preços de imóveis parecidos.",
                ],
                ["Variedade de perfis", "Há opções para morar, para alugar e para revender."],
                [
                  "Condições de pagamento previstas na modalidade",
                  "Podem incluir financiamento em alguns casos.",
                ],
              ].map(([title, text]) => (
                <li key={title} className="rounded border border-border bg-background p-7">
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-4xl border-l-2 border-gold pl-5 text-base leading-8 text-muted-foreground">
              Desconto aparente não é o mesmo que bom negócio. Um imóvel barato pode ter ocupação,
              débitos ou necessidade de reforma que consomem a vantagem. Por isso eu comparo o preço
              com o mercado da região antes de qualquer proposta.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Conheça as opções</p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Modalidades de venda
              </h2>
            </div>
            <div className="space-y-6 text-base leading-8 text-muted-foreground">
              <p>
                A Caixa pode ofertar seus imóveis de formas diferentes, como venda online, venda
                direta e leilão. Cada modalidade tem regras próprias de proposta, prazo, forma de
                pagamento e responsabilidade por custos, e essas regras podem mudar com o tempo e
                variar de um imóvel para outro. A análise começa sempre pela regra publicada para
                aquele imóvel específico.
              </p>
              <div>
                <h3 className="font-display text-2xl text-foreground">
                  Venda online e venda direta
                </h3>
                <p className="mt-3">
                  Normalmente envolvem enviar uma proposta pelo canal oficial da Caixa, dentro das
                  regras da oferta. Eu ajudo a definir o valor da proposta, a organizar a
                  documentação e a acompanhar os prazos.
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl text-foreground">Leilão</h3>
                <p className="mt-3">
                  Quando o imóvel vai a leilão, valem as regras do edital. Para entender esse
                  caminho em detalhe, veja minha{" "}
                  <a
                    className="border-b border-gold text-foreground hover:text-gold"
                    href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                  >
                    página de assessoria em leilão de imóveis em São José dos Campos
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Do planejamento ao registro
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Como funciona a minha assessoria na compra de imóvel Caixa
              </h2>
            </div>
            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                [
                  "Conversa inicial",
                  "Entendo seu objetivo (morar, alugar ou revender), seu orçamento, a forma de pagamento que pretende usar (à vista, financiamento ou FGTS, quando permitido) e o prazo que você tem.",
                ],
                [
                  "Seleção de imóveis",
                  "Filtro as ofertas da região de acordo com o seu perfil e descarto as que não fazem sentido para o seu objetivo, para você não perder tempo com oportunidades ruins.",
                ],
                [
                  "Análise das regras e dos documentos",
                  "Leio as condições da oferta, verifico a matrícula, as informações de ocupação e os débitos informados, e aponto o que pode afetar custo, prazo ou segurança da compra.",
                ],
                [
                  "Comparação com o mercado",
                  "Pesquiso valores de imóveis semelhantes na mesma região para avaliar se o preço realmente compensa, e não só se o desconto parece grande.",
                ],
                [
                  "Proposta e acompanhamento",
                  "Ajudo a definir a proposta, organizo a documentação e acompanho os prazos e a comunicação até a confirmação da compra.",
                ],
                [
                  "Depois da compra",
                  "Oriento os próximos passos de documentação e registro e ajudo a planejar o uso do imóvel: mudança, reforma ou locação. Para calcular cenários, use o simulador de viabilidade.",
                ],
              ].map(([title, text], index) => (
                <li key={title} className="rounded border border-border bg-background p-7">
                  <span className="font-display text-sm text-gold">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
            <a
              href="https://calc.icaroimoveis.com.br"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 text-xs uppercase tracking-[0.16em] text-foreground hover:text-gold"
            >
              Acessar o simulador de viabilidade
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Análise antes da proposta
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Cuidados antes de fazer a proposta
              </h2>
            </div>
            <div>
              <ul className="space-y-4 text-sm leading-7 text-muted-foreground">
                <li className="border-b border-border pb-4">
                  <strong className="text-foreground">Ocupação:</strong> o imóvel está ocupado ou
                  desocupado? Se estiver ocupado, a desocupação pode envolver custos, providências e
                  prazos.
                </li>
                <li className="border-b border-border pb-4">
                  <strong className="text-foreground">Débitos:</strong> condomínio, IPTU e outras
                  dívidas. Quem responde por elas depende das condições da oferta e da legislação
                  aplicável.
                </li>
                <li className="border-b border-border pb-4">
                  <strong className="text-foreground">Estado de conservação:</strong> sempre que
                  possível, visite o imóvel. O valor da reforma deve entrar no cálculo.
                </li>
                <li className="border-b border-border pb-4">
                  <strong className="text-foreground">Matrícula e documentação:</strong> registros,
                  ônus e informações que influenciam a compra.
                </li>
                <li className="border-b border-border pb-4">
                  <strong className="text-foreground">Forma de pagamento e prazos:</strong> os
                  prazos para pagamento e entrega de documentos podem ser curtos e precisam estar no
                  planejamento.
                </li>
                <li>
                  <strong className="text-foreground">Crédito e FGTS:</strong> se pretende financiar
                  ou usar FGTS, confirme sua situação antes de fazer a proposta.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Planeje o valor total
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Custos além do preço do imóvel
              </h2>
            </div>
            <div className="text-base leading-8 text-muted-foreground">
              <p>O preço de venda não é o único valor da compra. Considere também:</p>
              <ul className="mt-5 list-disc space-y-2 pl-6">
                <li>ITBI, imposto municipal sobre a transferência do imóvel;</li>
                <li>escritura e registro em cartório;</li>
                <li>
                  débitos que sejam de responsabilidade do comprador conforme as regras da oferta;
                </li>
                <li>reforma, regularização e mudança;</li>
                <li>corretagem, conforme combinado.</li>
              </ul>
              <p className="mt-5">
                Os valores dependem do imóvel e do município. Eu calculo essas estimativas com você
                antes da proposta.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">O que observar</p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Imóvel ocupado ou desocupado: o que muda
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              <p>
                Um imóvel desocupado permite visita, avaliação do estado real e uso imediato. Um
                imóvel ocupado pode ter preço mais atrativo, mas exige mais cautela: é preciso
                entender quem ocupa, qual a situação jurídica e quanto tempo e custo a desocupação
                pode envolver.
              </p>
              <p>
                Em ambos os casos, a decisão deve considerar o preço total, e não apenas o preço de
                entrada.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-foreground py-20 text-background lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold-soft">
              Caso real em vídeo
            </p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight sm:text-4xl">
              Imóvel Caixa de R$ 280 mil por R$ 117 mil: valeu a pena? | São José dos Campos
            </h2>
            <div className="mt-8 max-w-3xl">
              <p className="mb-4 text-sm leading-7 text-background/75">
                No vídeo abaixo, analiso um caso real de imóvel Caixa em São José dos Campos e
                discuto se o desconto observado realmente compensou.
              </p>
              <div className="aspect-video overflow-hidden rounded border border-white/15 bg-black">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/JhHOpUfQ2vI"
                  title="Imóvel Caixa de R$ 280 mil por R$ 117 mil: valeu a pena? | São José dos Campos"
                  width="560"
                  height="315"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Escolha seu objetivo
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Imóvel Caixa para morar, alugar ou revender
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              <p>
                Para morar, o foco é localização, estado do imóvel e forma de pagamento. Para
                alugar, entra a conta da rentabilidade: veja a página de{" "}
                <a
                  className="border-b border-gold text-foreground hover:text-gold"
                  href="/imoveis-para-renda-sao-jose-dos-campos"
                >
                  imóveis para renda em São José dos Campos
                </a>
                . Para revender, o que importa é a margem depois de todos os custos: veja a página
                de{" "}
                <a
                  className="border-b border-gold text-foreground hover:text-gold"
                  href="/imoveis-para-revenda-sao-jose-dos-campos"
                >
                  compra de imóvel para revender
                </a>
                .
              </p>
              <p>
                Conheça também as oportunidades de{" "}
                <a
                  className="border-b border-gold text-foreground hover:text-gold"
                  href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                >
                  assessoria em leilões
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="font-display text-3xl">Regiões atendidas</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
              Atendo em São José dos Campos, Jacareí e Caçapava, e analiso oportunidades em outras
              cidades do Vale do Paraíba conforme o seu objetivo.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10 lg:py-28">
          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-secondary/30">
            <img
              src={profileWebp}
              alt="Ícaro, corretor de imóveis CRECI/SP 324595-F, atendendo clientes em São José dos Campos"
              width={768}
              height={1024}
              loading="lazy"
              decoding="async"
              className="h-full max-h-[560px] w-full object-cover object-top"
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
              Experiência e atendimento
            </p>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Sobre o corretor
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Sou Ícaro, corretor de imóveis há 10 anos (CRECI/SP 324595-F). Ao longo da minha
              atuação, analisei diversos imóveis Caixa e de leilão, ajudando clientes a avaliar
              documentos, custos e riscos antes de decidir.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase tracking-[0.14em]">
              <a
                href="https://www.instagram.com/icarocorretordeimoveis/"
                target="_blank"
                rel="noreferrer"
                className="border-b border-border pb-1 hover:border-gold"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@icarocorretordeimoveis_sjc"
                target="_blank"
                rel="noreferrer"
                className="border-b border-border pb-1 hover:border-gold"
              >
                YouTube
              </a>
              <a
                href="https://www.linkedin.com/in/%C3%ADcaro-carlos-ribeiro-silva-712056366/"
                target="_blank"
                rel="noreferrer"
                className="border-b border-border pb-1 hover:border-gold"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20 lg:py-28">
          <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Dúvidas comuns</p>
          <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
            Perguntas frequentes sobre imóveis Caixa
          </h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {faqItems.map(({ question, answer }) => (
              <article key={question} className="py-6">
                <h3 className="font-display text-xl sm:text-2xl">{question}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-secondary/30 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="font-display text-2xl">Continue sua pesquisa</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              Leia como avaliamos oportunidades de imóveis Caixa.
            </p>
            <a
              href="/blog/como-avaliamos-imoveis-caixa"
              className="mt-5 inline-flex items-center gap-2 border-b border-gold pb-1 text-xs uppercase tracking-[0.16em] hover:text-gold"
            >
              Como avaliamos imóveis Caixa
            </a>
          </div>
        </section>

        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Próximo passo</p>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Quer analisar um imóvel Caixa antes de decidir?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">
              Converse comigo sobre o imóvel, as regras da oferta e os riscos do seu caso.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-sm bg-foreground px-8 py-4 text-[11px] uppercase tracking-[0.18em] text-background transition hover:bg-graphite"
            >
              Falar com o especialista no WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-foreground py-8 text-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-xs text-background/65 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a href="/" className="font-display text-lg text-background">
              Ícaro Imóveis
            </a>
            <span>CRECI/SP 324595-F · Vale do Paraíba</span>
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.2em] text-background">
              Oportunidades
            </h2>
            <nav aria-label="Oportunidades" className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <a href="/imoveis-caixa-sao-jose-dos-campos" className="hover:text-gold-soft">
                Caixa
              </a>
              <a
                href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                className="hover:text-gold-soft"
              >
                Leilão
              </a>
              <a href="/imoveis-para-renda-sao-jose-dos-campos" className="hover:text-gold-soft">
                Renda
              </a>
              <a href="/imoveis-para-revenda-sao-jose-dos-campos" className="hover:text-gold-soft">
                Revenda
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
