const $ = id => document.getElementById(id);
const messages = $('messages');
let speakBack = true;
function addMessage(text, who='assistant') {
  const el = document.createElement('div'); el.className = 'msg ' + who; el.textContent = text;
  messages.appendChild(el); messages.scrollTop = messages.scrollHeight;
  if (who === 'assistant' && speakBack && 'speechSynthesis' in window) {
    speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    const british = voices.find(v => /en-GB/i.test(v.lang)); if (british) utterance.voice = british;
    speechSynthesis.speak(utterance);
  }
}
function respond(message) {
  const m = message.toLowerCase();
  if (/^(hi|hello|hey)\b/.test(m)) return 'Hello. J.A.R.V.I.S. web interface is online. How can I help?';
  if (m.includes('your name') || m.includes('who are you')) return 'I am J.A.R.V.I.S., your personal assistant interface.';
  if (m.includes('time') || m.includes('date')) return 'Your device reports: ' + new Date().toLocaleString() + '.';
  if (m.includes('remember') || m.includes('note')) return 'You can save information in the Local Memory panel below. It stays in this browser on this device.';
  if (m.includes('help')) return 'I can demonstrate basic chat, read replies aloud, accept supported speech input, and save notes in this browser. Full AI reasoning and PC control need a secure backend or a separately installed app.';
  return 'I received your message. This GitHub Pages edition is currently a front-end demo, not connected to an AI model. We can connect a secure backend later to enable real AI replies.';
}
$('chatForm').addEventListener('submit', e => { e.preventDefault(); const value=$('message').value.trim(); if(!value)return; $('message').value=''; addMessage(value,'user'); addMessage(respond(value)); });
$('clear').onclick=()=>messages.replaceChildren();
$('voice').onclick=()=>{speakBack=!speakBack;$('voice').textContent='VOICE: '+(speakBack?'ON':'OFF');if(!speakBack&&'speechSynthesis'in window)speechSynthesis.cancel();};
$('speak').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){addMessage('Speech recognition is not supported by this browser. Please type your message.');return;}const rec=new SR();rec.lang='en-GB';rec.onresult=e=>{$('message').value=e.results[0][0].transcript;$('message').focus();};rec.onerror=()=>addMessage('Microphone or speech recognition is unavailable. Typing is still ready.');rec.start();};
function loadNotes(){const notes=JSON.parse(localStorage.getItem('jarvis-notes')||'[]');$('notes').replaceChildren(...notes.map((n,i)=>{const row=document.createElement('div');row.className='note-row';row.textContent=n;const del=document.createElement('button');del.className='ghost';del.textContent='DELETE';del.style.marginLeft='10px';del.onclick=()=>{notes.splice(i,1);localStorage.setItem('jarvis-notes',JSON.stringify(notes));loadNotes();};row.appendChild(del);return row;}));}
$('noteForm').addEventListener('submit',e=>{e.preventDefault();const value=$('note').value.trim();if(!value)return;const notes=JSON.parse(localStorage.getItem('jarvis-notes')||'[]');notes.push(value);localStorage.setItem('jarvis-notes',JSON.stringify(notes));$('note').value='';loadNotes();});
loadNotes();
