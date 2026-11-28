const consultationForm=document.querySelector('#enquiry-form');
consultationForm?.addEventListener('submit',event=>{
  event.preventDefault();
  const status=document.querySelector('#enquiry-status');
  if(status){status.hidden=false;status.textContent='This is a website preview. Your enquiry has not been sent. Please call Paul or use WhatsApp.';status.focus?.();}
});
