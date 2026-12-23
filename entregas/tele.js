// Cartão "ao vivo" do topo: a entrega passa por Chamado → Aceito → A caminho → Entregue.
const ped = document.querySelector('.ped'), hora = document.querySelector('.ped .hora');
const txt = ['Chamado 19:42 · esperando entregador', 'Aceito 19:43 por Everton', 'Saiu 19:51 · a caminho', 'Entregue 20:03 · R$ 12,50 no acerto'];
let e = 0;
const passo = () => { ped.dataset.e = e; hora.textContent = txt[e]; e = (e + 1) % 4; };
passo();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(passo, 2200);
// ?ind=nome: quem indicou vai junto na mensagem do WhatsApp
const ind = new URLSearchParams(location.search).get('ind');
if (ind) document.querySelectorAll('a[href*="wa.me"]').forEach(a => a.href += encodeURIComponent(' (indicação: ' + ind.slice(0, 30) + ')'));
