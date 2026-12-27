const $=id=>document.getElementById(id);
const ids=['shift','date','A','B','C','D','M','E','F','G','N','RC','RD','RF','RG','MRF'];
const t=new Date();
const today=new Date(t-t.getTimezoneOffset()*60000).toISOString().slice(0,10);
function update(){
  const v=id=>$(id).value.trim();
  const b=v('B'), f=parseFloat(v('F'));
  const oil=isNaN(f)?'':+(f*114/1000).toFixed(3);
  const r=id=>v(id)?`\nRemarks: ${v(id)}`:'';
  const msg=`${v('shift')} Shift (${v('date').split('-').reverse().join('-')})

Grind = ${v('A')} Tons
D/T = ${/^[\d.]+$/.test(b)?b+' hrs':b}

Production
Native Starch Production = ${v('C')} Tons${r('RC')}
Modified Starch Production = ${v('D')} Tons${r('RD')}

MOC Production = ${v('MRF')} tons
Oil Production = ${oil} tons${r('RF')}
Glucose production = ${v('G')} tons${r('RG')}

Slurry Tanker Details
Slurry tanker (Modified) = ${v('M')}
Slurry tanker (Native) = ${v('E')}

Next shift Engineer: \n${v('N')}`;
  $('out').textContent=msg;
  $('wa').href='https://wa.me/?text='+encodeURIComponent(msg);
  try{localStorage.setItem('report',JSON.stringify(Object.fromEntries(ids.map(i=>[i,$(i).value]))))}catch(e){}
}
function reset(){
  [...ids.slice(2,10),...ids.slice(11)].forEach(i=>$(i).value='');
  $('M').value='00';
}
$('date').value=today; reset();
try{const s=JSON.parse(localStorage.getItem('report'));if(s)ids.forEach(i=>{if(s[i]!=null)$(i).value=s[i]})}catch(e){}
document.addEventListener('input',update);
$('clear').onclick=()=>{reset();$('date').value=today;update()};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('out').textContent);$('copy').textContent='Copied'}
  catch(e){getSelection().selectAllChildren($('out'));$('copy').textContent='Text selected, long-press to copy'}
  setTimeout(()=>$('copy').textContent='Copy message',2500);
};
update();
