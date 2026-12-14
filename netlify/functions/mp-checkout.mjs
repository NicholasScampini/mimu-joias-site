// Cria o pagamento no Mercado Pago (Checkout Pro) para a sacola da cliente.
// O Access Token fica SÓ na Netlify (variável de ambiente MP_ACCESS_TOKEN),
// nunca no site. Os preços são recalculados aqui a partir do produtos.js
// publicado, então ninguém consegue mudar o valor pelo navegador.
import vm from 'node:vm';

const json = (status, obj) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });
const r2 = v => Math.round(v * 100) / 100;

export default async (req) => {
  const token = process.env.MP_ACCESS_TOKEN;
  // o site pergunta com GET se o pagamento online está pronto antes de oferecer
  if (req.method === 'GET') return json(200, { pronto: !!token });
  if (req.method !== 'POST') return json(405, { erro: 'Use POST' });
  if (!token) return json(500, { erro: 'Pagamento online ainda não configurado (falta MP_ACCESS_TOKEN na Netlify).' });

  let body;
  try { body = await req.json(); } catch { return json(400, { erro: 'Pedido inválido' }); }
  const origin = new URL(req.url).origin;

  // catálogo oficial = o produtos.js que está no ar
  let L, P;
  try {
    const src = await (await fetch(origin + '/produtos.js', { cache: 'no-store' })).text();
    const ctx = { window: {} };
    vm.runInNewContext(src, ctx, { timeout: 1000 });
    L = ctx.window.LOJA; P = ctx.window.PRODUTOS;
  } catch { return json(500, { erro: 'Não foi possível ler o catálogo' }); }

  // mesma regra de promoção do site (Black Friday etc.)
  const agora = new Date();
  const promoOn = !!(L.promoAtiva || (L.promoInicio && L.promoFim && agora >= new Date(L.promoInicio + 'T00:00:00-03:00') && agora <= new Date(L.promoFim + 'T23:59:59-03:00')));
  const preco = p => {
    if (!promoOn) return p.preco;
    const pr = p.promo || (L.promoDesconto ? Math.round(p.preco * (1 - L.promoDesconto / 100) * 10) / 10 : 0);
    return pr && pr < p.preco ? pr : p.preco;
  };

  const pix = body.pag === 'Pix';
  const desc = pix ? (L.descontoPix || 0) / 100 : 0;
  const itens = Array.isArray(body.itens) ? body.itens.slice(0, 30) : [];
  const items = [];
  let sub = 0;
  for (const l of itens) {
    const p = P.find(x => x.id === l.id);
    const qty = Math.floor(Number(l.qty));
    if (!p || !(qty >= 1 && qty <= 20)) return json(400, { erro: 'Item inválido na sacola' });
    const v = preco(p);
    sub += v * qty;
    const foto = (p.fotos && p.fotos[0]) || p.id + '.jpg';
    items.push({
      id: p.codigo || p.id,
      title: p.nome + (l.aro ? ` (aro ${String(l.aro).replace(/\D/g, '').slice(0, 2)})` : ''),
      description: 'Joia em prata 925',
      picture_url: origin + '/img/' + foto,
      quantity: qty,
      currency_id: 'BRL',
      unit_price: r2(v * (1 - desc)),
    });
  }
  if (!items.length) return json(400, { erro: 'Sacola vazia' });

  const retirada = body.entrega === 'retirada';
  const cidade = L.cidadesEntrega.includes(body.cidade) ? body.cidade : L.cidadesEntrega[0];
  const gratis = L.freteGratisAcima > 0 && sub >= L.freteGratisAcima;
  if (!retirada && !gratis && L.freteFixo > 0) {
    items.push({ id: 'entrega', title: 'Entrega em ' + cidade, quantity: 1, currency_id: 'BRL', unit_price: r2(L.freteFixo) });
  }

  const ref = 'MIMU-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  const clip = (v, n) => String(v || '').slice(0, n);
  const pref = {
    items,
    external_reference: ref,
    statement_descriptor: 'MIMUJOIAS',
    payer: { name: clip(body.nome, 80) },
    back_urls: { success: origin + '/?mp=ok', pending: origin + '/?mp=pendente', failure: origin + '/?mp=erro' },
    auto_return: 'approved',
    payment_methods: pix
      // Pix: só Pix (e saldo Mercado Pago), sem cartão, boleto nem Mercado Parcelado
      ? { excluded_payment_types: [{ id: 'credit_card' }, { id: 'debit_card' }, { id: 'prepaid_card' }, { id: 'ticket' }, { id: 'digital_currency' }], excluded_payment_methods: [{ id: 'consumer_credits' }], installments: 1 }
      // Cartão: sem Pix e sem boleto, até N parcelas
      : { excluded_payment_types: [{ id: 'bank_transfer' }, { id: 'ticket' }, { id: 'atm' }], installments: L.parcelasSemJuros || 1 },
    metadata: {
      cliente: clip(body.nome, 80),
      whatsapp: clip(body.tel, 20),
      entrega: retirada ? 'retirada' : cidade,
      consultora: clip(body.consultora, 40),
    },
  };

  const r = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
    body: JSON.stringify(pref),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.init_point) {
    console.error('Mercado Pago recusou a preferência', r.status, JSON.stringify(j).slice(0, 500));
    return json(502, { erro: 'O Mercado Pago não aceitou o pedido agora' });
  }
  return json(200, { url: j.init_point, ref });
};
