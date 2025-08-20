// Script for Easy Space Planets (separated file)

document.addEventListener('DOMContentLoaded', () => {

  const planets = [
    {name:'Մերկուրի', size:24, colorGradient:'linear-gradient(180deg,#a9a9a9,#6d6d6d)', age:'~4.5 մլրդ տարի', desc:'Մերկուրին Արևի ամենամոտ մոլորակն է։ Ջերմաստիճանը շատ բարձր ցերեկը և շատ ցածր գիշերը։ Առանց գրեթե մթնոլորտի, բազմաթիվ krater-ներով։'},
    {name:'Վեներա', size:30, colorGradient:'linear-gradient(180deg,#ffdfc4,#f08a5d)', age:'~4.5 մլրդ տարի', desc:'Խիտ մթնոլորտ՝ հիմնականում CO₂։ Ջերմաստիճանը ահռելի է և ակտիվ հրաբուխային գործունեություն կա։'},
    {name:'Երկիր', size:32, colorGradient:'linear-gradient(180deg,#6fb3ff,#0f7ad3)', age:'~4.54 մլրդ տարի', desc:'Մեր տունը։ Միակ հայտնի մոլորակն է, որտեղ կա կյանք։ Օվկիանոսներ, լանդշաֆտներ, բարդ էկոհամակարգեր։'},
    {name:'Մարս', size:28, colorGradient:'linear-gradient(180deg,#ff8a66,#b4432b)', age:'~4.5 մլրդ տարի', desc:'Կարմիր մոլորակ՝ երկաթային օքսիդով հարուստ հող։ Ունի հսկայական լեռներ և նախկին ջրառատ շրջաններ։'},
    {name:'Յուպիտեր', size:60, colorGradient:'linear-gradient(180deg,#f5d6b3,#d6a06b)', age:'~4.5 մլրդ տարի', desc:'Ամենամեծ մոլորակ՝ գազային հսկա, մեծ կարմիր բիծ, բազմաթիվ vệղրեր և մթնոլորտային շերտեր։'},
    {name:'Սատուրն', size:56, colorGradient:'linear-gradient(180deg,#efe6cf,#d0b58e)', age:'~4.5 մլրդ տարի', desc:'Գեղեցիկ օղակներ՝ սառույցից և քարից։ Վեղրերի բազմություն՝ հետաքրքիր աստղագիտական ուսումնասիրության համար։'},
    {name:'Ուրան', size:50, colorGradient:'linear-gradient(180deg,#bfeaf5,#8ac6d1)', age:'~4.5 մլրդ տարի', desc:'Պտտվում է գրեթե կողքի վրա, մթնոլորտում առկա մեթանը կապույտ երանգ է տալիս։'},
    {name:'Նեպտուն', size:50, colorGradient:'linear-gradient(180deg,#93d1ff,#2b66ff)', age:'~4.5 մլրդ տարի', desc:'Հեռավոր գազային մոլորակ՝ հայտնի ուժեղ քամիներով և խոր կապույտ գույնով։'},
    {name:'Պլուտո (դվեյֆ)', size:24, colorGradient:'linear-gradient(180deg,#d6c2d6,#9b7aa4)', age:'~4.5 մլրդ տարի', desc:'Դվեյֆ մոլորակ՝ սառցե մակերեսով և յուրահատուկ ուղեգիծերով։'}
  ];

  const system = document.getElementById('system');
  const infoTitle = document.getElementById('info').querySelector('h2');
  const infoText = document.getElementById('infotext');
  const infoMeta = document.getElementById('infometa');
  const sky = document.getElementById('sky');

  // create stars
  for(let i=0;i<80;i++){
    const s = document.createElement('div');
    s.className='star';
    s.style.left=Math.random()*100+'%';
    s.style.top=Math.random()*100+'%';
    s.style.opacity=(0.4+Math.random()*0.8).toString();
    s.style.transform='scale('+ (0.4+Math.random()*1.6)+')';
    sky.appendChild(s);
  }

  // create planets in circular layout
  planets.forEach((p,i)=>{
    const planet = document.createElement('div');
    planet.className='planet';
    planet.dataset.i = i+1;
    planet.title = p.name;
    const size = Math.max(20, p.size);
    planet.style.width = size+'px';
    planet.style.height = size+'px';

    const core = document.createElement('div');
    core.className='core';
    core.style.background = p.colorGradient;

    const label = document.createElement('div');
    label.className='label';
    label.textContent = p.name;

    planet.appendChild(core);
    planet.appendChild(label);
    system.appendChild(planet);

    // long-press / click / hover
    let pressTimer = null;
    const startPress = (ev)=>{ if(ev.cancelable) ev.preventDefault(); pressTimer = setTimeout(()=> showInfo(p), 350); };
    const cancelPress = ()=>{ if(pressTimer){ clearTimeout(pressTimer); pressTimer = null; }};
    planet.addEventListener('pointerdown', startPress);
    planet.addEventListener('pointerup', cancelPress);
    planet.addEventListener('pointercancel', cancelPress);
    planet.addEventListener('pointerleave', cancelPress);
    planet.addEventListener('click', ()=> showInfo(p));
    planet.addEventListener('mouseenter', ()=> showInfo(p));

    // circular layout around sun
    const angle = (i / planets.length) * Math.PI * 2; // 360°
    const radius = 100 + i*40; // distance from sun
    const centerX = system.clientWidth/2;
    const centerY = system.clientHeight/2;
    planet.style.position = 'absolute';
    planet.style.left = `${centerX + radius * Math.cos(angle) - size/2}px`;
    planet.style.top  = `${centerY + radius * Math.sin(angle) - size/2}px`;

    // hover effect
    planet.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease';
    planet.addEventListener('mouseenter', ()=>{planet.style.transform='scale(1.15)'; planet.style.boxShadow='0 6px 18px rgba(0,0,0,0.5)';});
    planet.addEventListener('mouseleave', ()=>{planet.style.transform='scale(1)'; planet.style.boxShadow='none';});
  });

  function showInfo(p){
    infoTitle.textContent = p.name;
    infoText.textContent = p.desc;
    infoMeta.textContent = 'Տարիք: ' + p.age;
  }

  // initial select Earth
  showInfo(planets[2]);

  let idx = 2;
  window.addEventListener('keydown', e=>{
    if(e.key==='ArrowRight'){ idx=(idx+1)%planets.length; showInfo(planets[idx]); }
    if(e.key==='ArrowLeft'){ idx=(idx-1+planets.length)%planets.length; showInfo(planets[idx]); }
  });

});
