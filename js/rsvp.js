/* RSVP: vista de demostración. No almacena ni envía datos todavía. */
(() => {
 const invitation={family:'Familia Invitada',spaces:2};
 const family=document.getElementById('guest-family'),spaces=document.getElementById('guest-spaces'),fields=document.getElementById('guest-fields'),form=document.getElementById('rsvp-form'),message=document.getElementById('form-message');
 if(family)family.textContent=invitation.family;if(spaces)spaces.textContent=invitation.spaces+' lugares';
 if(fields){fields.replaceChildren();for(let n=1;n<=invitation.spaces;n++){const label=document.createElement('label');label.textContent='Nombre del invitado '+n;const input=document.createElement('input');input.type='text';input.name='guest-'+n;input.placeholder='Nombre completo';input.required=n===1;input.autocomplete='name';label.append(input);fields.append(label)}}
 const decline=document.getElementById('rsvp-decline');
 decline?.addEventListener('click',()=>{if(message){message.textContent='Esta es una vista previa. Tu respuesta de no asistencia todavía no se registra; conectaremos el formulario antes de enviar la invitación definitiva.';message.style.display='block';}});
 form?.addEventListener('submit',e=>{e.preventDefault();if(message){message.textContent='Esta es una vista previa. La confirmación todavía no se envía; conectaremos el formulario antes de compartir la invitación definitiva.';message.style.display='block';}});
})();
