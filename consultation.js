const consultationForm=document.querySelector('#enquiry-form');
consultationForm?.addEventListener('submit',event=>{
  event.preventDefault();
  const status=document.querySelector('#enquiry-status');
  const data=new FormData(consultationForm);
  const lines=['Hi Paul, I would like to arrange a free 15-minute first conversation.'];
  for(const [field,label] of [['name','Name'],['email','Email'],['business','Business'],['phone','Phone'],['industry','Industry'],['structure','Structure'],['turnover','Turnover'],['service','Service'],['message','What I need help with']]){
    const value=String(data.get(field)||'').trim();
    if(value)lines.push(label+': '+value);
  }
  const url='https://wa.me/61400352058?text='+encodeURIComponent(lines.join('\n'));
  if(status){
    status.hidden=false;
    status.textContent='WhatsApp opens with your details. Please press Send there to complete your request. ';
    const link=document.createElement('a');
    link.href=url;link.target='_blank';link.rel='noopener';
    link.textContent='Open WhatsApp again';
    status.append(link);
    status.focus?.();
  }
  window.open(url,'_blank','noopener');
});
