const viewer=document.querySelector('#image-viewer');
const enlarged=viewer.querySelector('img');
let imageTrigger;
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{
  imageTrigger=button;
  enlarged.src=button.dataset.image;
  enlarged.alt=button.querySelector('img').alt;
  viewer.showModal();
}));
document.querySelector('#close-image').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>imageTrigger?.focus());
document.querySelectorAll('details').forEach(details=>details.addEventListener('toggle',()=>{
  if(details.open)details.querySelectorAll('img').forEach(img=>{img.loading='eager'});
}));
document.querySelector('#top-link').addEventListener('click',event=>{
  event.preventDefault();
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});

const disclaimer=document.querySelector('#disclaimer');
const disclaimerTrigger=document.querySelector('#open-disclaimer');
disclaimerTrigger.addEventListener('click',()=>disclaimer.showModal());
document.querySelector('#close-disclaimer').addEventListener('click',()=>disclaimer.close());
disclaimer.addEventListener('click',event=>{
  if(event.target!==disclaimer)return;
  const bounds=disclaimer.getBoundingClientRect();
  if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)disclaimer.close();
});
disclaimer.addEventListener('close',()=>disclaimerTrigger.focus());
