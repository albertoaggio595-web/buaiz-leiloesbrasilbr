
const sample = [
  { id: 'a1', title: 'Trator Massey Ferguson', description: 'Trator em ótimo estado', current_price: 85000, image: 'images/prod1.jpg' },
  { id: 'a2', title: 'Caminhão Mercedes-Benz', description: 'Caminhão 2012', current_price: 120000, image: 'images/prod2.jpg' },
  { id: 'a3', title: 'Plaina Agrícola John Deere', description: 'Plaina em excelente estado', current_price: 45000, image: 'images/prod3.jpg' }
];
function formatMoney(n){ return Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2}); }
function renderFeatured(){ const cont = document.getElementById('featured'); cont.innerHTML=''; sample.slice(0,6).forEach(a=>{ const el=document.createElement('div'); el.className='card'; el.innerHTML=`<img src="${a.image}"><h3>${a.title}</h3><p class="price">R$ ${formatMoney(a.current_price)}</p><p>${a.description}</p><div style="margin-top:8px"><a class="btn" href="auction.html?id=${a.id}">Ver leilão</a></div>`; cont.appendChild(el); }); }
window.addEventListener('DOMContentLoaded', renderFeatured);
