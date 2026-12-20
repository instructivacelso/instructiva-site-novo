/* =======================================================================
   OFERTA "TODOS OS CURSOS POR R$ 1.997" — capa da home, popup e barra de baixo
   >>> MUDAR O PRAZO: troque "fim" (horário de Brasília). <<<
   >>> MUDAR O WHATSAPP: troque "whatsapp" (55 + DDD + número, sem espaço). <<<
   >>> DESLIGAR ANTES: troque ativo: true por ativo: false. <<<
   Suba só este arquivo. Quando o prazo acaba, a capa, o popup e a barra
   voltam sozinhos pro normal.
   ======================================================================= */
var INSTRUCTIVA_OFERTA = {
  ativo: true,
  fim: '2026-12-23T23:59:59-03:00',
  whatsapp: '5544998500211',
  mensagem: 'Olá, Thiago! Vim pelo site e quero todos os cursos da Instructiva por R$ 1.997.'
};

(function () {
  var O = window.INSTRUCTIVA_OFERTA;
  var FIM = Date.parse(O.fim);
  if (!O.ativo || !(FIM > Date.now())) { O.ativo = false; return; }
  document.documentElement.classList.add('oferta');
  O.link = 'https://wa.me/' + O.whatsapp + '?text=' + encodeURIComponent(O.mensagem);

  function dois(n) { return (n < 10 ? '0' : '') + n; }
  function cada(sel, f) { Array.prototype.forEach.call(document.querySelectorAll(sel), f); }

  // atualiza todos os relógios e botões da página (o popup chama de novo quando abre)
  O.atualizar = function () {
    var t = Math.max(0, FIM - Date.now());
    var v = { d: Math.floor(t / 864e5), h: Math.floor(t / 36e5) % 24, m: Math.floor(t / 6e4) % 60, s: Math.floor(t / 1e3) % 60 };
    cada('[data-of]', function (el) { var u = el.getAttribute('data-of'); el.textContent = u === 'd' ? v.d : dois(v[u]); });
    cada('[data-of-dias]', function (el) { el.textContent = v.d === 1 ? 'dia' : 'dias'; });
    cada('[data-of-curto]', function (el) { el.textContent = (v.d ? v.d + 'd ' : '') + dois(v.h) + ':' + dois(v.m) + ':' + dois(v.s); });
    cada('[data-oferta-wa]', function (a) { a.href = O.link; });
    if (t <= 0) { clearInterval(rel); location.reload(); }   // acabou: recarrega já com o site normal
  };
  var rel = setInterval(O.atualizar, 1000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', O.atualizar);
  else O.atualizar();
})();
