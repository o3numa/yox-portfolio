works.unshift({
 id:'numa-friends',eventType:'live',title:'Numa & Friends',category:'projects',categoryLabel:'Live performance',year:'2026',
 image:'oct25/numa.png',place:'Mana Contemporary Open House · Jersey City, NJ · October 25, 2026',
 description:'I produced Numa & Friends and performed 12 unreleased songs as numa.o3 in a 25-minute set. I designed the stage around a translucent scrim and performed behind it. Each song premiered with its own lyric video, projected behind me and across the scrim in front of me. The show also featured byebem, Stephanie Korley and Tua Lynn.',
 featured:'Live show · 25-minute set',medium:'Music, stage design, projection & 12 lyric videos',now:'Performance film edited by numa.o3 · Individual visualizers'
},{
 id:'black-ecologies',eventType:'installation',title:'Black Ecologies — Evolutionary Soundscapes',category:'newmedia',categoryLabel:'New Media',year:'2026',
 image:'oct25/black-ecologies.png',
 place:'LMCC Arts Center at Governors Island · New York, NY · October 25, 2026',
 description:'For Black Ecologies: Land, Memory, and the More-than-Human, I played music and mapped a projection onto the floor. In A Living Listening Session, Enzo Okumu, Tanika I. Williams, Nnenna Udumah and I brought together words, instruments and recordings to explore how sound carries memory. The video shows me painting the wall as we prepared the space.',
 featured:'A Living Listening Session · LMCC Artist Residency',medium:'Live music, floor projection mapping & installation',now:'Installation footage · Silent'
});
const tracks=['7.7','Sempra','Josi','Jade','Black Balloons & Candles','Mama Luv','Lucid','zaza','Stay','young earth','Puta alt','black angel'];
const parts=[4,5,3,4,4,3,3,4,4,3,5,6];
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
let cancelTrack;
function stopEvent(){
 cancelTrack?.();
 cancelTrack=null;
 if(modal.classList.contains('event-mode')){
  document.getElementById('modal-visual').replaceChildren();
  modal.classList.remove('event-mode');
  modal.scrollTop=0;
 }
}
document.getElementById('work-modal').addEventListener('close',stopEvent);
function showEvent(w,mv){
 modal.classList.add('event-mode');
 modal.scrollTop=0;
 if(w.eventType==='installation'){
  mv.innerHTML='<div class="installation-video-landscape"><video controls playsinline muted preload="none" poster="oct25/governors-island.jpg" aria-label="Painting the wall on Governors Island" src="oct25/governors-island.mp4"></video></div><p>Installation process &nbsp; / &nbsp; 00:25 &nbsp; / &nbsp; Silent</p>';
  return;
 }
 mv.innerHTML='<div class="stage"></div><div class="filmbar"><button type="button">Full performance</button><a href="https://www.youtube.com/watch?v=ujQEE597nQ8" target="_blank" rel="noopener">YouTube ↗</a></div><h4>Lyric videos &nbsp; / &nbsp; numa.o3</h4><div class="songs">'+tracks.map((t,i)=>'<button type="button" aria-pressed="false"><img alt="" src="oct25/'+slug(t)+'.jpg"><span>'+String(i+1).padStart(2,'0')+' &nbsp;'+t+'</span></button>').join('')+'</div>';
 const stage=mv.querySelector('.stage'), buttons=[...mv.querySelectorAll('button')];
 function select(i){
  cancelTrack?.();
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i+1));
  stage.replaceChildren();
  modal.scrollTop=0;
 }
 function film(){
  select(-1);
  stage.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/ujQEE597nQ8?playsinline=1&rel=0" title="Numa and Friends live at Mana Contemporary" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
 }
 buttons[0].onclick=film;
 film();
 buttons.slice(1).forEach((b,i)=>b.onclick=async()=>{
  select(i);
  const control=new AbortController(),video=document.createElement('video'),msg=document.createElement('span');
  let url;
  cancelTrack=()=>{control.abort();video.pause();if(url)URL.revokeObjectURL(url)};
  video.controls=true;video.playsInline=true;video.poster=b.querySelector('img').src;
  video.setAttribute('aria-label',tracks[i]+' by numa.o3');
  stage.append(video,msg);
  msg.setAttribute('role','status');msg.textContent='Loading '+tracks[i]+'…';
  try{
   const chunks=await Promise.all(Array.from({length:parts[i]},async(_,n)=>{
    const res=await fetch('oct25/'+slug(tracks[i])+'.'+String(n).padStart(2,'0'),{signal:control.signal});
    if(!res.ok)throw Error('Media unavailable');
    return res.blob();
   }));
   if(control.signal.aborted)return;
   url=URL.createObjectURL(new Blob(chunks,{type:'video/mp4'}));
   video.src=url;msg.remove();video.play().catch(()=>{});
  }catch(e){if(!control.signal.aborted)msg.textContent='Select this song again to retry.'}
 });
}
