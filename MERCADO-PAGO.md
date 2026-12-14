# Como ligar o pagamento online (Mercado Pago Checkout Pro)

O site já tem tudo pronto. Com o Mercado Pago ligado, a cliente paga Pix ou cartão
no próprio site, volta para a Mimú e envia o pedido no WhatsApp só para combinar
a entrega. Enquanto não ligar, tudo continua como hoje (pedido pelo WhatsApp).

## 1. Pegar o Access Token (na sua conta Mercado Pago)
1. Entre em https://www.mercadopago.com.br/developers/panel/app e clique em **Criar aplicação**.
   - Nome: Mimú Joias · Tipo: Pagamentos online · Produto: **Checkout Pro**.
2. Abra a aplicação > **Credenciais de produção** e ative-as (pede ramo de atividade e o site: https://mimujoias.com.br).
3. Copie o **Access Token** (começa com `APP_USR-`).
   **Não mande esse código para ninguém, nem no chat.** Ele só vai na Netlify.

## 2. Colocar o token na Netlify
1. Netlify > seu site > **Site configuration > Environment variables > Add a variable**.
2. Key: `MP_ACCESS_TOKEN` · Value: o Access Token · Scope: marque **Functions**.
3. Salve.

## 3. Publicar COM a função de pagamento
O Netlify Drop (arrastar o ZIP) publica só o site, **sem a função de pagamento**.
Enquanto o site for publicado arrastando, ele continua funcionando, mas com o pedido pelo WhatsApp.
O site detecta sozinho se a função está no ar e só então mostra "Ir para o pagamento".

Para publicar com a função, no Windows:
1. Instale o Node.js (versão LTS) em https://nodejs.org.
2. Descompacte o ZIP do site numa pasta.
3. Dê dois cliques em `publicar-netlify.bat`. Na primeira vez abre o navegador para você entrar na Netlify e autorizar.
4. Quando aparecer "Deploy is live", o pagamento online está ativo.

(`mercadoPago: true` já está ligado em `produtos.js`. Para desligar o pagamento online, troque para false.)

## 4. Testar
- Faça um pedido de verdade de valor baixo no Pix e veja se cai na sua conta.
- Para testar sem dinheiro, use as credenciais **de teste** no lugar do token de produção.

## Parcelamento sem juros
O site oferece até 3x (campo `parcelasSemJuros`). Para a cliente **não** pagar juros,
ative no Mercado Pago: **Seu negócio > Custos > Parcelamento sem acréscimo** (a taxa fica com a loja).
Se não ativar, o Mercado Pago cobra juros da cliente nas parcelas.

## Como funciona por dentro
- `netlify/functions/mp-checkout.mjs` recebe só os ids e quantidades da sacola.
  Os preços, a Black Friday, o desconto Pix e a entrega são recalculados pelo `produtos.js` publicado.
- Pix: a cliente só vê Pix, com o desconto. Cartão: só cartão, até N parcelas. Boleto fica desligado.
- Cada pedido ganha um código `MIMU-...` (aparece no Mercado Pago como "referência externa" e na mensagem do WhatsApp).
