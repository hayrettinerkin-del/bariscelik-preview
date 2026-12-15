const button=document.querySelector('[data-copy-review]');
const text=document.querySelector('#review-text');
const status=document.querySelector('[data-review-status]');
button?.addEventListener('click',async()=>{const value=text.value.trim();if(!value){status.textContent='Önce kısa bir not yazın.';return}try{await navigator.clipboard.writeText(value);status.textContent='Not panoya kopyalandı. Proje sahibine tercih ettiğiniz kanaldan iletebilirsiniz.'}catch{ text.select();document.execCommand('copy');status.textContent='Not seçildi; kopyalama için Ctrl/Cmd+C kullanabilirsiniz.'}});
document.querySelectorAll('[data-copy-link]').forEach(link=>link.addEventListener('click',async()=>{const value=new URL(link.dataset.copyLink,location.href).href;try{await navigator.clipboard.writeText(value);link.textContent='Kopyalandı'}catch{window.prompt('Bağlantıyı kopyalayın',value)}}));
