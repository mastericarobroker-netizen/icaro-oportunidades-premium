import { createFileRoute } from "@tanstack/react-router";
import profileWebp from "@/assets/icaro-foto-perfil-768.webp";

const canonicalUrl = "https://www.icaroimoveis.com.br/imoveis-para-revenda-sao-jose-dos-campos";
const pageTitle = "Comprar Imóvel para Revender em São José dos Campos";
const pageDescription =
  "Como comprar imóvel para revender em São José dos Campos: margem, custos, prazos e riscos, com análise de corretor CRECI.";
const whatsappNumber = "5512991968709";
const whatsappMessage = encodeURIComponent(
  "Olá Ícaro, quero analisar um imóvel para comprar e revender",
);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const faqItems = [
  {
    question: "Vale a pena comprar imóvel para revender?",
    answer:
      "Depende do preço de compra, do custo de reforma, do prazo e do preço de venda. Por isso calculo cada caso, com cenário conservador, antes de recomendar a compra.",
  },
  {
    question: "Qual o prazo para vender?",
    answer:
      "Varia conforme o imóvel, o preço e o momento do mercado. Na análise, trabalho com um cenário conservador de prazo, para a conta não depender de vender rápido.",
  },
  {
    question: "Posso comprar imóvel de leilão para revender?",
    answer:
      "Sim, mas os riscos precisam ser analisados antes do lance, principalmente ocupação, débitos e custos. Veja a página de assessoria em leilão de imóveis.",
  },
  {
    question: "Preciso de capital próprio?",
    answer:
      "Depende da forma de pagamento da oferta. Algumas modalidades aceitam financiamento e outras exigem pagamento à vista. Confirme as condições do imóvel antes de avançar.",
  },
  {
    question: "Pago imposto sobre o lucro da venda?",
    answer:
      "A venda com lucro pode gerar imposto sobre ganho de capital, conforme a legislação e a situação de cada caso. Consulte um contador.",
  },
  {
    question: "Compensa reformar antes de vender?",
    answer:
      "Depende do custo da reforma e de quanto ela acrescenta ao preço de venda ou reduz o prazo. Calculo isso antes da compra.",
  },
];

const pageStructuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Análise de imóveis para compra e revenda",
      serviceType: "Análise de viabilidade para compra de imóveis para revenda",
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
          name: "Imóveis para Revenda em São José dos Campos",
          item: canonicalUrl,
        },
      ],
    },
  ],
}).replace(/</g, "\\u003c");

export const Route = createFileRoute("/imoveis-para-revenda-sao-jose-dos-campos")({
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
  component: ResalePropertyPage,
});

function ResalePropertyPage() {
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
              Imóveis para Revenda em São José dos Campos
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
                Comprar imóvel para revender em São José dos Campos: margem, prazo e riscos
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground lg:text-lg">
                Comprar um imóvel para revender é uma estratégia de prazo mais curto do que o
                aluguel: você compra, às vezes reforma, e vende buscando uma margem. Funciona quando
                a conta fecha com todos os custos, e pode dar prejuízo quando um deles é
                subestimado.
              </p>
              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground lg:text-lg">
                Sou Ícaro, corretor de imóveis em São José dos Campos (CRECI/SP 324595-F). Ajudo a
                analisar a viabilidade antes da compra, em São José dos Campos, Jacareí, Caçapava e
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
                Entenda a operação
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Como funciona a compra para revenda
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-base leading-8 text-muted-foreground">
              <p>
                A lógica é simples: o resultado vem da diferença entre o preço de venda e tudo o que
                foi gasto para chegar até ela. O que torna a conta difícil é que cada parte tem
                incerteza: o preço de compra, o custo da reforma, o tempo até vender e o preço que o
                mercado realmente paga.
              </p>
              <h3 className="font-display text-2xl text-foreground">Onde estão as oportunidades</h3>
              <ul className="space-y-3 text-sm leading-7">
                <li>
                  <strong className="text-foreground">Imóveis Caixa:</strong> ofertas com regras
                  definidas, que podem estar abaixo do mercado. Veja a{" "}
                  <a
                    className="border-b border-gold hover:text-gold"
                    href="/imoveis-caixa-sao-jose-dos-campos"
                  >
                    página de imóveis Caixa
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-foreground">Leilões:</strong> potencial de desconto, com
                  riscos que precisam ser analisados antes do lance. Veja a{" "}
                  <a
                    className="border-b border-gold hover:text-gold"
                    href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                  >
                    página de assessoria em leilão
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-foreground">Imóveis que precisam de reforma:</strong> o
                  preço de compra pode refletir o estado do imóvel, e a oportunidade está em estimar
                  bem o custo para recolocá-lo no mercado.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Faça as contas</p>
                <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                  Como calcular a margem
                </h2>
              </div>
              <div className="space-y-6 text-sm leading-7 text-muted-foreground">
                <p className="rounded border border-border bg-background p-6 font-display text-lg text-foreground">
                  Resultado = preço de venda − (preço de compra + impostos e registro + reforma +
                  custos de manter o imóvel + comissão de venda)
                </p>
                <div className="rounded border border-border bg-background p-6">
                  <h3 className="font-display text-2xl text-foreground">Exemplo hipotético</h3>
                  <ul className="mt-4 space-y-2">
                    <li>Preço de compra: R$ 250.000</li>
                    <li>Impostos e registro: R$ 12.000</li>
                    <li>Reforma: R$ 30.000</li>
                    <li>Custos de manter durante 6 meses (condomínio, IPTU e contas): R$ 6.000</li>
                    <li>Comissão de venda: R$ 17.000</li>
                    <li>Custo total: R$ 315.000</li>
                    <li>Preço de venda: R$ 340.000</li>
                    <li>
                      Resultado antes de imposto de renda: R$ 25.000, ou cerca de 7,9% sobre o custo
                      total
                    </li>
                  </ul>
                  <h3 className="mt-6 font-display text-xl text-foreground">
                    O que muda no resultado
                  </h3>
                  <ul className="mt-3 space-y-2">
                    <li>
                      Se o imóvel for vendido por R$ 315.000, o resultado fica praticamente zero.
                    </li>
                    <li>
                      Se a venda levar 12 meses em vez de 6, o custo de manter dobra e o resultado
                      cai para cerca de R$ 19.000.
                    </li>
                  </ul>
                  <p className="mt-5">
                    Os números acima são hipotéticos, escolhidos para ilustrar o cálculo. Eles não
                    representam preços de São José dos Campos. A lição é que a margem é sensível ao
                    preço de venda e ao prazo, e por isso a análise precisa ser conservadora.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Análise antes da compra
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                O que decide o resultado
              </h2>
            </div>
            <ul className="space-y-4 text-sm leading-7 text-muted-foreground">
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Preço de compra:</strong> quanto menor, maior a
                margem de segurança.
              </li>
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Orçamento de reforma:</strong> reformas costumam
                custar mais ou levar mais tempo do que o previsto.
              </li>
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Prazo de venda:</strong> cada mês parado é
                custo.
              </li>
              <li>
                <strong className="text-foreground">Preço de saída realista:</strong> baseado em
                imóveis semelhantes realmente vendidos ou anunciados na mesma região, e não no valor
                que se gostaria de receber.
              </li>
            </ul>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Pontos de atenção</p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Riscos da compra para revenda
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                [
                  "Prazo de venda",
                  "O imóvel pode demorar mais do que o esperado para vender, e os custos continuam enquanto isso.",
                ],
                [
                  "Reforma acima do orçamento",
                  "Problemas escondidos em instalações, estrutura ou documentação podem aumentar o custo. É prudente manter uma folga no orçamento.",
                ],
                [
                  "Ocupação",
                  "Imóvel ocupado pode atrasar toda a operação, porque só é possível reformar e vender depois da desocupação.",
                ],
                [
                  "Preço de saída superestimado",
                  "Se o preço de venda real ficar abaixo do previsto, a margem diminui ou desaparece.",
                ],
                [
                  "Imposto sobre ganho de capital",
                  "A venda com lucro pode gerar imposto sobre ganho de capital, com regras e exceções previstas na legislação. Consulte um contador antes de fechar a conta.",
                ],
              ].map(([title, text]) => (
                <article key={title} className="rounded border border-border bg-background p-7">
                  <h3 className="font-display text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Planejamento</p>
                <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                  Compensa reformar?
                </h2>
              </div>
              <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                Reformar só compensa se o valor gasto voltar no preço de venda ou reduzir o prazo.
                Prefiro priorizar o que aumenta o apelo do imóvel sem estourar o orçamento, e
                calcular isso antes de comprar, e não depois.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
              Do objetivo à análise
            </p>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Como funciona a minha assessoria
            </h2>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "Objetivo e capital disponível",
                "Definimos quanto você pode investir, em que prazo e que nível de risco aceita.",
              ],
              ["Seleção de imóveis", "Filtro oportunidades da região de acordo com esse perfil."],
              [
                "Preço de saída realista",
                "Pesquiso imóveis semelhantes para estimar o valor de venda de forma conservadora.",
              ],
              [
                "Cálculo de viabilidade",
                "Monto o cenário completo, com custos, prazos e impostos, e você pode simular no simulador de viabilidade.",
              ],
              [
                "Compra com análise de riscos",
                "Acompanho a compra e a análise de documentos, ocupação e condições da oferta.",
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
        </section>

        <section className="border-y border-border bg-foreground py-20 text-background lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold-soft">
              Leituras e vídeo
            </p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight sm:text-4xl">
              Aprofunde no blog
            </h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-background/75">
              Veja os artigos sobre{" "}
              <a
                className="border-b border-gold-soft hover:text-gold-soft"
                href="/blog/house-flipping-o-lucro-nao-esta-na-reforma-esta-na-compra"
              >
                House Flipping: o lucro não está na reforma, está na compra
              </a>{" "}
              e{" "}
              <a
                className="border-b border-gold-soft hover:text-gold-soft"
                href="/blog/lbo-imobiliario-estrategia-wall-street-imoveis"
              >
                LBO Imobiliário: estratégia de Wall Street para imóveis
              </a>
              .
            </p>
            <div className="mt-10 max-w-3xl">
              <VideoEmbed
                id="oMnYLe1b_FI"
                title="LBO Imobiliário: a estratégia de Wall Street aplicada aos imóveis"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Perfil de investimento
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Para quem faz sentido
              </h2>
            </div>
            <p className="max-w-3xl text-base leading-8 text-muted-foreground">
              Faz mais sentido para quem tem capital disponível, aceita risco e prazo variável e
              acompanha os números com disciplina. Faz menos sentido para quem não pode ter o
              dinheiro parado ou espera lucro garantido.
            </p>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="font-display text-3xl">Regiões atendidas</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
              Atendo em São José dos Campos, Jacareí e Caçapava, e posso avaliar oportunidades em
              outras cidades do Vale do Paraíba conforme a sua estratégia.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10 lg:py-28">
          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-secondary/30">
            <img
              src={profileWebp}
              alt="Ícaro, corretor de imóveis CRECI/SP 324595-F, em São José dos Campos"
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
              Sobre o Corretor
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Sou Ícaro, corretor de imóveis há 10 anos (CRECI/SP 324595-F), com foco em análise de
              oportunidades Caixa, leilões e investimento imobiliário.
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
            Perguntas frequentes sobre compra e revenda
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

        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Próximo passo</p>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Quer analisar um imóvel para revender antes de comprar?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">
              Converse comigo sobre o imóvel, os custos e o preço de saída esperado.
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
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 text-xs text-background/65 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a href="/" className="font-display text-lg text-background">
              Ícaro Imóveis
            </a>
            <span>CRECI/SP 324595-F · Vale do Paraíba</span>
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.2em] text-gold-soft">Oportunidades</h2>
            <nav aria-label="Oportunidades" className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
              <a href="/imoveis-caixa-sao-jose-dos-campos" className="hover:text-gold-soft">
                Imóveis Caixa
              </a>
              <a
                href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                className="hover:text-gold-soft"
              >
                Assessoria em leilão
              </a>
              <a href="/imoveis-para-renda-sao-jose-dos-campos" className="hover:text-gold-soft">
                Imóveis para renda
              </a>
              <a href="/imoveis-para-revenda-sao-jose-dos-campos" className="hover:text-gold-soft">
                Imóveis para revenda
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

function VideoEmbed({ id, title }: { id: string; title: string }) {
  return (
    <div className="aspect-video overflow-hidden rounded border border-white/15 bg-black">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        width="560"
        height="315"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
