# Loja Mimú Joias

**Publicação:** a Netlify publica sozinha cada mudança enviada para a branch `main` deste repositório (mimujoias.com.br). Não precisa mais arrastar ZIP.
No plano grátis da Netlify, os commits precisam ter como autor a conta NicholasScampini, senão o deploy é bloqueado.

Site de vendas de joias em prata 925: início, catálogo com filtros, página de produto, sacola e checkout que envia o pedido pelo WhatsApp.

## Como abrir no seu computador
1. Baixe a pasta `loja-pratas` inteira.
2. Abra um terminal dentro dela e rode: `python3 -m http.server 8000`
   (ou, com Node instalado: `npx serve .`)
3. Acesse http://localhost:8000 no navegador.

Também funciona abrindo o `index.html` direto, mas com o servidor local é mais confiável.

## O que editar (arquivo `produtos.js`)
- `nome`: nome da loja ("Mimú Joias").
- `whatsapp`: seu número com DDI e DDD, só dígitos. Ex.: `5511987654321`. **Obrigatório para o pedido chegar até você.**
- `preco` de cada produto vem da planilha catalogo-pratas.xlsx (o campo `codigo` liga cada peça à linha da planilha).
- `promo`: preço de Black Friday. Para mostrar no site, mude `promoAtiva` para true.
- `descontoPix`: % de desconto no Pix.
- `cidadesEntrega`, `freteFixo` (taxa do entregador, hoje R$ 10), `freteGratisAcima` (0 = desligado), `parcelasSemJuros`, `instagram`.
- Para adicionar produto: copie um bloco, troque o `id` e coloque a foto em `img/<id>.jpg` (quadrada, de preferência).

## Textos e páginas (arquivo `conteudo.js`)
- `quemSomos`, `valores`: texto da página Quem somos.
- `depoimentos`: só depoimentos reais, com autorização. Lista vazia = página com convite.
- `faq`: perguntas frequentes.
- Páginas: #quem-somos, #contato, #faq, #depoimentos, #trocas, #entrega, #pagamento, #privacidade, #cookies, #termos. Link quebrado mostra a página 404.
- Em `produtos.js`: `email`, `responsavel` e `documento` (CNPJ/CPF) aparecem nas políticas. `googleAnalyticsId` e `metaPixelId` só carregam se a cliente aceitar os cookies.
- Pagamento online: ver `MERCADO-PAGO.md`.

## Arquivos
- `index.html`: o site. (`loja.html` é uma versão antiga, não use.)
- `produtos.js`: catálogo e configurações.
- `img/`: fotos recortadas das imagens da pasta Pratas.
- `conteudo.js`: textos das páginas institucionais.
- `404.html`: página de erro.
- `netlify.toml` e `netlify/functions/mp-checkout.mjs`: pagamento Mercado Pago.

A sacola fica salva no navegador da cliente. Nenhum pagamento é processado no site: o pedido vai pelo WhatsApp e você envia Pix ou link de cartão.

## Checkout (como a cliente compra)
- Sem cadastro e sem senha. A cliente informa só nome, WhatsApp, entrega ou retirada (com endereço em um campo) e Pix ou cartão.
- Observação e código da consultora ficam num campo opcional recolhido.
- O aparelho da cliente lembra os dados, então na segunda compra é só confirmar.
- Ao enviar, o WhatsApp da loja abre com o pedido pronto.
