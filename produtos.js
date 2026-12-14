// ============================================================
//  CATÁLOGO DA LOJA — edite aqui nomes, preços e descrições.
//  Preços vindos da planilha catalogo-pratas.xlsx (coluna Preço). "codigo" liga
//  cada peça à linha da planilha. "promo" = preço de Black Friday (0 = sem promoção).
//  Para adicionar um produto: copie um bloco { ... }, mude o id
//  (sem espaços nem acentos) e coloque a foto em img/<id>.jpg
//  Várias fotos: fotos: ["a.jpg", "b.jpg"] (a 1ª aparece na vitrine,
//  a 2ª aparece ao passar o mouse). Formato ideal: retrato 4:5.
// ============================================================

window.LOJA = {
  nome: "Mimú Joias",
  slogan: "Joias em prata 925",
  whatsapp: "558688103007",    // seu número com DDI+DDD, só dígitos (ex.: 5586987654321). Com o número, o pedido já chega escrito no WhatsApp.
  whatsappLink: "https://wa.me/message/GO6PVJPKM3WHO1", // link curto do WhatsApp Business (usado enquanto não houver número acima)
  cidadesEntrega: ["Parnaíba-PI", "Luís Correia-PI"], // onde o entregador parceiro atende
  freteFixo: 10,               // taxa do entregador parceiro por entrega
  freteGratisAcima: 0,         // 0 = sem frete grátis; ex.: 300 dá frete grátis acima de R$ 300
  instagram: "mimu_joias",     // seu @ do Instagram, sem o @ (ex.: "pratas.phb")
  email: "",                   // e-mail de contato da loja (opcional, aparece em Contato e nas políticas)
  responsavel: "Mimú Joias",   // nome ou razão social que aparece nas políticas
  documento: "",               // CNPJ ou CPF do responsável (recomendado nas políticas e pelo Mercado Pago)
  // Pagamento online pelo Mercado Pago (Checkout Pro). Com true, o site só oferece o pagamento
  // online se a função estiver publicada e com o token na Netlify; senão, o pedido vai pelo WhatsApp.
  mercadoPago: true,
  // Métricas e anúncios: só carregam se a cliente aceitar os cookies.
  googleAnalyticsId: "",       // ex.: "G-XXXXXXXXXX"
  metaPixelId: "",             // ex.: "123456789012345"
  parcelasSemJuros: 3,
  descontoPix: 10,             // % de desconto no Pix (só sobre as joias, não na entrega)
  // Black Friday: liga e desliga sozinha nas datas abaixo (horário de Brasília)
  promoNome: "Black Friday",
  promoInicio: "2026-11-20",
  promoFim: "2026-11-30",
  promoDesconto: 30,           // % de desconto em todas as peças (uma peça com "promo" preenchido usa esse valor)
  promoAtiva: false,           // true = força a promoção ligada fora das datas
};

window.CATEGORIAS = [
  { id: "colares", nome: "Colares", desc: "Pingentes, pontos de luz e conjuntos" },
  { id: "brincos", nome: "Brincos", desc: "Pontos de luz, borboletas e laços" },
  { id: "argolas", nome: "Argolas", desc: "Cravejadas, duplas e de coração" },
  { id: "aneis",   nome: "Anéis",   desc: "Aparadores e solitários" }
];

window.PRODUTOS = [
  // ---------- TESTE (escondido da loja; abre só pelo link mimujoias.com.br/#p-teste-pagamento) ----------
  // Apague este bloco quando terminar os testes.
  { id: "teste-pagamento", cat: "colares", nome: "Teste de pagamento", preco: 1, oculto: true,
    desc: "Produto só para testar o pagamento. Não compre.",
    detalhes: ["Item de teste"], fotos: ["logo-mimu.png"] },

  // ---------- COLARES ----------
  { id: "colar-olho-grego", codigo: "CO12", cat: "colares", nome: "Colar Olho Grego", preco: 140, promo: 0,
    desc: "Olho grego em esmalte azul dentro de um halo cravejado. Amuleto de proteção com brilho delicado para usar todo dia.",
    detalhes: ["Prata 925", "Zircônias cristal e esmalte azul", "Corrente veneziana"], fotos: ["colar-olho-grego.jpg", "colar-olho-grego-zoom.jpg"], novo: true, destaque: true },
  { id: "colar-gota-verde", cat: "colares", nome: "Colar Gota Esmeralda", preco: 149.9,
    desc: "Gota verde esmeralda emoldurada por pontos de luz. Cor intensa e elegante.",
    detalhes: ["Prata 925", "Zircônia verde esmeralda", "Corrente veneziana"], fotos: ["colar-gota-verde.jpg", "colar-gota-verde-zoom.jpg"], novo: true, destaque: true },
  { id: "colar-ponto-de-luz-agua", codigo: "CO19", cat: "colares", nome: "Colar Ponto de Luz Verde-Água", preco: 140, promo: 0,
    desc: "Pedra redonda em tom verde-água com halo de zircônias, lembra uma turmalina paraíba.",
    detalhes: ["Prata 925", "Zircônia verde-água", "Corrente veneziana"], fotos: ["colar-ponto-de-luz-agua.jpg", "colar-ponto-de-luz-agua-zoom.jpg"], novo: true },
  { id: "colar-trevo", codigo: "CO17", cat: "colares", nome: "Colar Trevo Cravejado", preco: 140, promo: 0,
    desc: "Trevo de quatro folhas vazado e cravejado. Símbolo de sorte, minimalista e atemporal.",
    detalhes: ["Prata 925", "Zircônias cristal", "Corrente elo português"], fotos: ["colar-trevo.jpg", "colar-trevo-zoom.jpg"], novo: true, destaque: true },
  { id: "colar-borboleta-pave", codigo: "CO10", cat: "colares", nome: "Colar Borboleta Pavê", preco: 130, promo: 0,
    desc: "Borboleta toda cravejada em pavê, presa dos dois lados da corrente para ficar sempre centralizada.",
    detalhes: ["Prata 925", "Zircônias cristal", "Corrente veneziana"], fotos: ["colar-borboleta-pave.jpg", "colar-borboleta-pave-zoom.jpg"], novo: true },
  { id: "colar-crucifixo", codigo: "CO09", cat: "colares", nome: "Colar Crucifixo Cravejado", preco: 140, promo: 0,
    desc: "Crucifixo delicado com zircônias ao longo de toda a cruz.",
    detalhes: ["Prata 925", "Zircônias cristal", "Corrente veneziana"], fotos: ["colar-crucifixo.jpg", "colar-crucifixo-zoom.jpg"], novo: true },
  { id: "colar-ponto-de-luz-rubi", codigo: "CO08", cat: "colares", nome: "Colar Ponto de Luz Rubi", preco: 140, promo: 0,
    desc: "Ponto de luz vermelho rubi com halo cravejado. Clássico com um toque de cor.",
    detalhes: ["Prata 925", "Zircônia vermelha", "Corrente veneziana"], fotos: ["colar-ponto-de-luz-rubi.jpg", "colar-ponto-de-luz-rubi-zoom.jpg"], novo: true },
  { id: "colar-coracao-colorido", codigo: "CO13", cat: "colares", nome: "Colar Coração Vazado", preco: 140, promo: 0,
    desc: "Coração vazado cravejado com zircônias coloridas. Romântico e alegre, ótimo para presente.",
    detalhes: ["Prata 925", "Zircônias coloridas", "Corrente veneziana"], fotos: ["colar-coracao-colorido.jpg", "colar-coracao-colorido-zoom.jpg"], novo: true, destaque: true },
  { id: "colar-gota-rubi", codigo: "CO20", cat: "colares", nome: "Colar Gota Rubi", preco: 140, promo: 0,
    desc: "Gota vermelho rubi com contorno de pontos de luz. Sofisticado para festas.",
    detalhes: ["Prata 925", "Zircônia vermelha", "Corrente veneziana"], fotos: ["colar-gota-rubi.jpg", "colar-gota-rubi-zoom.jpg"], novo: true },
  { id: "colar-medalha-oval", codigo: "CO11", cat: "colares", nome: "Colar Medalha Oval Pavê", preco: 140, promo: 0,
    desc: "Pequena medalha oval toda cravejada. Discreto e muito luminoso.",
    detalhes: ["Prata 925", "Zircônias cristal", "Corrente veneziana"], fotos: ["colar-medalha-oval.jpg", "colar-medalha-oval-zoom.jpg"], novo: true },
  { id: "colar-barra", cat: "colares", nome: "Colar Barra Cravejada", preco: 119.9,
    desc: "Barra horizontal cravejada em corrente fina. Moderno e fácil de combinar com outros colares.",
    detalhes: ["Prata 925", "Zircônias cristal", "Corrente veneziana"], fotos: ["colar-barra.jpg", "colar-barra-zoom.jpg"], novo: true },
  { id: "colar-borboletas-coloridas", codigo: "CO06", cat: "colares", nome: "Colar Borboletas Coloridas", preco: 140, promo: 0,
    desc: "Corrente com pequenas borboletas em zircônias coloridas ao longo do fio. Leve, divertido e cheio de cor.",
    detalhes: ["Prata 925", "Zircônias coloridas", "Corrente elo português"], fotos: ["colar-borboletas-coloridas.jpg", "colar-borboletas-coloridas-zoom.jpg"], novo: true, destaque: true },
  { id: "conjunto-flor-pink", codigo: "CJ02", cat: "colares", nome: "Conjunto Flor Pink", preco: 160, promo: 0,
    desc: "Colar com pingente de flor em zircônias pink navete e par de brincos combinando. Cor vibrante que ilumina o rosto, perfeito para presentear.",
    detalhes: ["Prata 925", "Zircônias pink", "Colar + par de brincos"], fotos: ["conjunto-flor-pink.jpg", "conjunto-flor-pink-full.jpg"], destaque: true, novo: true },
  { id: "colar-pontos-de-luz", codigo: "CO01", cat: "colares", nome: "Colar Riviera de Corações", preco: 140, promo: 0,
    desc: "Corrente delicada com pontos de luz em formato de coração cravejados em zircônia. Brilho na medida para o dia a dia ou para uma ocasião especial.",
    detalhes: ["Prata 925", "Zircônias cristal", "Comprimento aprox. 40 cm + extensor"] },
  { id: "colar-borboleta", codigo: "CO02", cat: "colares", nome: "Colar Borboleta Cravejada", preco: 130, promo: 0,
    desc: "Pingente de borboleta com zircônias em corte baguete e navete, preso em corrente elo português.",
    detalhes: ["Prata 925", "Zircônias baguete e navete", "Comprimento aprox. 45 cm"] },
  { id: "colar-medalha-cruz", codigo: "CO03", cat: "colares", nome: "Colar Medalha e Crucifixo", preco: 160, promo: 0,
    desc: "Medalha sacra contornada por zircônias rosa, com corrente em Y e crucifixo cravejado na ponta.",
    detalhes: ["Prata 925", "Zircônias rosa e cristal", "Modelo gravatinha"] },
  { id: "conjunto-perola", codigo: "CJ05", cat: "colares", nome: "Conjunto Pérola com Zircônias", preco: 160, promo: 0,
    desc: "Conjunto com colar de corrente veneziana e par de brincos, os dois com pérola e flor de zircônia. Ótima opção para presente.",
    detalhes: ["Prata 925", "Pérola sintética", "Colar + par de brincos"] },

  // ---------- BRINCOS ----------
  { id: "brinco-perola-leque", cat: "brincos", nome: "Brinco Pérola Leque", preco: 69.9,
    desc: "Pérola central abraçada por um leque de zircônias navete. Sofisticado para festas e casamentos.",
    detalhes: ["Prata 925", "Pérola sintética", "Zircônias navete", "Fecho tarraxa"], fotos: ["brinco-perola-leque.jpg", "brinco-perola-leque-2.jpg", "brinco-perola-leque-full.jpg"], destaque: true, novo: true },
  { id: "brinco-ponto-de-luz-rosa", codigo: "BR07", cat: "brincos", nome: "Brinco Ponto de Luz Rosa", preco: 80, promo: 0,
    desc: "Zircônia rosa redonda com halo de pequenas zircônias cristal. Clássico que combina com tudo.",
    detalhes: ["Prata 925", "Zircônia rosa", "Fecho tarraxa"], fotos: ["brinco-ponto-de-luz-rosa.jpg", "brinco-ponto-de-luz-rosa-full.jpg"], destaque: true },
  { id: "brinco-barra", codigo: "BR10", cat: "brincos", nome: "Brinco Barra Cravejada", preco: 80, promo: 0,
    desc: "Barra vertical toda cravejada em zircônia cristal. Moderno e minimalista.",
    detalhes: ["Prata 925", "Zircônias cristal", "Fecho tarraxa"], fotos: ["brinco-barra.jpg", "brinco-barra-full.jpg"], destaque: true },
  { id: "brinco-flor-cristal", codigo: "BR04", cat: "brincos", nome: "Brinco Flor de Cristal", preco: 80, promo: 0,
    desc: "Flor de quatro pétalas em zircônias navete, com brilho intenso.",
    detalhes: ["Prata 925", "Zircônias navete", "Fecho tarraxa"] },
  { id: "brinco-gota", codigo: "BR01", cat: "brincos", nome: "Brinco Gota Cravejada", preco: 80, promo: 0,
    desc: "Gota de zircônia com detalhe de pontos de luz no topo. Elegante para festas.",
    detalhes: ["Prata 925", "Zircônias cristal", "Fecho tarraxa"] },
  { id: "brinco-esmeralda", codigo: "BR02", cat: "brincos", nome: "Brinco Retangular Verde", preco: 80, promo: 0,
    desc: "Pedra verde em lapidação retangular emoldurada por zircônias cristal.",
    detalhes: ["Prata 925", "Zircônia verde esmeralda", "Fecho tarraxa"] },
  { id: "brinco-quadrado", codigo: "BR03", cat: "brincos", nome: "Brinco Círculo Baguete", preco: 80, promo: 0,
    desc: "Círculo vazado que alterna zircônias baguete e pontos de luz redondos. Geométrico, delicado e muito luminoso.",
    detalhes: ["Prata 925", "Zircônias baguete", "Fecho tarraxa"], fotos: ["brinco-quadrado.jpg", "brinco-quadrado-full.jpg"], destaque: true },
  { id: "brinco-floco-de-neve", codigo: "BR06", cat: "brincos", nome: "Brinco Floco de Neve", preco: 80, promo: 0,
    desc: "Floco de neve cravejado com zircônias cristal. Acompanha caixinha para presente.",
    detalhes: ["Prata 925", "Zircônias cristal", "Fecho tarraxa"], fotos: ["brinco-floco-de-neve.jpg", "brinco-floco-de-neve-full.jpg"], destaque: true },
  { id: "brinco-laco", codigo: "BR05", cat: "brincos", nome: "Brinco Laço Cravejado", preco: 80, promo: 0,
    desc: "Laço delicado todo cravejado. Romântico e cheio de brilho.",
    detalhes: ["Prata 925", "Zircônias cristal", "Fecho tarraxa"], fotos: ["brinco-laco.jpg", "brinco-laco-full.jpg"], destaque: true },
  { id: "brinco-perola-laco", codigo: "BR09", cat: "brincos", nome: "Brinco Pérola com Laço", preco: 80, promo: 0,
    desc: "Pérola com pequeno laço em prata no topo.",
    detalhes: ["Prata 925", "Pérola sintética", "Fecho tarraxa"], fotos: ["brinco-perola-laco.jpg", "brinco-perola-laco-full.jpg"], destaque: true },
  { id: "brinco-libelula-rosa", codigo: "BR08", cat: "brincos", nome: "Brinco Borboleta Rosa", preco: 80, promo: 0,
    desc: "Borboleta com asas em zircônias rosa claro em lapidação navete. Romântico e delicado.",
    detalhes: ["Prata 925", "Zircônias rosa", "Fecho tarraxa"], fotos: ["brinco-libelula-rosa.jpg", "brinco-libelula-rosa-full.jpg"], destaque: true },
  { id: "brinco-borboleta-cristal", codigo: "BR11", cat: "brincos", nome: "Brinco Borboleta Cristal", preco: 80, promo: 0,
    desc: "Borboleta com asas em zircônias cristal navete.",
    detalhes: ["Prata 925", "Zircônias cristal", "Fecho tarraxa"], fotos: ["brinco-borboleta-cristal.jpg", "brinco-borboleta-cristal-full.jpg"], destaque: true },
  { id: "brinco-borboleta-azul", codigo: "BR12", cat: "brincos", nome: "Brinco Borboleta Azul", preco: 80, promo: 0,
    desc: "Borboleta com asas em zircônias azul safira.",
    detalhes: ["Prata 925", "Zircônias azuis", "Fecho tarraxa"], fotos: ["brinco-borboleta-azul.jpg", "brinco-borboleta-azul-full.jpg"], destaque: true },

  // ---------- ARGOLAS ----------
  { id: "argola-cravejada", codigo: "BR14", cat: "argolas", nome: "Argola Cravejada P", preco: 40, promo: 0,
    desc: "Argolinha pequena com zircônias na frente. Perfeita para segundo furo.",
    detalhes: ["Prata 925", "Diâmetro aprox. 1 cm", "Fecho click"] },
  { id: "argola-dupla", codigo: "BR15", cat: "argolas", nome: "Argola com Pontos de Luz", preco: 40, promo: 0,
    desc: "Argola média com pontos de luz aplicados ao longo do aro.",
    detalhes: ["Prata 925", "Diâmetro aprox. 2 cm", "Fecho pino"] },
  { id: "argola-coracao", codigo: "BR17", cat: "argolas", nome: "Argola Coração", preco: 40, promo: 0,
    desc: "Argola em formato de coração, lisa e polida.",
    detalhes: ["Prata 925", "Aprox. 1,5 cm", "Fecho click"] },

  // ---------- ANÉIS ----------
  { id: "aneis", codigo: "AN01", cat: "aneis", nome: "Anel Aparador (modelos variados)", preco: 60, promo: 0, aro: true,
    desc: "Anéis em prata 925 lisos, trabalhados ou cravejados para usar sozinhos ou empilhados. Informe o modelo preferido nas observações do pedido.",
    detalhes: ["Prata 925", "Aros do 12 ao 22", "Modelos sortidos"] }
];
