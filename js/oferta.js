/* =======================================================================
   OFERTA "TODOS OS CURSOS POR R$ 1.997"
   Onde aparece: capa e barra de baixo da home, popup, faixa laranja no topo
   das outras páginas, aviso ao lado do preço de cada curso e primeira opção
   da janela do WhatsApp.
   Todo botão de compra vai direto pro pagamento ("checkout"). O WhatsApp é só pra dúvida.
   >>> MUDAR O PRAZO: troque "fim" (horário de Brasília). <<<
   >>> MUDAR O LINK DE PAGAMENTO: troque "checkout". <<<
   >>> MUDAR A PARCELA: troque "parcela" (valor de cada uma no 12x, com ponto: 199.67). 0 = não mostra. <<<
   >>> MUDAR O WHATSAPP DE DÚVIDAS: troque "whatsapp" (55 + DDD + número, sem espaço). <<<
   >>> DESLIGAR ANTES: troque ativo: true por ativo: false. <<<
   Suba só este arquivo. Quando o prazo acaba, tudo volta sozinho pro normal.
   ======================================================================= */
var INSTRUCTIVA_OFERTA = {
  ativo: true,
  fim: '2027-01-03T23:59:59-03:00',
  preco: 1997,
  parcela: 199.67,
  checkout: 'https://pay.hotmart.com/B108026325F?off=wcdx8ndk&sck=SITE',
  whatsapp: '5544920067470',
  mensagem: 'Olá, Gabriel! Vi no site a oferta de todos os cursos por R$ 1.997 e tenho uma dúvida.'
};

(function () {
  var O = window.INSTRUCTIVA_OFERTA;
  var FIM = Date.parse(O.fim);
  if (!O.ativo || !(FIM > Date.now())) { O.ativo = false; return; }
  document.documentElement.classList.add('oferta');
  // data-oferta-comprar abre o pagamento; data-oferta-wa abre o WhatsApp (vazio = mensagem de cima)
  O.linkCom = function (msg) { return 'https://wa.me/' + O.whatsapp + '?text=' + encodeURIComponent(msg || O.mensagem); };
  O.link = O.linkCom();

  function dois(n) { return (n < 10 ? '0' : '') + n; }
  function cada(sel, f) { Array.prototype.forEach.call(document.querySelectorAll(sel), f); }

  // atualiza todos os relógios e botões da página (o popup chama de novo quando abre)
  O.atualizar = function () {
    var t = Math.max(0, FIM - Date.now());
    var v = { d: Math.floor(t / 864e5), h: Math.floor(t / 36e5) % 24, m: Math.floor(t / 6e4) % 60, s: Math.floor(t / 1e3) % 60 };
    cada('[data-of]', function (el) { var u = el.getAttribute('data-of'); el.textContent = u === 'd' ? v.d : dois(v[u]); });
    cada('[data-of-dias]', function (el) { el.textContent = v.d === 1 ? 'dia' : 'dias'; });
    cada('[data-of-curto]', function (el) { el.textContent = (v.d ? v.d + 'd ' : '') + dois(v.h) + ':' + dois(v.m) + ':' + dois(v.s); });
    cada('[data-oferta-comprar]', function (a) { a.href = O.checkout; });
    cada('[data-of-parcela]', function (el) { el.textContent = O.parcela ? ' ou 12x de ' + reais(O.parcela) + ' no cartão' : ''; });
    cada('[data-oferta-wa]', function (a) { a.href = O.linkCom(a.getAttribute('data-oferta-wa')); });
    if (t <= 0) { clearInterval(rel); location.reload(); }   // acabou: recarrega já com o site normal
  };

  var CARRINHO = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9.5" cy="20" r="1.4"/><circle cx="17.5" cy="20" r="1.4"/><path d="M2.5 3.5h2.7l2.6 11.6a1.6 1.6 0 0 0 1.6 1.2h7.9a1.6 1.6 0 0 0 1.6-1.2l1.6-7.3H6.2"/></svg>';
  function comprar(classe, miolo) {
    var a = document.createElement('a');
    a.className = classe; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('data-oferta-comprar', '');
    a.innerHTML = miolo;
    return a;
  }
  function reais(n) { return 'R$\u00a0' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.').replace(',00', ''); }

  function montar() {
    var naHome = !!document.getElementById('todos-os-cursos');
    var tit = document.querySelector('.course-infobar h2, .course-hero h1');
    var curso = tit ? tit.textContent.trim() : '';
    var livro = /\/livro-/.test(location.pathname);

    // faixa laranja grudada no topo (menos na home, que já tem a capa)
    var topo = document.querySelector('header');
    if (topo && topo.querySelector('nav') && !naHome && !/promo-/.test(location.pathname)) {
      topo.appendChild(comprar('of-faixa',
        '<span class="of-faixa-txt"><b>TODOS os cursos por R$ 1.997</b><i>Acaba em <span data-of-curto></span></i></span>' +
        '<span class="of-faixa-btn">' + CARRINHO + '<span>Comprar agora</span></span>'));
      document.documentElement.classList.add('com-faixa');
    }

    // aviso ao lado do preço do curso (livro não entra na oferta, então fica sem)
    var painel = document.querySelector('#comprar .price-panel, #comprar.buy-card');
    var preco = painel && painel.querySelector('.p-alt strong, .price');
    var n = preco && /([\d.]+),(\d{2})/.exec(preco.textContent);
    var botao = painel && painel.querySelector('.btn-cta');
    if (n && botao && !livro) {
      var so = parseFloat(n[1].replace(/\./g, '') + '.' + n[2]), dif = O.preco - so;
      var frase = dif <= 0 ? 'Leve TODOS os cursos e pague ' + reais(-dif) + ' a menos'
        : dif <= 400 ? 'Por mais ' + reais(dif) + ', leve TODOS os cursos'
        : 'Leve TODOS os cursos por ' + reais(O.preco);
      var leve = comprar('of-leve',
        '<b>' + frase + '</b><span>Só este: ' + reais(so) + '. Todos juntos: ' + reais(O.preco) + '.</span>' +
        '<em>' + CARRINHO + 'Comprar todos</em><small>Acaba em <span data-of-curto></span></small>');
      // curso sem link de pagamento próprio: a compra direta (todos) vem primeiro
      if (botao.hasAttribute('data-wa-vendas')) {
        botao.insertAdjacentElement('beforebegin', leve);
        botao.classList.add('of-so-este');
        botao.textContent = 'Quero só este curso';
      } else botao.insertAdjacentElement('afterend', leve);
      // no celular, a bolinha do WhatsApp sai da frente enquanto o aviso está na tela
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
        document.body.classList.toggle('vendo-leve', en[en.length - 1].isIntersecting);
      }).observe(painel.querySelector('.of-leve'));
    }

    // primeira opção da janela do WhatsApp (bolinha verde)
    var passo = document.querySelector('.wa2-step[data-step="motivo"]');
    if (passo) {
      cada('.wa2-step[data-step="motivo"] .is-primary', function (b) { b.classList.remove('is-primary'); });
      var op = comprar('wa2-option is-primary of-opcao',
        '<span class="wa2-ico">' + CARRINHO + '</span><span class="wa2-txt"><strong>TODOS os cursos por R$\u00a01.997</strong><small>Acaba em <span data-of-curto></span></small></span><span class="wa2-arrow" aria-hidden="true">→</span>');
      passo.insertBefore(op, passo.firstChild);
    }
    O.atualizar();
  }
  var rel = setInterval(O.atualizar, 1000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
