/* Travel notice prototype, recreated 1:1 from the recorded Figma prototype (50s).
   Layout from the Figma file (360 wide), timing and cursor path measured from the video at 10 fps. */
(function(){
const R='assets/tn/r/';
const W=360,H=640,VW=356;
const css=`
.tnp{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#fff;font-family:'Figtree',system-ui,sans-serif;color:#000;-webkit-font-smoothing:antialiased;transform-origin:0 0;user-select:none;pointer-events:none;letter-spacing:0}
.tnp *{box-sizing:border-box}
.tnp .L{position:absolute;inset:0;overflow:hidden;background:#fff;opacity:0;visibility:hidden}
.tnp .L.on{visibility:visible}
.tnp .ab{position:absolute}
.tnp .hd{position:absolute;left:0;top:0;width:360px;background:#cc092f}
.tnp .wv{position:absolute;left:0;width:360px;height:44px;background:url(${R}waves.png) 0 0/360px 44px no-repeat}
.tnp .nb{display:none!important;position:absolute;right:8px;top:7px;gap:8px;align-items:center}
.tnp .nb i{display:block;width:10px;height:10px;background:rgba(255,255,255,.35)}
.tnp .nb i:nth-child(2){border-radius:50%}
.tnp .nb i:nth-child(3){width:12px;clip-path:polygon(0 0,100% 0,50% 100%)}
.tnp .bk{position:absolute;left:20px;top:40px;width:24px;height:24px;background:url(${R}back.png) center/24px no-repeat;filter:brightness(0) invert(1)}
.tnp .ht{position:absolute;left:60px;top:42px;font:500 16px/20px inherit;color:#fff;font-family:inherit}
.tnp .t20{font-weight:600;font-size:20px;line-height:32px}
.tnp .t22{font-weight:600;font-size:22px;line-height:32px}
.tnp .s14{font-weight:600;font-size:14px;line-height:20px;color:#47484c}
.tnp .m14{font-weight:500;font-size:14px;line-height:16px;color:#47484c}
.tnp .b14{font-weight:600;font-size:14px;line-height:20px;color:#000}
.tnp .l16{font-weight:600;font-size:16px;line-height:20px}
.tnp .card{position:absolute;left:24px;width:312px;height:78px;background:#fff;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,.12),0 0 1px rgba(0,0,0,.08)}
.tnp .cimg{position:absolute;left:16px;top:16px;width:72px;height:46px;border-radius:4px;background-size:cover;background-position:center}
.tnp .cn{position:absolute;left:104px;top:20px;font-weight:600;font-size:14px;line-height:20px}
.tnp .cd{position:absolute;left:104px;top:42px;font-weight:500;font-size:12px;line-height:16px;color:#6d6e71;white-space:nowrap}
.tnp .cd b{font-weight:500;color:#47484c}
.tnp .chev{position:absolute;width:16px;height:16px;background:#3b69ff;-webkit-mask:url(${R}chev.png) center/16px no-repeat;mask:url(${R}chev.png) center/16px no-repeat}
.tnp .btn{position:absolute;left:24px;width:312px;height:48px;border-radius:24px;background:#9c9da2;color:#fff;font-weight:700;font-size:14px;line-height:48px;text-align:center;transition:background .15s}
.tnp .btn.en{background:#cc092f}
.tnp .btn.hv{background:#d1314f}
.tnp .btn.ac{background:#99071f}
.tnp .lnk{position:absolute;left:0;width:360px;text-align:center;font-weight:600;font-size:14px;line-height:20px;color:#3b69ff}
.tnp .srch{position:absolute;left:24px;width:312px;height:48px;background:#f4f5fa;border-bottom:1.5px solid #8a8b90;border-radius:4px 4px 0 0}
.tnp .srch span{position:absolute;left:12px;top:14px;font-weight:500;font-size:16px;line-height:20px;color:#262626}
.tnp .srch i{position:absolute;right:46px;top:8px;width:1px;height:32px;background:#d5d6da}
.tnp .srch svg{position:absolute;right:13px;top:13px}
.tnp .car{position:absolute;left:0;height:121px;width:2000px}
.tnp .cc{position:absolute;top:0;width:150px;height:121px;border-radius:16px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.1),0 0 1px rgba(0,0,0,.08)}
.tnp .cc .mp{position:absolute;left:16px;top:16px;width:118px;height:65px;background-size:118px 65px}
.tnp .cc .lb{position:absolute;left:0;right:0;top:89px;text-align:center;font-weight:600;font-size:12px;line-height:16px;white-space:nowrap}
.tnp .cc .sb{position:absolute;inset:0;border-radius:16px;border:1.5px solid #3b69ff;opacity:0;transition:opacity .15s}
.tnp .cc.sel .sb{opacity:1}
.tnp .lst{position:absolute;left:24px;width:312px}
.tnp .row{position:relative;height:56px;border-bottom:1px solid #e3e3e8;transition:background .12s}
.tnp .row.h{background:#f2f2f4}
.tnp .row .fl{position:absolute;left:8px;top:16px;width:24px;height:24px;background-size:24px}
.tnp .row .rl{position:absolute;left:40px;top:18px;font-weight:600;font-size:16px;line-height:20px}
.tnp .cb{position:absolute;right:8px;top:16px;width:24px;height:24px}
.tnp .cb:before{content:'';position:absolute;left:4px;top:4px;width:16px;height:16px;border:1.6px solid #3b69ff;border-radius:2px;background:#fff;transition:background .12s}
.tnp .cb.on:before{background:#3b69ff}
.tnp .cb svg{position:absolute;left:4px;top:4px;transform:scale(.9);opacity:0;transition:opacity .12s}
.tnp .cb.on svg{opacity:1}
.tnp .fld{position:absolute;left:24px;top:204px;width:312px;height:50px;background:#f4f5fa;border-bottom:1.5px solid #8a8b90;border-radius:4px 4px 0 0}
.tnp .fld .ph{position:absolute;left:12px;top:15px;font-weight:500;font-size:16px;line-height:20px;color:#262626}
.tnp .fld .lb{position:absolute;left:12px;top:4px;font-weight:600;font-size:12px;line-height:16px;color:#47484c}
.tnp .fld .vl{position:absolute;left:12px;top:24px;font-weight:500;font-size:16px;line-height:20px;color:#000}
.tnp .fld .ic{position:absolute;right:14px;top:15px;width:20px;height:20px;background:#3b69ff;-webkit-mask:url(${R}calicon.png) center/20px no-repeat;mask:url(${R}calicon.png) center/20px no-repeat}
.tnp .fld.pr{background:#e9ebf3}
.tnp .sheet{position:absolute;left:0;width:360px;background:#fff}
.tnp .cal .dw,.tnp .cal .dy{position:absolute;width:32px;height:32px;margin-left:-16px;text-align:center;font-weight:600;font-size:14px;line-height:32px;color:#262626;border-radius:50%;transition:background .12s}
.tnp .cal .dy.h{background:#e4e5ea}
.tnp .cal .dy.e{background:#3b69ff!important;color:#fff}
.tnp .cal .dy.td{box-shadow:inset 0 0 0 1.5px #3b69ff}
.tnp .cal .dy.g{color:#bdbec2}
.tnp .cal .band{position:absolute;height:32px;background:#e8edff}
.tnp .cal .pill{position:absolute;left:237px;width:103px;height:32px;border-radius:16px;background:#cc092f;color:#fff;font-weight:700;font-size:14px;line-height:32px;text-align:center}
.tnp .cal .pill.hv{background:#d1314f}
.tnp .dc{position:absolute;left:20px;top:138px;width:316px;height:370px;background:#fff;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,.12),0 0 1px rgba(0,0,0,.1)}
.tnp .fid{position:absolute;inset:0;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);background:rgba(60,60,60,.3);opacity:0}
.tnp .grad{position:absolute;inset:0;background:linear-gradient(180deg,#cc092f 0%,#cb0a30 45%,#c40d42 62%,#b0126f 100%)}
.tnp .ins{position:absolute;left:24px;top:350px;width:312px;height:126px;background:#fff;border-radius:16px;overflow:hidden}
.tnp .ins .lp{position:absolute;left:0;top:0;bottom:0;width:72px;background:#e8eefc}
.tnp .bl{position:absolute;left:0;top:489px;width:360px;height:200px;background:#fff;border-radius:16px 16px 0 0}
.tnp .bl .it{position:absolute;left:24px;width:312px;height:48px;border-bottom:1px solid #e3e3e8}
.tnp .bl .it .ii{position:absolute;left:0;top:12px;width:24px;height:24px;background-size:24px}
.tnp .bl .it .tx{position:absolute;left:32px;top:14px;font-weight:600;font-size:16px;line-height:20px}
.tnp .bl .it .chev{right:0;top:12px;width:24px;height:24px;-webkit-mask-size:24px;mask-size:24px}
.tnp .dim{position:absolute;inset:0;background:rgba(0,0,0,.3);opacity:0}
.tnp .rs{position:absolute;left:0;width:360px;height:700px;background:#fff;border-radius:16px 16px 0 0}
.tnp .st{position:absolute;width:28px;height:28px;margin-left:-14px}
.tnp .st path{fill:#fff;stroke:#6d6e71;stroke-width:1.6;transition:fill .15s}
.tnp .st.h path{fill:#fcd77a;stroke:#e0a400}
.tnp .st.on path{fill:#fbb315;stroke:#e09a00}
.tnp .st svg{transition:transform .2s}.tnp .st.on svg{transform:scale(1.18)}
.tnp .ta{position:absolute;left:24px;width:312px;height:96px;background:#f4f5fa;border-bottom:1.5px solid #8a8b90;border-radius:4px 4px 0 0}
.tnp .ta span{position:absolute;left:12px;top:15px;font-weight:500;font-size:16px;line-height:20px;color:#262626}
.tnp .fx{transition:opacity .25s}
.tnp .cur{position:absolute;left:0;top:0;width:0;height:0;z-index:50}
.tnp .cur svg{position:absolute;left:-1px;top:-1px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35))}
.tnp .cur .hand{left:-6px;top:-1px;display:none}
.tnp .cur.hd .hand{display:block}.tnp .cur.hd .arw{display:none}
.tnp .ring{position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:50%;border:2px solid #111;opacity:0;transform:scale(.6);transition:opacity .12s,transform .18s}
.tnp .ring.on{opacity:1;transform:scale(1)}
`;
function addCss(){ if(document.getElementById('tnp-css')) return; const s=document.createElement('style'); s.id='tnp-css'; s.textContent=css; document.head.appendChild(s); }

const chk='<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8.3l3.2 3.1L13 4.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const searchI='<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="9.5" cy="9.5" r="7" fill="none" stroke="#262626" stroke-width="1.8"/><path d="M14.6 14.6L20 20" stroke="#262626" stroke-width="1.8" stroke-linecap="round"/></svg>';
const downI=(c,w=18)=>`<svg width="${w}" height="${w}" viewBox="0 0 18 18"><path d="M3.5 6.5L9 12l5.5-5.5" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const starP='<svg class="sv" width="28" height="28" viewBox="0 0 28 28"><path d="M14 2.6l3.4 7.1 7.8 1-5.7 5.4 1.4 7.7L14 20.1l-6.9 3.7 1.4-7.7-5.7-5.4 7.8-1z" stroke-linejoin="round"/></svg>';
const arrow='<svg class="arw" width="14" height="21" viewBox="0 0 14 21"><path d="M1 1v16.2l4-3.9 2.6 6.1 2.6-1.1-2.6-6h5.6z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const hand='<svg class="hand" width="18" height="22" viewBox="0 0 18 22"><path d="M6.2 1.6c-.9 0-1.6.7-1.6 1.6v8.6l-1.3-1.3c-.7-.7-1.8-.7-2.4 0-.6.6-.6 1.6 0 2.3l4.2 5.3c1 1.5 2.5 2.4 4.3 2.4h1.8c2.8 0 5-2.2 5-5v-4.8c0-.9-.7-1.6-1.6-1.6-.4 0-.8.2-1.1.4 0-.9-.7-1.5-1.6-1.5-.5 0-.9.2-1.2.5-.2-.7-.8-1.2-1.6-1.2-.4 0-.7.1-1 .3V3.2c0-.9-.7-1.6-1.6-1.6z" fill="#fff" stroke="#000" stroke-width="1.1"/></svg>';

function hdr(h,title,wavesTop){ return `<div class="hd" style="height:${wavesTop}px"></div><div class="wv" style="top:${wavesTop}px"></div><div class="nb"><i></i><i></i><i></i></div><div class="bk"></div><div class="ht">${title}</div>`; }
function card(top,img,name,last,cls=''){ return `<div class="card ${cls}" data-c style="top:${top}px"><div class="cimg" style="background-image:url(${R}${img})"></div><div class="cn">${name}</div><div class="cd">**** **** **** <b>${last}</b></div><div class="chev" style="right:16px;top:31px"></div></div>`; }
function row(flag,label){ return `<div class="row" data-h data-c><div class="fl" style="background-image:url(${R}flag-${flag}.png)"></div><div class="rl">${label}</div><div class="cb">${chk}</div></div>`; }

const CONT=[['eu','Europa'],['na','América do Norte'],['sa','América do Sul'],['ca','América Central'],['as','Ásia'],['af','África'],['oc','Oceania']];

function build(){
  const el=document.createElement('div'); el.className='tnp';
  // where page layout (page coords, scrolls as one)
  const wy={sel:79,title:173,sub:213,search:292,car:372,list:518};
  const btnEU=wy.list+6*56+32, btnNA=wy.list+3*56+32;
  // calendar
  const colX=[48,93,138,182,227,271,316];
  let days='';
  const aug=[[null,null,null,null,1,2,3],[4,5,6,7,8,9,10],[11,12,13,14,15,16,17],[18,19,20,21,22,23,24],[25,26,27,28,29,30,31]];
  const wd=['D','S','T','Q','Q','S','S'];
  let calTop=0; // relative to sheet top (38)
  wd.forEach((d,i)=>days+=`<div class="dw" style="left:${colX[i]}px;top:${151}px">${d}</div>`);
  aug.forEach((r,ri)=>r.forEach((d,ci)=>{ if(d==null) return; const cls=['dy']; if(d===5||d===16) cls.push('e'); if(d===2) cls.push('td'); if(ri===3) cls.push('g');
    days+=`<div class="${cls.join(' ')}" data-h data-c style="left:${colX[ci]}px;top:${191+ri*40}px">${d}</div>`; }));
  const band=`<div class="band" style="left:${colX[1]}px;width:${338-colX[1]}px;top:231px;border-radius:16px 0 0 16px"></div><div class="band" style="left:22px;width:${colX[5]-22}px;top:271px;border-radius:0 16px 16px 0"></div>`;
  el.innerHTML=`
  <div class="L" data-s="home"><img src="${R}home.jpg" style="width:360px;height:800px;display:block"></div>
  <div class="L" data-s="sub"><div class="subimg ab" style="left:0;top:0;width:360px;height:900px;will-change:transform"><img src="${R}sub.jpg" style="width:360px;height:800px;display:block"><div class="ab" style="left:24px;top:788px;font-weight:500;font-size:17px;line-height:22px;color:#000">Mais serviços</div></div></div>
  <div class="L" data-s="sel">${hdr(176,'Aviso de viagem',132)}
    <div class="ab t20" style="left:24px;top:96px;color:#fff">Selecione um cartão</div>
    ${card(144,'card-like.png','Fernando Silva','0884')}${card(238,'card-like.png','Fernando S Silva','0884')}${card(332,'card-plat.png','Fernando Silva','0098')}
  </div>
  <div class="L" data-s="where"><div class="pg ab" style="left:0;top:0;width:360px;height:1100px;will-change:transform">
    ${hdr(124,'Aviso de viagem',80)}
    <div class="card" style="top:${wy.sel}px;height:72px"><div class="cimg" style="top:17px;width:56px;height:36px;background-image:url(${R}card-like.png)"></div><div class="cn" style="left:84px;top:16px">Nome da pessoa</div><div class="cd" style="left:84px;top:37px">**** **** **** <b>0000</b></div><div class="ab" style="right:14px;top:24px">${downI('#3b69ff',22)}</div></div>
    <div class="ab t22" style="left:24px;top:${wy.title}px">Pra onde você vai viajar?</div>
    <div class="ab s14" style="left:24px;top:${wy.sub}px;width:312px">Primeiro, selecione o continente. Depois,<br>informe o país de destino.</div>
    <div class="srch" style="top:${wy.search+3}px"><span>Procurar país</span><i></i>${searchI}</div>
    <div class="car" style="top:${wy.car}px">${CONT.map((c,i)=>`<div class="cc" data-k="${c[0]}" data-c style="left:${i*166}px"><div class="mp" style="background-image:url(${R}map-${c[0]}.png)"></div><div class="lb">${c[1]}</div><div class="sb"></div></div>`).join('')}</div>
    <div class="lst fx" data-l="eu" style="top:${wy.list}px">${row('de','Alemanha')}${row('es','Espanha')}${row('fr','França')}${row('it','Itália')}${row('uk','Reino Unido')}${row('outros','Outros')}
      <div class="btn" style="left:0;top:${6*56+42}px">Continuar</div><div class="lnk" style="left:-24px;top:${6*56+42+62}px">Voltar</div></div>
    <div class="lst fx" data-l="na" style="top:${wy.list}px;opacity:0">${row('us','Estados Unidos')}${row('mx','México')}${row('ca','Canadá')}
      <div class="btn bna" data-c style="left:0;top:${3*56+42}px">Continuar</div><div class="lnk" style="left:-24px;top:${3*56+42+62}px">Voltar</div></div>
  </div></div>
  <div class="L" data-s="when">${hdr(124,'Aviso de viagem',80)}
    <div class="ab t22" style="left:24px;top:148px">E quando você viaja?</div>
    <div class="fld" data-c><div class="ph">Selecionar datas</div><div class="lb" style="opacity:0">Selecionar datas</div><div class="vl" style="opacity:0">05/08/2025 - 16/08/2025</div><div class="ic"></div></div>
    <div class="btn bw" data-c style="top:540px">Continuar</div><div class="lnk" style="top:608px">Voltar</div>
    <div class="sheet cal" style="top:38px;height:562px;opacity:0">
      <div class="ab t20" style="left:24px;top:20px">Selecione as datas</div>
      <svg class="ab" style="left:312px;top:20px" width="28" height="28" viewBox="0 0 28 28"><path d="M5 5l18 18M23 5L5 23" stroke="#3b69ff" stroke-width="2.2" stroke-linecap="round"/></svg>
      <div class="ab" style="left:24px;top:62px;width:300px;font-weight:600;font-size:14px;line-height:20px;color:#3b69ff"><span class="ab" style="left:0;top:0;white-space:nowrap">2025 ${downI('#3b69ff',16).replace('<svg','<svg style="vertical-align:-3px;margin-left:2px"')}</span><span class="ab" style="left:69px;top:0;white-space:nowrap">Agosto ${downI('#3b69ff',16).replace('<svg','<svg style="vertical-align:-3px;margin-left:2px"')}</span></div>
      <div class="ab" style="left:0;top:0;width:360px;height:412px;overflow:hidden">
        <div class="ab l16" style="left:24px;top:119px;color:#262626">Agosto</div>
        ${band}${days}
        <div class="ab l16" style="left:24px;top:404px;color:#262626">Setembro</div>
      </div>
      <div class="ab" style="left:0;top:412px;width:360px;height:1px;background:#ececf0"></div>
      <div class="ab" style="left:24px;top:433px;font-weight:500;font-size:16px;line-height:20px;color:#47484c">Período selecionado</div>
      <div class="ab" style="left:24px;top:462px;font-weight:600;font-size:16px;line-height:20px;color:#47484c">De 05/08/2025 a 16/08/2025</div>
      <div class="ab" style="left:169px;top:512px;font-weight:600;font-size:14px;line-height:20px;color:#3b69ff">Limpar</div>
      <div class="pill" data-c style="top:506px">Confirmar</div>
      <div class="ab" style="left:0;top:561px;width:360px;height:1px;background:#ececf0"></div>
    </div>
  </div>
  <div class="L" data-s="conf">${hdr(176,'Aviso de viagem',132)}
    <div class="ab t20" style="left:20px;top:90px;color:#fff">Agora, é só confirmar</div>
    <div class="dc">
      <svg class="ab" style="left:24px;top:24px" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#cc092f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M8 3.5h16c1 0 1.5.5 1.5 1.5v17l-6 6H8c-1 0-1.5-.5-1.5-1.5V5c0-1 .5-1.5 1.5-1.5z"/><path d="M19.5 28v-4.5c0-1 .5-1.5 1.5-1.5h4.5"/><path d="M11 10h10M11 14h10M11 18h7"/></svg>
      <div class="ab l16" style="left:72px;top:30px">Dados da viagem</div>
      <div class="ab m14" style="left:24px;top:76px">Bradesco Neo Visa</div><div class="ab b14" style="left:24px;top:98px">**** **** **** 0884</div>
      <div class="ab m14" style="left:24px;top:136px">Continente</div><div class="ab b14" style="left:24px;top:158px">América do Norte</div>
      <div class="ab m14" style="left:24px;top:196px">País</div><div class="ab b14" style="left:24px;top:218px">Estados Unidos</div>
      <div class="ab m14" style="left:24px;top:256px">Periodo da viagem</div><div class="ab b14" style="left:24px;top:278px">De 05/08/2025 a 15/08/2025</div>
      <div class="ab" style="left:0;top:313px;width:316px;height:1px;background:#e6e6ea"></div>
      <div class="ab" data-c style="left:24px;top:328px;font-weight:600;font-size:14px;line-height:20px;color:#3b69ff">Alterar</div>
    </div>
    <div class="btn en bc" data-c style="left:20px;width:316px;top:534px">Confirmar</div><div class="lnk" style="top:602px">Voltar</div>
    <div class="fid"><svg class="ab" style="left:132px;top:272px" width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#2f6bff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 30V18C6 11 11 6 18 6h12M70 6h12c7 0 12 5 12 12v12M94 70v12c0 7-5 12-12 12H70M30 94H18c-7 0-12-5-12-12V70"/><path d="M32 36v8M68 36v8M50 36v20c0 3-2 5-5 5h-2"/><path d="M34 70c9 8 23 8 32 0"/></svg></div>
  </div>
  <div class="L" data-s="succ"><div class="grad"></div>
    <div class="nb"><i></i><i></i><i></i></div>
    <svg class="ab" style="left:20px;top:42px" width="16" height="16" viewBox="0 0 16 16"><path d="M10.5 2.5L5 8l5.5 5.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="ab" style="left:52px;top:40px;font-weight:600;font-size:16px;line-height:20px;color:#fff">Aviso de viagem</div>
    <img class="ab" src="${R}plane-red.jpg" style="left:73px;top:112px;width:214px;height:192px">
    <div class="ab l16" style="left:0;width:360px;text-align:center;top:315px;color:#fff">Aviso de viagem concluído</div>
    <div class="ins"><div class="lp"><svg class="ab" style="left:20px;top:44px" width="32" height="36" viewBox="0 0 32 36" fill="none" stroke="#3550b5" stroke-width="1.6" stroke-linejoin="round"><path d="M16 2.5c4.5 3 9 4 13 4v10c0 8.5-5.6 14.4-13 17-7.4-2.6-13-8.5-13-17v-10c4 0 8.5-1 13-4z"/><rect x="10" y="14" width="12" height="9" rx="1.5"/><path d="M13.5 14v-2.2h5V14"/></svg></div>
      <div class="ab b14" style="left:88px;top:14px;width:150px;line-height:18px">Contrate o Seguro Viagem Bradesco</div>
      <div class="ab m14" style="left:88px;top:56px;width:176px">E tenha apoio médico em emergências, entre outros benefícios.</div>
      <div class="chev" style="left:280px;top:55px"></div></div>
    <div class="bl">
      <div class="it" style="top:20px"><div class="ii" style="background-image:url(${R}travel.png)"></div><div class="tx">Criar novo aviso de viagem</div><div class="chev"></div></div>
      <div class="it" style="top:68px"><div class="ii" style="background-image:url(${R}work.png)"></div><div class="tx">Ver avisos de viagem</div><div class="chev"></div></div>
      <div class="it" style="top:116px;border:0"><div class="ii" style="background-image:url(${R}home.png)"></div><div class="tx">Voltar ao início</div><div class="chev"></div></div>
    </div>
    <div class="dim"></div>
    <div class="rs rate" style="transform:translateY(700px)">
      <div class="ab t22 rtt" style="left:24px;top:41px;width:320px"><span class="rA">Conta</span><span class="rB" style="display:none">Conte</span> pra gente o que achou dessa experiência</div>
      <div class="ab m14" style="left:24px;top:121px;width:292px;line-height:17px">Sua opinião nos ajuda a entregar serviços do jeito que você precisa.</div>
      ${[0,1,2,3,4].map(i=>`<div class="st" data-h data-c style="left:${84+i*48.5}px;top:192px">${starP}</div>`).join('')}
      <div class="ab ms" style="left:0;width:360px;text-align:center;top:236px;font-weight:600;font-size:14px;line-height:20px;color:#262626;opacity:0">Muito Satisfeito</div>
      <div class="ab rlow" style="left:0;top:0;width:360px;height:600px;will-change:transform">
        <div class="ta" style="top:251px"><span>Deixe seu comentário</span></div>
        <div class="ab op" style="left:24px;top:353px;font-weight:500;font-size:11px;line-height:14px;color:#6d6e71">Opcional</div>
        <div class="ab" style="right:24px;top:353px;font-weight:500;font-size:11px;line-height:14px;color:#6d6e71">16/40</div>
        <div class="btn br" data-c style="top:394px">Enviar avaliação</div>
        <div class="lnk" style="top:460px">Agora não</div>
      </div>
    </div>
    <div class="rs sent" style="transform:translateY(700px)">
      <svg class="ab" style="left:100px;top:46px" width="166" height="156" viewBox="0 0 166 156"><path d="M20 70C14 32 52 6 92 10c38 3 66 28 64 66-2 40-40 70-82 68-36-2-50-34-54-74z" fill="#ececf6"/><path d="M118 22c22 10 34 34 26 60" fill="none" stroke="#d9d9e6" stroke-width="1.5"/><g transform="rotate(-18 62 86)"><rect x="34" y="40" width="56" height="96" rx="9" fill="#1d1d1f"/><rect x="39" y="46" width="46" height="84" rx="5" fill="#e9eaee"/><circle cx="62" cy="88" r="14" fill="#16b34a"/><path d="M55.5 88.5l4.6 4.4 8-8.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g fill="#fbc02d" stroke="#c98a00" stroke-width="1.2" stroke-linejoin="round"><path d="M110 20l5 10.5 11.4 1.4-8.4 7.8 2.2 11.3L110 45.4 99.8 51l2.2-11.3-8.4-7.8 11.4-1.4z"/><path d="M134 46l3 6.3 6.9.9-5 4.7 1.3 6.8-6.2-3.4-6.2 3.4 1.3-6.8-5-4.7 6.9-.9z"/><path d="M120 70l2.4 5 5.4.7-4 3.7 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.7 5.4-.7z"/><path d="M140 82l2 4.1 4.5.6-3.3 3.1.9 4.4-4.1-2.2-4 2.2.8-4.4-3.3-3.1 4.5-.6z"/><path d="M112 100l1.6 3.3 3.6.5-2.6 2.4.6 3.6-3.2-1.8-3.3 1.8.7-3.6-2.6-2.4 3.6-.5z"/></g></svg>
      <div class="ab t20" style="left:0;width:360px;text-align:center;top:239px">Avaliação enviada</div>
      <div class="ab m14" style="left:30px;width:300px;text-align:center;top:279px;line-height:17px">Agradecemos por dedicar esse tempo pra compartilhar sua opinião com a gente.</div>
      <div class="btn en bf" data-c style="top:346px">Fechar</div>
    </div>
  </div>
  <div class="cur">${arrow}${hand}<div class="ring"></div></div>`;
  return el;
}

/* ---------- timeline (seconds of the original 50s recording) ---------- */
const SCR=[[0,'home',0],[3.1,'sub',0],[7.6,'sel',0],[11.2,'where',0],[25.5,'when',.25],[33.9,'conf',.25],[38.6,'succ',.25]];
const K=360/356; // video px -> logical px (x only; the recording is 1:1 vertically)
const CUR=[[0,305,481],[0.85,305,481],[1.1,318,436],[1.6,316,430],[2.4,312,412],[3.0,307,399],[3.5,303,433],[3.7,302,470],[3.9,290,449],[4.0,250,409],[4.1,240,382],[5.0,244,381],[5.8,244,392],[6.0,235,402],[6.1,166,478],[6.5,122,493],[8.3,123,493],[8.9,123,500],[9.1,124,464],[9.3,128,415],[9.4,156,318],[9.5,172,249],[9.6,177,220],[10.2,182,198],[11.6,183,202],[11.7,251,269],[11.9,308,312],[12.3,290,292],[12.6,286,254],[12.8,284,249],[13.1,282,250],[13.6,235,264],[13.9,236,300],[14.3,236,292],[14.6,229,253],[14.7,226,224],[15.3,245,193],[15.5,244,192],[15.9,172,238],[16.6,170,240],[17.0,147,160],[17.2,38,162],[17.6,30,158],[17.9,34,160],[18.0,92,235],[18.1,141,377],[18.2,144,428],[18.3,144,436],[18.6,146,401],[18.7,148,259],[18.8,147,238],[19.2,300,270],[19.4,226,340],[19.5,210,355],[19.9,206,346],[20.0,264,355],[20.1,306,366],[20.3,312,346],[21.1,322,396],[21.3,322,406],[21.4,313,421],[21.5,269,423],[21.6,264,422],[21.9,244,430],[22.0,226,439],[22.1,186,482],[22.25,176,535],[25.9,175,543],[26.0,187,446],[26.1,201,382],[26.2,205,347],[26.3,205,315],[26.4,204,269],[26.6,204,225],[27.1,204,214],[27.5,200,227],[27.7,196,222],[27.8,194,221],[27.9,188,254],[28.5,200,255],[28.6,210,288],[28.8,216,300],[29.0,230,380],[29.1,272,487],[29.2,277,533],[29.3,278,544],[29.4,279,565],[31.7,274,564],[31.9,274,572],[32.5,261,554],[33.6,255,554],[34.3,252,561],[34.4,252,555],[34.7,254,336],[34.8,249,304],[34.9,248,303],[35.1,200,371],[35.2,155,410],[35.3,110,451],[35.5,84,474],[36.7,84,474],[36.9,127,564],[37.1,136,577],[38.0,139,563],[40.5,139,563],[40.6,348,383],[40.7,264,329],[40.9,225,318],[41.1,297,304],[41.3,284,328],[43.2,244,391],[43.3,202,460],[43.4,188,496],[43.6,171,544],[44.4,172,538],[44.5,175,521],[44.6,175,528],[45.4,245,362],[45.5,267,347],[46.0,261,334],[46.1,306,294],[48.7,308,298],[49.4,300,330],[49.5,292,390],[50,292,390]];
const TAPS=[[2.95,.35],[6.5,.6],[10.95,.35],[15.45,.35],[18.9,.35],[20.45,.35],[22.3,3.05],[26.95,.3],[29.4,1.85],[33.75,.35],[37.15,.35],[42.65,.35],[43.5,.45],[44.7,.35]];
// where: page scroll, carousel offset
const WS=[[11.2,0],[12.85,0],[13.05,138],[14.32,138],[14.5,349],[14.75,349],[14.9,297],[15.1,289],[15.6,303],[17.62,303],[17.75,0],[18.33,0],[18.45,206],[20.93,206],[21.05,0],[21.62,0],[21.75,188]];
const WC=[[11.2,24],[15.45,24],[15.6,10],[15.8,-72],[16.0,-113],[16.3,-172],[16.5,-193],[16.75,-210],[17.62,-212],[17.75,-292],[18.92,-290],[19.15,-94]];
const SUBS=[[3.1,0],[4.25,0],[4.75,184]];
const CALO=[[27.12,0],[27.45,1],[31.22,1],[31.3,0]];
const RATE=[[39.75,700],[40.05,115],[42.75,115],[42.85,86],[43.98,86],[44.3,207],[45.08,207],[45.35,700]];
const RATO=[[43.98,1],[44.3,0]];
const SENT=[[43.98,86],[44.3,207],[45.08,207],[45.35,700]];
const SENO=[[43.98,0],[44.3,1]];
const DIM=[[39.75,0],[40.05,1],[45.08,1],[45.35,0]];
const FID=[[37.65,0],[37.75,1],[38.6,1]];

function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;}
function num(tr,t,lin){ if(t<=tr[0][0]) return tr[0].slice(1); for(let i=1;i<tr.length;i++){ if(t<=tr[i][0]){ const a=tr[i-1],b=tr[i]; let p=(t-a[0])/(b[0]-a[0]||1); p=lin?p:ease(p); return a.slice(1).map((v,j)=>v+(b[j+1]-v)*p);} } return tr[tr.length-1].slice(1); }
const n1=(tr,t,lin)=>num(tr,t,lin)[0];

function Player(host,opts){
  this.o=Object.assign({from:0,to:50,speed:1,loop:true},opts||{});
  this.host=host; this.el=build(); const sr=host.shadowRoot||host.attachShadow({mode:'open'}); const st=document.createElement('style'); st.textContent=':host{display:block;position:relative;overflow:hidden}'+css; sr.append(st,this.el);
  const q=s=>this.el.querySelector(s), qa=s=>[...this.el.querySelectorAll(s)];
  this.L={}; qa('.L').forEach(l=>this.L[l.dataset.s]=l);
  this.r={sub:q('.subimg'),pg:q('.pg'),car:q('.car'),cards:qa('.cc'),eu:q('[data-l=eu]'),na:q('[data-l=na]'),us:q('[data-l=na] .row .cb'),bna:q('.bna'),
    fld:q('.fld'),ph:q('.fld .ph'),flb:q('.fld .lb'),fvl:q('.fld .vl'),bw:q('.bw'),cal:q('.cal'),pill:q('.cal .pill'),bc:q('.bc'),fid:q('.fid'),
    dim:q('.dim'),rate:q('.rate'),sent:q('.sent'),stars:qa('.st'),ms:q('.ms'),rlow:q('.rlow'),op:q('.op'),br:q('.br'),bf:q('.bf'),rA:q('.rA'),rB:q('.rB'),
    cur:q('.cur'),ring:q('.ring')};
  this.rateKids=[...this.r.rate.children]; this.r.sent.style.background='transparent'; this.hov=qa('[data-h]'); if(this.o.cursor===false) this.r.cur.style.display='none'; this.clk=qa('[data-c]');
  this.t=this.o.from; this.last=null; this.running=false;
  this.fit(); this.ro=new ResizeObserver(()=>this.fit()); this.ro.observe(host);
  this.render(this.t);
}
Player.prototype.fit=function(){ const w=this.host.clientWidth||VW; const kx=w/W, ky=w/VW; this.el.style.transform=`scale(${kx},${ky})`; this.host.style.height=(H*ky)+'px'; this.k=kx; };
Player.prototype.play=function(){ if(this.running) return; this.running=true; this.last=null; const f=ts=>{ if(!this.running) return; if(this.last!=null){ this.t+=(ts-this.last)/1000*this.o.speed; if(this.t>this.o.to){ if(this.o.loop) this.t=this.o.from; else {this.t=this.o.to; this.running=false;} } } this.last=ts; this.render(this.t); if(this.running) this.raf=requestAnimationFrame(f); }; this.raf=requestAnimationFrame(f); };
Player.prototype.pause=function(){ this.running=false; cancelAnimationFrame(this.raf); };
Player.prototype.seek=function(t){ this.t=t; this.render(t); };
Player.prototype.render=function(t){
  const r=this.r;
  // screens
  let ci=0; for(let i=0;i<SCR.length;i++) if(t>=SCR[i][0]) ci=i;
  SCR.forEach((s,i)=>{ const l=this.L[s[1]]; let op=0;
    if(i===ci){ op=s[2]? Math.min(1,(t-s[0])/s[2]) : 1; }
    else if(i===ci-1 && SCR[ci][2] && t<SCR[ci][0]+SCR[ci][2]) op=1;
    l.style.opacity=op; l.classList.toggle('on',op>0); l.style.zIndex=i===ci?2:1; });
  // sub scroll
  r.sub.style.transform=`translateY(${-n1(SUBS,t)}px)`;
  // where
  r.pg.style.transform=`translateY(${-n1(WS,t)}px)`;
  r.car.style.transform=`translateX(${n1(WC,t)}px)`;
  const na=t>=16.8, nl=t>=17.7; r.cards[0].classList.toggle('sel',!na); r.cards[1].classList.toggle('sel',na);
  r.eu.style.opacity=nl?0:1; r.na.style.opacity=nl?1:0;
  r.us.classList.toggle('on',t>=20.5);
  r.bna.classList.toggle('en',t>=20.85); r.bna.classList.toggle('hv',t>=22.3&&t<25.35); r.bna.classList.toggle('ac',t>=25.35);
  // when
  const filled=t>=31.3;
  
  r.ph.style.opacity=filled?0:1; r.flb.style.opacity=filled?1:0; r.fvl.style.opacity=filled?1:0;
  r.bw.classList.toggle('en',t>=31.4); r.bw.classList.toggle('hv',t>=33.75);
  r.cal.style.opacity=n1(CALO,t); r.cal.style.visibility=n1(CALO,t)>0?'visible':'hidden';
  r.pill.classList.toggle('hv',t>=29.4&&t<31.25);
  // confirm
  r.bc.classList.toggle('hv',t>=37.15); r.fid.style.opacity=n1(FID,t);
  // success / rating
  r.dim.style.opacity=n1(DIM,t);
  r.rate.style.transform=`translateY(${n1(RATE,t)}px)`;
  r.sent.style.transform=`translateY(${t<43.98?700:n1(SENT,t)}px)`; r.sent.style.opacity=n1(SENO,t); const ro=n1(RATO,t); this.rateKids.forEach(k=>k.style.opacity=ro); r.ms.style.opacity=(t>=42.8?1:0)*ro;
  const five=t>=42.8;
  r.rA.style.display=five?'none':''; r.rB.style.display=five?'':'none';
  r.stars.forEach(s=>s.classList.toggle('on',five));
  r.rlow.style.transform=`translateY(${five?25:0}px)`; r.op.style.opacity=five?0:1;
  r.br.classList.toggle('en',five); r.br.classList.toggle('hv',t>=43.5&&t<43.95);
  r.bf.classList.toggle('hv',t>=44.7&&t<45.05);
  // cursor
  const c=num(CUR,t); const x=c[0]*K, y=c[1];
  r.cur.style.transform=`translate(${x}px,${y}px)`;
  let tap=false; for(const tp of TAPS) if(t>=tp[0]&&t<tp[0]+tp[1]) tap=true;
  r.ring.classList.toggle('on',tap);
  // hover + hand cursor (computed against real element boxes)
  const cr=r.cur.getBoundingClientRect(), k=this.k||1; const px=cr.left, py=cr.top;
  const inside=e=>{ if(!e.offsetParent && e.style.display==='none') return false; const b=e.getBoundingClientRect(); return px>=b.left&&px<=b.right&&py>=b.top&&py<=b.bottom; };
  const act=this.L[SCR[ci][1]];
  const vis=e=>{ if(e.classList.contains('st')) return false; const l=e.closest('.lst'); return !l || l.style.opacity!=='0'; };
  this.hov.forEach(e=>e.classList.toggle('h', act.contains(e) && vis(e) && inside(e) && !e.classList.contains('e')));
  let hd=false; for(const e of this.clk){ if(act.contains(e) && vis(e) && inside(e)){ hd=true; break; } }
  if(ci<=1) hd = tap || (t>2.2&&t<3.1) || (t>6.4&&t<7.6);
  r.stars[4].classList.toggle('h', t>=41.2&&t<42.8);
  if(n1(FID,t)>0&&t<38.6) hd=false;
  r.cur.classList.toggle('hd',hd);
};
window.TNP={Player, W, H};
})();
