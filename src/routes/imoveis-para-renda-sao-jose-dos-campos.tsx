import { createFileRoute } from "@tanstack/react-router";
import profileWebp from "@/assets/icaro-foto-perfil-768.webp";

const canonicalUrl = "https://www.icaroimoveis.com.br/imoveis-para-renda-sao-jose-dos-campos";
const pageTitle = "Investir em Imóveis para Renda em São José dos Campos";
const pageDescription =
  "Investimento em imóveis para renda em São José dos Campos: análise de aluguel, rentabilidade e riscos com corretor CRECI.";
const whatsappNumber = "5512991968709";
const whatsappMessage = encodeURIComponent(
  "Olá Ícaro, quero analisar um imóvel para renda de aluguel",
);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const faqItems = [
  {
    question: "Quanto rende um imóvel alugado?",
    answer:
      "Depende do preço pago, do aluguel e dos custos. Em vez de um percentual padrão, calculo caso a caso, com a fórmula acima e valores comparáveis da região.",
  },
  {
    question: "Vale mais a pena imóvel pequeno ou grande?",
    answer:
      "Cada perfil tem prós e contras. Imóveis menores costumam ter ticket de entrada mais baixo; imóveis maiores podem atender a públicos diferentes. O que decide é a demanda por aluguel na região e o preço de compra.",
  },
  {
    question: "Posso comprar imóvel Caixa ou de leilão para alugar?",
    answer:
      "Sim, mas é preciso considerar ocupação, reforma e prazo até começar a receber aluguel. Veja as páginas de imóveis Caixa e de leilão de imóveis.",
  },
  {
    question: "Preciso pagar imposto sobre o aluguel?",
    answer:
      "O aluguel recebido pode estar sujeito a imposto de renda, conforme a legislação e a situação do proprietário. Consulte um contador para o seu caso.",
  },
  {
    question: "Vale mais a pena alugar ou revender?",
    answer:
      "Depende do objetivo e do prazo. Aluguel gera fluxo ao longo do tempo; revenda busca ganho em prazo mais curto, com riscos diferentes. Veja a página de compra para revenda.",
  },
  {
    question: "Como saber se o aluguel que imagino é realista?",
    answer:
      "Compare anúncios e valores praticados na mesma região para imóveis parecidos. É o que faço na análise, para evitar contar com um aluguel acima do que o mercado paga.",
  },
];

const pageStructuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Análise de imóveis para renda",
      serviceType: "Assessoria para análise de imóveis para renda de aluguel",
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
          name: "Imóveis para Renda em São José dos Campos",
          item: canonicalUrl,
        },
      ],
    },
  ],
}).replace(/</g, "\\u003c");

export const Route = createFileRoute("/imoveis-para-renda-sao-jose-dos-campos")({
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
  component: RentalPropertyPage,
});

function RentalPropertyPage() {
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
              Imóveis para Renda em São José dos Campos
            </li>
          </ol>
        </nav>
        <section className="relative overflow-hidden border-b border-border bg-secondary/35 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold">
                <span className="h-px w-8 bg-gold" /> Investimento imobiliário · Vale do Paraíba
              </div>
              <h1 className="mt-7 font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Imóveis para renda em São José dos Campos: como analisar antes de investir
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground lg:text-lg">
                Investir em imóvel para renda significa comprar um imóvel para alugar e receber o
                aluguel todos os meses. Pode ser uma forma de construir patrimônio, mas o retorno
                depende de quanto você paga, de quanto o imóvel realmente rende, dos custos e do
                tempo em que ele fica vago.
              </p>
              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground lg:text-lg">
                Sou Ícaro, corretor de imóveis em São José dos Campos (CRECI/SP 324595-F). Meu
                trabalho é analisar os números antes de o dinheiro sair da sua conta, em São José
                dos Campos, Jacareí, Caçapava e região.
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
                Entenda o investimento
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                O que é um imóvel para renda
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-base leading-8 text-muted-foreground">
              <p>
                É um imóvel adquirido com o objetivo principal de gerar aluguel. Diferente de
                comprar para morar, aqui a decisão é financeira: o que importa é a relação entre o
                custo total de aquisição e o que o imóvel entrega ao longo do tempo.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Fontes de retorno</p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                De onde vem o retorno: aluguel e valorização
              </h2>
            </div>
            <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground">
              O retorno de um imóvel para renda pode vir de duas fontes:
            </p>
            <ul className="mt-5 grid gap-4 text-sm leading-7 text-muted-foreground sm:grid-cols-2">
              <li className="rounded border border-border bg-background p-6">
                <strong className="text-foreground">Aluguel:</strong> o fluxo mensal, descontados os
                custos.
              </li>
              <li className="rounded border border-border bg-background p-6">
                <strong className="text-foreground">Valorização:</strong> a diferença entre o preço
                de compra e o preço de venda no futuro.
              </li>
            </ul>
            <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">
              O aluguel é o componente mais previsível. A valorização pode acontecer, mas não é
              garantida, e por isso não deve ser a única razão para comprar.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Faça as contas</p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Como calcular a rentabilidade
              </h2>
            </div>
            <div className="max-w-3xl">
              <p className="text-base leading-8 text-muted-foreground">
                Uma forma simples de começar:
              </p>
              <p className="mt-5 rounded border border-border bg-secondary/30 p-6 font-display text-lg leading-8">
                Rentabilidade anual líquida = (aluguel do ano − vacância − custos do ano) ÷ custo
                total de aquisição
              </p>
              <h3 className="mt-8 font-display text-2xl">Exemplo hipotético</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
                <li>
                  Custo total de aquisição (compra, impostos, registro e pequenos reparos): R$
                  300.000
                </li>
                <li>Aluguel mensal: R$ 1.800, ou R$ 21.600 por ano</li>
                <li>Vacância de 1 mês no ano: − R$ 1.800</li>
                <li>IPTU, manutenção e seguro no ano: − R$ 2.700</li>
                <li>Resultado líquido do ano: R$ 17.100</li>
                <li>Rentabilidade anual líquida: 17.100 ÷ 300.000 = 5,7%</li>
              </ul>
              <p className="mt-6 border-l-2 border-gold pl-5 text-sm leading-7 text-muted-foreground">
                Os números acima são hipotéticos, escolhidos para ilustrar o cálculo. Eles não
                representam preços ou aluguéis de São José dos Campos. Na análise real, uso valores
                comparáveis da região e do imóvel específico.
              </p>
              <p className="mt-6 text-sm leading-7 text-muted-foreground">
                O que mais altera esse resultado é o preço de compra: pagar menos aumenta a
                rentabilidade sem mudar o aluguel. É por isso que muitos investidores olham para{" "}
                <a
                  className="border-b border-gold text-foreground hover:text-gold"
                  href="/imoveis-caixa-sao-jose-dos-campos"
                >
                  imóveis Caixa
                </a>{" "}
                e para{" "}
                <a
                  className="border-b border-gold text-foreground hover:text-gold"
                  href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                >
                  leilões de imóveis
                </a>
                , desde que o risco seja analisado antes.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Preserve o retorno
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Custos e riscos que reduzem o retorno
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                [
                  "Vacância",
                  "O tempo em que o imóvel fica sem inquilino não gera aluguel, mas os custos continuam. Uma boa análise considera meses de vacância por ano.",
                ],
                [
                  "Inadimplência",
                  "O inquilino pode atrasar ou deixar de pagar. Garantias de locação e boa seleção do inquilino reduzem esse risco, mas não o eliminam.",
                ],
                [
                  "Manutenção e reformas",
                  "Pintura, reparos e trocas fazem parte do custo de manter o imóvel alugável, principalmente entre um inquilino e outro.",
                ],
                [
                  "IPTU e condomínio",
                  "Dependendo do contrato, parte desses custos pode ficar com o proprietário, principalmente nos períodos de vacância.",
                ],
                [
                  "Imposto de renda sobre o aluguel",
                  "O aluguel recebido pode estar sujeito a imposto de renda, conforme a legislação e a situação do proprietário. Vale consultar um contador.",
                ],
                [
                  "Liquidez",
                  "Imóvel não se vende de um dia para o outro. Se você precisar do dinheiro de volta no curto prazo, esse pode não ser o melhor investimento.",
                ],
              ].map(([title, text]) => (
                <article key={title} className="rounded border border-border bg-background p-7">
                  <h3 className="font-display text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                Critérios de escolha
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                Como eu escolho um imóvel para renda
              </h2>
            </div>
            <ul className="space-y-4 text-sm leading-7 text-muted-foreground">
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Localização e perfil do inquilino:</strong> quem
                tende a alugar naquela região e quanto procura.
              </li>
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Tipo e tamanho:</strong> o imóvel deve combinar
                com a demanda do local.
              </li>
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Condição do imóvel:</strong> quanto mais
                reparos, maior o custo e o tempo até alugar.
              </li>
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Preço frente ao mercado:</strong> comparo com
                imóveis semelhantes para ver se a compra realmente tem margem.
              </li>
              <li className="border-b border-border pb-4">
                <strong className="text-foreground">Facilidade de revenda futura:</strong> um bom
                imóvel para renda também precisa ter saída.
              </li>
              <li>
                <strong className="text-foreground">Aluguel realista:</strong> comparo anúncios e
                valores praticados na mesma região para imóveis parecidos, em vez de supor um valor
                otimista.
              </li>
            </ul>
          </div>
        </section>

        <section className="border-y border-border bg-foreground py-20 text-background lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold-soft">
              Oportunidades com desconto
            </p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight sm:text-4xl">
              Comprar abaixo do mercado para alugar
            </h2>
            <p className="mt-6 max-w-3xl text-sm leading-7 text-background/75">
              Comprar com desconto melhora o retorno, mas traz tarefas extras: imóvel ocupado pode
              demorar a render, e imóvel que precisa de reforma exige investimento antes do primeiro
              aluguel. Veja como funcionam as oportunidades em{" "}
              <a
                className="border-b border-gold-soft hover:text-gold-soft"
                href="/imoveis-caixa-sao-jose-dos-campos"
              >
                imóveis Caixa
              </a>{" "}
              e em{" "}
              <a
                className="border-b border-gold-soft hover:text-gold-soft"
                href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
              >
                leilões de imóveis
              </a>
              .
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
              Do objetivo à locação
            </p>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Como funciona a minha assessoria
            </h2>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "Objetivo e orçamento",
                "Definimos quanto você pretende investir, em que prazo e que nível de risco aceita.",
              ],
              ["Seleção de imóveis", "Filtro oportunidades da região de acordo com esse perfil."],
              [
                "Análise do preço e do aluguel",
                "Comparo o preço de compra com o mercado e estimo um aluguel realista com base em imóveis semelhantes.",
              ],
              [
                "Cálculo de rentabilidade e riscos",
                "Monto o cenário com vacância, custos e impostos, e você pode simular no simulador de viabilidade.",
              ],
              [
                "Compra e primeiros passos",
                "Acompanho a compra e oriento a documentação e o planejamento para colocar o imóvel para alugar.",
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
          <div className="mt-14 rounded border border-border bg-secondary/30 p-7">
            <h3 className="font-display text-2xl">Para quem faz sentido</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Faz mais sentido para quem tem horizonte de médio ou longo prazo, aceita o risco de
              vacância e tem reserva para manutenção. Faz menos sentido para quem precisa do
              dinheiro de volta rapidamente ou espera retorno garantido.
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
              Sou Ícaro, corretor de imóveis há 10 anos (CRECI/SP 324595-F), e trabalho com análise
              de oportunidades Caixa, leilões e investimento imobiliário.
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

        <section className="border-y border-border bg-secondary/30 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="font-display text-3xl">Regiões atendidas</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
              Analisei oportunidades em São José dos Campos, Jacareí e Caçapava, e posso avaliar
              imóveis em outras cidades do Vale do Paraíba conforme o seu objetivo.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20 lg:py-28">
          <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Dúvidas comuns</p>
          <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
            Perguntas frequentes sobre imóveis para renda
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
            <h2 className="font-display text-2xl">Veja também</h2>
            <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-4 text-sm leading-7">
              <li>
                <a
                  className="border-b border-gold pb-1 hover:text-gold"
                  href="/imoveis-caixa-sao-jose-dos-campos"
                >
                  Imóveis Caixa em São José dos Campos
                </a>
              </li>
              <li>
                <a
                  className="border-b border-gold pb-1 hover:text-gold"
                  href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                >
                  Assessoria em leilão de imóveis
                </a>
              </li>
              <li>
                <a
                  className="border-b border-gold pb-1 hover:text-gold"
                  href="/imoveis-para-revenda-sao-jose-dos-campos"
                >
                  Comprar imóvel para revender
                </a>
              </li>
              <li>
                <a
                  className="border-b border-gold pb-1 hover:text-gold"
                  href="/blog/house-flipping-o-lucro-nao-esta-na-reforma-esta-na-compra"
                >
                  House flipping: o lucro está na compra
                </a>
              </li>
              <li>
                <a
                  className="border-b border-gold pb-1 hover:text-gold"
                  href="/blog/lbo-imobiliario-estrategia-wall-street-imoveis"
                >
                  LBO imobiliário: estratégia de Wall Street
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Próximo passo</p>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Quer analisar um imóvel para renda antes de comprar?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">
              Converse comigo sobre o imóvel, o aluguel esperado e os riscos do seu caso.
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
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 text-xs text-background/65 sm:flex-row sm:items-start sm:justify-between lg:px-10">
          <a href="/" className="font-display text-lg text-background">
            Ícaro Imóveis
          </a>
          <div>
            <h2 className="mb-2 text-[10px] uppercase tracking-[0.16em] text-background">
              Oportunidades
            </h2>
            <ul className="flex flex-col gap-2 sm:items-start">
              <li>
                <a href="/imoveis-caixa-sao-jose-dos-campos" className="hover:text-gold-soft">
                  Imóveis Caixa
                </a>
              </li>
              <li>
                <a
                  href="/assessoria-leilao-imoveis-sao-jose-dos-campos"
                  className="hover:text-gold-soft"
                >
                  Leilão
                </a>
              </li>
              <li>
                <a href="/imoveis-para-renda-sao-jose-dos-campos" className="hover:text-gold-soft">
                  Renda
                </a>
              </li>
              <li>
                <a
                  href="/imoveis-para-revenda-sao-jose-dos-campos"
                  className="hover:text-gold-soft"
                >
                  Revenda
                </a>
              </li>
            </ul>
          </div>
          <span>CRECI/SP 324595-F · Vale do Paraíba</span>
        </div>
      </footer>
    </div>
  );
}
