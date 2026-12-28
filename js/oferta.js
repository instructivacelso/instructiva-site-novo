/* =======================================================================
   OFERTA "TODOS OS CURSOS POR R$ 1.997"
   Onde aparece: capa e barra de baixo da home, popup, faixa laranja no topo
   das outras páginas, aviso ao lado do preço de cada curso e primeira opção
   da janela do WhatsApp.
   >>> MUDAR O PRAZO: troque "fim" (horário de Brasília). <<<
   >>> MUDAR O WHATSAPP: troque "whatsapp" (55 + DDD + número, sem espaço). <<<
   >>> DESLIGAR ANTES: troque ativo: true por ativo: false. <<<
   Suba só este arquivo. Quando o prazo acaba, tudo volta sozinho pro normal.
   ======================================================================= */
var INSTRUCTIVA_OFERTA = {
  ativo: true,
  fim: '2027-01-03T23:59:59-03:00',
  preco: 1997,
  whatsapp: '5544920067470',
  mensagem: 'Olá, Gabriel! Vim pelo site e quero todos os cursos da Instructiva por R$ 1.997.'
};

(function () {
  var O = window.INSTRUCTIVA_OFERTA;
  var FOTO = new URL('../assets/img/team/gabriel.jpg', document.currentScript.src).href;
  var FIM = Date.parse(O.fim);
  if (!O.ativo || !(FIM > Date.now())) { O.ativo = false; return; }
  document.documentElement.classList.add('oferta');
  // data-oferta-wa="" usa a mensagem de cima; data-oferta-wa="outro texto" manda aquele texto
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
    cada('[data-oferta-wa]', function (a) { a.href = O.linkCom(a.getAttribute('data-oferta-wa')); });
    if (t <= 0) { clearInterval(rel); location.reload(); }   // acabou: recarrega já com o site normal
  };

  var ZAP = '<svg width="24" height="24" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.004 3C9.373 3 4 8.373 4 15.004c0 2.647.86 5.096 2.318 7.077L4.6 28.4l6.5-1.677a11.93 11.93 0 0 0 4.9 1.043h.004c6.63 0 12.004-5.373 12.004-12.004C28.008 8.373 22.635 3 16.004 3Zm7.03 17.06c-.297.833-1.47 1.526-2.404 1.727-.639.136-1.473.245-4.28-.92-3.59-1.49-5.9-5.14-6.08-5.38-.176-.24-1.454-1.938-1.454-3.696 0-1.757.918-2.62 1.245-2.98.297-.325.647-.407.863-.407.216 0 .432.002.62.011.216.01.482-.082.754.575.297.72.008 2.06.008 2.06s-.44.505-.19 1.166c.43 1.14 1.87 2.5 2.05 2.68.18.18 1.6 1.62 2.79 2.06.66.244 1.09.207 1.33-.05.24-.257.68-.83.87-1.08.19-.25.38-.207.63-.13.25.08 1.58.76 1.86.93.28.17.46.256.53.396.07.14.07.81-.227 1.643Z"/></svg>';
  function link(classe, msg, miolo) {
    var a = document.createElement('a');
    a.className = classe; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('data-oferta-wa', msg);
    a.innerHTML = miolo;
    return a;
  }
  function reais(n) { return 'R$\u00a0' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.').replace(',00', ''); }

  function montar() {
    var naHome = !!document.getElementById('todos-os-cursos');
    var tit = document.querySelector('.course-infobar h2, .course-hero h1');
    var curso = tit ? tit.textContent.trim() : '';
    var livro = /\/livro-/.test(location.pathname);
    var dequem = curso && !livro ? 'Eu estava vendo o curso "' + curso + '" no site e vi' : 'Vi no site';

    // faixa laranja grudada no topo (menos na home, que já tem a capa)
    var topo = document.querySelector('header');
    if (topo && topo.querySelector('nav') && !naHome && !/promo-/.test(location.pathname)) {
      topo.appendChild(link('of-faixa', 'Olá, Gabriel! ' + dequem + ' a oferta de todos os cursos por R$ 1.997. Como funciona?',
        '<span class="of-faixa-txt"><b>TODOS os cursos por R$ 1.997</b><i>Acaba em <span data-of-curto></span></i></span>' +
        '<span class="of-faixa-btn">' + ZAP + '<span>Falar com o Gabriel</span></span>'));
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
      botao.insertAdjacentElement('afterend', link('of-leve',
        'Olá, Gabriel! Eu estava vendo o curso "' + curso + '" no site e vi que dá pra levar todos por R$ 1.997. Como funciona?',
        '<b>' + frase + '</b><span>Só este: ' + reais(so) + '. Todos juntos: ' + reais(O.preco) + '.</span>' +
        '<em>' + ZAP + 'Falar com o Gabriel</em><small>Acaba em <span data-of-curto></span></small>'));
      // no celular, a bolinha do WhatsApp sai da frente enquanto o aviso está na tela
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
        document.body.classList.toggle('vendo-leve', en[en.length - 1].isIntersecting);
      }).observe(painel.querySelector('.of-leve'));
    }

    // primeira opção da janela do WhatsApp (bolinha verde)
    var passo = document.querySelector('.wa2-step[data-step="motivo"]');
    if (passo) {
      cada('.wa2-step[data-step="motivo"] .is-primary', function (b) { b.classList.remove('is-primary'); });
      var op = link('wa2-option is-primary of-opcao', 'Olá, Gabriel! ' + dequem + ' a oferta de todos os cursos por R$ 1.997. Como funciona?',
        '<span class="wa2-face"><img src="' + FOTO + '" alt="" width="48" height="48"><i></i></span><span class="wa2-txt"><strong>TODOS os cursos por R$\u00a01.997</strong><small>Fale com o Gabriel. Acaba em <span data-of-curto></span></small></span><span class="wa2-arrow" aria-hidden="true">→</span>');
      op.addEventListener('click', function () { var x = document.getElementById('waPopupClose'); if (x) setTimeout(function () { x.click(); }, 300); });
      passo.insertBefore(op, passo.firstChild);
    }
    O.atualizar();
  }
  var rel = setInterval(O.atualizar, 1000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
