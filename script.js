document.addEventListener('DOMContentLoaded',()=>{
  const controls=document.getElementById('controls');
  const last=document.getElementById('last');
  const hist=document.getElementById('hist');
  const addBtn=document.getElementById('addBtn');
  const clearBtn=document.getElementById('clearBtn');
  const custom=document.getElementById('custom');
  let historyHtml='';

  controls.querySelectorAll('button').forEach(b=>b.addEventListener('mousedown',e=>e.preventDefault()));

  controls.addEventListener('click',e=>{
    const btn = e.target.closest('button[data-src]');
    if(!btn) return;
    const src = btn.dataset.src;
    const img = `<img src="${src}" alt="" height="20">`;
    last.innerHTML = img;            
    historyHtml += img;              
    hist.innerHTML = historyHtml;
    btn.blur();
  });

  addBtn.addEventListener('click',()=>{
    const v = custom.value.trim(); if(!v) return;
    historyHtml += `<span>${escapeHtml(v)}</span>`;
    hist.innerHTML = historyHtml;
    custom.value=''; custom.focus();
    addBtn.blur();
  });

  clearBtn.addEventListener('click',()=>{
    last.textContent=''; hist.textContent=''; historyHtml=''; clearBtn.blur();
  });

  function escapeHtml(s){ return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
});