
function formatMoney(n){ return Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2}); }
function renderList(){ const list = document.getElementById('list'); list.innerHTML=''; sample.forEach(a=>{ const el=document.createElement('div'); el.className='card'; el.innerHTML = `<img src="${a.image}"><h3>${a.title}</h3><p class="price">R$ ${formatMoney(a.current_price)}</p><a class="btn" href="auction.html?id=${a.id}">Ver</a>`; list.appendChild(el); }); }
window.addEventListener('DOMContentLoaded', renderList);
