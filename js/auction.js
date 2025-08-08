
function getParam(k){ return new URLSearchParams(location.search).get(k); }
function formatMoney(n){ return Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2}); }
function renderDetail(){ const id = getParam('id'); const a = sample.find(x=>x.id===id); const d = document.getElementById('detail'); if(!a){ d.innerHTML='<p>Leilão não encontrado</p>'; return; } d.innerHTML=`<h2>${a.title}</h2><img src="${a.image}" style="width:100%;max-height:360px;object-fit:cover"><p>${a.description}</p><p class="price">R$ ${formatMoney(a.current_price)}</p><p><em>Este é um site estático - lances reais precisam de backend.</em></p>`; }
window.addEventListener('DOMContentLoaded', renderDetail);
