// CRUX : Beyond the Hold 6.9 — game code
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {EN_D,EN_EX,EN_RX} from './i18n.js?v=6.9';
{

const TOUCH=matchMedia('(pointer:coarse)').matches||Math.min(window.innerWidth,window.innerHeight)<520;if(TOUCH)document.body.classList.add('touch');
const VER='V6.9';const $=i=>document.getElementById(i);
const VW=()=>window.ROT?window.innerHeight:window.innerWidth,VH=()=>window.ROT?window.innerWidth:window.innerHeight,ex=e=>window.ROT?e.clientY:e.clientX,ey=e=>window.ROT?window.innerWidth-e.clientX:e.clientY;
addEventListener('pointerup',()=>{try{const o=screen.orientation;if(TOUCH&&o&&o.lock&&(document.fullscreenElement||matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches))o.lock('landscape').catch(()=>{})}catch(e){}},{once:true});

// ---------- i18n (ko/en) ----------
const LNS=[['ko','한국어','','언어 선택','확인'],['en','English','','SELECT LANGUAGE','OK'],['ja','日本語','','言語を選択','決定'],['zh','简体中文','','选择语言','确定'],['tw','繁體中文','','選擇語言','確定'],['es','Español','','ELIGE TU IDIOMA','ACEPTAR'],['pt','Português','Brasil','ESCOLHA O IDIOMA','OK'],['fr','Français','','CHOISIS TA LANGUE','VALIDER'],['de','Deutsch','','SPRACHE WÄHLEN','OK'],['ru','Русский','','ВЫБЕРИТЕ ЯЗЫК','ОК']];
const LFM=l=>({ja:'CD,CDja',zh:'CD,CDzh',tw:'CD,CDtw'}[l]||'CD,CDko');
const LGS=(()=>{const n=(navigator.language||'en').toLowerCase();if(/^zh/.test(n))return/tw|hk|mo|hant/.test(n)?'tw':'zh';const k=n.slice(0,2);return LNS.some(x=>x[0]===k)?k:'en'})();
function langGate(cur,back){return new Promise(ok=>{const g=document.getElementById('lng'),B=document.getElementById('lnG'),T=document.getElementById('lnT'),O=document.getElementById('lnOk');let c=cur;const show=()=>{const x=LNS.find(q=>q[0]===c);T.textContent=x[3];O.textContent=x[4];T.style.fontFamily=O.style.fontFamily=LFM(c);B.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===c))};
 B.innerHTML=LNS.map(x=>`<button data-k="${x[0]}" style="font-family:${LFM(x[0])}">${x[1]}${x[2]?`<small>${x[2]}</small>`:''}</button>`).join('');B.querySelectorAll('button').forEach(b=>b.onclick=()=>{c=b.dataset.k;show()});g.classList.toggle('set',!!back);show();g.style.display='flex';
 O.onclick=()=>{g.style.display='none';ok(c)};document.getElementById('lnB').onclick=()=>{g.style.display='none';ok(null)}})}
const LANG=await(async()=>{let v=null;try{v=localStorage.getItem('crux.lang')}catch(e){}if(LNS.some(x=>x[0]===v))return v;clearTimeout(window.__ls);v=await langGate(LGS);try{localStorage.setItem('crux.lang',v)}catch(e){}return v})();
document.documentElement.lang={zh:'zh-Hans',tw:'zh-Hant',pt:'pt-BR'}[LANG]||LANG;document.documentElement.dataset.l=LANG;
const LPK=['ko','en'].includes(LANG)?null:await import('./lang-'+LANG+'.js?v='+VER).then(m=>m.default).catch(e=>{console.warn('lang',e);return null});
function EL(k,a){let t=LPK&&LPK.E[k]||k;if(a)t=t.replace(/\{(\d)\}/g,(m,i)=>a[i]);return t}

const HAN=/[\u3131-\u318e\uac00-\ud7a3]/;

const trc=new Map();
const LT_I=/^((?:[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2190-\u21FF\u2300-\u23FF\u25A0-\u25FF\u2B00-\u2BFF\uE000-\uE0FF〰●＋+]+ ?|· |— )+)([\s\S]+)$/u,LT_S=/^([\s\S]+?)( [▶✓−＋—]+)$/,LT_N=/^([^\d]+?)(\s*[\dV×±#+(][\d\sV×±#+%.,:\/°()scmkg-]*)$/;
const LT_P=LPK?LPK.P.map(([k,v])=>[new RegExp('^'+k.replace(/[.*+?^$()|[\]\\\/]/g,'\\$&').replace(/\{\}/g,'([\\s\\S]+?)')+'$'),v,k.replace(/\{\}/g,'').length]).sort((a,b)=>b[2]-a[2]):[];
function trL(t){if(!HAN.test(t))return t;const D=LPK.D;let m;if(Object.prototype.hasOwnProperty.call(D,t))return D[t];
 if(m=t.match(LT_I))return m[1]+trL(m[2]);if(m=t.match(LT_S))return trL(m[1])+m[2];
 for(const[re,v]of LT_P)if(m=t.match(re))return v.replace(/\{(\d)\}/g,(q,i)=>trL(m[+i+1].trim()));
 for(const s of['\n',' · ',' — ','『'])if(t.includes(s))return t.split(s).map(x=>x.trim()?trL(x.trim()):x).join(s);
 if(m=t.match(LT_N))return trL(m[1].trim())+m[2];
 if(m=t.match(/^\((.+)\)$/))return'('+trL(m[1])+')';
 if(t.endsWith('』'))return trL(t.slice(0,-1))+'』';
 if(window.__miss)window.__miss.add(t);return trE(t)}
const KOD={"능력치마다 하루 3번까지 효과가 100%예요. 등반으로도 조금씩 자랍니다.":"능력치마다 하루 3번까지 효과가 100%예요. 등반해도 조금씩 자라요.","홀드만 탭하면 알맞은 손발이 이동":"홀드를 누르면 알맞은 손발이 가요","힐훅·토훅을 알아서 사용":"힐훅과 토훅을 알아서 써요","진행 상황 백업 · 불러오기":"백업하고 불러오기","빛나는 홀드가 이 동작을 쓰는 곳입니다.":"빛나는 홀드에서 이 동작을 써 보세요.","캠페인 별, 기록, 캐릭터, 업적, 설정, 내가 만든 루트가 모두 이 코드에 담깁니다. 코드를 복사해 메모장이나 카톡 나에게 보내기에 저장해 두세요. 다른 기기에서 붙여넣고 불러오면 그대로 이어집니다.":"별, 기록, 캐릭터, 업적, 설정, 내가 만든 벽이 모두 이 코드에 담겨요. 복사해서 메모장이나 '나에게 보내기'에 저장해 두세요. 다른 기기에서 붙여 넣으면 그대로 이어서 할 수 있어요.","링크에는 벽, 내 이름, 기록만 담깁니다.":"링크에는 벽과 내 이름, 기록만 담겨요.","등반에서 쓴 동작만큼 능력치가 자랍니다. 마음대로 설정하던 캐릭터는 홈의 🎨 자유 모드에서 그대로 쓸 수 있어요.":"등반하며 쓴 동작만큼 능력치가 자라요. 전에 쓰던 캐릭터는 홈의 🎨 자유 모드에 그대로 있어요.","손과 발은 같은 홀드를 쓸 수 없습니다":"손과 발을 같은 홀드에 둘 수 없어요","힐훅을 걸기엔 홀드가 작습니다":"힐훅을 걸기에는 홀드가 작아요","토훅을 걸 아랫면이 없습니다":"토훅을 걸 아랫면이 없어요","바이시클은 다른 발이 토로 올라간 홀드에 겁니다":"바이시클은 다른 발이 딛고 있는 홀드에 걸어요","닿지 않는 거리입니다":"너무 멀어서 닿지 않아요","힐훅은 골반 높이 이상, 몸 옆 홀드에 겁니다":"힐훅은 골반보다 높은, 몸 옆 홀드에 걸어요","토훅은 몸 옆으로 먼 홀드에 겁니다":"토훅은 몸 옆으로 먼 홀드에 걸어요","드롭니는 몸 옆, 골반 높이 홀드에 씁니다":"드롭니는 골반 높이의 몸 옆 홀드에 써요","런앤점프는 위쪽 홀드로 뜁니다":"런앤점프는 위쪽 홀드로 뛰어요","뛰어도 닿지 않는 높이입니다":"뛰어도 닿지 않는 높이예요","뛰어도 닿지 않는 거리입니다":"뛰어도 닿지 않는 거리예요","다이나믹 무브는 손으로 합니다":"점프는 손으로만 할 수 있어요","발이 있는 홀드입니다":"발이 올라가 있는 홀드예요","손이 있는 홀드입니다":"손이 잡고 있는 홀드예요","이미 잡고 있는 홀드입니다":"이미 잡고 있는 홀드예요","이미 이 홀드에 있습니다":"이미 이 홀드에 있어요","아래쪽으로는 다이노할 수 없습니다":"아래로는 뛸 수 없어요","다이노로도 닿지 않는 거리입니다":"뛰어도 닿지 않는 거리예요","먼저 이 발을 홀드에 토로 올리세요":"먼저 이 발로 홀드를 디디세요","무릎을 걸 만큼 튀어나온 홀드가 아닙니다":"무릎을 걸 만큼 튀어나온 홀드가 아니에요","무릎이 닿지 않습니다":"무릎이 닿지 않아요","양손 동시 캐치: 다이노 게이지가 뜨면 반대쪽 코디 홀드를 탭해 두 손으로 동시에 잡으세요. 한 손만 닿으면 미끄러집니다.":"게이지가 뜨면 반대쪽 홀드도 눌러서 두 손으로 한꺼번에 잡으세요. 한 손만 닿으면 미끄러져요.","더블 클러치: 스치는 홀드는 2.4초만 버팁니다. 잡자마자 바로 다음 홀드로 이어 가세요.":"번개 홀드는 2.4초만 버틸 수 있어요. 잡자마자 다음 홀드로 이어 가세요.","런앤점프: 매트에서 출발합니다. 멀리 있는 홀드를 탭하고 게이지에 맞춰 달려가 뛰어 잡으세요.":"매트에서 출발해요. 멀리 있는 홀드를 누르고, 게이지에 맞춰 달려가 뛰어 잡으세요.","스윙 컨트롤: 옆으로 멀리 뛰어 잡으면 발이 떨어지며 크게 흔들립니다. 바늘이 끝까지 갔을 때 탭해서 버티세요.":"옆으로 멀리 뛰어 잡으면 몸이 크게 흔들려요. 바늘이 끝에 닿을 때 화면을 눌러 버티세요.","달려가 뛰면서 두 코디 홀드를 양손으로 동시에 잡으세요 (게이지가 뜨면 두 번째 홀드 탭).":"달려가 뛰면서 두 홀드를 양손으로 한꺼번에 잡으세요. 게이지가 뜨면 두 번째 홀드도 누르면 돼요.","클러치 홀드를 스치고 바로 스윙 홀드로 뛰세요. 흔들림은 타이밍 탭으로 버팁니다.":"번개 홀드를 스치듯 잡고 바로 다음 홀드로 뛰세요. 흔들리면 타이밍에 맞춰 화면을 눌러 버텨요.","스윙 버티기 — 몸이 끝까지 흔들려 바늘이 초록 구간에 오면 빈 곳 탭/Space":"바늘이 초록 칸에 오면 화면을 눌러 버티세요","발이 떨어지며 크게 흔들립니다! 끝까지 흔들린 순간에 탭!":"크게 흔들려요! 끝까지 흔들린 순간에 화면을 누르세요","스윙을 버티지 못하고 떨어졌습니다":"흔들림을 버티지 못했어요","스윙 제어 성공!":"흔들림을 버텨 냈어요!","스윙 타이밍이 어긋나 손이 빠졌습니다":"타이밍이 어긋나 손이 빠졌어요","댑! 발이 매트에 닿았습니다 (볼더링에서는 바닥을 짚으면 실패)":"발이 매트에 닿았어요. 바닥을 짚으면 실패예요","댑! 몸이 매트에 닿았습니다":"몸이 매트에 닿았어요","코디 홀드는 한 손으로 버틸 수 없습니다 — 양손으로 동시에 잡으세요":"한 손으로는 버틸 수 없어요. 양손으로 한꺼번에 잡으세요","클러치 실패! 스치는 홀드에 너무 오래 매달렸습니다":"번개 홀드에 너무 오래 매달렸어요","부정 출발! 신호 전에 출발했습니다":"부정 출발! 신호보다 먼저 움직였어요","니바! 무릎이 걸려 손을 쉴 수 있습니다":"니바! 무릎을 걸어서 손을 쉴 수 있어요","데드포인트는 반대손이 홀드를 잡고 있어 코디네이션을 할 수 없습니다":"한 손이 홀드를 잡고 있어서 양손으로 뛸 수 없어요","튜토리얼: 안내된 동작만 할 수 있어요":"지금은 안내하는 동작만 할 수 있어요","양손 동시 캐치 — 반대손이 짝 홀드를 함께 잡습니다. 타이밍만 맞추세요!":"반대 손은 옆 홀드를 알아서 잡아요. 타이밍만 맞추세요!","코디네이션: 양손 동시 캐치 (타이밍 구간 좁아짐)":"양손으로 한꺼번에 잡아요. 초록 칸이 조금 좁아져요","바늘이 초록 칸에 올 때 화면을 탭!":"바늘이 초록 칸에 오면 누르세요!","플래깅은 발로만 할 수 있습니다":"플래그는 발로만 할 수 있어요","손이 잡혀 있어야 플래깅할 수 있습니다":"손으로 홀드를 잡고 있어야 플래그를 할 수 있어요","악력이 모두 소진되었습니다":"손에 힘이 다 빠졌어요","손이 모두 홀드에서 떨어졌습니다":"두 손이 모두 홀드에서 떨어졌어요","과한 힘! 잡았지만 악력을 크게 썼습니다":"너무 세게 뛰었어요. 잡았지만 손 힘이 많이 빠졌어요","힘이 부족해 닿지 않았습니다":"힘이 모자라 닿지 않았어요","너무 세게 뛰어 홀드에서 튕겨 나갔습니다":"너무 세게 뛰어서 튕겨 나갔어요","다이노 가능 · 탭하면 게이지":"뛰어서 잡을 수 있어요","5.9부터 5.15d까지 등급별 리드 루트입니다. 등급이 오를수록 벽이 가팔라지고(12° → 22° → 32°) 홀드가 작아지며 휴식 홀드가 줄어듭니다. 퀵드로에 클립하면 추락해도 로프가 잡아 줍니다.":"5.9부터 5.15d까지 있어요. 등급이 오를수록 벽이 가팔라지고, 홀드는 작아지고, 쉴 곳은 줄어들어요. 퀵드로에 로프를 걸면 떨어져도 로프가 잡아 줘요.","IFSC 공인 15m 스피드 루트(홀드 20개 + 발 홀드 11개)입니다. 왼발은 바닥 출발 패드, 오른발은 첫 발 홀드에 두고 시작합니다. 삐 · 삐 · 삐! 세 번째 신호에 맞춰 출발하세요. 신호 전이나 신호 후 0.1초 안에 움직이면 부정 출발이고, 꼭대기 스톱 패드를 손으로 치면 기록이 멈춥니다. 악력 게이지는 없습니다.":"실제 대회와 똑같은 15m 공식 루트예요. 삐, 삐, 삐! 세 번째 소리에 출발하세요. 소리보다 먼저 움직이면 부정 출발이에요. 꼭대기의 패드를 손으로 치면 시간이 멈춰요. 여기서는 손 힘이 빠지지 않아요.","릴레이 — 세 문제를 쉬지 않고 이어서 완등! 떨어지면 첫 문제부터 다시 시작합니다.":"릴레이: 세 문제를 이어서 완등해요. 떨어지면 첫 문제부터 다시 시작해요.","실내 — 내 최고 기록은 고스트로 함께 오릅니다":"실내: 내 최고 기록이 고스트로 함께 올라요.","이 기기는 진동을 지원하지 않아 화면 흔들림만 적용됩니다":"이 기기는 진동을 지원하지 않아서 화면만 흔들려요","아직 완등 기록이 없습니다":"아직 완등 기록이 없어요","시작 손·발과 TOP을 지정하세요":"시작할 손발 홀드와 TOP을 정해 주세요","다른 홀드와 너무 가깝습니다":"다른 홀드와 너무 가까워요","홀드는 150개까지 놓을 수 있습니다":"홀드는 150개까지 놓을 수 있어요","발 시작 홀드가 매트에 너무 가깝습니다":"발 시작 홀드가 매트에 너무 가까워요","손 시작 홀드가 너무 낮아 시작 자세가 바닥에 닿습니다":"손 시작 홀드가 너무 낮아서 몸이 바닥에 닿아요","되돌릴 작업이 없습니다":"되돌릴 게 없어요","시작 손·발 4곳과 TOP을 먼저 지정하세요":"시작할 손발 홀드 4개와 TOP을 먼저 정해 주세요","시작 홀드가 바닥(매트)에 너무 가까워 시작하자마자 추락합니다 — 시작 홀드를 더 높이 지정하세요":"시작 홀드가 바닥에 너무 가까워요. 조금 더 높은 홀드로 바꿔 주세요","시작 자세에서 몸이 바닥에 닿습니다 — 시작 홀드를 더 높이 지정하세요":"시작 자세에서 몸이 바닥에 닿아요. 조금 더 높은 홀드로 바꿔 주세요","홀드를 먼저 배치하세요":"홀드를 먼저 붙여 주세요","벽은 30개까지 저장됩니다. 하나를 지운 뒤 다시 시도하세요":"벽은 30개까지 저장할 수 있어요. 하나를 지우고 다시 해 보세요","문제 색 (모든 홀드 동일)":"문제 색 (모든 홀드에 적용)","빈 벽 클릭 = 배치 · 선택한 홀드 끌기 = 이동 · Ctrl+Z 되돌리기 · 💾 벽 저장으로 보관(최대 30개)":"빈 벽을 누르면 홀드가 붙고, 홀드를 끌면 옮겨져요. 벽은 30개까지 저장할 수 있어요.","자연 암벽에서 세팅합니다":"자연 암벽에 문제를 만들어요","15m 리드 벽(12°)에서 세팅합니다 · ▲▼ 버튼이나 W/S로 위아래 이동":"15m 리드 벽에 문제를 만들어요. ▲▼ 버튼으로 위아래로 움직여요","실내 짐에서 세팅합니다":"실내 암장에 문제를 만들어요","볼륨을 먼저 선택하세요":"볼륨을 먼저 골라 주세요","새 루트를 시작합니다":"새 벽을 시작해요","아직 목록에 저장되지 않은 루트입니다":"아직 저장하지 않은 벽이에요","한 번 더 누르면 목록에서 삭제합니다":"한 번 더 누르면 지워져요","목록에서 삭제했습니다 (편집 중인 내용은 남아 있음)":"목록에서 지웠어요. 지금 만들던 벽은 그대로 있어요","기본 벽의 홀드를 가져왔습니다 (역할은 비어 있음)":"기본 벽의 홀드를 가져왔어요. 시작과 TOP은 직접 정해 주세요","등반에서 쓴 동작만큼 자랍니다. 크림프·포켓은 손가락 힘, 높은 발과 힐훅은 유연성, 점프는 하체 힘, 긴 등반은 지구력을 키워요.":"등반하며 쓴 동작만큼 자라요. 작은 홀드는 손가락 힘, 높은 발은 유연성, 점프는 하체 힘, 긴 등반은 지구력을 키워요.","변경을 취소했습니다":"바꾼 내용을 되돌렸어요","튜토리얼: 손으로 해 보세요":"손으로 해 보세요","튜토리얼: 빛나는 홀드로 옮기세요":"빛나는 홀드로 옮겨 보세요","홀드를 탭하면 가장 알맞은 손·발이 자동으로 옮겨 갑니다. 발을 먼저 올리면 팔이 덜 지쳐요. 두 손을 TOP(흰 링) 홀드에 모으면 완등! 빈 곳을 드래그하면 화면이 돌아가고, 두 손가락으로 확대·축소합니다.":"홀드를 누르면 알맞은 손이나 발이 가요. 발을 먼저 올리면 팔이 덜 지쳐요. 흰 고리가 있는 TOP에 두 손을 모으면 완등이에요. 빈 곳을 끌면 화면이 돌아가고, 두 손가락으로 확대할 수 있어요.","옆으로 당기는 홀드입니다. 홀드 반대쪽으로 몸을 기울이고, 반대쪽 발로 버티면 오래 잡을 수 있어요.":"옆으로 당겨 잡는 홀드예요. 몸을 홀드 반대쪽으로 기울이면 오래 버틸 수 있어요.","엄지와 나머지 손가락으로 집는 홀드입니다. 오래 매달리면 금방 지치니 빨리 다음 홀드로 넘어가세요.":"엄지와 나머지 손가락으로 집듯이 잡는 홀드예요. 금방 지치니 빨리 다음 홀드로 넘어가세요.","둥글고 미끄러운 홀드입니다. 몸을 홀드 아래로 낮추고 팔을 펴야 잘 버팁니다. 악력이 빨리 닳아요.":"둥글어서 미끄러지기 쉬운 홀드예요. 몸을 낮추고 팔을 펴면 더 잘 버틸 수 있어요.","얇은 턱 홀드입니다. 발을 단단히 딛고 손은 가볍게 잡으세요.":"턱이 얇은 홀드예요. 발을 단단히 딛고 손은 가볍게 거세요.","손가락 끝만 걸리는 아주 작은 홀드입니다. 악력이 빨리 줄어드니 발 위치를 먼저 좋게 만드세요.":"손가락 끝만 걸리는 아주 작은 홀드예요. 힘이 빨리 빠지니 발부터 좋은 자리에 두세요.","손가락을 넣는 구멍 홀드입니다. 방향을 맞춰 잡아야 해서 몸을 홀드 쪽으로 붙이세요.":"구멍에 손가락을 넣어 당기는 홀드예요. 몸을 홀드 쪽으로 붙이세요.","옆으로 이동하는 구간입니다. 손을 교차하기보다 같은 홀드에 두 손을 모으거나(매칭), 발을 먼저 옆으로 옮기세요.":"옆으로 가는 구간이에요. 손을 엇갈리기보다 한 홀드에 두 손을 모으거나, 발을 먼저 옆으로 옮기세요.","같은 쪽 홀드가 연달아 나옵니다. 반대손을 몸 앞으로 교차해서 잡으세요. 홀드를 탭하면 알맞은 손이 갑니다.":"같은 쪽 홀드가 이어져요. 반대 손을 몸 앞으로 엇갈려서 잡으세요.","손이 닿지 않는 먼 홀드는 손 끝을 끌어다 놓으면 힘 게이지가 뜹니다. 바늘이 초록 구간일 때 빈 곳을 탭(또는 Space)하세요.":"멀어서 닿지 않는 홀드를 누르면 게이지가 떠요. 바늘이 초록 칸에 올 때 화면을 누르면 점프해요.","벽이 앞으로 기울어 발이 잘 떨어집니다. 발 기술(힐훅·토훅)이 자동으로 쓰이고, 팔을 펴서 매달려야 덜 지칩니다.":"벽이 앞으로 기울어서 발이 잘 떨어져요. 팔을 펴고 매달리면 덜 지쳐요. 힐훅과 토훅은 알아서 걸어 줘요.","홀드가 바위 색이라 잘 보이지 않습니다. 화면을 돌려 튀어나온 돌기를 찾고, 손가락을 올려 홀드 이름을 확인하세요.":"홀드가 바위와 같은 색이라 잘 안 보여요. 화면을 돌려서 튀어나온 곳을 찾아보세요.","발 홀드가 적은 문제입니다. 발이 한쪽에만 있을 때 플래그(F)로 반대 다리를 뻗으면 몸이 돌지 않아요.":"발 디딜 곳이 적은 문제예요. 플래그 버튼으로 한 다리를 옆으로 뻗으면 몸이 돌아가지 않아요.","두 코디 홀드 중 하나로 손을 끌어 게이지를 띄우세요. 반대손은 자동으로 짝 홀드를 함께 잡습니다. 타이밍만 맞추면 돼요. 한 손으로만 잡으면 미끄러집니다.":"나란히 있는 두 홀드 중 하나를 누르세요. 타이밍만 맞추면 두 손이 한꺼번에 잡아요. 한 손으로는 버틸 수 없어요.","번개 표시 홀드는 2.4초만 버팁니다. 잡자마자 다음 홀드를 탭해서 바로 이어 가세요.":"번개 표시가 있는 홀드는 2.4초만 버틸 수 있어요. 잡자마자 다음 홀드를 누르세요.","시작 홀드에서 출발합니다. 멀리 있는 홀드를 탭하면 게이지가 뜨고, 타이밍을 맞추면 낮은 발 홀드들을 차례로 밟고 달려가 뛰어 잡습니다.":"멀리 있는 홀드를 누르면 게이지가 떠요. 타이밍을 맞추면 낮은 발판을 밟고 달려가 뛰어 잡아요.","옆으로 멀리 뛰어 스윙 홀드를 잡으면 발이 떨어지며 크게 흔들립니다. 바늘이 끝까지 갔을 때 탭/Space로 버티세요.":"옆으로 멀리 뛰어 잡으면 몸이 크게 흔들려요. 바늘이 끝에 닿을 때 화면을 눌러 버티세요.","완벽해요! 개인 최고 기록까지 세웠습니다":"완벽해요! 최고 기록도 새로 썼어요","완벽해요! 별 3개를 모두 모았습니다":"완벽해요! 별 3개를 모두 받았어요","자유 모드에서는 모든 문제가 열려 있고, 별과 업적은 쌓이지 않습니다.":"자유 모드에서는 모든 문제가 열려 있어요. 대신 별과 업적은 쌓이지 않아요.","달성한 칭호를 누르면 캐릭터 이름 옆에 표시됩니다.":"받은 칭호를 누르면 이름 옆에 붙어요.","초록 구간에 힘을 맞추고 버텨요":"초록 칸에 힘을 맞추고 버텨요","꾹 눌러 힘을 모으고 초록 구간에서 떼요":"꾹 눌러 힘을 모으고 초록 칸에서 떼요","벽마다 문제를 풀고 별을 모아요. 별이 모이면 케이브, 슬랩 같은 새 벽이 열립니다.":"문제를 풀고 별을 모아요. 별이 쌓이면 새로운 벽이 열려요.","날마다 새 문제가 하나씩 나와요. 그날 첫 완등은 경험치가 3배이고 골드도 가장 많이 줍니다.":"날마다 새 문제가 하나씩 나와요. 그날 처음 완등하면 경험치를 3배로 받고 골드도 듬뿍 받아요.","볼더링, 릴레이, 스피드, 리드를 가장 빠르게 완등하는 기록 도전이에요.":"볼더링, 릴레이, 스피드, 리드를 누가 더 빨리 오르나 겨뤄요.","문제를 눌러 시작해요. 뒤로 갈수록 벽의 각도와 동작이 달라집니다.":"문제를 골라 시작해요. 뒤로 갈수록 벽의 모양과 동작이 달라져요.","화살표로 다른 벽을 구경할 수 있어요. 잠긴 벽은 별을 모으면 열립니다.":"화살표로 다른 벽을 구경해 보세요. 잠긴 벽은 별을 모으면 열려요.","볼더링, 릴레이, 스피드, 리드 코스를 가장 빠르게 완등해 보세요.":"시간을 재며 올라요. 내 기록을 조금씩 줄여 보세요.","탭을 눌러 종목을 바꿔요. 모두 같은 표준 능력치로 겨룹니다.":"탭을 눌러 종목을 바꿔요. 여기서는 누구나 능력치가 같아요.","옷 탭 맨 위에 코스튬이 있어요. 자물쇠는 표시된 레벨이 되면 풀립니다.":"옷 탭 맨 위에 코스튬이 있어요. 적힌 레벨이 되면 자물쇠가 풀려요.","레벨이 오르면 하나씩 열려요. 입기를 누르면 바로 갈아입습니다.":"레벨이 오르면 하나씩 열려요. 입기를 누르면 바로 갈아입어요.","능력치마다 훈련이 하나씩 있어요. 등급이 A 이상이면 다음 단계로 올라가고, 할 때마다 패턴이 바뀝니다.":"능력치마다 훈련이 하나씩 있어요. A등급 이상을 받으면 다음 단계로 올라가요.","막대를 초록 구간 안에 두세요. 벗어나면 악력이 닳고, 다 닳으면 떨어집니다.":"막대를 초록 칸 안에 두세요. 벗어나면 힘이 빠지고, 다 빠지면 떨어져요.","물결, 인터벌, 순간 이동, 흔들림, 사다리 중 하나가 나와요. 인터벌은 구간이 내려가면 손을 떼고 쉬세요.":"할 때마다 초록 칸이 다르게 움직여요. 칸이 아래로 내려가면 손을 떼고 쉬세요.","화면을 꾹 눌러 힘을 모으고, 초록 구간에서 손을 떼면 뛰어요.":"화면을 꾹 눌러 힘을 모으고, 초록 칸에서 손을 떼면 뛰어요.","발이 몸 바로 아래를 받치면 발 지지 막대가 초록이 되고 팔이 천천히 지쳐요. 발이 멀거나 떠 있으면 빨리 펌핑이 옵니다.":"발이 몸 바로 아래를 받치면 막대가 초록이 되고 팔이 천천히 지쳐요. 발이 멀면 팔이 금방 지쳐요.","삐, 삐, 삐! 세 번째 소리에 출발해요. 먼저 움직이면 부정 출발입니다.":"삐, 삐, 삐! 세 번째 소리에 출발해요. 먼저 움직이면 부정 출발이에요.","내 최고 기록이 고스트로 옆에서 달려요. 이기면 캐릭터가 신나게, 지면 아쉬워하며 내려옵니다.":"내 최고 기록이 고스트로 옆에서 함께 달려요. 고스트를 이겨 보세요!","15m 벽을 오르며 퀵드로마다 로프가 자동으로 걸려요. 떨어지면 마지막 퀵드로 아래에서 멈춥니다.":"오르는 동안 로프는 알아서 걸려요. 떨어지면 마지막으로 건 곳 아래에서 멈춰요.","뒤로 누운 벽이라 손 힘은 덜 들지만 홀드가 작아요. 발을 높이 올려 체중을 실으세요.":"뒤로 누운 벽이라 손 힘은 덜 들지만 홀드가 작아요. 발에 몸무게를 실어 보세요.","책을 펼친 모양의 벽이에요. 양발을 두 벽에 벌려 디디면 손이 편해집니다.":"책을 펼친 것처럼 꺾인 벽이에요. 두 벽에 발을 하나씩 디디면 손이 편해져요.","천장에 매달려 앞으로 나아가요. 몸 옆의 큰 홀드에 발을 걸면(힐훅·토훅) 팔이 훨씬 편해집니다.":"천장에 매달려 앞으로 나아가요. 옆에 있는 큰 홀드에 발을 걸면 팔이 훨씬 편해요.","화면을 끌어 아래에서 올려다보면 홀드가 잘 보여요. 발이 다 떨어지면 몸이 아래로 처집니다.":"화면을 끌어 아래에서 올려다보면 홀드가 잘 보여요. 발이 다 떨어지면 몸이 축 처져요.","올바른 백업 코드가 아닙니다":"백업 코드가 맞지 않아요","지금 이 기기의 진행 상황을 백업 코드 내용으로 바꿀까요? 되돌릴 수 없습니다.":"이 기기의 진행 상황을 백업한 내용으로 바꿀까요? 되돌릴 수 없어요.","시작 손·발 4곳과 TOP을 정해야 공유할 수 있어요":"시작할 손발 홀드 4개와 TOP을 정해야 공유할 수 있어요","아직 완등 기록이 없어요. 먼저 완등하면 내 기록이 도전 목표로 함께 전달됩니다.":"아직 완등 기록이 없어요. 먼저 완등하면 내 기록도 함께 보낼 수 있어요.","저장했어요. 타임어택의 내가 만든 루트에서 도전할 수 있어요":"저장했어요. 타임어택에서 도전할 수 있어요","영상 저장을 취소했습니다":"영상 저장을 취소했어요","화면을 벗어나 영상 저장이 중단됐어요":"다른 화면으로 나가서 영상 저장이 멈췄어요","다시 시작하면 튜토리얼이 처음부터 이어집니다":"다시 하면 튜토리얼을 처음부터 볼 수 있어요","시작 손·발과 TOP을 정하면 플레이할 수 있어요":"시작할 손발 홀드와 TOP을 정하면 오를 수 있어요","왼손도 위로 끌어 올리세요. 왼쪽 아래 초록 고리가 그 손에 남은 힘입니다.":"왼손도 위로 끌어 올리세요. 왼쪽 아래의 초록 고리는 그 손에 남은 힘이에요.","이번엔 놓기! 왼손을 홀드가 없는 바깥 빈 곳으로 끌어다 놓으면 손이 떨어집니다. 뗀 손은 힘이 회복돼요. 발도 같은 방법으로 놓습니다.":"이번에는 손을 놓아 볼게요. 왼손을 홀드가 없는 빈 곳으로 끌어다 놓으세요. 손을 떼면 힘이 다시 차올라요.","디딜 곳이 없으면 플래그! 오른쪽 아래 플래그 버튼을 누르면 한 발을 떼고 옆으로 뻗어, 몸이 돌아가지 않게 균형을 잡습니다.":"디딜 곳이 없을 때는 플래그! 오른쪽 아래 플래그 버튼을 누르면 한 발을 옆으로 뻗어 균형을 잡아요.","TOP은 멀어서 점프해야 해요. 손을 TOP까지 끌어다 놓고, 바늘이 초록 칸에 올 때 화면을 누르세요!":"TOP은 멀어서 점프해야 해요. 손을 TOP까지 끌어다 놓고, 바늘이 초록 칸에 오면 화면을 누르세요!","잡았다! 남은 손도 TOP으로 끌어다 놓아 두 손을 모으면 완등!":"잡았어요! 남은 손도 TOP으로 가져가면 완등이에요!","튜토리얼: 왼손을 홀드 바깥 빈 곳으로 끌어다 놓으세요":"왼손을 홀드가 없는 빈 곳으로 끌어다 놓으세요","튜토리얼: 플래그 버튼을 누르세요":"플래그 버튼을 누르세요","튜토리얼: 빛나는 홀드까지 끌어다 놓으세요":"빛나는 홀드까지 끌어다 놓으세요","발도 똑같아요. 오른발을 빛나는 작은 발판까지 끌어다 놓으세요. 이건 풋칩이에요. 발로 버텨야 팔이 덜 지칩니다.":"발도 똑같아요. 오른발을 빛나는 작은 발판까지 끌어다 놓으세요. 발로 버티면 팔이 덜 지쳐요.","등반하거나 훈련하면 쓴 만큼 능력치가 자라요. 네 능력치가 오르면 전체 레벨도 올라갑니다.":"등반하고 훈련한 만큼 능력치가 자라요.","커리어는 등반하며 성장하는 모드, 자유는 능력치를 마음대로 정하는 연습 모드예요. 캐릭터도 따로 저장됩니다.":"커리어는 등반하며 성장하는 모드, 자유는 마음대로 연습하는 모드예요. 캐릭터도 따로 저장돼요.","지금 보고 있는 화면의 설명을 다시 보여 줘요. 모든 메뉴와 등반 화면에 있습니다.":"지금 화면의 설명을 다시 볼 수 있어요. 어느 화면에서나 누를 수 있어요.","등반 방법을 처음부터 직접 따라 하며 배우는 조작 튜토리얼을 다시 시작해요.":"오르는 방법을 처음부터 따라 하며 다시 배워요.","손이나 발을 누른 채 끌어서 원하는 홀드 위에 놓으세요. 홀드를 톡 누르면 알맞은 손발이 알아서 갑니다.":"손이나 발을 끌어서 원하는 홀드에 놓으세요. 홀드를 톡 누르면 알맞은 손발이 알아서 가요.","손이나 발을 홀드가 없는 바깥 빈 곳으로 끌어다 놓으면 홀드에서 떨어져요.":"손이나 발을 홀드가 없는 빈 곳으로 끌어다 놓으면 떨어져요.","마지막에 움직인 손이나 발을 바로 뗍니다. 지친 손을 쉬게 하거나 발을 다시 디딜 때 쓰세요. 뗀 손은 힘이 회복됩니다.":"방금 움직인 손이나 발을 바로 떼요. 지친 손을 떼고 쉬면 힘이 다시 차올라요.","초록 고리가 손에 남은 힘이에요. 빨갛게 줄어 다 닳으면 떨어집니다.":"초록 고리는 손에 남은 힘이에요. 빨개지다가 다 없어지면 떨어져요.","디딜 곳이 없을 때 한 발을 떼고 옆으로 뻗어 균형을 잡아요. 몸이 문처럼 돌아가는 걸 막아 줍니다. 한 번 더 누르면 풀려요.":"디딜 곳이 없을 때 한 발을 옆으로 뻗어 균형을 잡아요. 한 번 더 누르면 풀려요.","힐훅, 토훅처럼 발을 거는 방법을 직접 고릅니다. 고르지 않으면 상황에 맞게 자동으로 쓰여요.":"힐훅, 토훅처럼 발을 거는 방법을 직접 골라요. 고르지 않으면 알아서 써 줘요.","손이 닿지 않는 홀드로 손을 끌어다 놓으면 힘 게이지가 떠요. 바늘이 초록 칸에 올 때 화면을 누르면 점프합니다.":"손이 닿지 않는 홀드로 손을 끌어다 놓으면 게이지가 떠요. 바늘이 초록 칸에 올 때 화면을 누르면 점프해요.","시간과 악력이 모두 멈춰요. 다시 시도, 문제 목록, 설정도 여기 있습니다.":"시간도 손 힘도 멈춰요. 다시 시도, 문제 목록, 설정도 여기에 있어요.","막대가 다 차면 그 능력치가 1 올라요. 레벨이 오를수록 필요한 경험치가 점점 많아집니다.":"막대가 다 차면 능력치가 1 올라요. 레벨이 높을수록 천천히 올라요.","방금 쓴 동작만큼 경험치를 받았어요. 작은 홀드는 손가락 힘, 높은 발은 유연성, 점프는 하체 힘, 긴 등반은 지구력을 키웁니다.":"방금 쓴 동작만큼 경험치를 받았어요. 작은 홀드는 손가락 힘, 높은 발은 유연성, 점프는 하체 힘, 긴 등반은 지구력을 키워요.","막대가 다 차면 그 능력치가 1 올라요. 처음 완등하는 문제가 경험치를 가장 많이 주고, 레벨이 오르면 새 보상이 열립니다.":"막대가 다 차면 능력치가 1 올라요. 처음 완등한 문제에서 경험치를 가장 많이 받아요.","네 능력치가 오른 만큼 함께 올라요. 능력치마다 최고 20, 전체 레벨은 최고 77입니다.":"네 능력치가 오르면 함께 올라요. 능력치는 20까지, 전체 레벨은 77까지예요.","처음 완등하는 문제가 가장 많이 줘요. 훈련은 능력치마다 하루 3번까지 100%이고, 점수와 단계가 높을수록 더 받습니다.":"처음 완등하는 문제에서 가장 많이 받아요. 훈련은 능력치마다 하루 3번까지 100%이고, 단계가 높을수록 더 받아요.","캠페인은 별이 많을수록 골드를 더 받아요. 오늘의 문제는 날마다 가장 많이 줍니다.":"별을 많이 받을수록 골드도 많이 받아요. 오늘의 문제가 가장 넉넉해요.","눌러보면 캐릭터가 바로 입어요. 끌어서 돌려 보고 마음에 들면 사세요. 날마다 3개는 30% 할인합니다.":"누르면 바로 입어 볼 수 있어요. 마음에 들면 사세요. 날마다 3개를 30% 싸게 팔아요.","마음에 드는 걸 눌러보세요":"마음에 드는 걸 눌러 보세요","사기 전에 입어볼 수 있어요":"사기 전에 입어 볼 수 있어요","눌러서 미리 입어보는 중":"미리 입어 보는 중이에요","뿔처럼 튀어나온 홀드입니다. 손을 걸치듯 감아 잡으면 저그만큼 편해요.":"뿔처럼 튀어나온 홀드예요. 손을 감아 걸치면 저그만큼 편해요.","옆으로 긴 홀드입니다. 두 손을 나란히 놓고 옆으로 옮겨 가기 좋아요.":"옆으로 긴 홀드예요. 두 손을 나란히 놓기 좋아요.","공처럼 둥근 홀드입니다. 손바닥 전체로 감싸고 몸을 홀드 아래에 두세요.":"공처럼 둥근 홀드예요. 손바닥으로 감싸고 몸을 낮추세요.","입구가 아래로 열린 홀드입니다. 손바닥을 위로 해서 당기고, 발을 높이 올리면 힘이 덜 들어요.":"아래쪽으로 열린 홀드예요. 손바닥을 위로 해서 당기고, 발을 높이 올리면 힘이 덜 들어요.","세로로 길게 흘러내린 기둥입니다. 양쪽에서 집어 잡고 몸을 벽에 붙이세요.":"세로로 길게 흘러내린 기둥이에요. 양쪽에서 집어 잡고 몸을 벽에 붙이세요.","손가락 하나만 들어가는 구멍입니다. 악력이 아주 빨리 닳으니 바로 지나가세요.":"손가락 하나만 들어가는 구멍이에요. 힘이 아주 빨리 빠지니 바로 지나가세요.","목표를 채우면 버튼이 켜져요. 주간 미션은 월요일마다 새로 바뀝니다.":"목표를 채우면 버튼이 켜져요. 주간 미션은 월요일마다 새로 바뀌어요.","벽에 붙은 색색의 손잡이를 홀드라고 해요. 손으로 잡고 발로 디디면서 위로 올라갑니다. 로프 없이 낮은 벽을 오르는 걸 볼더링이라고 해요.":"벽에 붙은 색색의 손잡이를 홀드라고 해요. 손으로 잡고 발로 디디며 올라가요. 로프 없이 낮은 벽을 오르는 게 볼더링이에요.","손마다 남은 힘이 초록 고리로 보여요. 고리가 빨개지면 곧 떨어진다는 뜻이에요. 그 손을 놓고 잠깐 쉬면 다시 차오릅니다.":"손마다 남은 힘이 초록 고리로 보여요. 고리가 빨개지면 곧 떨어져요. 그 손을 놓고 잠깐 쉬면 다시 차올라요.","바닥에는 두꺼운 매트가 있어요. 실제 선수들도 한 문제를 수십 번 떨어지면서 풀어요. 바로 다시 해 보면 됩니다.":"바닥에는 두꺼운 매트가 있어요. 선수들도 한 문제에서 수십 번씩 떨어져요. 바로 다시 해 보면 돼요.","V0이 가장 쉽고 숫자가 클수록 어려워요. 벽이 앞으로 기울수록, 홀드가 작을수록 힘들어집니다. V0부터 천천히 시작하세요.":"V0이 가장 쉽고 숫자가 클수록 어려워요. 벽이 앞으로 기울수록, 홀드가 작을수록 힘들어요. V0부터 천천히 시작하세요.","지친 손을 잠깐 놓으면 힘이 돌아와요. 손을 옮기기 전에 발부터 높이 디디면 훨씬 덜 지칩니다.":"지친 손은 잠깐 놓고 쉬세요. 손보다 발을 먼저 올리면 훨씬 덜 지쳐요.","한 손은 늘 홀드를 잡고 있어야 해요. 먼 홀드는 발을 먼저 올린 다음 뻗어 보세요.":"한 손은 늘 홀드를 잡고 있어야 해요. 먼 홀드는 발을 먼저 올린 뒤에 뻗어 보세요.","움직일 순서가 홀드 위에 번호로 표시돼요. 동그라미는 손, 네모는 발이고 주황은 왼쪽, 파랑은 오른쪽이에요.":"홀드 위의 번호를 따라 움직이세요. 동그라미는 손, 네모는 발이에요. 주황은 왼쪽, 파랑은 오른쪽이에요.","한 번 열면 이 문제에서는 계속 무료예요. 별과 보상은 그대로 받습니다.":"한 번 열면 이 문제에서는 계속 볼 수 있어요. 별과 보상도 그대로 받아요.","완등하면 별 1개, 적은 무브로 효율적으로 오를수록 2개, 3개를 받아요. 기준 무브는 등반 화면 오른쪽 위에 나옵니다.":"완등하면 별 1개, 적은 동작으로 오르면 2개나 3개를 받아요. 목표 동작 수는 오른쪽 위에 보여요.","소모품은 미리 사 두고 캠페인이나 리드를 오르는 중에 ⚡ 버튼으로 써요. 장비는 한 번 사면 캠페인에서 계속 적용됩니다.":"소모품은 미리 사 두고, 오르는 중에 ⚡ 버튼으로 써요. 장비는 한 번 사면 캠페인에서 계속 효과가 있어요.","별 3개 기준":"별 3개 목표","출석, 주간 미션, 업적을 여기서 봐요. 빨간 점이 있으면 받을 골드가 있다는 뜻이에요.":"출석, 미션, 업적을 여기서 봐요. 빨간 점이 보이면 받을 골드가 있어요.","내 최고 기록":"내 최고 기록"};
function trK(s){if(!s||!HAN.test(s))return s;let r=trc.get(s);if(r!==undefined)return r;const t=s.trim(),f=x=>{if(KOD[x])return KOD[x];let m;if(m=x.match(LT_I)){const y=f(m[2]);return m[1]+y}if(x.includes(' · '))return x.split(' · ').map(f).join(' · ');return x},o=f(t);r=o===t?s:s.replace(t,()=>o);if(trc.size>2000)trc.clear();trc.set(s,r);return r}
function tr(s){if(LANG==='ko')return trK(s);if(!LPK||!s||!HAN.test(s))return trE(s);let r=trc.get(s);if(r!==undefined)return r;const t=s.trim();r=s.replace(t,()=>trL(t));if(trc.size>2000)trc.clear();trc.set(s,r);return r}
const EN68={"계속하기": "Resume", "문제 목록": "Problem list", "홈으로": "Home", "배경음악": "Music", "효과음": "Sound effects", "진동": "Vibration", "손발 자동 선택": "Auto-pick limb", "자동 발 기술": "Auto foot technique", "왼손잡이 배치": "Left-handed layout", "그래픽": "Graphics", "언어": "Language", "진행 상황 백업 · 불러오기": "Back up · restore progress", "튜토리얼 다시 하기": "Replay tutorial", "볼더링": "Boulder", "스피드": "Speed", "새 동작": "New move", "리플레이": "Replay", "도전장": "Challenge", "진행 상황 백업": "Back up progress", "붙여넣은 코드 불러오기": "Load pasted code", "벽 공유": "Share wall", "링크 복사": "Copy link", "도전하기": "Accept challenge", "자동": "Auto", "영상 저장": "Save video", "완등 영상": "Send video", "커리어 모드가 열렸어요": "Career mode unlocked", "도움말": "Help", "나가기": "Leave", "재생": "Play", "재생 위치": "Position", "이전 스테이지": "Previous stage", "다음 스테이지": "Next stage", "스피드 벽 (5°)": "Speed wall (5°)", "리드 벽 (12°)": "Lead wall (12°)", "슬랩 -14°": "Slab -14°", "케이브 뒷벽": "Cave back wall", "90° 루프": "90° roof", "코너 왼쪽": "Corner, left", "코너 오른쪽": "Corner, right", "아레트 왼쪽": "Arete, left", "아레트 오른쪽": "Arete, right", "지구력벽 18°": "Endurance wall 18°", "양손 동시 캐치: 다이노 게이지가 뜨면 반대쪽 코디 홀드를 탭해 두 손으로 동시에 잡으세요. 한 손만 닿으면 미끄러집니다.": "Double-hand catch: when the power gauge appears, tap the other coordination hold to catch both at once. One hand alone slips off.", "더블 클러치: 스치는 홀드는 2.4초만 버팁니다. 잡자마자 바로 다음 홀드로 이어 가세요.": "Double clutch: the hold in between lasts only 2.4 s. Catch it and go straight to the next one.", "런앤점프: 매트에서 출발합니다. 멀리 있는 홀드를 탭하고 게이지에 맞춰 달려가 뛰어 잡으세요.": "Run and jump: you start from the mat. Tap the far hold, then time the gauge to run and jump to it.", "스윙 컨트롤: 옆으로 멀리 뛰어 잡으면 발이 떨어지며 크게 흔들립니다. 바늘이 끝까지 갔을 때 탭해서 버티세요.": "Swing control: a long sideways jump cuts your feet and you swing hard. Tap when the needle reaches the end to hold on.", "달려가 뛰면서 두 코디 홀드를 양손으로 동시에 잡으세요 (게이지가 뜨면 두 번째 홀드 탭).": "Run, jump and catch both coordination holds at once (tap the second one when the gauge appears).", "클러치 홀드를 스치고 바로 스윙 홀드로 뛰세요. 흔들림은 타이밍 탭으로 버팁니다.": "Touch the clutch hold and jump straight on to the swing hold. Hold the swing with a well-timed tap.", "코디 홀드 (양손 동시)": "Coordination hold (both hands)", "클러치 홀드 (2.4초만 버팀)": "Clutch hold (2.4 s only)", "스윙 홀드": "Swing hold", "양손 동시 캐치 — 반대손이 짝 홀드를 함께 잡습니다. 타이밍만 맞추세요!": "Double-hand catch — the other hand goes for the paired hold by itself. Just get the timing right!", "스톱 패드 터치!": "Buzzer hit!", "코스 선택": "Choose a course", "릴레이 — 세 문제를 쉬지 않고 이어서 완등! 떨어지면 첫 문제부터 다시 시작합니다.": "Relay — send three problems back to back! Fall and you start again from the first one.", "실내 — 내 최고 기록은 고스트로 함께 오릅니다": "Indoor — race the ghost of your best run", "내가 만든 루트": "My routes", "리드 벽": "Lead wall", "코스 목록": "Course list", "저장됨": "Saved", "벽 저장": "Save wall", "링크로 공유": "Share link", "실내 짐": "Indoor gym", "위로 1.5m": "Up 1.5 m", "아래로 1.5m": "Down 1.5 m", "회전": "Rotate", "삭제": "Delete", "되돌리기": "Undo", "볼륨 작게": "Smaller volume", "볼륨 크게": "Bigger volume", "손가락 힘": "Fingers", "유연성": "Flexibility", "하체 힘": "Legs", "랜덤": "Random", "입문 릴레이": "Rookie relay", "중급 릴레이": "Pro relay", "고수 릴레이": "Expert relay", "입문자": "Newcomer", "로컬 클라이머": "Local Climber", "레드포인터": "Redpointer", "프로젝터": "Projector", "모든 보상을 받았어요": "You have every reward", "물결": "Waves", "인터벌": "Intervals", "순간 이동": "Jumps", "흔들림": "Gusts", "사다리": "Ladder", "계단": "Steps", "랜덤 높이": "Random heights", "움직이는 목표": "Moving target", "가속 게이지": "Speeding gauge", "한 번에": "One shot", "A 이상이면 다음 단계로 올라가요": "Grade A or better moves you up a stage", "최고 단계예요": "Top stage", "근육이 지쳤어요. 내일까지 효과 25%": "Tired muscles: 25% value until tomorrow", "놓쳤어요!": "Missed!", "오른발 하이스텝": "Right high step", "왼발 하이스텝": "Left high step", "옆구리 뻗기": "Side reach", "코삭 런지": "Cossack lunge", "바닥 짚기": "Floor touch", "쥐났어요!": "Cramp!", "힘 부족": "Too weak", "너무 셌어요": "Too strong", "S자 서킷": "S circuit", "지그재그": "Zigzag", "원형 서킷": "Round circuit", "오르락내리락": "Up and down", "아직 멀어요. 발을 먼저 옮기세요": "Still too far. Move your feet first", "발이 닿지 않는 홀드예요": "Your foot can't reach that hold", "발이 불안해요. 팔이 빨리 지쳐요": "Shaky feet: your arms tire fast", "발 보통": "Feet OK", "발이 든든해요": "Solid feet", "아직 완등 기록이 없어요. 먼저 완등하면 내 기록이 도전 목표로 함께 전달됩니다.": "No send yet. Climb it first and your time becomes the target.", "도전장이 도착했어요": "You have been challenged", "리드 벽 15m": "15 m lead wall", "아직 완등한 사람이 없어요": "No one has sent it yet", "녹화 중": "Recording", "자연": "Natural rock", "저장된 루트 불러오기": "Load a saved route", "개인 최고 높이 갱신!": "New personal high point!", "더 높은 곳에 놓으세요": "place it higher", "다시 시작하면 튜토리얼이 처음부터 이어집니다": "the tutorial starts over when you restart", "타임어택에서 플레이할 수 있어요": "you can play it in Time Attack", "시작 손·발과 TOP을 정하면 플레이할 수 있어요": "set the start hands, feet and TOP to play it", "착용 중": "Wearing", "최고": "Best", "표준 능력치": "Standard stats", "단계": "Stage", "처음부터 다시": "Start over", "보상 내역": "Rewards", "그래픽:": "Graphics"};
function trE(s){if(s&&s.includes(' · ')&&/아레트|코너|케이브|슬랩|지구력벽|루프/.test(s)&&!Object.prototype.hasOwnProperty.call(EN_EX,s.trim()))return s.split(' · ').map(trE).join(' · ');if(LANG==='ko'||!s||!HAN.test(s))return s;let r=trc.get(s);if(r!==undefined)return r;r=s;const t=s.trim();
 const HO=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),u=t.replace(/^[^가-힣A-Za-z0-9+(]+/,'');if(HO(EN68,t))r=s.replace(t,()=>EN68[t]);else if(HO(EN_EX,t))r=s.replace(t,()=>EN_EX[t]);else if(u&&HO(EN68,u))r=s.replace(u,()=>EN68[u]);else if(u&&HO(EN_EX,u))r=s.replace(u,()=>EN_EX[u]);
 else{for(const [k,v] of EN_D)if(r.includes(k))r=r.split(k).join(v);for(const [re,b] of EN_RX)r=r.replace(re,b);r=r.replace(/ {2,}/g,' ')}
 if(trc.size>2000)trc.clear();trc.set(s,r);return r}
{
 const skip=n=>{for(let p=n.nodeType===3?n.parentNode:n;p&&p!==document;p=p.parentNode)if(p.nodeType===1&&(p.hasAttribute('data-nt')||p.tagName==='SCRIPT'||p.tagName==='STYLE'))return true;return false};
 const ATT=['placeholder','aria-label','title'];
 const fixNode=n=>{if(n.nodeType===3){if(HAN.test(n.nodeValue)&&!skip(n)){const r=tr(n.nodeValue);if(r!==n.nodeValue)n.nodeValue=r}}
  else if(n.nodeType===1){if(skip(n))return;for(const a of ATT){const v=n.getAttribute(a);if(v&&HAN.test(v)){const r=tr(v);if(r!==v)n.setAttribute(a,r)}}for(let c=n.firstChild;c;c=c.nextSibling)fixNode(c)}};
 const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fixNode(m.target);else if(m.type==='attributes')fixNode(m.target);else m.addedNodes.forEach(fixNode)}});
 mo.observe(document.body,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:ATT});
 fixNode(document.body);document.title='CRUX : Beyond the Hold';
}
const GA_ID='';/* GA4 측정 ID(G-XXXX)를 넣으면 활성화 */
function track(n,p){try{const k='crux.stat.v1',st=JSON.parse(localStorage.getItem(k)||'{}');st.ev=st.ev||{};st.ev[n]=(st.ev[n]||0)+1;localStorage.setItem(k,JSON.stringify(st));if(GA_ID&&window.gtag)gtag('event',n,p||{})}catch(e){}}
if(GA_ID){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true});const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(g)}
try{const k='crux.stat.v1',st=JSON.parse(localStorage.getItem(k)||'{}'),d=new Date().toISOString().slice(0,10);st.first=st.first||d;st.days=st.days||[];if(!st.days.includes(d))st.days.push(d);st.days=st.days.slice(-60);localStorage.setItem(k,JSON.stringify(st))}catch(e){}
function setLang(l){try{localStorage.setItem('crux.lang',l)}catch(e){}location.reload()}

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const Y=V(0,1,0);
// ---------- renderer / scene ----------
const cv=$('c');
const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,TOUCH?1.5:2));
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
ren.outputColorSpace=THREE.SRGBColorSpace;ren.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x1b1d22);scene.fog=new THREE.Fog(0x1b1d22,14,30);
const cam=new THREE.PerspectiveCamera(50,1,.05,60);
let vOff=0;function viewOff(){const want=state==='set'&&document.body.classList.contains('drawer')&&VW()>560?Math.round(Math.min(280,VW()*.4)/2):0;if(want===vOff)return;vOff=want;if(want)cam.setViewOffset(VW(),VH(),-want,0,VW(),VH());else cam.clearViewOffset();cam.updateProjectionMatrix()}
function resize(){window.__rot();vOff=-1;ren.setSize(VW(),VH());cam.aspect=VW()/VH();cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const hemi=new THREE.HemisphereLight(0xfff4e0,0x30343c,.9);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,2.2);sun.position.set(2.5,8,7);sun.castShadow=true;
sun.shadow.mapSize.set(TOUCH?1024:2048,TOUCH?1024:2048);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-2,near:1,far:20});sun.shadow.bias=-.0004;sun.shadow.normalBias=.022;
scene.add(sun);
const fill=new THREE.PointLight(0xffe2b0,18,14);fill.position.set(-3,4,4);scene.add(fill);

// ---------- wall panels ----------
const A30=Math.PI/6;
const PAN=[
 {id:0,oh:0,nm:'수직벽',x0:-4.5,u:V(0,1,0),n:V(0,0,1),h:4.5},
 {id:1,oh:1,nm:'30° 오버행',x0:0,u:V(0,Math.cos(A30),Math.sin(A30)),n:V(0,-Math.sin(A30),Math.cos(A30)),h:4.6}];
let TALLP=null;const panelAt=x=>TALLP||(SOLO?soloAt(x):0)||(x<0?PAN[0]:PAN[1]);
const wallPt=(pn,s,t)=>pn.o?pn.o.clone().addScaledVector(pn.r,s).addScaledVector(pn.u,t):V(s,0,0).addScaledVector(pn.u,t);
function wallDist(p){if(SOLO)return soloDist(p);const pn=panelAt(p.x);return{d:p.dot(pn.n),n:pn.n}}
const OCC=[];const occ=(m,g)=>{m.updateWorldMatrix(true,true);OCC.push({m,g,b:new THREE.Box3().setFromObject(m)})};
// ---------- environment assets ----------
const TXI=window.CRUX_TEX||{},TXL={},texImg=(k,cb)=>{if(!TXI[k])return;const q=TXL[k]||(TXL[k]={im:null,cb:[]});if(q.im)return cb(q.im);q.cb.push(cb);if(q.cb.length>1)return;const im=new Image();im.onload=()=>{q.im=im;q.cb.forEach(f=>f(im));q.cb=[]};im.src=TXI[k]};
const ANI=Math.min(8,ren.capabilities.getMaxAnisotropy()),cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const cTex=(c,rx=1,ry=1,srgb=true)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=ANI;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const ROCKT=new THREE.Texture();ROCKT.wrapS=ROCKT.wrapT=THREE.RepeatWrapping;ROCKT.anisotropy=ANI;texImg('rock',im=>{const N=TOUCH?512:1024,[c,g]=cvs(N,N);g.drawImage(im,0,0,N,N);const d=g.getImageData(0,0,N,N),a=d.data,h=new Float32Array(N*N),K=N/1024*3.2;for(let i=0;i<h.length;i++)h[i]=a[i*4+1]*.55+a[i*4+2]*.55;
 for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){const l=h[y*N+(x+N-1)%N],r=h[y*N+(x+1)%N],u=h[((y+N-1)%N)*N+x],w=h[((y+1)%N)*N+x],t=a[i*4]/255,cr=a[i*4+2]/255;a[i*4]=255*Math.min(1,(.30+.62*t)*(.42+.66*cr));a[i*4+1]=128+(l-r)*K;a[i*4+2]=128+(w-u)*K;a[i*4+3]=255}
 g.putImageData(d,0,0);ROCKT.image=c;ROCKT.needsUpdate=true});
const SKYT=new THREE.Texture();SKYT.wrapS=THREE.RepeatWrapping;SKYT.colorSpace=THREE.SRGBColorSpace;SKYT.anisotropy=ANI;
const SKYM=new THREE.MeshBasicMaterial({map:SKYT,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false});
const mkDome=()=>{const g=new THREE.SphereGeometry(50,48,36),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const el=Math.asin(p.getY(i)/50)*57.29578;u.setY(i,(el+22)/70)}const m=new THREE.Mesh(g,SKYM);m.scale.x=1;m.frustumCulled=false;m.renderOrder=-10;m.onBeforeRender=(r,s,c)=>m.matrixWorld.setPosition(c.position.x,c.position.y,c.position.z);return m};
// studio-style environment maps: soft ceiling strips for the gym, sunset for the rock
const PM=new THREE.PMREMGenerator(ren);let ENVG=null,ENVR=null;
{const s=new THREE.Scene(),bx=(w,h,d,x,y,z,c,k=1)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);s.add(m)};
 bx(22,9,22,0,4,0,0x6b6762,.42);bx(20,.1,20,0,-.2,0,0x39404e,.5);for(let i=-2;i<=2;i++){bx(.7,.05,14,i*3.6,7.6,0,0xfff0d8,7)}bx(.1,2.4,12,-10.5,4.6,0,0xffa868,2.6);bx(.1,2.4,12,10.5,4.6,0,0x9fb4ff,1.2);
 ENVG=PM.fromScene(s,.03).texture;s.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
scene.environment=ENVG;
texImg('sky',im=>{SKYT.image=im;SKYT.needsUpdate=true;const s=new THREE.Scene();s.add(mkDome());const g=new THREE.Mesh(new THREE.CircleGeometry(40,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x4a4034}));g.position.y=-3;s.add(g);ENVR=PM.fromScene(s,.02,.1,100).texture;if(ROCKON)scene.environment=ENVR});
var ROCKON=false,LITEQ=false;const LITE=[],RMS=[];const liteSet=v=>{LITEQ=v;LITE.forEach(o=>o.visible=!v);RMS.forEach(m=>{m.defines=m.defines||{};if(v)m.defines.RLITE=1;else delete m.defines.RLITE;m.needsUpdate=true})};const lite=o=>{LITE.push(o);o.visible=!LITEQ;return o};
// rounded box (flat back option for wall holds)
function rbox(w,h,d,r,sx=8,sy=6,sz=6,flat=false){const g=new THREE.BoxGeometry(w,h,d,sx,sy,sz),p=g.attributes.position,n=g.attributes.normal,a=w/2-r,b=h/2-r,c=d/2-r,v=new THREE.Vector3(),q=new THREE.Vector3();
 // move the outer rows of vertices onto the rounding so it stays smooth with few segments
 const sn=(t,H,I,S)=>{const k=Math.round((t/H+1)/2*S),e=2;if(k<e||k>S-e){const f=k<e?k/e:(S-k)/e;return Math.sign(t)*(H-(H-I)*f)}return t/H*I*(S/(S-2*e||1))*1};
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.set(sn(v.x,w/2,a,sx),sn(v.y,h/2,b,sy),sn(v.z,d/2,c,sz));q.set(THREE.MathUtils.clamp(v.x,-a,a),THREE.MathUtils.clamp(v.y,-b,b),THREE.MathUtils.clamp(v.z,flat?-d/2:-c,c));const e=v.clone().sub(q),L=e.length();if(L>1e-6){e.divideScalar(L);p.setXYZ(i,q.x+e.x*r,q.y+e.y*r,q.z+e.z*r);n.setXYZ(i,e.x,e.y,e.z)}else p.setXYZ(i,v.x,v.y,v.z)}
 return g}
// average normals of coincident vertices (icosahedron based shapes are not indexed)
function smoothN(g){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,M=new Map(),K=i=>Math.round(p.getX(i)*2e4)+','+Math.round(p.getY(i)*2e4)+','+Math.round(p.getZ(i)*2e4);
 for(let i=0;i<p.count;i++){const k=K(i),a=M.get(k)||[0,0,0];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);M.set(k,a)}
 for(let i=0;i<p.count;i++){const a=M.get(K(i)),l=Math.hypot(...a)||1;n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}return g}
const [GRC,GRX]=cvs(128,128);{const d=GRX.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=118+Math.random()*90-(Math.random()<.06?90:0);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}GRX.putImageData(d,0,0)}
const GRIT=cTex(GRC,5,3,false),GRITW=cTex(GRC,24,24,false);
const [CHC,CHX]=cvs(128,128);{const g=CHX.createRadialGradient(64,64,6,64,64,62);g.addColorStop(0,'rgba(255,255,255,.62)');g.addColorStop(.45,'rgba(255,255,255,.26)');g.addColorStop(1,'rgba(255,255,255,0)');CHX.fillStyle=g;CHX.fillRect(0,0,128,128);const d=CHX.getImageData(0,0,128,128);for(let i=3;i<d.data.length;i+=4)d.data[i]*=.45+Math.random()*.75;CHX.putImageData(d,0,0)}
const CHMR=new THREE.MeshStandardMaterial({map:null,color:0xffffff,transparent:true,opacity:1,depthWrite:false,roughness:1,emissive:0xffffff,emissiveIntensity:.10,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
const CHM=new THREE.MeshStandardMaterial({map:cTex(CHC),transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),CHG=new THREE.PlaneGeometry(1,1);CHMR.map=CHM.map;CHMR.emissiveMap=CHM.map;
// painted birch panels: grain, seams, T-nut holes, screws
function plyTex(base,dot,wood=1){
 const S=TOUCH?768:1024,[c,g]=cvs(S,S),t=cTex(c),k=S/1024;
 const draw=im=>{g.globalCompositeOperation='source-over';g.fillStyle=base;g.fillRect(0,0,S,S);
  if(im){g.globalAlpha=wood;g.globalCompositeOperation=wood<1?'multiply':'source-over';g.drawImage(im,0,0,S,S);g.globalAlpha=1;if(wood===1){g.globalCompositeOperation='multiply';g.fillStyle=base;g.fillRect(0,0,S,S)}g.globalCompositeOperation='source-over'}
  const sh=g.createLinearGradient(0,0,0,S);sh.addColorStop(0,'rgba(255,255,255,.05)');sh.addColorStop(1,'rgba(0,0,0,.07)');g.fillStyle=sh;g.fillRect(0,0,S,S);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=(64+i*128)*k,y=(64+j*128)*k;g.fillStyle='rgba(0,0,0,.20)';g.beginPath();g.arc(x,y,7.6*k,0,7);g.fill();g.fillStyle=dot;g.beginPath();g.arc(x,y,5*k,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1.2*k;g.beginPath();g.arc(x,y+.6*k,7.4*k,.35,2.8);g.stroke()}
  g.fillStyle='rgba(0,0,0,.42)';g.fillRect(0,0,S,2.4*k);g.fillRect(0,0,2.4*k,S);g.fillStyle='rgba(255,255,255,.20)';g.fillRect(0,2.4*k,S,2*k);g.fillRect(2.4*k,0,2*k,S);
  for(const a of[0,1,2,3])for(const e of[16,S/k-16]){for(const[x,y]of[[128+a*256,e],[e,128+a*256]]){g.fillStyle='rgba(60,56,50,.55)';g.beginPath();g.arc(x*k,y*k,3.6*k,0,7);g.fill()}}
  t.needsUpdate=true};
 draw();texImg('wood',draw);return t}
const paneMat=(tex,r=.62)=>new THREE.MeshStandardMaterial({map:tex,roughness:r,bumpMap:GRITW,bumpScale:.35,envMapIntensity:.55});
// ---------- gym interior shared by every indoor wall ----------
const PADM=[];function padMat(){if(PADM[0])return PADM;const S=512,[c,g]=cvs(S,S);g.fillStyle='#2a3f74';g.fillRect(0,0,S,S);
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,20'},${Math.random()*.035})`;g.fillRect(Math.random()*S,Math.random()*S,Math.random()*60,1+Math.random()*2)}
 g.strokeStyle='rgba(8,12,30,.75)';g.lineWidth=3;g.strokeRect(14,14,S-28,S-28);g.setLineDash([7,5]);g.strokeStyle='rgba(210,222,255,.38)';g.lineWidth=1.6;g.strokeRect(22,22,S-44,S-44);g.setLineDash([]);
 g.save();g.translate(S/2,S*.84);g.textAlign='center';g.fillStyle='rgba(255,255,255,.72)';g.font='italic 900 62px system-ui,sans-serif';g.fillText('CRUX',0,0);g.fillStyle='#ffb02e';g.fillRect(-74,12,148,5);g.restore();
 for(let i=0;i<26;i++){const x=60+Math.random()*390,y=40+Math.random()*240,r=14+Math.random()*34,q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,'rgba(255,255,255,.10)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
 const top=new THREE.MeshStandardMaterial({map:cTex(c),roughness:.52,bumpMap:GRITW,bumpScale:.25,envMapIntensity:.7}),side=new THREE.MeshStandardMaterial({color:0x1c2a50,roughness:.5,envMapIntensity:.7});
 PADM.push(side,side,top,side,side,side);return PADM}
function pads(g){const G=rbox(3.08,.32,4,.05,8,6,8);for(let i=0;i<3;i++){const m=new THREE.Mesh(G,padMat());m.position.set(-3.1+i*3.1,.16,2);m.receiveShadow=true;g.add(m)}}
let FLT=null;function gymFloor(){if(!FLT){const S=512,[c,g]=cvs(S,S);g.fillStyle='#43464d';g.fillRect(0,0,S,S);for(let i=0;i<5200;i++){const v=Math.random();g.fillStyle=v<.12?'rgba(255,190,90,.5)':v<.3?'rgba(170,190,220,.42)':v<.65?'rgba(20,22,26,.5)':'rgba(120,124,132,.4)';g.fillRect(Math.random()*S,Math.random()*S,1+Math.random()*2.4,1+Math.random()*2.4)}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,S,2);g.fillRect(0,0,2,S);FLT=cTex(c,20,20)}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({map:FLT,roughness:.42,envMapIntensity:.55}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;return m}
const WLT={};function wallTex(kind,w,h){const k=kind+w+'x'+h;if(WLT[k])return WLT[k];const px=TOUCH?56:80,W=Math.min(2048,Math.round(w*px)),H=Math.round(W*h/w),u=W/w,[c,g]=cvs(W,H),t=cTex(c);
 const draw=im=>{const l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'#5c5a5e');l.addColorStop(.55,'#8b8783');l.addColorStop(1,'#77736f');g.fillStyle=l;g.fillRect(0,0,W,H);
  if(im){g.globalAlpha=.16;g.globalCompositeOperation='luminosity';for(let x=0;x<W;x+=u*3)for(let y=0;y<H;y+=u*3)g.drawImage(im,x,y,u*3+1,u*3+1);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  const y0=H-1.5*u;g.fillStyle='#33363f';g.fillRect(0,y0,W,H-y0);g.fillStyle='#ff8a1f';g.fillRect(0,y0-.1*u,W,.1*u);
  // diagonal mountain graphic
  g.save();g.globalAlpha=.9;const pk=(x,s,cl)=>{g.fillStyle=cl;g.beginPath();g.moveTo(x-s*1.25,y0-.1*u);g.lineTo(x,y0-s);g.lineTo(x+s*1.4,y0-.1*u);g.fill()};
  if(kind!=='side'){pk(W*.2,2.3*u,'#3b3e49');pk(W*.36,3.1*u,'#2d303a');pk(W*.8,2.7*u,'#343742');pk(W*.66,1.8*u,'#454856')}else{pk(W*.25,1.9*u,'#3b3e49');pk(W*.75,2.2*u,'#343742')}g.restore();
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
  if(kind==='back'){g.font=`italic 900 ${1.75*u}px system-ui,sans-serif`;g.fillText('CRUX',W*.5,H-4.35*u);g.font=`800 ${.34*u}px system-ui,sans-serif`;g.fillStyle='#ffb02e';g.fillText('B E Y O N D   T H E   H O L D',W*.5,H-3.2*u)}
  t.needsUpdate=true};draw();texImg('rock',draw);return WLT[k]=t}
// x half-width, z back, z front, height
function mkRoom(g,X,z0,z1,H){const D=z1-z0,zc=(z0+z1)/2,bm=new THREE.MeshStandardMaterial({color:0x23252b,roughness:.55,metalness:.35}),W=(kind,w,ry,x,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,H),new THREE.MeshStandardMaterial({map:wallTex(kind,w,H),roughness:.9,envMapIntensity:.7}));m.rotation.y=ry;m.position.set(x,H/2,z);g.add(m);return m};
 const L=W('side',D,Math.PI/2,-X,zc),R=W('side',D,-Math.PI/2,X,zc),B=W('back',2*X,0,0,z0),F=W('front',2*X,Math.PI,0,z1);
 // sunset windows
 const wy=Math.min(H-2.1,H*.68)-H/2,wh=Math.min(2.6,H*.3),wn=3,ww=D/wn-.9;for(const[s,m]of[[-1,L],[1,R]]){for(let i=0;i<wn;i++){const q=new THREE.PlaneGeometry(ww,wh),uv=q.attributes.uv,uo=(s<0?.36:.86)+i*.075;for(let k=0;k<4;k++)uv.setXY(k,uo+uv.getX(k)*.085,.24+uv.getY(k)*.34);
   const p=new THREE.Mesh(q,new THREE.MeshBasicMaterial({map:SKYT,fog:false,toneMapped:false}));p.position.set(-D/2+(i+.5)*D/wn,wy,.03);m.add(p);
   const fr=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,.12),bm,6),M=new THREE.Matrix4(),Q=new THREE.Quaternion();[[0,wh/2,ww+.12,.1],[0,-wh/2,ww+.12,.1],[-ww/2,0,.1,wh],[ww/2,0,.1,wh],[-ww/6,0,.06,wh],[ww/6,0,.06,wh]].forEach(([x,y,a,b],k)=>fr.setMatrixAt(k,M.compose(V(x,y,0),Q,V(a,b,1))));p.add(fr)}}
 // training walls with decorative holds on the side and front walls
 const HC=[0xf2c230,0x2f7de1,0xe8508a,0x36b37e,0xf08a24,0x8a5cd6,0xd7263d],r=(()=>{let s=91;return()=>(s=(s*16807)%2147483647)/2147483647})(),ph=Math.min(H-3.6,4.2),bt=plyTex('#d9d2c4','#5d564a',.55);bt.repeat.set(3.4/1.5,ph/1.5);
 const dh=smoothN(new THREE.IcosahedronGeometry(1,2)),hm=new THREE.MeshStandardMaterial({roughness:.6});
 const deco=(par,x,w)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(w,ph,.16),[bm,bm,bm,bm,paneMat(bt,.8),bm]);p.position.set(x,-H/2+ph/2+.02,.3);p.rotation.x=.10;par.add(p);const n=34,im=new THREE.InstancedMesh(dh,hm,n),M=new THREE.Matrix4(),Q=new THREE.Quaternion();
   for(let k=0;k<n;k++){const a=.05+r()*.09;Q.setFromEuler(new THREE.Euler(0,0,r()*6));im.setMatrixAt(k,M.compose(V((r()-.5)*(w-.3),(r()-.5)*(ph-.3),.09),Q,V(a*1.3,a*.8,a*.7)));im.setColorAt(k,new THREE.Color(HC[(r()*HC.length)|0]))}p.add(im)};
 deco(F,-X*.55,3.4);deco(F,0,3.4);deco(F,X*.55,3.4);deco(L,-D*.18,3.4);deco(R,D*.18,3.4);
 // ceiling, trusses, LED strips
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(2*X,D),new THREE.MeshStandardMaterial({color:0x2b2c32,roughness:1}));ce.rotation.x=Math.PI/2;ce.position.set(0,H,zc);g.add(ce);
 const nt=Math.round(D/3.4),tr=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),bm,nt*(2+16)),M=new THREE.Matrix4(),Q=new THREE.Quaternion();let k=0;
 for(let i=0;i<nt;i++){const z=z0-zc+(i+.5)*D/nt;for(const y of[.12,.62]){Q.identity();tr.setMatrixAt(k++,M.compose(V(0,z*1,y),Q,V(2*X,.09,.09)))}for(let j=0;j<16;j++){Q.setFromAxisAngle(V(0,1,0),j%2?.72:-.72);tr.setMatrixAt(k++,M.compose(V(-X+(j+.5)*2*X/16,z,.37),Q,V(.05,.05,.66)))}}ce.add(tr);
 const nl=5,li=new THREE.InstancedMesh(new THREE.BoxGeometry(.16,D*.78,.07),new THREE.MeshBasicMaterial({color:new THREE.Color(0xfff0d6).multiplyScalar(2.2)}),nl);for(let i=0;i<nl;i++)li.setMatrixAt(i,M.makeTranslation((i-(nl-1)/2)*2*X/nl,0,.8));ce.add(li);
 // gear bench
 const wd=new THREE.MeshStandardMaterial({color:0xc79a62,roughness:.6});for(const s of[-1,1]){const b=new THREE.Mesh(rbox(.42,.07,2.4,.02),wd);b.position.set(s*(X-1.1),.46,zc+1.6);b.castShadow=true;g.add(b);for(const q of[-.9,.9]){const l=new THREE.Mesh(new THREE.BoxGeometry(.36,.44,.06),bm);l.position.set(s*(X-1.1),.22,zc+1.6+q);g.add(l)}}
 for(const m of[L,R,B,F,ce])occ(m,g)}
function basis(r,u,n){return new THREE.Matrix4().makeBasis(r,u,n)}
const ENV0=scene.children.length,wallMeshes=[];
for(const pn of PAN){
 const tex=plyTex(pn.id?'#e3e9f1':'#fff6e6',pn.id?'#4a505a':'#5a4a33',pn.id?.26:1);tex.repeat.set(3,pn.h/1.5);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(4.5,pn.h),paneMat(tex));
 m.applyMatrix4(basis(V(1,0,0),pn.u,pn.n));m.position.copy(wallPt(pn,pn.x0+2.25,pn.h/2));m.receiveShadow=true;scene.add(m);m.userData.pn=pn;wallMeshes.push(m)}
{// side fill between panels + caps
 const top=wallPt(PAN[1],0,PAN[1].h);
 const g=new THREE.BufferGeometry().setFromPoints([V(0,0,-.01),top,V(0,4.5,top.z),V(0,0,-.01),V(0,4.5,top.z),V(0,4.5,-.01)]);g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x4a5470,side:THREE.DoubleSide,roughness:.7}));m.receiveShadow=true;scene.add(m);
 const beam=new THREE.Mesh(new THREE.BoxGeometry(9.4,.18,top.z+.3),new THREE.MeshStandardMaterial({color:0x3a4152,roughness:.7}));beam.position.set(0,4.6,top.z/2);scene.add(beam);
 for(const x of[-4.55,4.55]){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,4.7,top.z+.3),beam.material);p.position.set(x,2.3,top.z/2-(x<0?top.z/2:0));if(x<0){p.scale.z=.15/(top.z+.3);p.position.z=0}scene.add(p)}}
// gym
const gym=new THREE.Group();scene.children.slice(ENV0).forEach(o=>gym.add(o));scene.add(gym);gym.children.forEach(o=>{if(o.isMesh&&!wallMeshes.includes(o))occ(o,gym)});
let MAT_TOP=.32;gym.add(gymFloor());pads(gym);mkRoom(gym,10,-6.5,11,8.4);
// ---------- 높은 벽 (스피드 5° · 리드 12°, 높이 15m) ----------
{const mk=(id,nm,deg,h)=>{const a=deg*Math.PI/180;return{id,oh:Math.min(1,deg/30),nm,x0:-2.25,u:V(0,Math.cos(a),Math.sin(a)),n:V(0,-Math.sin(a),Math.cos(a)),h,deg}};PAN.push(mk(2,'스피드 벽 (5°)',5,15.5),mk(3,'리드 벽 (12°)',12,15),mk(4,'리드 벽 (22°)',22,15),mk(5,'리드 벽 (32°)',32,15))}
const TALLG={},TALLW={};const envArg=e=>e==='rock'?true:e==='lead'?3:SOLOD[e]?e:false;
const SPT={};
const GHK='crux.ghost.v1';var GH=null,ghRec=null,ghG=null;const GHS=[];
var HEADA={y:0,p:0},_hq=new THREE.Quaternion(),_he=new THREE.Euler();
function ghPts(){const nk=neck.position,h=nk.clone().add(nk.clone().sub(P).normalize().multiplyScalar(.16*B.k));return[P,nk,h,...L.flatMap(l=>[l.root,l.mid,l.end])]}
function ghMake(){if(ghG)return;ghG=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0x7fd8ff,transparent:true,opacity:.45,depthWrite:false});
 for(let i=0;i<11;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1,8).translate(0,.5,0),m);ghG.add(c);GHS.push(c)}
 const hd=new THREE.Mesh(new THREE.SphereGeometry(.12,14,10),m);ghG.add(hd);GHS.push(hd);ghG.visible=false;scene.add(ghG)}
const GSEG=[[0,1],[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14],[1,3],[1,6]];
function ghShow(fr){ghMake();const ox=route===8?3.3:0,p=i=>V(fr[i*3]-ox,fr[i*3+1],fr[i*3+2]);GSEG.forEach(([a,b],k)=>{const A=p(a),Bv=p(b),d=Bv.clone().sub(A),len=d.length()||.001;const c=GHS[k];c.position.copy(A);c.quaternion.setFromUnitVectors(Y,d.divideScalar(len));c.scale.set(1,len,1)});GHS[11].position.copy(p(2));ghG.visible=true}
const GHX='crux.gh.',ghKey=()=>taMode&&!RL?GHX+RK():'';let ghK=null,ghA=null;
const ghPack=fr=>{const a=new Int16Array(fr.flat().map(v=>Math.round(v*1000))),b=new Uint8Array(a.buffer);let o='';for(let i=0;i<b.length;i+=4096)o+=String.fromCharCode(...b.subarray(i,i+4096));return btoa(o)};
const ghUnpack=t=>{const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Int16Array(u.buffer)};
function ghTick(){const k=ghKey();if(!k||!['play','flight','swing','charge','sent','fall'].includes(state)){if(ghG)ghG.visible=false;return}
 const sl=state==='sent'&&route===8;if(k!==ghK&&!sl){ghK=k;ghA=null;const o=LS.get(k);if(o&&o.d)try{ghA={t:o.t,a:ghUnpack(o.d)}}catch(e){}}
 const t=cdT>0?0:sl?(performance.now()-t0)/1000:tNow,FP=8;if(state!=='sent'){if(cdT>0)ghRec=null;else{if(!ghRec)ghRec={fr:[]};const f=Math.floor(t*FP);while(f>ghRec.fr.length-1&&ghRec.fr.length<FP*90)ghRec.fr.push(ghPts().flatMap(v=>[v.x,v.y,v.z]))}}
 if(!ghA||state==='sent'&&!(sl&&t<ghA.t+1.5)){if(ghG)ghG.visible=false;return}
 const n=ghA.a.length/45,f=Math.min(n-1.001,t*FP),i=Math.max(0,Math.floor(f)),w=f-i,fr=[];for(let q=0;q<45;q++)fr.push((ghA.a[i*45+q]*(1-w)+ghA.a[Math.min(n-1,i+1)*45+q]*w)/1000);ghShow(fr);GHS[0].material.opacity=route===8?.45:.26}
function ghSave(t){const k=ghKey();if(!k||!ghRec||ghRec.fr.length<2)return;const o=LS.get(k);if(o&&o.t<=t){ghRec=null;return}try{LS.set(k,{t,d:ghPack(ghRec.fr)})}catch(e){}ghK=null;ghRec=null}
function spTimer(t){if(!SPT.c)return;const done=RP.on?RP.md===3:state==='sent',live=RP.on||state!=='sent'?t:(performance.now()-t0)/1000,g=SPT.g||0,gt=g?Math.min(live,g):0,gd=g>0&&live>=g,v=Math.floor(t*100)+'|'+Math.floor(gt*100)+done+gd;if(v===SPT.v)return;SPT.v=v;const q=SPT.c.getContext('2d');q.fillStyle='#0d0606';q.fillRect(0,0,512,96);q.shadowBlur=12;q.font='bold 70px monospace';q.textAlign='center';q.textBaseline='middle';
 const put=(s,x,ok)=>{q.fillStyle=q.shadowColor=ok?'#8dff3a':'#ff2a1a';q.fillText(s,x,52)},f=x=>x.toFixed(2).padStart(5,'0');put(g?f(gt):'--.--',128,gd);put(f(t),384,done);q.shadowBlur=0;SPT.m.material.map.needsUpdate=true}
function mkTall(pn){const g=new THREE.Group(),zt=wallPt(pn,0,pn.h).z;
 const SP=pn.id===2,WW=SP?6.7:4.5,WX=SP?-1.6:0,tex=plyTex(SP?'#eef0f3':'#dbe2ec','#5a5f68',SP?.14:.26);tex.repeat.set(WW/1.5,(pn.h+.2)/1.5);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(WW,pn.h+.2),paneMat(tex));m.applyMatrix4(basis(V(1,0,0),pn.u,pn.n));m.position.copy(wallPt(pn,WX,pn.h/2+.1));m.userData.pn=pn;TALLW[pn.id]=m;m.receiveShadow=true;g.add(m);
 g.add(gymFloor());pads(g);mkRoom(g,13,-5,17,18.5);
 const dk=new THREE.MeshStandardMaterial({map:plyTex('#8f9bb4','#5c667c',.35),roughness:.75,envMapIntensity:.7});dk.map.repeat.set(4,10);
 const sd=Math.max(7,zt+2.5);for(const x of SP?[-4.97,1.82]:[-2.4,2.4]){const w=new THREE.Mesh(new THREE.BoxGeometry(.14,pn.h+.6,sd),dk);w.position.set(x,(pn.h+.6)/2,sd/2-.1);g.add(w);occ(w,g)}
 if(pn.id===2){const bl=new THREE.MeshStandardMaterial({color:0x1f9be0,roughness:.6});for(const x of[-1.65]){const st=new THREE.Mesh(new THREE.BoxGeometry(.3,pn.h,.012),bl);st.applyMatrix4(basis(V(1,0,0),pn.u,pn.n));st.position.copy(wallPt(pn,x,pn.h/2)).addScaledVector(pn.n,.006);g.add(st)}
  const sign=(t,x)=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,64,64);q.strokeStyle='#333';q.lineWidth=3;q.strokeRect(2,2,60,60);q.fillStyle='#222';q.font='bold 44px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(t,32,35);
   const p=new THREE.Mesh(new THREE.PlaneGeometry(.32,.32),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));p.applyMatrix4(basis(V(1,0,0),pn.u,pn.n));p.position.copy(wallPt(pn,x,1.45)).addScaledVector(pn.n,.01);g.add(p)};sign('A',-4.4);sign('B',-1.25);
  const tc=document.createElement('canvas');tc.width=512;tc.height=96;const tm=new THREE.Mesh(new THREE.PlaneGeometry(3.3,.62),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(tc),toneMapped:false}));tm.applyMatrix4(basis(V(1,0,0),pn.u,pn.n));tm.position.copy(wallPt(pn,-1.65,pn.h+.12)).addScaledVector(pn.n,.06);g.add(tm);SPT.c=tc;SPT.m=tm;SPT.v=-1;spTimer(0);
  for(let k=1;k<=10;k++){const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.fillStyle='#1f5fbf';x.fillRect(0,0,64,64);x.fillStyle='#fff';x.font='bold 40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(k,32,34);
   const lb=new THREE.Mesh(new THREE.PlaneGeometry(.16,.16),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));lb.applyMatrix4(basis(V(1,0,0),pn.u,pn.n));lb.position.copy(wallPt(pn,-1.65,.2+1.5*(k-1)+.75)).addScaledVector(pn.n,.008);g.add(lb)}}
 const bm=new THREE.Mesh(new THREE.BoxGeometry(SP?6.8:4.9,.3,.5),dk);bm.position.set(SP?WX:0,pn.h+(SP?.62:.1),zt-(SP?.12:0));g.add(bm);occ(bm,g);
 for(let y=3;y<pn.h&&!SP;y+=3){const mk=new THREE.Mesh(new THREE.BoxGeometry(.5,.03,.01),new THREE.MeshBasicMaterial({color:0xffffff}));mk.position.copy(wallPt(pn,-2.1,y)).addScaledVector(pn.n,.004);mk.applyMatrix4(new THREE.Matrix4());g.add(mk)}
 scene.add(g);TALLG[pn.id]=g;return g}

// ---------- more bouldering walls: slab, 45 board, cave with a flat roof, corner, arete, endurance wall ----------
var SOLO=null,SOLOK='';const SOLOG={},SOLOD=(()=>{const rad=d=>d*Math.PI/180,X=V(1,0,0),tilt=(id,nm,deg,h,x)=>({id,oh:THREE.MathUtils.clamp(deg/30,0,2),nm,x0:-2.25,r:X,o:V(0,0,0),u:V(0,Math.cos(rad(deg)),Math.sin(rad(deg))),n:V(0,-Math.sin(rad(deg)),Math.cos(rad(deg))),h,deg,...(x||{})}),
  yaw=(id,nm,a,o,sd)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return{id,oh:0,nm,x0:-2.25,r:V(c,0,s),o,u:V(0,1,0),n:V(-s,0,c),h:4.5,deg:0,sd}};
 const HR=2.62,BA=15,zt=HR*Math.tan(rad(BA));PAN.push(tilt(6,'슬랩 -14°',-14,4.6),tilt(7,'45° 보드',45,4.6),tilt(8,'케이브 뒷벽',BA,HR/Math.cos(rad(BA))),{id:9,oh:2,nm:'90° 루프',x0:-2.25,r:X,o:V(0,HR,zt),u:V(0,0,1),n:V(0,-1,0),h:2.95,deg:90},yaw(10,'코너 왼쪽',-36,V(0,0,0),-1),yaw(11,'코너 오른쪽',36,V(0,0,0),1),yaw(12,'아레트 왼쪽',38,V(0,0,1.45),-1),yaw(13,'아레트 오른쪽',-38,V(0,0,1.45),1),tilt(14,'지구력벽 18°',18,4.4));
 {const lean=(id,nm,y0,z0,deg,h)=>({...tilt(id,nm,deg,h),o:V(0,y0,z0)}),_=0;
  // the two faces of the prow meet in one edge: both contain the same leaning line
  const pw=(id,nm,a,sd)=>{const e=V(0,Math.cos(rad(16)),Math.sin(rad(16))),h=V(Math.cos(rad(a)),0,Math.sin(rad(a))),n=V().crossVectors(h,e).normalize(),u=e,r=V().crossVectors(u,n).normalize();return{id,oh:.6,nm,x0:-2.25,r,o:V(0,0,.95),u,n,h:4.5,deg:18,sd}};
  PAN.push(tilt(15,'꺾인 벽 아래',0,1.75),lean(16,'꺾인 벽 40°',1.75,0,40,3.2),tilt(17,'협곡 아래 10°',10,1.70),lean(18,'협곡 처마 38°',1.70*Math.cos(rad(10)),1.70*Math.sin(rad(10)),38,3.2),pw(19,'프라우 왼쪽',36,-1),pw(20,'프라우 오른쪽',-36,1))}
 const P_=i=>PAN[i];return{slab:{ps:[P_(6)]},b45:{ps:[P_(7)]},cave:{ps:[P_(8),P_(9)],roof:1,HR,zt},rcave:{ps:[P_(8),P_(9)],roof:1,rock:1,HR,zt},corner:{ps:[P_(10),P_(11)],rock:1},arete:{ps:[P_(12),P_(13)],max:1},endu:{ps:[P_(14)]},kick:{ps:[P_(15),P_(16)],st:1},gorge:{ps:[P_(17),P_(18)],st:1,rock:1},prow:{ps:[P_(19),P_(20)],max:1}}})();
const _sd=V();function soloDist(p){let b=null;for(const pn of SOLO.ps){const d=_sd.copy(p).sub(pn.o).dot(pn.n);if(!b||(SOLO.max?d>b.d:d<b.d))b={d,n:pn.n}}return b}
const soloAt=x=>SOLO.ps.length>1&&SOLO.ps[0].sd?(x<0?SOLO.ps[0]:SOLO.ps[1]):SOLO.ps[0];
function triTex(cols,n=7){const[c,g]=cvs(512,512),s=512/n;let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let k=0;k<2;k++){g.fillStyle=cols[(r()*cols.length)|0];g.beginPath();if((x+y)%2){k?(g.moveTo(x*s,y*s),g.lineTo(x*s+s,y*s),g.lineTo(x*s+s,y*s+s)):(g.moveTo(x*s,y*s),g.lineTo(x*s,y*s+s),g.lineTo(x*s+s,y*s+s))}else{k?(g.moveTo(x*s+s,y*s),g.lineTo(x*s,y*s),g.lineTo(x*s,y*s+s)):(g.moveTo(x*s+s,y*s),g.lineTo(x*s+s,y*s+s),g.lineTo(x*s,y*s+s))}g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=1.6;g.stroke()}
 g.fillStyle='rgba(0,0,0,.42)';for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.beginPath();g.arc(16+x*32,16+y*32,2.1,0,7);g.fill()}return cTex(c)}
function boardTex(){const[c,g]=cvs(512,512);g.fillStyle='#39414f';g.fillRect(0,0,512,512);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${150+Math.random()*80|0},${160+Math.random()*60|0},190,.05)`;g.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*26,1)}g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;for(let i=0;i<4;i++){g.strokeRect(i*128,0,128,512)}for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle='#000';g.beginPath();g.arc(32+x*64,32+y*64,3.4,0,7);g.fill();g.fillStyle='rgba(120,220,255,.55)';g.beginPath();g.arc(32+x*64,48+y*64,1.9,0,7);g.fill()}return cTex(c)}
function soloPlane(pn,w,h,mat,s=0,t=h/2){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.applyMatrix4(basis(pn.r,pn.u,pn.n));m.position.copy(wallPt(pn,s,t));m.receiveShadow=true;m.userData.pn=pn;return m}
function soloRock(pn,w,h,s,t,amp=.05,sd=0){const g=new THREE.PlaneGeometry(w,h,TOUCH?72:104,TOUCH?72:104),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),n=noise2(x*1.2+sd,y*1.2+sd*.7),e=Math.max(0,Math.max(Math.abs(x)-w/2+.5,Math.abs(y)-h/2+.35));p.setZ(i,-.07-amp*.5+amp*(n*.5+.5)+.02*Math.sin(x*7+y*4+sd)*amp*12-e*.22)}g.computeVertexNormals();shadeRock(g);const m=new THREE.Mesh(g,rockMat());m.applyMatrix4(basis(pn.r,pn.u,pn.n));m.position.copy(wallPt(pn,s,t));m.receiveShadow=m.castShadow=true;m.userData.pn=pn;return m}
function mkSolo(k){const D=SOLOD[k],g=new THREE.Group(),bx=(w,h,d,m,x,y,z,oc=1)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);if(oc)occ(o,g);return o},std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.7,...o}),glow=(c,i=2.2)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),toneMapped:false});
  const mass=(r,sx,sy,sz,x,y,z,s)=>{const G=new THREE.IcosahedronGeometry(r,TOUCH?14:20),p=G.attributes.position;for(let i=0;i<p.count;i++){const X_=p.getX(i),Y_=p.getY(i),Z_=p.getZ(i),f=1+.13*noise2(X_*2+s,Y_*2+Z_*1.3)+.05*noise2(X_*5+s,Z_*5+Y_*3);p.setXYZ(i,X_*f,Y_*f,Z_*f)}if(D.rock){const w=V(),c=V(x,y,z);for(let i=0;i<p.count;i++){w.set(p.getX(i)*sx,p.getY(i)*sy,p.getZ(i)*sz).add(c);let mv=0;for(const pn of D.ps){const e=w.clone().sub(pn.o),d=e.dot(pn.n),a=e.dot(pn.r),b=e.dot(pn.u);if(Math.abs(a)<2.35&&b>-.1&&b<pn.h+.25&&d>-.15){w.addScaledVector(pn.n,-.15-d);mv=1}}if(mv){w.sub(c);p.setXYZ(i,w.x/sx,w.y/sy,w.z/sz)}}}smoothN(G);shadeRock(G,1);const m=new THREE.Mesh(G,rockMat());m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);occ(m,g)};
 if(!D.rock){g.add(gymFloor());pads(g);mkRoom(g,10,-6.5,11,8.4)}
 if(k==='slab'){const pn=PAN[6],tx=triTex(['#f4efe4','#efe8da','#cfe9e2','#bfe0d8','#f7dcc4'],5);tx.repeat.set(1.5,1.5);g.add(soloPlane(pn,4.7,pn.h,paneMat(tx)));const top=wallPt(pn,0,pn.h),m=std(0x8fc9bd);for(const x of[-2.4,2.4]){const b=bx(.1,pn.h,.5,m,x,pn.h/2*pn.u.y,top.z/2-.24,0);b.rotation.x=Math.atan2(pn.u.z,pn.u.y)}bx(5,.12,.6,m,0,top.y+.05,top.z-.22,0);bx(5,top.y,.1,std(0x5a6b70),0,top.y/2,top.z-.55,0)}
 else if(k==='b45'){const pn=PAN[7],tx=boardTex();tx.repeat.set(2.4,2.4);const bm=paneMat(tx,.5);bm.emissive.set(0xaebfe0);bm.emissiveMap=tx;bm.emissiveIntensity=.75;g.add(soloPlane(pn,4.6,pn.h,bm));const top=wallPt(pn,0,pn.h),st=std(0xd8dde4,{metalness:.7,roughness:.35}),L_=glow(0x39d6ff);for(const x of[-2.36,2.36]){const b=bx(.12,pn.h+.1,.14,st,x,top.y/2,top.z/2-.06,0);b.rotation.x=Math.atan2(pn.u.z,pn.u.y);bx(.12,top.y,.12,st,x,top.y/2,-.6,0);bx(.12,.12,top.z+.7,st,x,top.y,top.z/2-.3,0);const l=bx(.02,pn.h,.02,L_,x*.985,top.y/2,top.z/2+.03,0);l.rotation.x=b.rotation.x;l.castShadow=false}bx(4.84,.14,.14,st,0,top.y+.04,top.z,0);const l2=bx(4.6,.03,.03,L_,0,top.y-.03,top.z+.06,0);l2.castShadow=false}
 else if(k==='cave'){const a=PAN[8],b=PAN[9],tx=triTex(['#3a2a5e','#4a3478','#2b2350','#e2622b','#5b3f92','#33306b'],6);tx.repeat.set(1.3,.8);const tr=triTex(['#2b2350','#3a2a5e','#4a3478','#5b3f92','#f08a24','#241d44'],6);tr.repeat.set(1.3,.85);g.add(soloPlane(a,4.8,a.h,paneMat(tx)));g.add(soloPlane(b,4.8,b.h,paneMat(tr)));const H=D.HR,Z=D.zt+b.h,m=std(0x241d3c),sd=std(0x322756);
  bx(5.1,.5,Z+.2,m,0,H+.27,Z/2-.06);for(const x of[-2.5,2.5])bx(.18,H+.5,Z*.62,sd,x,(H+.5)/2,Z*.31);bx(5.1,.02,.03,glow(0xff7a2f,2.6),0,H+.015,Z+.045,0).castShadow=false;bx(5.12,.03,.03,glow(0xff7a2f,2.6),0,H+.5,Z+.045,0).castShadow=false;
  const[c,q]=cvs(1024,96);q.fillStyle='#241d3c';q.fillRect(0,0,1024,96);q.font='800 italic 70px Archivo,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle='#ffd9b0';q.fillText('THE  CAVE',512,52);const s=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.43),new THREE.MeshBasicMaterial({map:cTex(c)}));s.position.set(0,H+.26,Z+.05);g.add(s);
  for(const[x,cl]of[[-1.6,0xff6a2b],[1.6,0x6a5bff]]){const pl=new THREE.PointLight(cl,5,5);pl.position.set(x,1.5,1.0);g.add(pl)}}
 else if(k==='arete'){const a=PAN[12],b=PAN[13],t1=plyTex('#c9ccd2','#50545c',.2),t2=plyTex('#d8432f','#5a1a14',.25);for(const t of[t1,t2])t.repeat.set(1.7,3);const w=2.5;g.add(soloPlane(a,w,a.h,paneMat(t1),-w/2));g.add(soloPlane(b,w,b.h,paneMat(t2),w/2));const tr=std(0xf2f2f2);bx(.05,4.5,.05,tr,0,2.25,1.435,0).rotation.y=Math.PI/4;const e=wallPt(b,w,0),m=std(0x3a3f4a);for(const s of[-1,1])bx(.12,4.5,1.2,m,s*(e.x+.02),2.25,e.z-.6,0);
  const sh=new THREE.Shape();sh.moveTo(-e.x,-e.z);sh.lineTo(0,-1.5);sh.lineTo(e.x,-e.z);sh.lineTo(e.x,-e.z+1.2);sh.lineTo(-e.x,-e.z+1.2);const cg=new THREE.ExtrudeGeometry(sh,{depth:.14,bevelEnabled:false}),cm=new THREE.Mesh(cg,m);cm.rotation.x=-Math.PI/2;cm.position.y=4.5;cm.castShadow=true;g.add(cm)}
 else if(k==='kick'||k==='gorge'){const a=D.ps[0],b=D.ps[1],e=wallPt(a,0,a.h),top=wallPt(b,0,b.h),rx=Math.atan2(b.u.z,b.u.y);
  if(k==='kick'){const t1=triTex(['#f3f0ea','#e6e1d8','#dcd6cb','#ffd9a8'],5),t2=triTex(['#ff7a3c','#f0642a','#ff9550','#d9501c','#ffb27a'],5);t1.repeat.set(1.5,.55);t2.repeat.set(1.5,.95);g.add(soloPlane(a,4.8,a.h,paneMat(t1)));g.add(soloPlane(b,4.8,b.h,paneMat(t2)));const m=std(0x2a2d36),st=std(0xd8dde4,{metalness:.6,roughness:.35});
   for(const x of[-2.46,2.46]){bx(.12,a.h,.34,m,x,a.h/2,-.15,0);const s=bx(.12,b.h,.34,m,x,(e.y+top.y)/2,(e.z+top.z)/2-.13,0);s.rotation.x=rx;bx(.10,top.y,.10,st,x,top.y/2,-.75,0)}bx(4.8,.025,.03,glow(0xffb25a,2.4),0,e.y+.012,e.z+.018,0).castShadow=false;bx(5.04,.16,.4,m,0,top.y+.05,top.z-.12,0);bx(5,top.y,.1,std(0x3b3f4c),0,top.y/2,-1.0,0)}
  else{g.add(soloRock(a,6.4,a.h+.6,0,a.h/2-.1,.06,21));g.add(soloRock(b,6.4,b.h+.6,0,b.h/2+.05,.07,27));mass(1,1.5,2.9,1.9,-4.15,1.5,1.1,31);mass(1,1.5,3.0,1.9,4.25,1.6,1.1,37);mass(1,3.9,.9,1.8,0,top.y+.55,top.z-.75,41);mass(1,.55,1.0,.5,-2.75,.25,1.5,43)}}
 else if(k==='prow'){const a=D.ps[0],b=D.ps[1],w=2.6,t1=triTex(['#1e8f86','#24a79c','#167a72','#35c2b4'],5),t2=triTex(['#f6f2e8','#e9e3d4','#ddd5c3','#ffe08a'],5);for(const t of[t1,t2])t.repeat.set(.85,1.4);g.add(soloPlane(a,w,a.h+.6,paneMat(t1),-w/2,a.h/2-.3));g.add(soloPlane(b,w,b.h+.6,paneMat(t2),w/2,b.h/2-.3));
  const c0=wallPt(a,0,0),c1=wallPt(a,0,a.h),l0=wallPt(a,-w,0),l1=wallPt(a,-w,a.h),r0=wallPt(b,w,0),r1=wallPt(b,w,b.h),bz=-1.3,vs=[l0,l1,V(l1.x,l1.y,bz),V(l0.x,l0.y,bz),r0,r1,V(r1.x,r1.y,bz),V(r0.x,r0.y,bz),c1,V(c1.x,c1.y,bz)],q=[[0,3,2],[0,2,1],[4,5,6],[4,6,7],[1,2,9],[1,9,8],[8,9,6],[8,6,5]],gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.Float32BufferAttribute(q.flat().flatMap(i=>[vs[i].x,vs[i].y,vs[i].z]),3));gq.computeVertexNormals();const o=new THREE.Mesh(gq,std(0x2b3039,{side:THREE.DoubleSide}));o.castShadow=o.receiveShadow=true;g.add(o);
  const ed=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,c0.distanceTo(c1),8),glow(0xfff0c0,1.6));ed.position.copy(c0).lerp(c1,.5);ed.quaternion.setFromUnitVectors(V(0,1,0),c1.clone().sub(c0).normalize());g.add(ed)}
 else if(k==='endu'){const pn=PAN[14],tx=plyTex('#f3ead8','#5a4a33',.8);tx.repeat.set(3.2,3);g.add(soloPlane(pn,4.8,pn.h,paneMat(tx)));const top=wallPt(pn,0,pn.h),m=std(0x2d5f8a);for(const x of[-2.46,2.46]){const b=bx(.12,pn.h,.3,m,x,top.y/2,top.z/2-.13,0);b.rotation.x=Math.atan2(pn.u.z,pn.u.y)}bx(5.05,.2,.4,m,0,top.y+.06,top.z-.1,0)}
 else if(k==='corner'){const a=PAN[10],b=PAN[11],w=3.9;g.add(soloRock(a,w,5.6,-w/2+.42,2.5,.05,3));g.add(soloRock(b,w,5.6,w/2-.42,2.5,.05,9));mass(1,1.5,3.1,1.7,-3.55,1.7,2.15,4);mass(1,1.5,2.9,1.7,3.6,1.6,2.2,7);mass(1,3.6,.75,1.5,0,5.15,.55,11)}
 else if(k==='rcave'){const a=PAN[8],b=PAN[9],H=D.HR,Z=D.zt+b.h;g.add(soloRock(a,6.4,a.h+.5,0,a.h/2,.06,5));g.add(soloRock(b,6.4,b.h+.9,0,b.h/2-.1,.06,12));
  mass(1,3.7,1.25,2.35,0,H+1.18,Z/2-.15,2);mass(1,1.1,2.1,1.7,-3.5,1.3,1.0,6);mass(1,1.2,2.2,1.7,3.6,1.35,.9,8)}
 scene.add(g);SOLOG[k]=g;return g}
// frame of the climber on the new walls: hanging by the hands alone under a roof, gravity straightens the body
function soloFrame(F_,cs){if(!SOLO.roof||!cs||cs.some(c=>c.li>1))return F_;const r=cs.filter(c=>c.h.pan.id===9).length/Math.max(1,cs.length);if(r<.5)return F_;const u=V(0,1,.12).normalize(),n=V(0,-.12,1).normalize();return{u,n}}
const SLIT={slab:[0x2f3436,0xfff6ea,2.3,.75,14],b45:[0x1a1f2b,0xd6e4ff,2.0,.75,16],cave:[0x15101f,0xffd9b8,1.5,.42,11],arete:[0x26282d,0xfff2e2,2.2,.6,13],kick:[0x24262e,0xfff0dc,2.2,.66,14],prow:[0x20262a,0xf4fbff,2.2,.66,14],endu:[0x2b2a2e,0xfff6ea,2.1,.62,13]};
function soloEnv(k){SOLOK=k;SOLO=SOLOD[k];if(!SOLOG[k])mkSolo(k);SOLOG[k].visible=true;gym.visible=false;if(SOLO.rock){if(!ROCKF)ROCKF=rockG.children.slice(0,3);ROCKF.forEach(o=>o.visible=false);sun.position.set(-3.2,5.2,9.5)}else{const q=SLIT[k];scene.background.setHex(q[0]);scene.fog.color.setHex(q[0]);sun.color.setHex(q[1]);sun.intensity=q[2];hemi.intensity=q[3];fill.intensity=q[4];if(SOLO.roof)sun.position.set(2.2,3.6,9.5)}}
var ROCKF=null;function soloOff(){SOLO=null;SOLOK='';for(const k in SOLOG)SOLOG[k].visible=false;if(ROCKF)ROCKF.forEach(o=>o.visible=true)}
// problem makers for the new walls
// a two-step wall: a line that starts on the lower face and works its way out along the steeper one
function genStep(o){const k=o.solo,D=SOLOD[k],A=D.ps[0],B_=D.ps[1],R=mulberry(o.seed),g=o.g,hs=[],rk=D.rock,col=rk?'granite':['blue','green','pink','purple','yellow'][(R()*5)|0],pool=(rk?['tufa','pinch','undercling','edge','sloper','pocket',...(g>6?['crimp','sloper']:['jug','tufa'])]:POOL[Math.min(g,POOL.length-1)].concat(g>3?['rail','undercling']:['rail','horn'])),any=()=>pool[(R()*pool.length)|0];
 const put=(x,y,ty,role='',sc=1)=>{x=THREE.MathUtils.clamp(x,-2.0,2.0);const up=y>A.h,p=up?B_.id:A.id,t=up?Math.max(.11,y-A.h):Math.min(A.h-.10,y);if(!role&&hs.some(h=>h.p===p&&Math.hypot(h.s-x,h.t-t)<(ty==='foot'&&h.ty==='foot'?.13:.19)))return false;hs.push({p,s:+x.toFixed(3),t:+t.toFixed(3),ty,col,rot:NOROT(ty)?0:(R()-.5)*.3,sd:((R()*1e9)|0)+1,sc,role});return true};
 const dir=R()<.5?-1:1,x0=-dir*(.35+R()*.45),wav=.35+R()*.35,yt=A.h+2.62,y0=1.36,n=Math.max(6,Math.round((yt-y0)/(.33+.012*g))),X=f=>x0+dir*f*(.75+R()*.12)+Math.sin(f*Math.PI*1.7)*wav*dir*.6;
 put(x0-.2,y0,'jug','lh');put(x0+.2,y0+.03,'jug','rh');put(x0-.22,.42,'foot','lf');put(x0+.22,.45,'foot','rf');put(x0+.05,.72,'foot');let sd=dir;
 for(let i=1;i<n;i++){const f=i/n,y=y0+(yt-y0)*f,x=X(f)+sd*(.13+R()*(.08+.012*g));sd=-sd;put(x,y+(R()-.5)*.04,i===1||g<4&&i%3===0?'jug':any());const fy=y-1.02+R()*.12;put(X(Math.max(0,f-.22))-sd*(.20+R()*.16),fy,fy>A.h?(R()<.5?'foot':'jug'):'foot');if(g<=5||i%2)put(X(Math.max(0,f-.26))+sd*(.24+R()*.14),fy-.20,'foot')}
 put(X(1),yt+.04,'jug','top');return{id:o.id,env:k,name:o.name,holds:hs,style:k,par:Math.round(26+5.2*n-g),g}}
function genSolo(o){const k=o.solo;if(SOLOD[k].st)return genStep(o);if(k==='slab'||k==='b45'){const d=genProblem({...o,pan:SOLOD[k].ps[0].id,rock:false});d.env=k;if(k==='b45')d.holds.forEach(h=>{if(h.ty!=='foot')h.col=h.role?'red':'yellow'});return d}
 const R=mulberry(o.seed),g=o.g,hs=[],rk=SOLOD[k].rock,col=rk?'granite':['yellow','green','pink','orange','blue'][(R()*5)|0],pool=POOL[Math.min(g,POOL.length-1)],any=()=>pool[(R()*pool.length)|0],add=(p,s,t,ty,role='',x)=>{hs.push(Object.assign({p,s:+s.toFixed(3),t:+t.toFixed(3),ty,col,rot:NOROT(ty)?0:(R()-.5)*.3,sd:((R()*1e9)|0)+1,sc:1,role},x||{}))};let n=0;
 if(SOLOD[k].roof){const B=8,T=9,dir=R()<.5?-1:1;let x=(R()-.5)*1.2-dir*.35;const big=()=>g<=5?'jug':R()<.12*(g-4)?'pinch':'jug',gap=.36+.014*g;add(B,x-.2,1.72,'jug','lh');add(B,x+.2,1.68,'jug','rh');add(B,x-.24,.55,'foot','lf');add(B,x+.24,.58,'foot','rf');add(B,x+.05,.95,'foot');add(B,x-.42,1.12,'foot');add(B,x+.45,1.15,'foot');let sd=dir;add(B,x+sd*.16,2.2,'jug');add(B,x-sd*.34,1.72,'jug');
  let z=.24;const end=2.66,wav=(R()-.5)*.9;while(z<end-.18){sd=-sd;const xx=THREE.MathUtils.clamp(x+dir*.36*z+wav*Math.sin(z*1.7)+sd*(.15+R()*.07),-1.75,1.75);add(T,xx,z,z<.4?'jug':big());if(n%2===0||g<6)add(T,THREE.MathUtils.clamp(xx+sd*(.42+R()*.1),-2.0,2.0),z-.02+R()*.08,'jug','',{sc:1});z+=gap+R()*.07;n++}
  add(T,THREE.MathUtils.clamp(x+dir*.36*end+wav*Math.sin(end*1.7),-1.75,1.75),end+.12,'jug','top');n+=2}
 else{const c=k==='corner',A=c?10:k==='prow'?19:12,Bp=c?11:k==='prow'?20:13,sg=q=>q<0?A:Bp,y0=1.6,yt=4.05,put=(q,y,ty,r,x)=>add(sg(q),q,y,ty,r,x);let sd=R()<.5?-1:1,y=y0;const w=c?.26:.17;put(-w,y0,'jug','lh');put(w,y0+.02,'jug','rh');put(c?-.42:-.24,.45,'foot','lf');put(c?.42:.24,.47,'foot','rf');put(c?.38:.2,.85,'foot');put(c?-.36:-.22,1.02,'foot');const m=Math.max(5,Math.round((yt-y0)/(.36+.012*g)));
  for(let i=1;i<m;i++){y=y0+(yt-y0)*i/m;const q=sd*(c?.14+R()*(.34+.02*g):.07+R()*(.20+.02*g));let ty=any();if(R()<(c?.35:.55))ty=c?'sidepull':g>=6?'sloper':'pinch';put(q,y+(R()-.5)*.05,ty);const fq=-sd*(c?.34+R()*.22:.16+R()*.2);put(fq,y-.95+R()*.08,'foot');if(g<=4||i%2)put(-fq*.9,y-1.22+R()*.08,'foot');sd=-sd;n++}
  put(sd*(c?.16:.1),yt+.12,'jug','top')}
 return{id:o.id,env:k,name:o.name,holds:hs,style:k,par:Math.round(24+5.5*n-g),g}}
// ---------- holds ----------
const TYPES={
 jug:{nm:'저그',drain:.35,fs:1,dim:[.075,.045,.07]},
 edge:{nm:'엣지',drain:.9,fs:.8,dim:[.08,.018,.045],box:1},
 crimp:{nm:'크림프',drain:1.5,fs:.45,dim:[.05,.011,.028],box:1},
 sloper:{nm:'슬로퍼',drain:1.2,fs:.4,dim:[.11,.09,.065],slope:1},
 pinch:{nm:'핀치',drain:1.1,fs:.6,dim:[.03,.075,.06]},
 foot:{nm:'풋칩',drain:3,fs:.7,dim:[.03,.022,.03]},
 pocket:{nm:'포켓',drain:1.3,fs:.5,dim:[.05,.05,.05]},
 sidepull:{nm:'사이드풀',drain:1,fs:.7,dim:[.02,.07,.05],box:1},
 volume:{nm:'볼륨',drain:1.3,fs:.9,dim:[.3,.24,.22],vol:1},
 horn:{nm:'혼',drain:.55,fs:.7,dim:[.036,.05,.10]},
 rail:{nm:'레일',drain:.75,fs:.9,dim:[.185,.020,.050],box:1},
 ball:{nm:'볼',drain:1.15,fs:.55,dim:[.085,.085,.11]},
 undercling:{nm:'언더클링',drain:.95,fs:.6,dim:[.085,.042,.065]},
 tufa:{nm:'튜파',drain:1,fs:.65,dim:[.036,.15,.07]},
 mono:{nm:'모노 포켓',drain:1.9,fs:.4,dim:[.036,.036,.045]}};
const NOROT=t=>t==='pinch'||t==='foot'||t==='sidepull'||t==='tufa'||t==='horn';
const COL={granite:0xc9c1b2,yellow:0xf2c230,blue:0x2f7de1,pink:0xe8508a,green:0x36b37e,orange:0xff6a14,purple:0x8a5cd6,black:0x2c2c2c,sand:0xc8b68e,rust:0x9c5b36,red:0xd7263d,pad:0x30343b};
const CNM={granite:'바위',yellow:'노랑',blue:'파랑',pink:'분홍',green:'초록',orange:'주황',purple:'보라',black:'검정',sand:'모래',rust:'적갈'};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const SHD={block:[.2,.06,.12],spot:[.05,.01,.04],big:[.15,.07,.1],sfoot:[.04,.03,.035],pad:[.19,.17,.1],tpad:[.16,.02,.2]};
const BLOB={};
function blobData(k){if(BLOB[k])return BLOB[k];
 const big=k==='big',sc=big?.0016:.0021,cx=big?125:317,cy=big?120:195,ra=big?.66:0;
 const cp=big?[[12,40],[25,18],[48,14],[68,28],[74,55],[88,73],[122,80],[165,82],[198,77],[218,66],[216,90],[203,115],[212,150],[232,184],[248,208],[228,212],[194,190],[160,178],[136,190],[110,212],[84,213],[62,196],[50,160],[38,122],[25,92],[12,66]]
  :[[299,186],[312,175],[328,176],[338,190],[333,208],[318,216],[302,210],[296,198]];
 const tf=([x,y])=>{const a=(x-cx)*sc,b=(cy-y)*sc;return[a*Math.cos(ra)-b*Math.sin(ra),a*Math.sin(ra)+b*Math.cos(ra)]};
 const poly=new THREE.CatmullRomCurve3(cp.map(p=>{const[a,b]=tf(p);return new THREE.Vector3(a,b,0)}),true,'centripetal').getPoints(big?150:60).map(p=>[p.x,p.y]);poly.pop();
 const F=big?{knob:tf([40,44]),tip:tf([238,202]),bolt:tf([112,120]),scr:[tf([56,46]),tf([206,96]),tf([214,180]),tf([90,190])],lab:tf([172,128])}:{bolt:tf([317,196]),scr:[]};
 const H=big?.032:.016,Rr=big?.05:.018,st=big?.0075:.004;
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y]of poly){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 x0-=st*2;y0-=st*2;const nx=Math.ceil((x1+st*2-x0)/st)+1,ny=Math.ceil((y1+st*2-y0)/st)+1;
 const pos=[],col=[],ins=[];const n=poly.length;
 const near=(px,py)=>{let bd=1e9,bx=0,by=0,c=false;for(let i=0,j=n-1;i<n;j=i++){const[ax,ay]=poly[j],[qx,qy]=poly[i];
   if((qy>py)!==(ay>py)&&px<(ax-qx)*(py-qy)/(ay-qy)+qx)c=!c;
   const dx=qx-ax,dy=qy-ay,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1))),ex=ax+dx*t,ey=ay+dy*t,d=(px-ex)**2+(py-ey)**2;if(d<bd){bd=d;bx=ex;by=ey}}
  return[c,Math.sqrt(bd),bx,by]};
 const g2=(x,y,p,s)=>Math.exp(-((x-p[0])**2+(y-p[1])**2)/(s*s));
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let x=x0+i*st,y=y0+j*st;const[c,d,bx,by]=near(x,y);let z=0,sh=1;
  if(c){const t=Math.min(1,d/Rr);z=H*(1-(1-t)*(1-t));
   if(big){z+=.034*g2(x,y,F.knob,.03)*Math.min(1,d/.02);const ax=F.tip[0]-F.knob[0],ay=F.tip[1]-F.knob[1],L2=ax*ax+ay*ay,u=Math.max(0,Math.min(1,((x-F.knob[0])*ax+(y-F.knob[1])*ay)/L2)),rd=Math.hypot(x-F.knob[0]-ax*u,y-F.knob[1]-ay*u);z+=.014*Math.exp(-rd*rd/.0012)*Math.min(1,d/.03)*(1-u*.6)}
   const bd=Math.hypot(x-F.bolt[0],y-F.bolt[1]);if(bd<(big?.016:.008)){z-=big?.012:.006;sh=.18}
   for(const q of F.scr)if(Math.hypot(x-q[0],y-q[1])<.006){z-=.003;sh=.25}
   if(big&&Math.abs(x-F.lab[0])<.022&&Math.abs(y-F.lab[1])<.013){z+=.002;sh=.82}}
  else{x=bx;y=by}
  pos.push(x,y,Math.max(0,z));col.push(sh,sh,sh);ins.push(c)}
 const idx=[];for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i,b=a+1,c=a+nx,d=c+1;if(ins[a]||ins[b]||ins[c]||ins[d])idx.push(a,b,d,a,d,c)}
 return BLOB[k]={pos:new Float32Array(pos),col:new Float32Array(col),idx}}
function shapeGeo(k){
 let g;
 if(k==='big'||k==='sfoot'){const D=blobData(k);g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(D.pos.slice(),3));g.setAttribute('color',new THREE.BufferAttribute(D.col.slice(),3));g.setIndex(D.idx);g.computeVertexNormals();return g}
 if(k==='block'){g=new THREE.BoxGeometry(1.0,.5,.56);g.translate(.17,-.25,-.02);return g}
 if(k==='spot'){g=new THREE.CylinderGeometry(.06,.06,.012,20);g.translate(0,.002,0);return g}
 if(k==='tpad'){g=new THREE.BoxGeometry(.36,.035,.46);g.translate(0,-.03,0);const p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const e=Math.abs(p.getX(i))>.17||Math.abs(p.getZ(i))>.22;c.push(e?1:.25,e?.8:.27,e?.1:.3)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g}
 if(k==='__old'){const pts=[[-.225,.045],[-.19,.11],[-.12,.125],[-.06,.085],[.02,.05],[.12,0],[.235,-.04],[.2,-.075],[.1,-.07],[0,-.075],[-.09,-.06],[-.18,-.03]].map(([x,y])=>new THREE.Vector3(x,y,0));
  const cr=new THREE.CatmullRomCurve3(pts,true,'centripetal'),sh=new THREE.Shape(cr.getPoints(72).map(p=>new THREE.Vector2(p.x,p.y)));
  const dep=k==='big'?.07:.03,bv=k==='big'?.03:.014;g=new THREE.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:true,bevelThickness:bv,bevelSize:.016,bevelSegments:4,curveSegments:1});
  g.translate(0,0,bv);if(k==='sfoot')g.scale(.5,.5,1)}
 else{const w=k==='pad'?.19:.14,h=k==='pad'?.17:.05,r=.03,sh=new THREE.Shape();sh.moveTo(-w+r,-h);sh.lineTo(w-r,-h);sh.quadraticCurveTo(w,-h,w,-h+r);sh.lineTo(w,h-r);sh.quadraticCurveTo(w,h,w-r,h);sh.lineTo(-w+r,h);sh.quadraticCurveTo(-w,h,-w,h-r);sh.lineTo(-w,-h+r);sh.quadraticCurveTo(-w,-h,-w+r,-h);
  const dep=k==='pad'?.07:.03;g=new THREE.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:true,bevelThickness:.02,bevelSize:.012,bevelSegments:3});g.translate(0,0,.02)}
 g.computeVertexNormals();return g}
// ---------- hold shapes: several sculpted variants per type, rougher ones on real rock ----------
const HCACHE={},hh3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)},hns=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=x-i,v=y-j,w=z-k,f=t=>t*t*(3-2*t),a=f(u),b=f(v),c=f(w),l=(p,q,t)=>p+(q-p)*t;return l(l(l(hh3(i,j,k),hh3(i+1,j,k),a),l(hh3(i,j+1,k),hh3(i+1,j+1,k),a),b),l(l(hh3(i,j,k+1),hh3(i+1,j,k+1),a),l(hh3(i,j+1,k+1),hh3(i+1,j+1,k+1),a),b),c)},sst=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
// a ball pressed flat on the wall, reshaped by fn (unit coordinates in, metres out, last value = shade)
function hBlob(n,rk,k,fn){const g=new THREE.IcosahedronGeometry(1,n),p=g.attributes.position,col=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=fn(x,y,Math.max(z,0),z);let s=q[3]===undefined?1:q[3];
  if(rk){const a=hns(x*2.3+k,y*2.3,z*2.3+k)-.5,b=hns(x*6+k,y*6,z*6)-.5,c=hns(x*14,y*14+k,z*14)-.5,f=1+.34*a+.16*b+.05*c,fl=z<-.02?.74:1+.12*(1-sst(0,.45,z));q[0]*=f*fl;q[1]*=f*fl;q[2]*=1+.30*a+.14*b+.05*c;s*=.84+.34*(b+.5)}
  p.setXYZ(i,q[0],q[1],Math.max(0,q[2]));col.push(s,s,s)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return smoothN(g)}
function hBox(w,h,d,rk,k,fn,r=.62,sx=18,sy=8){const g=rbox(2*w,2*h,d,Math.min(w,h,d/2)*r,sx,sy,8,true);g.translate(0,0,d/2);const p=g.attributes.position,col=[];for(let i=0;i<p.count;i++){let q=fn(p.getX(i)/w,p.getY(i)/h,p.getZ(i)/d),s=q[3]===undefined?1:q[3];q=[q[0]*w,q[1]*h,q[2]*d];if(rk){const a=hns(q[0]*26+k,q[1]*26,q[2]*26)-.5,b=hns(q[0]*70+k,q[1]*70,q[2]*70)-.5;q[0]*=1+.18*a;q[1]+=h*(.55*a+.25*b);q[2]*=1+.45*a+.2*b;s*=.84+.34*(b+.5)}p.setXYZ(i,q[0],q[1],Math.max(0,q[2]));col.push(s,s,s)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return smoothN(g)}
const HVN=6;
function holdGeo(type,v=0,rk=0){const key=type+v+(rk?'r':'');if(HCACHE[key])return HCACHE[key];const [w,h,d]=TYPES[type].dim,k=v*3.7+1.3,V4=v%4;let g;
 // scooped grip: a bowl behind a rolled lip
 const jug=(cx,cy,rx,ry,dp,lip,mod)=>(x,y,z)=>{let X=x*(1+.10*(1-Math.abs(y))),Y=y,Z=z,s=1;const r=Math.hypot((x-cx)/rx,(y-cy)/ry);if(z>.12&&r<1){const q=1-r*r;Z-=dp*Math.pow(q,.8)*Math.min(1,(z-.08)*3.4);s=.42+.58*r*r}else if(r<1.5&&z>.12)Z+=lip*Math.sin((r-1)/.5*Math.PI);const m=mod?mod(X,Y,Z,s,r):[X,Y,Z,s];return[m[0]*w*1.25,m[1]*h*1.7,m[2]*d*1.15,m[3]]};
 if(type==='jug')g=hBlob(11,rk,k,[jug(0,.24,.64,.42,.74,.12),jug(0,.36,.84,.44,.84,.10,(x,y,z,s)=>[x*1.12,y*.96+.05*(1-x*x),z*(y<0?1.06:1),s]),jug(0,.26,.60,.40,.72,.13,(x,y,z,s)=>[x*1.08,y-.34*x*x+.14,z,s]),jug(0,.24,.66,.40,.72,.10,(x,y,z,s,r)=>[x,y,z+(r>1&&y<.35&&z>.3?.05*Math.cos(x*12):0),s*(r>1&&y<.35&&z>.3?.93+.07*Math.cos(x*12):1)])][V4]);
 else if(type==='undercling')g=hBlob(11,rk,k,jug(0,-.26,.74,.42,.82,.12,(x,y,z,s)=>[x*(V4%2?1.10:1),y+(V4%2?.30*x*x-.12:0),z*(1+.12*Math.max(0,y)),s]));
 else if(type==='pocket'||type==='mono'){const H=type==='mono'?[[0,.06,.36,.36]]:[[[0,.08,.50,.32]],[[0,.06,.62,.30]],[[-.36,.06,.27,.30],[.36,.06,.27,.30]],[[0,.08,.44,.40]]][V4],a=type==='mono'?1.75:1.60;
  g=hBlob(12,rk,k,(x,y,z)=>{let Z=.62+.38*z,s=1;const base=sst(0,.30,z);Z*=base;for(const c of H){const r=Math.hypot((x-c[0])/c[2],(y-c[1])/c[3]);if(r<1&&z>.1){const q=sst(0,.38,1-r);Z=Z*(1-.90*q);s=Math.min(s,1-.90*q)}else if(r<1.4&&z>.1)Z+=.07*Math.sin((r-1)/.4*Math.PI)}return[x*w*a*(1+.06*Math.sin(y*3+k)),y*h*a*(type==='mono'?1:.92)*(1+.07*Math.sin(x*3+k)),Z*d*1.1,s]})}
 else if(type==='sloper')g=hBlob(10,rk,k,(x,y,z)=>{let Z=z*(1-.25*y),X=x,Y=y,s=1;if(V4===1){Z=Math.pow(z,.72)*(1-.30*y)*(1+.10*x);X*=1.10}else if(V4===2){Z-=.26*Math.exp(-(x*x+(y-.15)*(y-.15))*5.5)*sst(.3,.8,z);X*=1.06}else if(V4===3){const a=Math.atan2(y,x),q=Math.abs(Math.sin(a*2.5+.4));Z*=.90+.13*(1-Math.pow(q,3));X*=.96+.08*q;Y*=.96+.08*q}return[X*w,Y*h,Z*d,s]});
 else if(type==='ball')g=hBlob(10,rk,k,(x,y,z,z0)=>{const c=V4%2?1-.055*Math.exp(-Math.pow((x*.8+y*.6)*13,2)):1;return[x*w*c,y*h*c,(z0*.80+.56)*d*(z0<-.55?0:1),V4%2?.72+.28*(c*18-17):1]});
 else if(type==='pinch')g=hBlob(10,rk,k,(x,y,z)=>{let X=x,Y=y,Z=z,s=1;if(V4===0)X*=.74+.55*y*y;else if(V4===1){Z=z*(1+.22*(1-Math.min(1,Math.abs(x)*1.6)));X*=1-.18*z}else if(V4===2){const r=Math.cos(y*13);X*=1+.09*r*sst(.1,.5,z);s=.93+.07*r}else{X+=.34*y;Z*=1-.18*y}return[X*w,Y*h,Z*d,s]});
 else if(type==='tufa')g=hBlob(12,rk,k,(x,y,z)=>{const t=.80+.20*Math.sin(y*7.5+k)+.10*Math.sin(y*17+k*2),e=Math.pow(Math.max(0,1-y*y),.18);return[(x*t*(1.05+.25*-y)+.16*Math.sin(y*3.1+k))*w,Math.sign(y)*Math.pow(Math.abs(y),.82)*h,z*(.80+.24*Math.sin(y*6+k*1.3))*e*d*1.1,.86+.14*Math.sin(y*17+k*2)]});
 else if(type==='horn')g=hBlob(10,rk,k,(x,y,z)=>{const t=z,r=1.12-.66*sst(0,.80,t);return[x*w*r*(1+.42*Math.pow(1-t,3)),y*h*.80*r*(1+.42*Math.pow(1-t,3))+t*t*h*(V4%2?1.9:1.5)-h*.25,(t*.92+.08*sst(0,.2,t))*d*1.05,1]});
 else if(type==='foot')g=hBlob(7,rk,k,(x,y,z)=>{let X=x,Y=y,Z=z;const f=1+.13*Math.sin(x*3.1+k)*Math.sin(y*2.7+k*1.7);if(V4===1){Z=Math.pow(z,.5);Y=y>0?y*.75:y}else if(V4===2){const a=Math.atan2(y,x),q=1-.20*Math.abs(Math.sin(a*1.5+.78));X*=q*1.15;Y*=q*1.15;Z=Math.pow(z,.62)}else if(V4===3){X*=1.25;Y*=.86;Z=z*(1-.25*y)}return[X*f*w,Y*f*h,Z*d,1]});
 else if(type==='volume'){g=new THREE.CylinderGeometry(.13,1,1,3,1).toNonIndexed();g.rotateX(Math.PI/2);g.translate(0,0,.5);g.scale(w*1.3,h*1.3,d);g.computeVertexNormals();const n=g.attributes.normal,c=[];for(let i=0;i<n.count;i++){const q=.90+.10*n.getY(i);c.push(q,q,q)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3))}
 else if(type==='rail')g=hBox(w,h,d,rk,k,(x,y,z)=>{const up=sst(-.2,.6,y),fg=V4%2?.10*Math.cos(x*22):0;return[x,y*(1-.25*z)+up*(.75*sst(.55,1,z)-.45*Math.sin(Math.min(1,z/.6)*Math.PI))-.16*x*x*(V4>1?3:1),z*(1-.20*x*x+fg*sst(-.4,.2,y)),1-.28*up*sst(.05,.3,z)*(1-sst(.45,.75,z))]},.7,40,8);
 else if(type==='sidepull')g=hBox(w,h,d,rk,k,(x,y,z)=>{const sd=v%2?1:-1,in_=sst(-.2,.6,x*sd);return[x*(1-.25*z)+sd*in_*(.9*sst(.55,1,z)-.45*Math.sin(Math.min(1,z/.6)*Math.PI))+(V4>1?-.55*sd*y*y:0),y,z*(1-.16*y*y+(V4===1||V4===2?.05*Math.cos(y*12):0)),1-.25*in_*sst(.05,.3,z)*(1-sst(.45,.75,z))]},.7,8,20);
 else{const cr=type==='crimp';g=hBox(w,h,d,rk,k,(x,y,z)=>{const up=sst(-.2,.6,y),a=cr?.45:.75;let Y=y*(1-.3*z)+up*(a*sst(.55,1,z)-a*.62*Math.sin(Math.min(1,z/.6)*Math.PI)),Z=z,X=x;if(V4===0)Z*=1-.10*x*x;else if(V4===1)Z*=1-.42*x*x;else if(V4===2){Y+=(cr?.30:.45)*Math.sin(x*4.4+.6)*sst(0,.5,z);Z*=1-.12*x*x}else{Z*=1+.16*sst(.2,-.4,y)-.10*x*x;Y-=.35*x*x}return[X,Y,Z,1-.25*up*sst(.05,.3,z)*(1-sst(.45,.75,z))]},.66,cr?14:18,8)}
 g.computeBoundingSphere();return HCACHE[key]=g}
// cast resin: pores, fine speckle, dirt where it meets the wall, chalk where hands go
const HMAT=(()=>{const N='float hH(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float hN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hH(i),hH(i+vec3(1,0,0)),f.x),mix(hH(i+vec3(0,1,0)),hH(i+vec3(1,1,0)),f.x),f.y),mix(mix(hH(i+vec3(0,0,1)),hH(i+vec3(1,0,1)),f.x),mix(hH(i+vec3(0,1,1)),hH(i+vec3(1,1,1)),f.x),f.y),f.z);}';
 return(m,ck,rk,sd,top)=>{m.onBeforeCompile=sh=>{sh.uniforms.uHk={value:new THREE.Vector4(ck,rk,sd%97,top)};sh.vertexShader='varying vec3 vHp,vHn;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHp=position;vHn=normal;');
  sh.fragmentShader='varying vec3 vHp,vHn;uniform vec4 uHk;float hCk;'+N+'\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{vec3 p=vHp+uHk.z;float a=hN(p*70.),b=hN(p*330.),c=hN(p*24.);diffuseColor.rgb*=mix(.93+.10*a+.07*b,.70+.34*a+.34*b,uHk.y);if(uHk.y>.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.09,.085),smoothstep(.80,.90,hN(p*210.))*.55);diffuseColor.rgb*=mix(.52,.74,uHk.y)+mix(.48,.26,uHk.y)*smoothstep(0.,.016,vHp.z);vec3 n=normalize(vHn);float up=uHk.w>1.5?-n.y:n.y;hCk=uHk.x*smoothstep(.10,.85,up*.62+n.z*.38+(1.-vColor.r)*.35)*smoothstep(.30,.72,c*.7+a*.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.74),hCk*.62);}')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(mix(roughnessFactor+.18*(hN(vHp*46.+uHk.z)-.5),.96,hCk),.2,1.);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 p=vHp+uHk.z;float h=hN(p*330.)*.00042+hN(p*150.)*mix(.00035,.0016,uHk.y);vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(mix(normal,normalize(abs(dt)*normal-gr),smoothstep(6.,1.5,length(vViewPosition))));}')};m.customProgramCacheKey=()=>'hold65';return m}})();
const BOLTG=(()=>{const a=new THREE.CylinderGeometry(.0092,.0092,.0024,18),b=new THREE.CylinderGeometry(.0062,.0066,.0062,18),c=new THREE.CylinderGeometry(.0034,.0034,.0008,6);b.translate(0,.003,0);c.translate(0,.0066,0);const L=[[a,.55],[b,1],[c,.05]],pos=[],nor=[],col=[],ix=[];for(const[g,s]of L){const o=pos.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));col.push(s,s,s)}for(let i=0;i<g.index.count;i++)ix.push(o+g.index.getX(i))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);g.rotateX(Math.PI/2);return g})(),BOLTM=new THREE.MeshStandardMaterial({color:0xb9bec6,metalness:.85,roughness:.34,vertexColors:true});
const BOLTP={jug:[0,-.62,1],undercling:[0,.52,1],edge:[0,-.05,.85],crimp:[.45,0,.62],sloper:[0,-.18,1],pinch:[0,0,.85],pocket:[0,-.92,.72],mono:[0,-1.05,.68],sidepull:[0,0,.72],rail:[.55,-.05,.85],horn:[0,-.55,.8],ball:[0,-.25,.9],tufa:[0,-.42,.85],foot:[0,0,.6]};
function boltOn(m,type){const B_=BOLTP[type];if(!B_)return;const g=m.geometry;if(!g.userData.bt){const p=g.attributes.position,n=g.attributes.normal,[w,h]=TYPES[type].dim,x=B_[0]*w,y=B_[1]*h;let bd=9,bi=0;for(let i=0;i<p.count;i++){if(n.getZ(i)<.25)continue;const q=Math.hypot(p.getX(i)-x,p.getY(i)-y)-p.getZ(i)*.12;if(q<bd){bd=q;bi=i}}const N_=new THREE.Vector3(n.getX(bi),n.getY(bi),n.getZ(bi)*1.6).normalize();g.userData.bt=[new THREE.Vector3(p.getX(bi),p.getY(bi),p.getZ(bi)).addScaledVector(N_,-.0012),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),N_)]}
 const b=new THREE.Mesh(BOLTG,BOLTM);b.position.copy(g.userData.bt[0]);b.quaternion.copy(g.userData.bt[1]);b.scale.setScalar(B_[2]);b.raycast=()=>{};m.add(b)}
const holds=[],holdMeshes=[],VOLS=[],USED=new Set();
function addHold(pi,s,t,type,col,route=-1,role='',o={}){
 const pn=PAN[pi],pos=wallPt(pn,s,t);if(o.z)pos.addScaledVector(pn.n,o.z);
 if(o.dedupe)for(const q of holds)if(q.pos.distanceTo(pos)<.2)return null;
 const rkh=['granite','sand','rust'].includes(col),mat=o.shape?new THREE.MeshStandardMaterial({color:COL[col],roughness:.58,bumpMap:GRIT,bumpScale:.7,envMapIntensity:.8,emissive:0x000000,vertexColors:['big','sfoot','tpad'].includes(o.shape)}):new THREE.MeshStandardMaterial({color:COL[col],roughness:type==='volume'?.66:rkh?.86:.52,envMapIntensity:.85,emissive:0x000000,flatShading:type==='volume',vertexColors:true});if(o.shape==='tpad')mat.color.setHex(0xffffff);if(o.shape==='block')mat.color.setHex(0xc9b48f);if(o.shape==='spot')mat.color.setHex(0xf0d040);
 const sc=type==='volume'?THREE.MathUtils.clamp(o.sc??1,.6,1.8):1;
 const ra=o.rot??(NOROT(type)?0:(rnd()-.5)*.25),sd=o.sd??(((rnd()*1e9)|0)+1),sv=seed;seed=sd;
 const m=new THREE.Mesh(o.shape?shapeGeo(o.shape):holdGeo(type,sd%HVN,rkh?1:0),mat);seed=sv;if(!o.shape){HMAT(mat,type==='volume'?.25:type==='foot'?.10:col==='black'?.75:rkh?.55:.42+.35*((sd>>3)%5)/4,rkh?1:0,sd,type==='undercling'?2:1);if(!rkh&&type!=='volume')boltOn(m,type)}
 if(o.shape==='pad'){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.03,16),new THREE.MeshStandardMaterial({color:0x2ee66b,emissive:0x1fa84a,emissiveIntensity:.8}));bt.rotation.x=Math.PI/2;bt.position.set(.1,.07,.11);m.add(bt)}
 const rot=new THREE.Matrix4().makeRotationZ(ra);
 m.applyMatrix4(basis(pn.r||V(1,0,0),pn.u,pn.n).multiply(rot));m.position.copy(pos);m.castShadow=m.receiveShadow=true;scene.add(m);
 const [w,h,d]=o.shape?SHD[o.shape]:TYPES[type].dim.map(v=>v*sc);m.scale.setScalar(sc);
 const H={pan:pn,s,t,type,col,route,role,pos,mesh:m,w,h,d,rot:ra,sd,di:o.di,sc,z:o.z||0};m.userData.h=H;
 if(role==='top'||role==='start'){const top=role==='top',ring=new THREE.Mesh(new THREE.TorusGeometry(Math.max(w,h)+(top?.05:.025),top?.008:.005,6,32),new THREE.MeshBasicMaterial({color:top?0xffffff:0x9aa0a8,depthTest:!top,transparent:!!top,opacity:top?.9:1}));if(top)ring.renderOrder=20;ring.applyMatrix4(basis(pn.r||V(1,0,0),pn.u,pn.n));ring.position.copy(pos).addScaledVector(pn.n,.005);scene.add(ring);H.ring=ring}
 if(!o.shape&&!o.z&&type!=='foot'&&type!=='volume'){const q=new THREE.Mesh(CHG,['granite','sand','rust'].includes(col)?CHMR:CHM),z=Math.max(w,h,.045);q.scale.set(z*4.6,z*4.6,1);q.position.set(0,z*.35,.004);q.rotation.z=sd%7;q.receiveShadow=true;q.raycast=()=>{};m.add(q)}
 holds.push(H);holdMeshes.push(m);if(type==='volume')VOLS.push(H);return H}
const ROUTES=[
 {nm:'노랑 V1 · 수직벽',col:'yellow',holds:[
  [0,-2.45,1.70,'jug','s'],[0,-2.0,1.65,'jug','s'],[0,-2.45,.42,'foot','s'],[0,-2.0,.45,'foot','s'],
  [0,-2.65,2.15,'edge'],[0,-1.85,2.35,'crimp'],[0,-2.35,2.75,'sloper'],[0,-1.95,3.15,'pinch'],[0,-2.45,3.55,'sidepull'],[0,-2.15,4.0,'jug','top'],
  [0,-2.25,.85,'foot'],[0,-1.7,1.1,'foot'],[0,-2.7,1.2,'foot'],[0,-1.75,1.75,'foot'],[0,-2.8,1.8,'foot'],[0,-2.2,2.3,'foot']]},
 {nm:'파랑 V3 · 30° 오버행',col:'blue',holds:[
  [1,2.0,1.85,'jug','s'],[1,2.45,1.85,'jug','s'],[1,1.95,.45,'foot','s'],[1,2.5,.5,'foot','s'],
  [1,1.85,2.4,'jug'],[1,2.6,2.65,'pinch'],[1,2.05,3.1,'pocket'],[1,2.55,3.55,'jug'],[1,2.2,4.1,'jug','top'],
  [1,2.25,1.0,'foot'],[1,1.75,1.35,'foot'],[1,2.7,1.4,'foot'],[1,2.25,2.15,'foot']]}];
ROUTES[8]={nm:'스피드 · IFSC 15m 공식 루트',col:'red',holds:[]};ROUTES[9]={nm:'리드 · 15m 오버행 12°',col:'purple',holds:[]};
ROUTES[3]={nm:'화강암 크림프 V2 · 자연',col:'granite',rock:1,holds:[
  [0,-2.45,1.70,'jug','s'],[0,-2.0,1.65,'edge','s'],[0,-2.45,.42,'foot','s'],[0,-2.0,.45,'foot','s'],
  [0,-2.65,2.15,'crimp'],[0,-1.85,2.35,'pocket'],[0,-2.35,2.75,'crimp'],[0,-1.95,3.15,'sloper'],[0,-2.45,3.55,'sidepull'],[0,-2.15,4.0,'jug','top'],
  [0,-2.25,.85,'foot'],[0,-1.7,1.1,'foot'],[0,-2.7,1.2,'foot'],[0,-1.75,1.75,'foot'],[0,-2.8,1.8,'foot'],[0,-2.2,2.3,'foot']]};
ROUTES[4]={nm:'그림자 루프 V4 · 자연',col:'granite',rock:1,holds:[
  [1,2.0,1.85,'jug','s'],[1,2.45,1.85,'pinch','s'],[1,1.95,.45,'foot','s'],[1,2.5,.5,'foot','s'],
  [1,1.85,2.4,'sloper'],[1,2.6,2.65,'pinch'],[1,2.05,3.1,'pocket'],[1,2.55,3.55,'jug'],[1,2.2,4.1,'jug','top'],
  [1,2.25,1.0,'foot'],[1,1.75,1.35,'foot'],[1,2.7,1.4,'foot'],[1,2.25,2.15,'foot']]};
ROUTES[5]={nm:'아레트 크림프 V3 · 자연',col:'granite',rock:1,holds:[
  [0,-1.05,1.6,'edge','s'],[0,-.6,1.7,'pinch','s'],[0,-1.0,.45,'foot','s'],[0,-.55,.4,'foot','s'],
  [0,-1.2,2.15,'crimp'],[0,-.5,2.4,'sidepull'],[0,-.95,2.85,'sloper'],[0,-.45,3.3,'crimp'],[0,-.9,3.75,'pocket'],[0,-.6,4.15,'jug','top'],
  [0,-.8,.95,'foot'],[0,-1.25,1.2,'foot'],[0,-.4,1.3,'foot'],[0,-.35,1.95,'foot'],[0,-.8,2.05,'foot'],[0,-1.25,2.55,'foot'],[0,-.3,2.85,'foot']]};
ROUTES[6]={nm:'루프 크럭스 V5 · 자연',col:'granite',rock:1,holds:[
  [1,3.2,1.85,'jug','s'],[1,3.6,1.9,'jug','s'],[1,3.2,.45,'foot','s'],[1,3.7,.5,'foot','s'],
  [1,3.0,2.45,'pinch'],[1,3.75,2.6,'sloper'],[1,3.3,3.15,'pocket'],[1,3.55,3.95,'jug'],[1,3.3,4.35,'jug','top'],
  [1,3.45,1.05,'foot'],[1,2.95,1.35,'foot'],[1,3.9,1.4,'foot'],[1,3.4,2.1,'foot'],[1,3.85,2.95,'foot']]};
// ---------- outdoor rock environment ----------
let rockG=null;
function noise2(x,y){return Math.sin(x*1.7+Math.sin(y*.9))*.5+Math.sin(y*2.3+x*.6)*.3+Math.sin(x*5.1-y*4.3)*.12+Math.sin(x*11.3+y*9.7)*.06}
function rockMat(o={}){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,envMapIntensity:.75,...(o.m||{})}),A=(o.s||.42).toFixed(3),B2=(o.s2||1.9).toFixed(3),BU=(o.b||1.9).toFixed(3),CR=(o.cr??1).toFixed(2);
 RMS.push(m);m.defines=m.defines||{};if(LITEQ)m.defines.RLITE=1;
 m.onBeforeCompile=sh=>{sh.uniforms.uRk={value:ROCKT};sh.vertexShader='varying vec3 vRp,vRn;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 {mat4 M=modelMatrix;
 #ifdef USE_INSTANCING
 M=M*instanceMatrix;
 #endif
 vRp=(M*vec4(position,1.)).xyz;vRn=mat3(M)*objectNormal;}`);
 sh.fragmentShader='uniform sampler2D uRk;varying vec3 vRp,vRn;vec3 gRn;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 w=pow(abs(normalize(vRn)),vec3(5.));w/=w.x+w.y+w.z;vec3 p=vRp*${A},q=vRp*${B2};
 #ifdef RLITE
 vec3 ax=vec3(.6,.502,.502),ay=ax,az=texture2D(uRk,p.xy).rgb,bx=ax,by=ax,bz=ax;w=vec3(0.,0.,1.);if(abs(vRn.y)>abs(vRn.z)&&abs(vRn.y)>abs(vRn.x)){ay=texture2D(uRk,p.xz+.11).rgb;w=vec3(0.,1.,0.);}else if(abs(vRn.x)>abs(vRn.z)){ax=texture2D(uRk,p.zy+.37).rgb;w=vec3(1.,0.,0.);}
 #else
 vec3 ax=texture2D(uRk,p.zy+.37).rgb,ay=texture2D(uRk,p.xz+.11).rgb,az=texture2D(uRk,p.xy).rgb,bx=texture2D(uRk,q.zy+.2).rgb,by=texture2D(uRk,q.xz).rgb,bz=texture2D(uRk,q.xy+.6).rgb;
 #endif
 float a=ax.r*w.x+ay.r*w.y+az.r*w.z,b=bx.r*w.x+by.r*w.y+bz.r*w.z;a=mix(.6,a,${CR});
 diffuseColor.rgb*=mix(vec3(.30,.29,.31),vec3(1.46,1.38,1.26),clamp(a*1.05,0.,1.))*mix(.62,1.34,b);
 vec2 nx=(ax.gb-.502)*1.+(bx.gb-.502)*.55,ny=(ay.gb-.502)+(by.gb-.502)*.55,nz=(az.gb-.502)+(bz.gb-.502)*.55;
 gRn=vec3(0.,nx.y,nx.x)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nz.xy,0.)*w.z;}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 normal=normalize(normal+mat3(viewMatrix)*gRn*${BU});`)};
 m.customProgramCacheKey=()=>'rk'+A+B2+BU+CR;return m}
function shadeRock(g,amp,lichen=1){const p=g.attributes.position,c=new THREE.Color(),col=[];
 for(let i=0;i<p.count;i++){const n=noise2(p.getX(i)*1.3+p.getZ(i),p.getY(i)*1.3),v=.78+.2*n;c.setRGB(.47*v,.43*v,.385*v);
  if(lichen&&noise2(p.getX(i)*3.1,p.getY(i)*2.7+p.getZ(i))>.72)c.lerp(new THREE.Color(0x77803f),.42);col.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3))}
function boulder(r,sx,sy,sz,x,y,z,sd){const g=new THREE.IcosahedronGeometry(r,TOUCH?16:22),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)),e=Math.abs(noise2(v.x*2.6+sd*3,v.y*2.1+v.z*2.3)),f=1+.18*noise2(v.x*1.4+sd,v.y*1.4-sd)+.06*noise2(v.z*4,v.x*4)-.07*(1-Math.min(1,e*5));p.setXYZ(i,v.x*f,v.y*f,v.z*f)}
 // carve the boulder back wherever it would cover a climbing face or the space in front of a top hold
 for(let i=0;i<p.count;i++){const q=V(p.getX(i)*sx+x,p.getY(i)*sy+y,p.getZ(i)*sz+z);for(const pn of PAN.slice(0,2)){const e=Math.max(pn.x0-q.x,q.x-pn.x0-4.5);if(e>.55)continue;const t=q.dot(pn.u),d=q.dot(pn.n),mx=-.2+Math.max(0,t-pn.h-.35)*.25+Math.max(0,e)*2.2;if(d>mx)q.addScaledVector(pn.n,mx-d)}p.setXYZ(i,(q.x-x)/sx,(q.y-y)/sy,(q.z-z)/sz)}
 smoothN(g);shadeRock(g,1);const m=new THREE.Mesh(g,rockMat());m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;rockG.add(m);occ(m,rockG)}
function buildRockEnv(){rockG=new THREE.Group();scene.add(rockG);
 for(const pn of PAN.slice(0,2)){const g=new THREE.PlaneGeometry(4.6,pn.h+.15,96,96),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),n=noise2(x*1.1+pn.id*7,y*1.1);p.setZ(i,-.06+.045*(n*.5+.5)+.012*Math.sin(x*9+y*3))}
  g.computeVertexNormals();shadeRock(g);const m=new THREE.Mesh(g,rockMat());m.applyMatrix4(basis(V(1,0,0),pn.u,pn.n));m.position.copy(wallPt(pn,pn.x0+2.25,pn.h/2));m.receiveShadow=true;rockG.add(m)}
 const top=wallPt(PAN[1],0,PAN[1].h),sg=new THREE.BufferGeometry().setFromPoints([V(0,0,-.01),top,V(0,4.5,top.z),V(0,0,-.01),V(0,4.5,top.z),V(0,4.5,-.01)]);sg.computeVertexNormals();
 sg.setAttribute('color',new THREE.Float32BufferAttribute(new Array(18).fill(0).map((_,i)=>[.5,.46,.42][i%3]),3));rockG.add(new THREE.Mesh(sg,rockMat({m:{side:THREE.DoubleSide}})));
 boulder(1,4.4,1.1,2.4,2.6,4.85,.5,1);boulder(1,1.8,3,2.2,-5.6,2.2,-.6,2);boulder(1,1.9,2.6,2.6,5.7,2,1,3);boulder(1,3,1.4,2,-2.5,4.9,-.9,4);boulder(1,1.2,.7,1.1,-6.5,.4,2.5,5);
 // cliff-top plateau above a sea of clouds
 rockG.add(mkDome());const PL=(x,z)=>{const a=Math.atan2(z,x),R=17+2.2*Math.sin(a*3+1)+1.3*Math.sin(a*7),d=Math.hypot(x,z);return d<R?.10*Math.max(0,d-5.5)/6*noise2(x*.5,z*.5):-Math.pow(d-R,1.35)*.9-.1};
 const gg=new THREE.PlaneGeometry(56,56,110,110),gp=gg.attributes.position,gc=[],c=new THREE.Color(),c2=new THREE.Color();
 for(let i=0;i<gp.count;i++){const x=gp.getX(i),y=gp.getY(i),n=noise2(x*.55,y*.55),d=Math.hypot(x,y+1.5),h=PL(x,-y);gp.setZ(i,h);c.set(0x8d7752);c2.set(0x6f7a3c).multiplyScalar(.85+.25*noise2(x*1.9,y*1.7));c.lerp(c2,THREE.MathUtils.clamp((d-4.2+n*1.8)/2.6,0,1));if(h<-.35)c.lerp(c2.set(0x77706a),Math.min(1,(-h-.35)*1.4));gc.push(c.r,c.g,c.b)}
 gg.setAttribute('color',new THREE.Float32BufferAttribute(gc,3));gg.computeVertexNormals();const gm=new THREE.Mesh(gg,rockMat({s:.31,s2:1.3,b:1.1,cr:.45}));gm.rotation.x=-Math.PI/2;gm.position.y=.001;gm.receiveShadow=true;rockG.add(gm);
 [[-2.6,'#1f8a8a',.2],[0,'#b8402f',-.1],[2.6,'#33363d',.15]].forEach(([x,cl,r])=>{const[cc,q]=cvs(256,208);q.fillStyle=cl;q.fillRect(0,0,256,208);q.fillStyle='rgba(0,0,0,.28)';q.fillRect(126,0,4,208);q.strokeStyle='rgba(255,255,255,.35)';q.setLineDash([6,4]);q.strokeRect(8,8,240,192);q.fillStyle='rgba(255,255,255,.85)';q.font='italic 900 34px system-ui,sans-serif';q.fillText('CRUX',150,182);
  const sd=new THREE.MeshStandardMaterial({color:new THREE.Color(cl).multiplyScalar(.6),roughness:.8}),tp=new THREE.MeshStandardMaterial({map:cTex(cc),roughness:.75,bumpMap:GRITW,bumpScale:.4}),pad=new THREE.Mesh(rbox(1.3,.12,1.05,.035),[sd,sd,tp,sd,sd,sd]);pad.position.set(x,.06,1.1);pad.rotation.y=r;pad.castShadow=pad.receiveShadow=true;rockG.add(pad)});
 // conifers: stacked jagged skirts, three shapes instanced around the plateau
 let q=17;const r=()=>(q=(q*16807)%2147483647)/2147483647,M=new THREE.Matrix4(),Q=new THREE.Quaternion();
 const spots=[];for(let i=0;i<46&&spots.length<(TOUCH?26:36);i++){const a=i*2.399+.4,d=11.2+r()*5.6,x=Math.sin(a)*d,z=Math.cos(a)*d;if(PL(x,z)<-.05)continue;spots.push([x,z,.75+r()*.75])}
 for(let v=0;v<3;v++){const ps=[],cs=[],tri=(a,b,e,ca,cb,ce)=>{ps.push(...a,...b,...e);cs.push(...ca,...cb,...ce)},Lr=13,H=4.6,ns=15;
  for(let k=0;k<6;k++){const a=k/6*6.283,b=(k+1)/6*6.283,R0=.13,p=[Math.cos(a)*R0,0,Math.sin(a)*R0],e=[Math.cos(b)*R0,0,Math.sin(b)*R0],t=[0,H*.8,0],w=[.20,.13,.09];tri(p,t,e,w,w,w)}
  for(let l=0;l<Lr;l++){const f=l/Lr,y=.55+f*(H-.75),R0=(1.25-.15*v)*Math.pow(1-f,.85)+.09,dp=.30+.22*(1-f),off=r()*6;
   for(let k=0;k<ns;k++){const a=off+k/ns*6.283,j=.72+r()*.42,b=a+.5/ns*6.283,e=a+1/ns*6.283,tip=[Math.cos(b)*R0*j,y-dp*j,Math.sin(b)*R0*j],i0=[Math.cos(a)*R0*.42,y-.02,Math.sin(a)*R0*.42],i1=[Math.cos(e)*R0*.42,y-.02,Math.sin(e)*R0*.42],ap=[0,y+.34,0],g0=.6+r()*.5,dk=[.035,.07,.045],lt=[.13*g0,.22*g0,.085*g0],md=[.065,.12,.06];tri(ap,i1,i0,md,dk,dk);tri(i0,i1,tip,dk,dk,lt)}}
  const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));tg.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));tg.computeVertexNormals();const N=tg.attributes.normal,Pp=tg.attributes.position;for(let i=0;i<N.count;i++){const n=V(N.getX(i)*.5+Pp.getX(i)*.7,Math.abs(N.getY(i))*.5+.35,N.getZ(i)*.5+Pp.getZ(i)*.7).normalize();N.setXYZ(i,n.x,n.y,n.z)}
  const own=spots.filter((_,i)=>i%3===v),im=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,side:THREE.DoubleSide,envMapIntensity:.7}),own.length);own.forEach(([x,z,k],i)=>{Q.setFromAxisAngle(V(0,1,0),r()*6.28);im.setMatrixAt(i,M.compose(V(x,PL(x,z)-.05,z),Q,V(k,k*(.9+r()*.35),k)))});im.frustumCulled=false;rockG.add(im)}
 // grass tufts and loose stones
 {const ps=[],cs=[];for(let k=0;k<9;k++){const a=r()*6.28,l=.07+r()*.09,x=(r()-.5)*.1,z=(r()-.5)*.1,w=.009,dx=Math.cos(a),dz=Math.sin(a);ps.push(x-dz*w,0,z+dx*w,x+dz*w,0,z-dx*w,x+dx*l*.45,l,z+dz*l*.45);const g=.8+r()*.5;cs.push(.22,.21,.08,.22,.21,.08,.42*g,.40*g,.13*g)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Array(ps.length).fill(0).map((_,i)=>i%3===1?1:0),3));
  const n=TOUCH?1100:2000,im=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:1}),n);for(let i=0;i<n;i++){let x,z,d;do{const a=r()*6.283;d=4.3+Math.pow(r(),.8)*11.5;x=Math.sin(a)*d;z=Math.cos(a)*d}while(z<.3&&d<6||PL(x,z)<-.05);const k=.8+r()*1.3;Q.setFromAxisAngle(V(0,1,0),r()*6.28);im.setMatrixAt(i,M.compose(V(x,PL(x,z),z),Q,V(k,k,k)))}im.frustumCulled=false;rockG.add(lite(im))}
 {const g=new THREE.IcosahedronGeometry(1,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const f=1+.2*noise2(p.getX(i)*2.2,p.getY(i)*2.2+p.getZ(i));p.setXYZ(i,p.getX(i)*f,p.getY(i)*f*.62,p.getZ(i)*f)}smoothN(g);shadeRock(g,1,0);const n=46,im=new THREE.InstancedMesh(g,rockMat({s:1.1,s2:3.7}),n);for(let i=0;i<n;i++){const a=r()*6.283,big=i<8,d=big?8.5+r()*6:3.4+r()*9,x=Math.sin(a)*d,z=big?Math.cos(a)*d:Math.max(.5,Math.cos(a)*d+1),k=big?.45+r()*.7:.05+r()*.13;Q.setFromEuler(new THREE.Euler(r()*.5,r()*6,r()*.5));im.setMatrixAt(i,M.compose(V(x,Math.max(-.2,PL(x,z)),z),Q,V(k,k,k)))}im.castShadow=im.receiveShadow=true;im.frustumCulled=false;rockG.add(im)}}
function setEnv(k){ENVA=k;soloOff();const so=typeof k==='string'?k:'';if(so)k=!!SOLOD[so].rock;const tl=typeof k==='number'?k:0,rock=k===true;if(tl&&!TALLG[tl])mkTall(PAN[tl]);if(rock&&!rockG)buildRockEnv();gym.visible=!rock&&!tl;if(rockG)rockG.visible=rock;
 for(const id in TALLG)TALLG[id].visible=(+id)===tl;TALLP=tl?PAN[tl]:null;
 if(tl){Object.assign(sun.shadow.camera,{left:-6,right:6,top:7,bottom:-7,far:34});sun.shadow.camera.updateProjectionMatrix()}else{Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-2,far:20});sun.shadow.camera.updateProjectionMatrix();sun.position.set(2.5,8,7);sun.target.position.set(0,0,0);sun.target.updateMatrixWorld();fill.position.set(-3,4,4)}
 ROCKON=rock;scene.environment=rock&&ENVR?ENVR:ENVG;const bg=rock?0xb98f94:0x2b2a2e;scene.background.setHex(bg);scene.fog.color.setHex(bg);scene.fog.near=rock?16:16;scene.fog.far=rock?62:tl?58:46;if(rock)sun.position.set(-4.5,6.5,7.5);
 hemi.color.setHex(rock?0xcdbfe6:0xfff2e0);hemi.groundColor.setHex(rock?0x6b5140:0x3a3c46);hemi.intensity=rock?.75:.55;fill.intensity=rock?5:14;sun.intensity=rock?3.3:2.0;sun.color.setHex(rock?0xffc58c:0xfff6ea);MAT_TOP=rock?.12:.32;if(so)soloEnv(so)}
let layout='',defaultData=[],custom=null,draft=null,stSel=null;
function clearHolds(){for(const h of holds){scene.remove(h.mesh);h.mesh.geometry.dispose();h.mesh.material.dispose();if(h.ring)scene.remove(h.ring)}holds.length=holdMeshes.length=VOLS.length=0;hov=null}
function buildRoutes(ids){for(const ri of ids){const R=ROUTES[ri];R.start=[];for(const[pi,s,t,ty,role] of R.holds){const h=addHold(pi,s,t,ty,R.col,ri,role==='top'?'top':role==='s'?'start':'');if(role==='s')R.start.push(h);if(role==='top')R.top=h}}}
const LEADC=()=>route===2&&!!custom&&custom.env==='lead',isLead=()=>route===9||LEADC();
let DRAWS=[],ROPE=null,MAXH=0,drawG=null,LASTCLIP=0;
const SPD=[["f",0.75,0.763,0.0],["f",0.125,1.513,0.0],["b",0.75,1.888,2.356],["b",0.875,2.138,2.356],["b",0.125,2.888,0.464],["f",-0.625,2.138,0.0],["f",0.375,4.013,-1.571],["b",-0.625,3.763,-1.571],["b",-0.125,4.513,-2.356],["b",0.25,5.013,0.464],["b",-0.125,5.763,2.034],["f",0.625,6.388,1.571],["b",0.375,6.638,1.571],["b",0.625,7.388,0.0],["f",-0.5,6.388,-1.571],["f",-0.125,7.013,-1.571],["f",-0.875,7.138,-1.571],["b",-0.5,8.013,3.142],["b",-0.25,8.638,1.107],["b",-0.75,8.888,-1.571],["b",-0.125,9.763,0.464],["b",-0.625,10.388,-2.678],["f",0.25,10.513,3.142],["b",-0.25,10.888,-2.159],["b",-0.375,11.138,1.107],["f",0.625,10.888,0.0],["f",0.125,11.388,1.571],["b",-1.125,11.763,0.464],["b",-0.125,13.513,0.983],["b",0.125,12.513,0.785],["b",0.625,13.138,1.571]];
function speedHolds(){const hs=[];
 hs.push([2,.75,1.8875,'jug','lh',{shape:'big',rot:2.356}],[2,.875,2.1375,'jug','rh',{shape:'big',rot:2.356}]);
 hs.push([2,.42,.36,'foot','lf',{shape:'tpad',rot:0,z:.26}],[2,SPD[0][1],SPD[0][2],'foot','rf',{shape:'sfoot',rot:SPD[0][3]}]);
 SPD.forEach(([k,x,y,a],i)=>{if(i===0)return;if(k==='b'&&i!==2&&i!==3)hs.push([2,x,y,'jug','',{shape:'big',rot:a}]);else if(k==='f')hs.push([2,x,y,'foot','',{shape:'sfoot',rot:a}])});
 hs.push([2,.19,14.925,'jug','top',{shape:'pad',rot:0}]);return hs}
const LGN=['5.9',...['10','11','12','13','14','15'].flatMap(n=>['a','b','c','d'].map(c=>'5.'+n+c))];
let LEADG=0;
const LCOL=['yellow','green','blue','orange','pink','purple','black'];
function LP(g){const f=g/24,band=g?1+((g-1)>>2):0;
 return{f,pan:g<9?3:g<17?4:5,dm:.42+.36*f,dy:.44+.16*f,lat:.2+.28*f,rest:g<3?2:g<9?3:g<17?4:6,col:LCOL[band],
  pool:g<3?['jug','jug','pinch','sidepull','edge']:g<9?['edge','pinch','sidepull','pocket','jug','sloper']:g<17?['edge','crimp','pinch','sidepull','pocket','sloper']:['crimp','crimp','pocket','sloper','pinch','sidepull','edge'],
  feet:g<9?2:g<17?1.5:1,vols:g<4?0:1+Math.floor(f*3)}}
const tallKey=ri=>ri===9?'tall9_'+LEADG:'tall'+ri;
function leadRoute(){const g=LEADG,Q=LP(g),pi=Q.pan,R=mulberry(101+g*7),H=14.3;
 const hs=[['s',-.45,1.75,'jug'],['s',.45,1.7,'jug'],['s',-.45,.56,'foot'],['s',.45,.58,'foot']].map(a=>[pi,a[1],a[2],a[3],a[0]]);
 let y=1.75,side=1,k=0;const VY=[];for(let v=0;v<Q.vols;v++)VY.push(3+(v+.5)*(H-4.5)/Q.vols+(R()-.5));
 while(y<H-.75){y+=Q.dy+R()*.12;side=-side;const x=side*(Q.lat*(.55+R()*.6))+(R()-.5)*.2;
  if(VY.length&&Math.abs(VY[0]-y)<.5){VY.shift();const sc=.8+R()*.5,vx=x+side*.12;hs.push([pi,vx,y,'volume','',{sc}]);
   hs.push([pi,vx-side*.05,y-.04,Q.pool[Math.floor(R()*Q.pool.length)],'',{z:.15*sc}]);k++;continue}
  const ty=k<3||k%Q.rest===0?'jug':Q.pool[Math.floor(R()*Q.pool.length)];
  const op={};if(ty==='jug'&&g>=6&&R()<.25)op.rot=Math.PI+(R()-.5)*.4;else if(ty==='edge'||ty==='crimp')op.rot=(R()-.5)*.7;
  hs.push([pi,x,y,ty,'',op]);
  hs.push([pi,-side*(.35+R()*.35),y-.95+(R()-.5)*.15,'foot']);
  if(R()<Q.feet-1)hs.push([pi,side*(.4+R()*.3),y-.5,'foot']);
  if(Q.feet>=2&&k%3===1)hs.push([pi,(R()-.5)*.3,y-.7,'edge']);k++}
 hs.push([pi,(R()-.5)*.4,H,'jug','top']);return hs}
function tallRoute(ri){if(ri===8)return speedHolds();if(ri===9)return leadRoute();const sp=false,pi=sp?2:3,R=mulberry(sp?11:77),H=14.4,hs=[['s',-.45,1.7,'jug'],['s',.45,1.65,'jug'],['s',-.45,.42,'foot'],['s',.45,.45,'foot']].map(a=>[pi,a[1],a[2],a[3],a[0]]);
 const POOL=['pinch','sidepull','pocket','jug','pinch','sidepull','edge'];let y=1.7,side=1,k=0;
 while(y<H-.8){y+=sp?.6+(R()-.5)*.06:.5+R()*.14;side=-side;const x=side*(sp?.52:.22+R()*.5)+(R()-.5)*(sp?.08:.25);
  const ty=sp?'jug':(k<5||k%2===1?'jug':POOL[Math.floor(R()*POOL.length)]);hs.push([pi,x,y,ty]);
  hs.push([pi,-side*(.45+R()*.35),y-1.0+(R()-.5)*.12,'foot']);if(!sp&&k%2===0)hs.push([pi,side*(.5+R()*.3),y-.55,'foot']);k++}
 hs.push([pi,0,H,'jug','top']);return hs}
function buildTall(ri){clearHolds();seed=ri===8?5:6+LEADG;const pn=PAN[ri===8?2:LP(LEADG).pan];if(!TALLG[pn.id])mkTall(pn);
 const Rr=ROUTES[ri];Rr.start=[];Rr.col=ri===8?'red':LP(LEADG).col;if(ri===9)Rr.nm=(LANG!=='ko'?EL('Lead '):'리드 ')+LGN[LEADG]+' · '+pn.deg+'°';
 const hands=[];for(const[pi,sx,t,ty,role,op] of tallRoute(ri)){const h=addHold(pi,sx,t,ty,Rr.col,ri,role==='top'?'top':(role==='s'||SLOT[role])?'start':'',op||{});if(SLOT[role])Rr.start[SLOT[role][0]]=h;else if(role==='s')Rr.start.push(h);if(role==='top')Rr.top=h;if(!role&&ty!=='foot'&&ty!=='volume'&&!(op&&op.z))hands.push(h)}
 if(drawG){drawG.parent&&drawG.parent.remove(drawG)}DRAWS=[];ROPE=null;drawG=new THREE.Group();TALLG[pn.id].add(drawG);
 if(ri===8){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));ROPE=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xe9e3c8}));ROPE.frustumCulled=false;drawG.add(ROPE)}
 if(ri===9){hands.forEach((h,i)=>{if(i%3!==2)return;const m=new THREE.Mesh(new THREE.TorusGeometry(.035,.008,6,14),new THREE.MeshStandardMaterial({color:0xd8dde4,metalness:.6,roughness:.35}));m.position.copy(h.pos).addScaledVector(pn.n,.07).addScaledVector(pn.u,.03);m.lookAt(m.position.clone().add(pn.n));drawG.add(m);DRAWS.push({h,m,on:false})});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3*40),3));g.setDrawRange(0,0);ROPE=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffd54a}));ROPE.frustumCulled=false;drawG.add(ROPE)}
 if(ri===8){const b=(REC['r8']||[])[0];SPT.v=-1;const G=TALLG[2];if(G&&!G.dup){G.dup=1;holds.forEach(h=>{if(h.mesh){const ud=h.mesh.userData;h.mesh.userData={};const c=h.mesh.clone();h.mesh.userData=ud;c.traverse(o=>o.userData={});c.geometry=h.mesh.geometry.clone();c.material=h.mesh.material.clone();c.material.emissive&&c.material.emissive.setHex(0);c.position.x-=3.3;G.add(c)}})}}
 layout=tallKey(ri);return Rr}
const leadBest=g=>((LS.get('crux.lead.v1')||{}).g||{})[g]||0;
function leadSave(){const o=LS.get('crux.lead.v1')||{};o.g=o.g||{};const nb=MAXH>(o.g[LEADG]||0)+.01;if(nb){o.g[LEADG]=MAXH;LS.set('crux.lead.v1',o)}return nb}
function clipTo(h){let n=0;for(const d of DRAWS)if(!d.on&&d.h.pos.y<=h.pos.y+.12){d.on=true;d.m.material.color.setHex(0xffd54a);n++}if(n){toast('클립!');vib(14);LASTCLIP=Math.max(LASTCLIP,...DRAWS.filter(d=>d.on).map(d=>d.h.pos.y))}}
function ropeUpd(){if(!ROPE)return;const a=ROPE.geometry.attributes.position;let n=0;const put=p=>{a.setXYZ(n++,p.x,p.y,p.z)};if(route===8){const pn=PAN[2];put(wallPt(pn,.3,pn.h+.2).addScaledVector(pn.n,.35));put(V(P.x,P.y-.1,P.z+.05));a.needsUpdate=true;ROPE.geometry.setDrawRange(0,2);return}put(V(0,.35,1.5));for(const d of DRAWS)if(d.on)put(d.m.position);put(V(P.x,P.y-.1,P.z+.05));a.needsUpdate=true;ROPE.geometry.setDrawRange(0,n)}
function buildRock(){clearHolds();seed=99;buildRoutes([3,4,5,6]);
 const tys=['crimp','crimp','edge','edge','sloper','sloper','pinch','foot','foot','jug'];
 for(let i=0;i<64;i++){const pi=i%2,s=pi?.3+rnd()*3.9:-4.2+rnd()*3.9,t=.35+rnd()*3.9;addHold(pi,s,t,tys[(rnd()*tys.length)|0],'granite',-1,'',{dedupe:1})}layout='rock'}
function buildDefault(){clearHolds();seed=7;
 ROUTES.slice(0,2).forEach((R,ri)=>{R.start=[];for(const[pi,s,t,ty,role] of R.holds){const h=addHold(pi,s,t,ty,R.col,ri,role==='top'?'top':role==='s'?'start':'');if(role==='s')R.start.push(h);if(role==='top')R.top=h}});
 addHold(0,-3.75,2.55,'volume','black');addHold(1,3.65,1.75,'volume','black');
 const tys=['jug','jug','edge','crimp','sloper','pinch','foot','foot'],cols=['pink','green','orange','purple','black'];
 for(let i=0;i<70;i++){const pi=i%2,s=pi?.3+rnd()*3.9:-4.2+rnd()*3.9,t=.35+rnd()*3.9;addHold(pi,s,t,tys[(rnd()*tys.length)|0],cols[(rnd()*cols.length)|0],-1,'',{dedupe:1})}
 defaultData=holds.map(h=>({p:h.pan.id,s:h.s,t:h.t,ty:h.type,col:h.col,rot:h.rot,sd:h.sd,role:''}));layout='default'}
const SLOT={lh:[0],rh:[1],h2:[0,1],lf:[2],rf:[3]};
function buildFrom(data,lay,ri=2){clearHolds();const R={nm:'★ '+(data.name||'내 루트'),col:'yellow',start:[],custom:1};seed=31;
 data.holds.forEach((d,i)=>{const h=addHold(d.p,d.s,d.t,d.ty,d.col,2,d.role==='top'?'top':d.role?'start':'',{rot:d.rot,sd:d.sd,di:i,sc:d.sc,z:d.z,shape:d.shape});if(d.cx)h.cx=d.cx;
  if(d.tg)h.tg=d.tg;for(const k of SLOT[d.role]||[])R.start[k]=h;if(d.role==='top'){R.top=h;R.col=d.col}});
 if(data.env==='lead'){const pn=PAN[3];if(!TALLG[3])mkTall(pn);if(drawG)drawG.parent&&drawG.parent.remove(drawG);DRAWS=[];ROPE=null;drawG=new THREE.Group();TALLG[3].add(drawG);
  let ly=2.2;holds.filter(h=>h.type!=='foot'&&h.type!=='volume'&&!R.start.includes(h)&&h!==R.top).sort((a,b)=>a.pos.y-b.pos.y).forEach(h=>{if(h.pos.y<ly+1.1)return;ly=h.pos.y;
   const m=new THREE.Mesh(new THREE.TorusGeometry(.035,.008,6,14),new THREE.MeshStandardMaterial({color:0xd8dde4,metalness:.6,roughness:.35}));m.position.copy(h.pos).addScaledVector(pn.n,.07).addScaledVector(pn.u,.03);m.lookAt(m.position.clone().add(pn.n));drawG.add(m);DRAWS.push({h,m,on:false})});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3*60),3));g.setDrawRange(0,0);ROPE=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffd54a}));ROPE.frustumCulled=false;drawG.add(ROPE)}
 ROUTES[ri]=R;layout=lay;return R}
var LSINIT=1;const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};LEADG=Math.min(24,Math.max(0,(LS.get('crux.leadg.v1')|0)));
function sanitize(o){if(!o||!Array.isArray(o.holds))return null;const id=/^[a-z0-9]{1,12}$/.test(o.id)?o.id:Math.random().toString(36).slice(2,10);
 const LD=o.env==='lead',holds=o.holds.slice(0,150).filter(d=>d&&(LD?d.p===3:(d.p===0||d.p===1))&&TYPES[d.ty]&&COL[d.col]&&isFinite(d.s)&&isFinite(d.t)).map(d=>{const pn=PAN[d.p];
  return{p:d.p,s:THREE.MathUtils.clamp(+d.s,pn.x0+.1,pn.x0+4.4),t:THREE.MathUtils.clamp(+d.t,.25,pn.h-.15),ty:d.ty,col:d.col,rot:isFinite(d.rot)?+d.rot:0,sd:(Math.abs(d.sd|0)||1),sc:d.ty==='volume'&&isFinite(d.sc)?THREE.MathUtils.clamp(+d.sc,.6,1.8):1,z:isFinite(d.z)?THREE.MathUtils.clamp(+d.z,0,.6):0,role:SLOT[d.role]||d.role==='top'?d.role:''}});
 return{id,env:o.env==='rock'||o.env==='lead'?o.env:'gym',name:String(o.name||'내 루트').slice(0,24),holds,...(o.by?{by:String(o.by).slice(0,16),bt:isFinite(o.bt)?Math.max(0,+o.bt):0}:{})}}
let LIB=(LS.get('crux.lib.v1')||[]).map(sanitize).filter(Boolean).slice(0,30);
if(!LIB.length){const o=sanitize(LS.get('crux.custom.v1'));if(o)LIB.push(o)}
const plOK=d=>{const has=k=>d.holds.some(x=>x.role===k);return(has('h2')||(has('lh')&&has('rh')))&&has('lf')&&has('rf')&&has('top')};
custom=LIB.find(plOK)||null;draft=sanitize(LS.get('crux.draft.v1'))||(custom&&structuredClone(custom))||{name:'내 루트',holds:[]};

// ---------- climber model ----------
const L=[
 {k:'q',nm:'왼손',hand:1,side:-1,a:.29,b:.27,min:.12},
 {k:'w',nm:'오른손',hand:1,side:1,a:.29,b:.27,min:.12},
 {k:'a',nm:'왼발',hand:0,side:-1,a:.44,b:.42,min:.30},
 {k:'s',nm:'오른발',hand:0,side:1,a:.44,b:.42,min:.30}];
const TECH={toe:'기본',heel:'힐훅',thook:'토훅',drop:'드롭니',bike:'바이시클',kbar:'니바',flag:'플래깅'};
L.forEach(l=>{l.mode='toe';l.max=(l.a+l.b)*.995;l.end=V();l.mid=V();l.root=V()});
const SM=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const mSkin=new THREE.MeshPhysicalMaterial({color:0xd9a57e,roughness:.52,sheen:.7,sheenRoughness:.45,sheenColor:new THREE.Color(0xffb9a0)}),mShirt=SM(0xc8452f,.8),mPant=SM(0x2b3440,.85),mShoe=SM(0xe2541e,.55),mRub=SM(0x1d1d1f,.9),mHair=SM(0x1c1714,.75),
 mChalk=SM(0xeadfd4,.9),mBag=SM(0x2f3540,.8),mWhite=SM(0xf2f2f2,.7),mEye=SM(0x111111,.3),mLip=SM(0xb4655d,.5),mIris=SM(0x3b2a1e,.25);
const B={sh:.5,sw:.19,hw:.09,k:1,th:1,gm:1,rec:8,pw:1};
const TA_LIMIT=180,cdn=document.getElementById('cdn');
const mk=(g,m)=>{const o=new THREE.Mesh(g,m);o.castShadow=true;scene.add(o);return o};
const part=(par,g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o};
// tapered limb with muscle bulge, base at y=0, tip at y=1
function lathe(r0,r1,bul,bp,y1=1){const pts=[];for(let i=0;i<=24;i++){const y=y1*i/24;pts.push(new THREE.Vector2(r0+(r1-r0)*y+bul*Math.exp(-(((y-bp)/.22)**2)),y))}return new THREE.LatheGeometry(pts,28)}
const segs=L.map(l=>l.hand?[mk(lathe(.046,.035,.009,.42),mSkin),mk(lathe(.038,.026,.008,.25),mSkin),mk(lathe(.057,.051,0,0,.42),mShirt)]
 :[mk(lathe(.076,.05,.01,.3),mPant),mk(lathe(.051,.037,.012,.3),mPant),mk(lathe(.054,.056,0,0,.12),mPant)]);
const joints=L.map(l=>[mk(new THREE.SphereGeometry(l.hand?.052:.076,16,12),l.hand?mShirt:mPant),mk(new THREE.SphereGeometry(l.hand?.037:.052,16,12),l.hand?mSkin:mPant)]);
function makeHand(side){const g=new THREE.Group();scene.add(g);
 part(g,new THREE.CapsuleGeometry(.03,.034,5,12),mChalk,0,.042,0).scale.set(1.3,1,.62);
 part(g,new THREE.SphereGeometry(.026,12,10),mChalk,0,.004,0).scale.set(1.1,.9,.7);
 const FL=[.034,.04,.037,.029];
 for(let k=0;k<4;k++){const f=new THREE.Group();f.position.set(-.027+k*.018,.08,-.004);f.rotation.x=-.85;g.add(f);
  part(f,new THREE.CapsuleGeometry(.0105,FL[k],4,10),mChalk,0,FL[k]/2+.01,0);
  const f2=new THREE.Group();f2.position.y=FL[k]+.022;f2.rotation.x=-.95;f.add(f2);
  part(f2,new THREE.CapsuleGeometry(.0092,FL[k]*.72,4,10),mChalk,0,FL[k]*.36+.006,0)}
 const t=new THREE.Group();t.position.set(side*.038,.026,-.01);t.rotation.set(-.35,0,side*.85);g.add(t);
 part(t,new THREE.CapsuleGeometry(.0125,.028,4,10),mChalk,0,.02,0);
 const t2=new THREE.Group();t2.position.y=.046;t2.rotation.x=-.5;t.add(t2);part(t2,new THREE.CapsuleGeometry(.0108,.022,4,10),mChalk,0,.014,0);
 return g}
function makeShoe(){const g=new THREE.Group();scene.add(g);
 const up=part(g,new THREE.CapsuleGeometry(.044,.16,6,14),mShoe);up.rotation.x=Math.PI/2;up.scale.set(1,1,.78);
 part(g,new THREE.BoxGeometry(.086,.016,.245),mRub,0,-.032,0);
 part(g,new THREE.SphereGeometry(.046,14,10),mRub,0,-.008,.096).scale.set(.98,.62,.8);
 part(g,new THREE.SphereGeometry(.04,12,8),mRub,0,-.004,-.1).scale.set(1,.7,.6);
 part(g,new THREE.BoxGeometry(.092,.012,.035),mWhite,0,.03,.01);
 part(g,new THREE.BoxGeometry(.09,.011,.03),mWhite,0,.036,.058);part(g,new THREE.BoxGeometry(.088,.02,.02),mRub,0,.0,-.12);part(g,new THREE.TorusGeometry(.03,.007,6,14,Math.PI),mRub,0,.012,-.108).rotation.set(Math.PI/2,0,Math.PI);return g}
const TH={"toe": "평범한 발디딤", "heel": "뒤꿈치로 당기기", "thook": "발끝을 걸어 당기기", "drop": "무릎을 안으로 돌려 버티기", "bike": "양발로 밀고 당기기", "kbar": "무릎으로 끼워 쉬기"};
const ends=L.map(l=>l.hand?makeHand(l.side):makeShoe());
function torsoGeo(){const g=new THREE.CapsuleGeometry(.5,1,12,22),p=g.attributes.position,S=THREE.MathUtils.smoothstep;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=(y+1)/2,w=.76+.38*S(t,.1,.75)-.18*S(t,.88,1);p.setXYZ(i,x*w,y,z*(z>0?.82:1)*(.92+.1*S(t,.3,.7)))}
 g.computeVertexNormals();return g}
const torso=mk(torsoGeo(),mShirt),pelvis=mk(new THREE.CapsuleGeometry(.5,1,8,16),mPant),
 neck=mk(new THREE.CylinderGeometry(.049,.057,.1,20),mSkin),head=new THREE.Group();scene.add(head);
const hd=(g,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{const o=part(head,g,m,x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);return o};
const SPH=(r,w=20,h=14)=>new THREE.SphereGeometry(r,w,h);
const mFace=mSkin.clone();mFace.vertexColors=true;
const faceDz=(ax,y)=>{const E=Math.exp;let dz=0;const bp=(cx,cy,sx,sy,a)=>{dz-=a*E(-(((ax-cx)/sx)**2+((y-cy)/sy)**2))};
 bp(0,.060,.055,.03,.004);bp(.030,.0285,.026,.0085,.0050);bp(.0325,.0050,.0185,.0130,-.0075);bp(.050,-.022,.021,.018,.0055);bp(.034,-.058,.026,.02,.0030);
 bp(0,.010,.0085,.022,.0065);bp(0,-.012,.0080,.017,.0095);bp(0,-.0275,.0100,.0110,.0098);bp(.0105,-.0300,.0065,.0080,.0052);bp(.0062,-.0372,.0030,.0022,-.0012);
 bp(0,-.0600,.030,.017,.0052);bp(0,-.0455,.0045,.0080,-.0016);bp(0,-.0790,.018,.0055,-.0022);bp(0,-.0945,.020,.013,.0085);return dz};

const faceZ=(x,y)=>{const T=null;if(T){const u=Math.min(32.99,Math.abs(x)/.002),v=Math.max(0,Math.min(94.99,(y+.116)/.002)),i=u|0,j=v|0,a=u-i,b=v-j,k=i*96+j;return((T[k]*(1-b)+T[k+1]*b)*(1-a)+(T[k+96]*(1-b)+T[k+97]*b)*a)/1e5}
 const ax=Math.abs(x),py=y/.106,s=Math.max(0,-py),fx=1-.23*Math.pow(s,1.6),px=ax/(.088*fx);return-Math.sqrt(Math.max(.02,1-px*px-py*py))*.098*(1-.04*s*s)+faceDz(ax,y)};
const skullBase=()=>{const g=new THREE.SphereGeometry(1,112,80),p=g.attributes.position,n=p.count,col=new Float32Array(n*3),E=Math.exp,m0=new Float32Array(n*3),m1=new Float32Array(n*3);
 for(let i=0;i<n;i++){const px=p.getX(i),py=p.getY(i),pz=p.getZ(i);let x=px*.088,y=py*.106,z=pz*(pz>0?.107:.098);const s=Math.max(0,-y/.106);x*=1-.23*Math.pow(s,1.6);if(z<0)z*=1-.04*s*s;const ax=Math.abs(x);
  let r=1,g2=1,b=1;if(z<-.02){z+=faceDz(ax,y);const ck=E(-(((ax-.046)/.020)**2+((y+.026)/.016)**2)),nt=E(-((ax/.013)**2+((y+.030)/.010)**2)),so=E(-(((ax-.0325)/.017)**2+((y-.012)/.012)**2)),wn=E(-((((ax-.0066)/.0030)**2)+((y+.0375)/.0020)**2));
   g2-=.13*ck+.09*nt+.06*so;b-=.11*ck+.07*nt+.03*so;r-=.03*so;const k=1-.40*wn;r*=k;g2*=k;b*=k;
   m0[i*3+1]=.0032*E(-(((ax-.046)/.017)**2+((y+.027)/.014)**2));m0[i*3+2]=-.0046*E(-(((ax-.043)/.016)**2+((y+.022)/.012)**2));
   m1[i*3+2]=-.0026*E(-(((ax-.012)/.008)**2+((y-.024)/.008)**2))+.0016*E(-((ax/.0035)**2+((y-.026)/.010)**2));m1[i*3+1]=-.0025*E(-(((ax-.018)/.016)**2+((y-.026)/.009)**2))}
  p.setXYZ(i,x,y,z);col[i*3]=r;col[i*3+1]=g2;col[i*3+2]=b}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.morphAttributes.position=[new THREE.BufferAttribute(m0,3),new THREE.BufferAttribute(m1,3)];g.morphTargetsRelative=true;g.computeVertexNormals();return g};
const skull=skullBase();
const hairShell=back=>{const sk0=skull.clone();sk0.morphAttributes={};const ng=sk0.toNonIndexed(),p=ng.attributes.position,out=[],yl=(x,z)=>z<0?.058-.018*Math.pow(Math.min(1,Math.abs(x)/.09),2):back+.034*Math.pow(Math.min(1,Math.abs(x)/.088),2),
 ok=i=>{const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(x);if(z<0)return y>yl(x,z)||(ax>.07&&y>.026);return y>yl(x,z)&&!(ax>.07&&y<.026&&z<.036)};
 for(let i=0;i<p.count;i+=3)if(ok(i)&&ok(i+1)&&ok(i+2)||(ok(i)||ok(i+1)||ok(i+2))&&[0,1,2].every(k=>Math.abs(p.getX(i+k))<.07))for(let k=0;k<3;k++){const x=p.getX(i+k);let y=p.getY(i+k),z=p.getZ(i+k);const f=1.065+.012*Math.max(0,y/.106);if(Math.abs(x)<.07)y=Math.max(y,yl(x,z));out.push(x*f,y*f+.002,z*f+.002)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(out,3));g.computeVertexNormals();return g};
const FACEM=part(head,skull,mFace);
for(const x of[-1,1]){
 hd(SPH(.022,18,12),mSkin,x*.0885,-.004,.010,.34,1.12,.82,0,x*.25,x*.06);hd(new THREE.TorusGeometry(.0165,.0042,8,22,4.7),mSkin,x*.0935,-.001,.011,.62,1.18,.7,0,x*1.75,.9);hd(SPH(.008,10,8),mPant&&mFace,x*.0925,-.004,.0085,.3,.95,.6);
}
const hairM=part(head,hairShell(-.048),mHair),hairF=part(head,hairShell(-.085),mHair),hairBF=hd(SPH(.1,24,16),mHair,0,-.07,.062,.86,1.5,.8);
{const col=new THREE.Mesh(new THREE.TorusGeometry(.056,.013,10,24),mShirt);col.rotation.x=Math.PI/2;col.position.y=-.046;col.scale.set(1,1.1,1);col.castShadow=true;neck.add(col);const tz=new THREE.Mesh(new THREE.SphereGeometry(.07,18,12),mShirt);tz.scale.set(1.9,.5,.85);tz.position.y=-.072;tz.castShadow=true;neck.add(tz)}
const bag=new THREE.Group();scene.add(bag);part(bag,new THREE.CylinderGeometry(.052,.046,.11,16),mBag);part(bag,new THREE.TorusGeometry(.05,.01,6,16),mWhite,0,.056,0).rotation.x=Math.PI/2;
function placeSeg(m,a,b){const d=b.clone().sub(a),len=d.length();m.position.copy(a);m.quaternion.setFromUnitVectors(Y,d.divideScalar(len||1));m.scale.set(B.th,len,B.th)}
const tail=mk(window.CRUX_B5?new THREE.BufferGeometry():new THREE.CapsuleGeometry(.035,.16,4,8),mHair);
// ---------- body v5: one CC0 human mesh, morphed on the CPU whenever the character changes, skinned on the GPU ----------
const BODY=(()=>{const D=window.CRUX_B5;if(!D)return null;const bs=atob(D.b),u8=new Uint8Array(bs.length);for(let i=0;i<bs.length;i++)u8[i]=bs.charCodeAt(i);delete D.b;const BF=u8.buffer,BA=THREE.BufferAttribute;
 const geo=nm=>{const d=D.g[nm],g=new THREE.BufferGeometry(),q=new Int16Array(BF,d.p,d.n*4),p=new Float32Array(d.n*3);for(let i=0;i<d.n;i++)for(let k=0;k<3;k++)p[i*3+k]=q[i*4+k]/32767*d.s;
  g.setAttribute('position',new BA(p,3));g.setAttribute('normal',new BA(new Int8Array(BF,d.m,d.n*4),4,true));g.setAttribute('cdat',new BA(new Uint8Array(BF,d.c,d.n*4),4,true));g.setIndex(new BA(new Uint16Array(BF,d.i,d.t),1));return g};
 // baked AO (r), chalk (g), blush (b) + soft rim light
 const sculpt=(m,rim=.35,ao=1)=>{m.onBeforeCompile=sh=>{sh.vertexShader='attribute vec4 cdat;varying vec3 vCd;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCd=cdat.rgb;');
   sh.fragmentShader='varying vec3 vCd;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,.74,.70),vCd.b*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.84,.81),vCd.g*.72);
float bAO=mix(1.,vCd.r,${ao.toFixed(2)});diffuseColor.rgb*=mix(vec3(.34,.26,.26),vec3(1.),bAO);`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),3.);totalEmissiveRadiance+=(diffuseColor.rgb*.8+.06)*fr*${rim.toFixed(2)}*bAO*vec3(1.,.93,.86);}`)};m.customProgramCacheKey=()=>'sc'+rim+'_'+ao;return m};
 const hairU={value:new THREE.Color(0x2a1d16)},scalpU={value:.8};
 const skinM=()=>{const m=sculpt(new THREE.MeshPhysicalMaterial({roughness:.56,sheen:.4,sheenRoughness:.55,sheenColor:new THREE.Color(0xff9f86),specularIntensity:.40}),.20),f0=m.onBeforeCompile;m.onBeforeCompile=sh=>{f0(sh);sh.uniforms.uHairC=hairU;sh.uniforms.uSca=scalpU;sh.vertexShader='attribute vec4 tnt;varying vec4 vTn;varying vec3 vRp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTn=tnt;vRp=position;');
   sh.fragmentShader='varying vec4 vTn;varying vec3 vRp;uniform vec3 uHairC;uniform float uSca;float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vTn.rgb*vec3(1.08,.94,.87);{float s=smoothstep(.22,.80,vTn.a+(h3(floor(vRp*vec3(620.,150.,620.)))-.5)*.50)*uSca;s=min(s,uSca);s*=uSca>.93?1.:.90+.14*h3(floor(vRp*vec3(900.,420.,900.)));diffuseColor.rgb=mix(diffuseColor.rgb,uHairC*(uSca>.9?.55:.42),clamp(s,0.,1.));}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(.045,.018,.011)*vCd.r;');sh.fragmentShader=sh.fragmentShader.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.sheenColor*=1.-smoothstep(.2,.6,vTn.a)*uSca;')};m.customProgramCacheKey=()=>'skin5';return m};
 const mS=skinM(),mHd=skinM(),mT=sculpt(new THREE.MeshStandardMaterial({roughness:.86}),.30),mP=sculpt(new THREE.MeshStandardMaterial({roughness:.88}),.40),mSh=sculpt(new THREE.MeshStandardMaterial({color:0xf0b321,roughness:.5}),.35),mRb=sculpt(new THREE.MeshStandardMaterial({color:0x202024,roughness:.72}),.4),mSt=sculpt(new THREE.MeshStandardMaterial({color:0x2b2b31,roughness:.7}),.3),mBg=sculpt(new THREE.MeshStandardMaterial({color:0x2f8f9e,roughness:.9}),.4),mBt=new THREE.MeshStandardMaterial({color:0xe07a24,roughness:.75});
 // garments are cut per pixel from the rest pose, and the skin under them is dropped
 const wear={vn:{value:9},fo:{value:.8},flg:{value:null},tp:{value:0},bt:{value:1},cos:{value:0},ct:{value:0}},v3s=a=>'vec3('+a.map(x=>x.toFixed(4)).join()+')',PAT=(()=>{const[S,El,Wr,Hp,Kn,An]=D.J,sub=(a,b)=>a.map((x,i)=>x-b[i]),len=a=>Math.hypot(...a),nm=a=>a.map(x=>x/len(a)),la=len(sub(El,S)),lb=len(sub(Wr,El)),l1=len(sub(Kn,Hp)),l2=len(sub(An,Kn));return `
float smx(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}float ssg(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
float neckC(vec3 q,float fz,float w,float df,float db){float d=mix(db,df,fz),v=min(0.,(q.y-5.75)/d);return(1.-sqrt(q.x*q.x/(w*w)+v*v+1e-6))*min(w,d)*.9;}
float armC(vec3 q,float aw,float xt,float xb,float yb){float t=clamp((5.5-q.y)/(5.5-yb),0.,1.),u=clamp((5.0-q.y)/(5.0-yb),0.,1.),e=mix(xt,xb,u*u*(3.-2.*u))-.10*sin(3.14159*t);float r=q.y>yb-.6?q.x-e-max(0.,yb-q.y)*1.2:-1.;return max(r,aw>.45?(aw-.45)*1.6:-1.);}
float cutTop(vec4 r,float k){vec3 q=r.xyz*20.-10.;q.x=abs(q.x);float aw=r.w,fz=ssg(-.2,.6,q.z-${S[2].toFixed(4)});
 float a1=dot(q-${v3s(S)},${v3s(nm(sub(El,S)))}),a2=${la.toFixed(4)}+dot(q-${v3s(El)},${v3s(nm(sub(Wr,El)))}),a=mix(a1,a2,ssg(${(la-.35).toFixed(3)},${(la+.35).toFixed(3)},a1));if(aw<.2||q.x<${(S[0]-.75).toFixed(3)})a=-3.;
 float c=k<.5?smx(smx(armC(q,aw,1.40,1.64,3.95),neckC(q,fz,.80,.95,.62),.08),.15-q.y,.05):k<1.5?smx(smx(a-1.25,neckC(q,fz,.72,.46,.22),.05),-.05-q.y,.05):k<2.5?smx(smx(armC(q,aw,1.22,1.60,3.90),neckC(q,fz,.82,1.12,1.0),.08),2.55-q.y,.05):smx(smx(a-${(la+lb-.25).toFixed(3)},neckC(q,fz,.70,.40,.20),.05),-.05-q.y,.05);if(uVn<8.)c=max(c,mix(-3.,min((q.y-uVn)*.40,.80)-q.x,step(.5,fz)*step(r.w,.5)));return c*.105;}
float cutBot(vec4 r,float k){vec3 q=r.xyz*20.-10.;q.x=abs(q.x);float t1=dot(q-${v3s(Hp)},${v3s(nm(sub(Kn,Hp)))}),t2=${l1.toFixed(4)}+dot(q-${v3s(Kn)},${v3s(nm(sub(An,Kn)))}),t=mix(t1,t2,ssg(${(l1-.3).toFixed(3)},${(l1+.3).toFixed(3)},t1)),kx=1.-ssg(.12,.42,q.x);t=mix(t,${Hp[1].toFixed(4)}-q.y,kx);
 float L=k<.5?1.35:k<1.5?3.1:k<2.5?${(l1+l2-.55).toFixed(3)}:${(l1+l2+.02).toFixed(3)};return r.w>.4?1.:max(t-L,q.y-1.02)*.105;}
`})();
 const tailor=(m,kind)=>{const f0=m.onBeforeCompile,k0=m.customProgramCacheKey();m.onBeforeCompile=sh=>{f0(sh);sh.uniforms.uTp=wear.tp;sh.uniforms.uBt=wear.bt;sh.uniforms.uCos=wear.cos;sh.uniforms.uCt=wear.ct;sh.uniforms.uFlg=wear.flg;sh.uniforms.uVn=wear.vn;sh.uniforms.uFo=wear.fo;
   sh.vertexShader='attribute vec4 cut;varying vec4 vRs;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRs=cut;');
   sh.fragmentShader='varying vec4 vRs;uniform float uTp,uBt,uVn,uFo;'+PAT+(kind==='skin'?'':COSG)+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(kind==='top'?'float vCut=cutTop(vRs,uTp);if(vCut>0.)discard;diffuseColor.rgb*=.70+.30*(1.-smoothstep(-.0075,-.0055,vCut)*(1.-smoothstep(-.0022,-.0008,vCut)*.4));':kind==='bot'?'float vCub=cutBot(vRs,uBt);if(vCub>0.)discard;diffuseColor.rgb*=.72+.28*(1.-smoothstep(-.0095,-.0075,vCub));':'if(cutTop(vRs,uTp)<-.0210||cutBot(vRs,uBt)<-.0105)discard;'))};m.customProgramCacheKey=()=>k0+'_'+kind;return m};
 const COSG=`uniform float uCos,uCt;vec3 cosE;float cosM,cosR;
float cH(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float cN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(cH(i),cH(i+vec3(1,0,0)),f.x),mix(cH(i+vec3(0,1,0)),cH(i+vec3(1,1,0)),f.x),f.y),mix(mix(cH(i+vec3(0,0,1)),cH(i+vec3(1,0,1)),f.x),mix(cH(i+vec3(0,1,1)),cH(i+vec3(1,1,1)),f.x),f.y),f.z);}
float cF(vec3 p){return cN(p)*.55+cN(p*2.1+3.)*.3+cN(p*4.3+7.)*.15;}
float bnd(float a,float b,float x){float w=max(fwidth(x),1e-4);return smoothstep(a-w,a+w,x)-smoothstep(b-w,b+w,x);}
uniform sampler2D uFlg;
vec3 cosPaint(vec3 q,float bot,vec3 vd,vec3 nn){float k=uCos,ax=abs(q.x),y=q.y,fr=smoothstep(.2,.4,q.z),s=max(0.,(ax-2.25)*1.47),d=(y-4.1+(ax-2.25)*1.08)/1.47,lx=.9-y*.10,lg=bot>.5?step(abs(q.z-.3),.16)*step(lx,ax):0.;vec3 c=vec3(.03);cosE=vec3(0.);cosM=0.;cosR=-1.;
 float side=bot>.5?ax-1.02:abs(q.z-.35)<.34&&ax>.9?1.:0.;float arm=smoothstep(2.0,2.3,ax);
 if(k<1.5){c=vec3(.018,.032,.085);if(bot<.5){c=mix(c,vec3(.86,.85,.82),bnd(3.45,3.85,q.y)*(1.-arm));c=mix(c,vec3(.90,.20,.035),bnd(3.05,3.35,q.y)*(1.-arm));c=mix(c,vec3(.86,.85,.82),bnd(2.75,3.0,ax));c=mix(c,vec3(.90,.20,.035),bnd(3.1,3.35,ax));}else{c=mix(c,vec3(.86,.85,.82),smoothstep(.50,.54,side));c=mix(c,vec3(.90,.20,.035),smoothstep(.62,.66,side));}}
 else if(k<2.5){float n=cF(q*vec3(.9,1.1,.9)),m=cF(q*vec3(1.3,1.0,1.3)+9.);c=vec3(.115,.125,.055);c=mix(c,vec3(.048,.060,.028),step(.50,n));c=mix(c,vec3(.27,.23,.125),step(.57,m));c=mix(c,vec3(.018,.018,.014),step(.62,cF(q*1.2+21.)));}
 else if(k<3.5){c=vec3(.012,.013,.022);vec3 p=q*vec3(1.6,1.6,1.6);float row=floor(p.y),j=cH(vec3(row,floor(p.x*.5),bot)),l=bnd(.46,.54,fract(p.y));float v=bnd(.47,.53,fract(p.x*.5+j))*step(.45,j);float on=max(l*step(.35,cH(vec3(row,floor(p.x*.7),3.))),v);float pd=max(0.,1.-length(vec2(fract(p.x*.5+j)-.5,fract(p.y)-.5))*7.)*step(.45,j);vec3 g=mix(vec3(.02,.85,1.),vec3(1.,.08,.62),smoothstep(-6.,5.,q.y));float pu=.65+.35*sin(uCt*2.4-q.y*1.3);cosE=g*(on*.75+pd*1.2)*pu;cosR=.42;}
 else if(k<4.5){float d=q.y+q.x*.55;c=vec3(.88,.88,.86);if(bot<.5){c=mix(c,vec3(.72,.030,.040),smoothstep(2.0,2.05,d)-smoothstep(2.9,2.95,d));c=mix(c,vec3(.022,.060,.30),1.-smoothstep(1.75,1.80,d));c=mix(c,vec3(.022,.060,.30),bnd(2.7,3.2,ax));}else{c=vec3(.022,.060,.30);c=mix(c,vec3(.88),bnd(.46,.60,side));c=mix(c,vec3(.72,.03,.04),smoothstep(.60,.63,side));}}
 else if(k<5.5){float a=cN(q*1.5),b=cN(q*3.4+4.),r=abs(a*.65+b*.35-.5);float cr=1.-smoothstep(.006,.045,r);c=mix(vec3(.030,.024,.024),vec3(.075,.055,.050),cF(q*4.));float pu=.7+.3*sin(uCt*1.7+q.y*1.1+a*5.);cosE=(vec3(1.6,.30,.02)*cr+vec3(1.5,1.0,.25)*pow(cr,6.)+vec3(.35,.05,.0)*(1.-smoothstep(.02,.14,r)))*pu;cosR=.8;}
 else if(k<6.5){float w=q.y*.22+sin(q.x*.9+uCt*.45)*.16+cF(q*vec3(.7,.25,.7)+vec3(0.,uCt*.16,0.))*.75;vec3 a=.5+.5*cos(6.283*(w*.55+vec3(.42,.12,.78)));float cu=pow(cF(q*vec3(2.6,.35,2.6)+vec3(0.,uCt*.25,0.)),2.)*2.2;c=vec3(.012,.020,.045)+a*vec3(.05,.12,.12);cosE=a*vec3(.10,.62,.46)*cu*.65;cosR=.5;}
 else if(k<7.5){float n=cF(q*.75+3.),m=cF(q*1.3+11.);c=mix(vec3(.010,.010,.035),vec3(.13,.030,.21),smoothstep(.35,.7,n));c=mix(c,vec3(.03,.10,.30),smoothstep(.5,.75,m)*.8);c+=vec3(.42,.12,.30)*pow(smoothstep(.45,.8,n*m*2.),2.);vec3 p=q*4.2,i=floor(p);float h=cH(i),s=max(0.,1.-length(fract(p)-.5-(vec3(cH(i+1.),cH(i+2.),cH(i+3.))-.5)*.6)*(5.+h*5.))*step(.80,h);cosE=vec3(.9,.9,1.1)*s*(.6+.4*sin(uCt*3.+h*60.))*1.5+vec3(.10,.03,.14)*smoothstep(.5,.8,n);cosR=.5;}
 else if(k<8.5){float s=bot<.5?max(bnd(3.35,3.45,q.y)*(1.-arm),bnd(2.7,2.82,ax)):bnd(.50,.58,side);c=vec3(.93,.60,.17)*(.86+.28*cF(q*vec3(1.2,5.,1.2)));cosM=.92;cosR=.27+.10*cN(q*9.);c=mix(c,vec3(.02,.018,.016),s);cosM*=1.-s;}
 else if(k<9.5){float fr=1.-clamp(dot(nn,vd),0.,1.);vec3 a=.5+.5*cos(6.283*(fr*1.15+q.y*.07+q.x*.05+uCt*.06+vec3(.0,.33,.67)));c=mix(vec3(.75),a,.72);cosM=.75;cosR=.20;cosE=a*(.07+.25*fr*fr);float hx=bnd(.0,.03,abs(fract(q.y*.9+abs(fract(q.x*.45)-.5)*1.1)-.5));c*=1.-.35*hx;cosE+=vec3(.5)*hx*.25;}
 else if(k<10.5){float u=q.x*.62+q.z*.62,v=q.y*.62,a=bnd(.28,.72,fract(u)),b=bnd(.28,.72,fract(v));c=vec3(.42,.022,.026);c=mix(c,vec3(.020,.022,.030),a*.62);c=mix(c,vec3(.020,.022,.030),b*.62);float l=max(bnd(.08,.12,fract(u)),bnd(.08,.12,fract(v)));c=mix(c,vec3(.80,.62,.22),l*.75);c*=.9+.2*step(.5,fract((q.x+q.y)*6.));}
 else if(k<11.5){vec2 p=vec2(q.x*.8+q.z*.25,q.y-3.1);float r=length(p),a=atan(p.y,p.x),t=fract(a/6.283*1.+r*.32+cN(q*1.6)*.22);vec3 h=.5+.5*cos(6.283*(t+vec3(.0,.33,.67)));c=mix(vec3(.85),h*h*.95+.03,smoothstep(.12,.5,cF(q*1.5)+.18));}
 else if(k<12.5){float s=q.y*1.35+cN(q*vec3(1.1,.7,1.1))*2.4+ax*.35,m=smoothstep(.40,.50,abs(fract(s)-.5)*1.25+cN(q*2.7)*.16);c=mix(vec3(.80,.27,.030),vec3(.92,.62,.22),cF(q*.8));c=mix(vec3(.018,.014,.012),c,1.-m);}
 else if(k<13.5){vec3 p=q*1.25,i=floor(p);float d=9.,e=9.,id=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=vec3(cH(i+g),cH(i+g+7.),cH(i+g+13.)),w=g+o-fract(p);float l=dot(w,w);if(l<d){e=d;d=l;id=o.x;}else if(l<e)e=l;}float ed=1.-smoothstep(.0,.07,sqrt(e)-sqrt(d)),fr=1.-clamp(dot(nn,vd),0.,1.);c=mix(vec3(.16,.42,.62),vec3(.55,.80,.92),id);c=mix(c,vec3(.95),ed*.8);cosM=.35;cosR=.16;cosE=vec3(.10,.34,.46)*(ed*.5+fr*fr*.9);}
 else if(k<14.5){vec2 p=vec2(q.x+q.z,q.y)*3.2;float ch=mod(floor(p.x)+floor(p.y),2.),t=ch>.5?fract(p.x):fract(p.y);c=vec3(.012)+vec3(.050)*smoothstep(0.,.5,t)*smoothstep(1.,.5,t);float s=bot<.5?max(bnd(3.35,3.42,q.y)*(1.-arm),bnd(2.6,2.68,ax)):bnd(.48,.54,side);c=mix(c,vec3(.85,.04,.03),s);cosM=.45;cosR=.28;cosE=vec3(.35,.01,.01)*s;}
 else if(k<15.5){c=mix(vec3(.90,.62,.68),vec3(.96,.86,.86),cF(q*.7));for(int j=0;j<2;j++){vec3 p=q*(j==0?1.15:1.7)+float(j)*5.,i=floor(p),o=vec3(cH(i),cH(i+3.),cH(i+9.))*.5+.25;vec2 w=(fract(p)-o).xy;float a=atan(w.y,w.x)+cH(i+1.)*6.,r=length(w),pt=.20+.09*cos(a*5.);float f=(1.-smoothstep(pt-.03,pt,r))*step(.42,cH(i+17.));c=mix(c,j==0?vec3(.86,.17,.33):vec3(.98,.93,.93),f);c=mix(c,vec3(.95,.70,.15),(1.-smoothstep(.035,.055,r))*f);}}
 else if(k<16.5){float n=0.;for(int j=0;j<3;j++){float f=float(j),y=q.y*(.8+f*.25)+f*3.,sd=floor(uCt*(5.+f*2.))*.0+f*7.,x=q.x*1.1+q.z*.6+(cN(vec3(y*1.7,sd,f))-.5)*2.2+(cN(vec3(y*5.,sd,f))-.5)*.7;float w=abs(fract(x*.33+f*.31)-.5);n+=exp(-w*38.)*(.45+.55*step(.35,fract(sin(floor(uCt*7.)+f*3.7)*43.)));}c=vec3(.010,.014,.040);cosE=mix(vec3(.10,.30,1.4),vec3(1.3,1.4,1.6),smoothstep(.5,1.1,n))*n;cosR=.4;}
 else if(k<17.5){vec2 p=vec2(q.x+q.z*.7,q.y)*vec2(2.1,2.6);float rw=floor(p.y);p.x+=mod(rw,2.)*.5;vec2 f=vec2(fract(p.x)-.5,fract(p.y));float d=length(f*vec2(1.,.85)-vec2(0.,.55)),ed=smoothstep(.40,.52,d),fr=1.-clamp(dot(nn,vd),0.,1.);c=mix(vec3(.015,.20,.12),vec3(.02,.42,.26),fract(p.y));c=mix(c,vec3(.006,.03,.02),ed);cosM=.7;cosR=.26;cosE=vec3(.75,.42,.06)*fr*fr*.55+vec3(.0,.10,.06)*(1.-ed)*(.5+.5*sin(uCt*1.6-q.y*.9))*.6;}
 else if(k<18.5){c=vec3(.012,.012,.016);cosR=.66;if(bot<.5){float op=max(0.,(y-2.1)*.212)+.02,t=fr*(1.-arm);c=mix(c,vec3(.86,.86,.85)*(1.-.10*step(.92,fract(ax*7.))*step(.12,ax)),t*step(ax,op)*step(2.40,y));}else{cosR=mix(cosR,.2,lg);c=mix(c,vec3(.05),lg);}}
 else if(k<19.5){c=vec3(.86,.85,.82)*(.94+.08*cF(q*3.));if(bot<.5){{vec2 fu=vec2((q.x-.93)/.78+.5,(y-3.45)/.52+.5);vec4 ft=texture2D(uFlg,fu);c=mix(c,ft.rgb*.86,fr*(1.-arm)*step(abs(fu.x-.5),.5)*step(abs(fu.y-.5),.5));}}}
 else if(k<20.5){c=vec3(.016,.019,.030)*(.85+.4*cF(q*5.));}
 else if(k<21.5){c=vec3(.010,.010,.014)*(.8+.5*cF(q*4.));}
 else if(k<22.5){c=vec3(.78,.79,.80)*(.92+.10*cF(q*2.));cosR=.62;}
 else if(k<23.5){c=vec3(.60,.63,.70);cosM=.88;cosR=.26+.18*cF(q*3.);if(bot<.5){c=mix(c,vec3(.20,.21,.24)*(.6+.6*step(.5,fract(ax*4.+y*4.))),smoothstep(2.0,2.2,ax)*(1.-smoothstep(3.3,3.5,ax)));}else{float w=step(-1.0,y)+bnd(-4.6,-2.9,y);c=mix(c,vec3(.16,.17,.20)*(.6+.6*step(.5,fract(ax*4.+y*4.))),clamp(w,0.,1.));}}
 else if(k<24.5){vec3 p=q*vec3(1.1,1.,1.1);float a=abs(fract(p.y*.62+abs(fract(p.x*.42+.5)-.5)*.9)-.5),sm=1.-smoothstep(.018,.034,a),id=cH(vec3(floor(p.y*.62+abs(fract(p.x*.42+.5)-.5)*.9+.5),floor(p.x*.42+.5),bot));c=mix(vec3(.72,.75,.80),vec3(.045,.055,.080),step(.52,id));c=mix(c,vec3(.02,.42,.48),step(.86,id));c*=1.-.85*sm;cosM=.55;cosR=.30;float ln=0.;if(bot<.5){ln=fr*(1.-arm)*max(1.-smoothstep(.03,.06,abs(length(vec2(q.x,y-3.75))-.36)),1.-smoothstep(.16,.2,length(vec2(q.x,y-3.75))));ln=max(ln,(1.-arm)*(1.-smoothstep(.02,.05,abs(ax-.95-(y-3.)*.12)))*step(1.4,y)*step(y,4.6));ln=max(ln,arm*(1.-smoothstep(.02,.06,abs(d)))*step(.25,fract(s*1.6-uCt*.8)));}else ln=max(lg*.0,(1.-smoothstep(.02,.055,abs(ax-lx-.28)))*step(.25,fract(y*.8+uCt*.7)));cosE=vec3(.04,1.05,1.2)*ln;c*=1.-ln;}
 else if(k<25.5){vec3 p=q*2.3;vec3 i=floor(p);float dd=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec3 g=vec3(a,b,0.),o=vec3(cH(i+g),cH(i+g+5.),.5);dd=min(dd,length((g+o-fract(p)).xy));}c=mix(vec3(.10,.34,.06),vec3(.17,.50,.10),smoothstep(.1,.6,dd));c=mix(c,vec3(.03,.16,.04),smoothstep(.54,.60,cF(q*.9+4.)));float be=bot<.5?fr*(1.-arm)*(1.-smoothstep(.72,.80,ax)):fr*(1.-smoothstep(.62,.70,ax))*step(-.6,y);c=mix(c,vec3(.82,.66,.30)*(1.-.35*(1.-smoothstep(.02,.05,abs(fract(y*1.7)-.5)/1.7))),be);float zz=(1.-fr)*step(ax,.34*(1.-abs(fract(y*1.1)-.5)*1.7))*(1.-arm)*step(-1.2,y);c=mix(c,vec3(.90,.32,.04),zz);}
 else if(k<26.5){float w=bot<.5?mix(y*.62,ax*1.0,arm):y*.5;float st=smoothstep(.46,.54,abs(fract(w)-.5)*2.);c=mix(vec3(.93,.52,.012),vec3(.020,.016,.012),st);c*=.80+.35*cN(q*16.);cosR=.95;}
 else if(k<27.5){c=vec3(.55,.012,.018)*(.88+.2*cF(q*4.));cosR=.86;}
 else if(k<28.5){c=vec3(.84,.80,.70)*(.88+.14*step(.5,fract((q.x*.6+y*.2)*4.5)));cosR=.8;}
 else if(k<29.5){vec2 p=vec2(q.x*1.5+q.z*.6,(bot<.5?mix(y,-s*1.1+4.,arm):y)*1.25);float rw=floor(p.y);p.x+=mod(rw,2.)*.5;vec2 f=vec2(fract(p.x)-.5,fract(p.y));float e=length(vec2(f.x*1.25,f.y-.62));float ed=smoothstep(.44,.56,e),h=clamp((y+7.)/12.,0.,1.);vec3 a=mix(vec3(.42,.008,.03),vec3(.95,.20,.01),smoothstep(.05,.6,h));a=mix(a,vec3(1.,.62,.06),smoothstep(.62,1.,h));c=a*(.40+.75*f.y);c=mix(c,a*.10,ed);float sh=1.-smoothstep(.0,.05,abs(f.x));c+=a*sh*.22*(1.-ed);float fl=pow(cF(q*vec3(1.3,.6,1.3)-vec3(0.,uCt*1.1,0.)),2.);cosE=a*(fl*1.3*(1.-ed)+.10);cosR=.5;}
 else if(k<30.5){float dp=clamp((5.5-y)/13.,0.,1.);c=mix(vec3(.010,.10,.20),vec3(.004,.010,.045),dp);float ca=pow(1.-abs(cN(q*1.4+vec3(uCt*.25,0.,uCt*.18))-cN(q*1.4+vec3(7.,uCt*.22,3.))),9.);cosE=vec3(.03,.28,.36)*ca*(1.-dp)*.8;for(int j=0;j<2;j++){vec3 p=q*(j==0?1.:1.9)+vec3(0.,-uCt*(j==0?.12:.2),0.)+float(j)*9.,i=floor(p);float h=cH(i);vec3 w=fract(p)-.5-(vec3(cH(i+1.),cH(i+2.),cH(i+3.))-.5)*.5;float l=length(w.xy);float g=step(.58,h)*((1.-smoothstep(.05,.09,l))+.45*(1.-smoothstep(.02,.05,abs(l-.19))));cosE+=mix(vec3(.05,1.,.85),vec3(.65,.25,1.2),cH(i+5.))*g*(.55+.45*sin(uCt*2.+h*40.));}cosR=.3;}
 else if(k<31.5){vec3 p=floor(q*vec3(2.6,2.6,2.6));float h=cH(p),r=clamp((y+7.)/12.5,0.,1.);vec3 a=.5+.5*cos(6.283*(floor(r*8.)/8.*.85+.02+vec3(.0,.33,.67)));c=mix(a*a,vec3(.9),step(.90,h));c*=.62+.5*h;vec3 f=abs(fract(q*2.6)-.5);c*=1.-.30*smoothstep(.42,.47,max(f.x,f.y));cosE=a*step(.93,cH(p+floor(uCt*3.)))*.7;}
 else if(k<32.5){float f2=1.-clamp(dot(nn,vd),0.,1.),sl=floor(y*7.),gl=step(.93,cH(vec3(sl,floor(uCt*6.),2.)));vec3 a=.5+.5*cos(6.283*(f2*1.3+y*.10+gl*.4+uCt*.08+vec3(.55,.72,.95)));c=a*.10+vec3(.01,.02,.05);float ln=.55+.45*step(.35,fract(y*7.));cosE=a*(.10+.75*f2*f2+gl*.6)*ln;float gx=max(1.-smoothstep(.02,.05,abs(fract(q.x*1.1)-.5)),1.-smoothstep(.02,.05,abs(fract(y*1.1)-.5)));cosE+=vec3(.25,.75,1.)*gx*.28;cosM=.6;cosR=.18;}
 else{c=vec3(.006,.005,.012);vec3 p=q*3.6,i=floor(p);float h=cH(i),st=max(0.,1.-length(fract(p)-.5-(vec3(cH(i+1.),cH(i+2.),cH(i+3.))-.5)*.6)*(5.+h*6.))*step(.78,h);vec2 u=vec2(q.x,(y-3.54)*1.0);float r=length(u),a=atan(u.y,u.x),sp=.5+.5*sin(a*2.+r*2.6-uCt*1.3),n=cF(q*1.2+3.);vec3 g=mix(vec3(1.2,.42,.05),vec3(.55,.10,1.1),smoothstep(1.,4.5,r));cosE=vec3(.9,.9,1.1)*st*(.6+.4*sin(uCt*3.+h*60.))+g*pow(sp,3.)*exp(-r*.30)*(.35+n)*smoothstep(.30,.62,r)*.95;c*=smoothstep(.4,.6,r);float gd=bot<.5?max(bnd(4.2,4.45,ax),bnd(1.1,1.4,y)*(1.-arm)):bnd(-7.,-6.6,y);c=mix(c,vec3(.95,.62,.18),gd);cosM=gd*.9;cosR=mix(.5,.22,gd);cosE*=1.-gd;}
 return c;}
`;const crease=m=>{const f0=m.onBeforeCompile,k0=m.customProgramCacheKey();m.onBeforeCompile=sh=>{f0(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 p9=vRs.xyz*20.-10.;p9.x=abs(p9.x);vec3 g9=p9*vec3(1.5,.75,1.5);float n1=cN(g9+cN(p9*.9)*1.6),n2=cN(p9*vec3(3.1,1.9,3.1)+7.);float h9=((1.-abs(n1*2.-1.))*.0052+(1.-abs(n2*2.-1.))*.0020)*uFo+cN(p9*30.)*.00022;vec3 a9=dFdx(-vViewPosition),b9=dFdy(-vViewPosition);float hx9=dFdx(h9),hy9=dFdy(h9);vec3 r1=cross(b9,normal),r2=cross(normal,a9);float d9=dot(a9,r1);normal=normalize(abs(d9)*normal-sign(d9)*(hx9*r1+hy9*r2));}`)};m.customProgramCacheKey=()=>k0+'_cr';return m};
 tailor(mS,'skin');tailor(mT,'top');tailor(mP,'bot');crease(mT);crease(mP);mT.side=mP.side=THREE.DoubleSide;for(const m of[mT,mP]){const f0=m.onBeforeCompile,k0=m.customProgramCacheKey();m.onBeforeCompile=sh=>{f0(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(uCos>.5){float sm=diffuseColor.g/max(1e-4,diffuse.g);diffuseColor.rgb=cosPaint(vRs.xyz*20.-10.,'+(m===mP?'1.':'0.')+',normalize(vViewPosition),normalize(vNormal))*mix(1.,sm,.8);}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(uCos>.5&&cosR>=0.)roughnessFactor=cosR;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nif(uCos>.5)metalnessFactor=cosM;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(uCos>.5)totalEmissiveRadiance+=cosE;\nif(!gl_FrontFacing)totalEmissiveRadiance+=diffuseColor.rgb*.16;')};m.customProgramCacheKey=()=>k0+'_in'}
 // ---- textures (hair cards, brows, lashes)
 const TX={},tex=n=>TX[n]||(TX[n]=(()=>{const t=new THREE.TextureLoader().load(D.T[n]);t.colorSpace=THREE.NoColorSpace;t.anisotropy=4;return t})());
 const hatU={value:new THREE.Vector3(9,0,0)};
 const mHair=new THREE.MeshStandardMaterial({roughness:.82,envMapIntensity:.55,side:THREE.DoubleSide,alphaTest:.42});mHair.onBeforeCompile=sh=>{sh.uniforms.uHat=hatU;sh.vertexShader='attribute vec3 htn;attribute vec3 hvr;varying vec3 vRp,vHt,vHv;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRp=position;vHv=hvr;').replace('#include <skinning_vertex>','#include <skinning_vertex>\n{vec3 q=htn;\n#ifdef USE_SKINNING\nq=(skinMatrix*vec4(q,0.)).xyz;\n#endif\nvHt=normalize((modelViewMatrix*vec4(q,0.)).xyz);}');
  sh.fragmentShader='varying vec3 vRp,vHt,vHv;uniform vec3 uHat;\n'+sh.fragmentShader.replace('#include <map_fragment>',`if(vRp.y>uHat.x+uHat.y*vRp.z)discard;vec4 hTx=texture2D(map,vMapUv);diffuseColor.a*=hTx.a;float hL=hTx.r;bool hTie=vHv.y<0.;if(hTie){diffuseColor=vec4(.02,.02,.025,1.);hL=.4;}else diffuseColor.rgb*=vHv.x*(.42+1.05*hL)*mix(.40,1.05,vHv.y)*mix(.86,1.05,vHv.z);`).replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nif(!gl_FrontFacing)normal=-normal;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {vec3 hV=normalize(vViewPosition),T=normalize(vHt+normalize(vNormal)*(hL-.5)*.35);
 #if NUM_DIR_LIGHTS > 0
 vec3 hl=normalize(directionalLights[0].direction+hV);float d1=dot(T,hl),d2=dot(normalize(T+normalize(vNormal)*.16),hl);float s1=pow(max(0.,1.-d1*d1),70.),s2=pow(max(0.,1.-d2*d2),18.);float nl=smoothstep(-.25,.6,dot(normalize(vNormal),directionalLights[0].direction));
 if(!hTie)totalEmissiveRadiance+=nl*vHv.y*(vec3(.075,.070,.064)*s1*(.3+hL)+diffuseColor.rgb*1.15*s2*hL);
 #endif
 }`)};mHair.customProgramCacheKey=()=>'hair6';
 const mBrow=new THREE.MeshStandardMaterial({roughness:.8,alphaTest:.02,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),mLash=new THREE.MeshStandardMaterial({color:0x1c120e,roughness:.9,transparent:true,opacity:.62,depthWrite:false,side:THREE.DoubleSide}),mTe=new THREE.MeshStandardMaterial({color:0xe9e2d6,roughness:.35});
 // ---- simulation vertices
 const nb=D.nb,nT=D.ns+D.nj,P0=(()=>{const q=new Int16Array(BF,D.P,nT*3),f=new Float32Array(nT*3);for(let i=0;i<f.length;i++)f[i]=q[i]/D.sc;return f})(),X=new Float32Array(nT*3);
 const add=(k,w,A=X)=>{const m=D.M[k];if(!m||Math.abs(w)<1e-3)return;const ix=new Uint16Array(BF,m.i,m.n),d=m.t===2?new Int16Array(BF,m.d,m.n*3):new Int8Array(BF,m.d,m.n*3),s=m.s*w;for(let i=0;i<m.n;i++){const o=ix[i]*3,j=i*3;A[o]+=d[j]*s;A[o+1]+=d[j+1]*s;A[o+2]+=d[j+2]*s}};
 const N=126,bones=Array.from({length:N},()=>{const b=new THREE.Bone();b.matrixAutoUpdate=false;b.matrixWorldAutoUpdate=false;return b}),ONE=V(1,1,1),M4=()=>new THREE.Matrix4(),inv=Array.from({length:N},M4),sk=new THREE.Skeleton(bones,inv);
 const EXP=['x_blink','x_smile','x_effort','x_open'],EXS=[1,1,1,1];
 const hG=D.g.head,sG=D.g.skin,B_=D.B,u8a=(o,n,k,nrm)=>new BA(new Uint8Array(BF,o,n*k),k,nrm),cat=(g,k,o,n,nrm)=>g.setAttribute(k,k==='cut'||k==='cub'?new BA(new Uint16Array(BF,o,n*4),4,true):u8a(o,n,4,!!nrm));
 const mkGeo=(n,dyn)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new BA(new Float32Array(n*3),3));g.setAttribute('normal',new BA(new Float32Array(n*3),3));return g};
 const skinG=mkGeo(nb),headG=new THREE.BufferGeometry();const tint=[u8a(B_.tm,nb,4,true),u8a(B_.tf,nb,4,true)];
 skinG.setIndex(new BA(new Uint16Array(BF,sG.i,sG.t),1));for(const[k,o,nrm]of[['cut',B_.k,1],['cdat',B_.c,1],['skinIndex',B_.j,0],['skinWeight',B_.w,1]])cat(skinG,k,o,nb,nrm);skinG.setAttribute('tnt',tint[0]);
 // compact copy of the head for morph targets
 const hIx=new Uint16Array(BF,hG.i,hG.t),hMap=new Int32Array(nb).fill(-1),hV=[];const hI2=new Uint16Array(hIx.length);for(let i=0;i<hIx.length;i++){let v=hMap[hIx[i]];if(v<0){v=hMap[hIx[i]]=hV.length;hV.push(hIx[i])}hI2[i]=v}
 const nh=hV.length,pick=(o,k)=>{const s=new Uint8Array(BF,o,nb*k),a=new Uint8Array(nh*k);for(let i=0;i<nh;i++)for(let q=0;q<k;q++)a[i*k+q]=s[hV[i]*k+q];return a};
 {headG.setIndex(new BA(hI2,1));headG.setAttribute('position',new BA(new Float32Array(nh*3),3));headG.setAttribute('normal',new BA(new Float32Array(nh*3),3));headG.setAttribute('cdat',new BA(pick(B_.c,4),4,true));headG.setAttribute('skinIndex',new BA(pick(B_.j,4),4));headG.setAttribute('skinWeight',new BA(pick(B_.w,4),4,true))}
 const hTint=[new BA(pick(B_.tm,4),4,true),new BA(pick(B_.tf,4),4,true)];headG.setAttribute('tnt',hTint[0]);
 const morphs=(g,n)=>{g.morphAttributes.position=EXP.map(()=>new BA(new Float32Array(n*3),3));g.morphAttributes.normal=EXP.map(()=>new BA(new Float32Array(n*3),3));g.morphTargetsRelative=true};morphs(headG,nh);
 // ---- cloth shells: stencils on the body, relaxed at build time
 const cloth=nm=>{const d=D.g[nm],g=mkGeo(d.n);g.setIndex(new BA(new Uint16Array(BF,d.i,d.t),1));for(const[k,o,nrm]of[['cut',d.k,1],['cdat',d.c,1],['skinIndex',d.j,0],['skinWeight',d.w,1]])cat(g,k,o,d.n,nrm);
  const ix=g.index.array,E=new Map(),st=[],cn=new Uint16Array(d.n+1);const nb_=Array.from({length:d.n},()=>new Set());for(let i=0;i<ix.length;i+=3)for(let k=0;k<3;k++){const a=ix[i+k],b=ix[i+(k+1)%3];nb_[a].add(b);nb_[b].add(a)}const off=new Uint32Array(d.n+1),lst=[];nb_.forEach((s,i)=>{off[i]=lst.length;lst.push(...s)});off[d.n]=lst.length;
  return{g,n:d.n,gp:new Uint8Array(BF,d.q,d.n),r:new Uint16Array(BF,d.r,d.n*4),off,lst:new Uint16Array(lst)}};
 const cT=cloth('top'),cB=cloth('bot');
 const normals=(P,ix,n,out)=>{out.fill(0,0,n*3);for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const o of[a,b,c]){out[o]+=x;out[o+1]+=y;out[o+2]+=z}}for(let i=0;i<n*3;i+=3){const l=Math.hypot(out[i],out[i+1],out[i+2])||1;out[i]/=l;out[i+1]/=l;out[i+2]/=l}};
 const allIx=(()=>{const a=new Uint16Array(BF,sG.i,sG.t),b=new Uint32Array(a.length+hIx.length);b.set(a);b.set(hIx,a.length);return b})();
 // ---- proxies (hair, brows, lashes) follow the face through three-point stencils
 const prox={};const proxy=nm=>prox[nm]||(prox[nm]=(()=>{const d=D.g[nm],g=mkGeo(d.n);g.setIndex(new BA(new Uint16Array(BF,d.i,d.t),1));g.setAttribute('uv',new BA(new Uint16Array(BF,d.u,d.n*2),2,true));return{g,n:d.n,r:new Uint16Array(BF,d.r,d.n*4),w:new Float32Array(BF,d.v,d.n*3),o:new Int16Array(BF,d.o,d.n*3)}})());
 const fit=(p,A,s,out,off=1)=>{for(let i=0;i<p.n;i++)for(let k=0;k<3;k++){let v=0;for(let q=0;q<3;q++)v+=A[p.r[i*4+q]*3+k]*p.w[i*3+q];out[i*3+k]=v+(off?p.o[i*3+k]/16000*(k===1?1:-1)*s*off:0)}};
 const mkS=(g,m)=>{const o=new THREE.SkinnedMesh(g,m);o.bindMode='detached';o.bind(sk,M4());o.bindMatrixInverse.identity();o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;o.visible=false;scene.add(o);return o};
 const beltG=mkGeo(48*6);{const ix=[],N_=48;for(let k=0;k<5;k++)for(let i=0;i<N_;i++){const j=(i+1)%N_,a=k*N_+i,b=k*N_+j,c=a+N_,d=b+N_;ix.push(a,b,d,a,d,c)}beltG.setIndex(ix);beltG.setAttribute('skinIndex',new BA(new Uint8Array(48*6*4),4));const w=new Uint8Array(48*6*4);for(let i=0;i<w.length;i+=4)w[i]=255;beltG.setAttribute('skinWeight',new BA(w,4,true));mBt.side=THREE.DoubleSide}
 const oS=mkS(skinG,mS),oH=mkS(headG,mHd),oT=mkS(cT.g,mT),oB=mkS(cB.g,mP),oBt=mkS(beltG,mBt),oHair=mkS(mkGeo(3),mHair);oHair.userData.hair=1;
 const teeG=new THREE.BufferGeometry(),tIx=new Uint16Array(BF,D.g.teeth.i,D.g.teeth.t),tV=[...new Set(tIx)],tM=new Map(tV.map((v,i)=>[v,i]));teeG.setIndex([...tIx].map(v=>tM.get(v)));teeG.setAttribute('position',new BA(new Float32Array(tV.length*3),3));teeG.setAttribute('normal',new BA(new Float32Array(tV.length*3),3));morphs(teeG,tV.length);
 const S={lim:[],ms:[oS,oH,oT,oB,oBt,oHair]},st={H0:V(),eye:[V(),V()],er:.014,bagR:.13,hp:V(),sp:V(),np:V(),T:.5,key:'',cr:null};
 const FJ=D.fj,fjoint=(n,s)=>{const o=V(),[ix,w]=FJ[n];for(let i=0;i<ix.length;i++){const j=ix[i]*3;o.x+=X[j]*w[i];o.y+=X[j+1]*w[i];o.z+=X[j+2]*w[i]}o.x*=s;return o};
 const ax_=Math.abs,J=(i,s,o=V())=>o.set(X[(D.ns+i)*3]*s,X[(D.ns+i)*3+1],X[(D.ns+i)*3+2]);
 const facePart=[];// {g,p,m} head-local pieces
 const mkF=(m,nm)=>{const p=nm?proxy(nm):null,o=new THREE.Mesh(p?p.g:teeG,m);if(p)morphs(p.g,p.n);o.frustumCulled=false;head.add(o);o.updateMorphTargets();facePart.push({o,p});return o};
 function build(c,k){const f=c.g==='f',g=f?'f':'m',key=[c.g,c.h,c.wt,c.grip,c.fs,c.ey,c.no,c.mo,c.hs,c.tp,c.bt,c.hat,c.br,k,c.cos|0,gearKey(c)].join();if(key===st.key)return;st.key=key;
  const cl=THREE.MathUtils.clamp,bmi=c.wt/((c.h/100)**2),b0=f?21:22.6,w=bmi>b0?Math.min(1.9,(bmi-b0)/6.6):-Math.min(1.25,(b0-bmi)/3.8),mu=cl((f?.10:.22)+(c.grip/c.wt-(f?.55:.66))*1.1-Math.max(0,w)*.1,-.4,.8),ht=cl((c.h-(f?163:174))/24,-1,1);
  X.set(P0);add('B'+g,1);w>0?add('hi'+g,w):add('lo'+g,-w);mu>0?add('mu'+g,mu):add('mn'+g,-mu);ht>0?add('ta'+g,ht*.55):add('sh'+g,-ht*.55);
  add('fs'+(c.fs|0),1);add('ey'+(c.ey|0),1);add('no'+(c.no|0),1);add('mo'+(c.mo|0),1);
  // into game space: turn to the wall, hips at the origin, size from the skeleton the climb uses
  const a=J(0,1),b=J(3,1),kn=J(4,1),an=J(5,1),s=1.36*k/((a.y-b.y)+b.distanceTo(kn)+kn.distanceTo(an)),oy=b.y,oz=b.z;
  const conv=A=>{for(let i=0;i<nT*3;i+=3){A[i]=-A[i]*s;A[i+1]=(A[i+1]-oy)*s;A[i+2]=-(A[i+2]-oz)*s}};conv(X);st.s=s;
  // egg-shaped crown: the top of the head is eased toward an ellipsoid
  {const ev=D.g.eyeL.v;let ey=0;for(const i of ev)ey+=X[i*3+1];ey/=ev.length;let cy=-9,mx=0,z0=9,z1=-9;for(let i=0;i<nb;i++){const y=X[i*3+1];if(y<ey+.03*k)continue;cy=Math.max(cy,y);mx=Math.max(mx,ax_(X[i*3]));z0=Math.min(z0,X[i*3+2]);z1=Math.max(z1,X[i*3+2])}
   const h=cy-ey,c0=ey+.22*h,zc=(z0+z1)/2+.004*k,ra=mx*(f?.985:1.0),rb=h*.78*(f?1.155:1.07),rc=(z1-z0)/2*1.0,W=f?.86:.5;for(let i=0;i<nT;i++){const j=i*3,y=X[j+1];if(y<ey+.12*h||y>cy+.05)continue;const x=X[j],yy=y-c0,z=X[j+2]-zc;if(yy<=0)continue;const t=THREE.MathUtils.smoothstep((y-ey)/h,.34,.86)*W,l=Math.hypot(x/ra,yy/rb,z/rc);if(l<.5)continue;const q=1+(1/l-1)*t;X[j]*=q;X[j+1]=c0+yy*q;X[j+2]=zc+z*q}}
  // skeleton rest
  S.lim.length=0;inv[0].identity();inv[1].identity();const sh=J(0,1);st.T=sh.y;st.sz=sh.z;st.hx=Math.abs(J(3,1).x);st.H0.set(0,sh.y+.174*k,sh.z);inv[2].makeTranslation(0,-st.H0.y,-st.H0.z);
  for(let li=0;li<4;li++){const sd=li%2?-1:1,o=li<2?0:3,A=J(o,sd),B2=J(o+1,sd),C=J(o+2,sd),du=B2.clone().sub(A),dl=C.clone().sub(B2),la=du.length(),lb=dl.length();du.normalize();dl.normalize();
   const off=B2.clone().sub(A.clone().add(C).multiplyScalar(.5));off.addScaledVector(du,-off.dot(du));off.normalize();
   let hy=dl.clone(),hz=V(0,0,1);if(li<2){hy=J(11,sd).sub(C).normalize();const ac=J(9,sd).sub(J(10,sd));hz=V().crossVectors(ac,hy);if(hz.y<0)hz.negate()}hz.addScaledVector(hy,-hz.dot(hy)).normalize();const hx=V().crossVectors(hy,hz),hzf=hz.clone();hzf.addScaledVector(dl,-hzf.dot(dl)).normalize();
   const L_={a:A,b:B2,c:C,du,dl,la,lb,off,hz:hzf,qu:new THREE.Quaternion().setFromUnitVectors(Y,du),ql:new THREE.Quaternion().setFromUnitVectors(Y,dl),qh:new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(hx,hy,hz))};S.lim.push(L_);
   inv[3+li*3].compose(A,L_.qu,ONE).invert();inv[4+li*3].compose(B2,L_.ql,ONE).invert();inv[5+li*3].compose(C,L_.qh,ONE).invert();if(li<2)for(let q=0;q<15;q++)inv[96+li*15+q].copy(inv[5+li*3]);inv[15+li].makeTranslation(-B2.x,-B2.y,-B2.z);inv[19+li].makeTranslation(-A.x,-A.y,-A.z);inv[23+li].copy(inv[3+li*3]);if(li<2)inv[27+li].copy(inv[4+li*3])}
  st.sp.set(0,sh.y*.42,0);inv[29].makeTranslation(-st.sp.x,-st.sp.y,-st.sp.z);st.np.copy(J(6,1)).add(J(7,1)).multiplyScalar(.5);st.np.x=0;inv[30].makeTranslation(-st.np.x,-st.np.y,-st.np.z);
  // skin
  const SP=skinG.attributes.position.array,SN=skinG.attributes.normal.array;SP.set(X.subarray(0,nb*3));normals(X,allIx,nb,SN);skinG.attributes.position.needsUpdate=skinG.attributes.normal.needsUpdate=true;skinG.setAttribute('tnt',tint[f?1:0]);headG.setAttribute('tnt',hTint[f?1:0]);
  // head with expression targets
  const HP=headG.attributes.position.array,HN=headG.attributes.normal.array;for(let i=0;i<nh;i++)for(let q=0;q<3;q++){HP[i*3+q]=SP[hV[i]*3+q];HN[i*3+q]=SN[hV[i]*3+q]}headG.attributes.position.needsUpdate=headG.attributes.normal.needsUpdate=true;
  const TP=teeG.attributes.position.array;tV.forEach((v,i)=>{for(let q=0;q<3;q++)TP[i*3+q]=X[v*3+q]-(q?q===1?st.H0.y:st.H0.z:0)});teeG.attributes.position.needsUpdate=true;normals(TP,teeG.index.array,tV.length,teeG.attributes.normal.array);teeG.attributes.normal.needsUpdate=true;
  for(const F of facePart)if(F.p){const A=F.p.g.attributes.position;fit(F.p,X,s,A.array);for(let i=0;i<F.p.n;i++){A.array[i*3+1]-=st.H0.y;A.array[i*3+2]-=st.H0.z}A.needsUpdate=true;normals(A.array,F.p.g.index.array,F.p.n,F.p.g.attributes.normal.array);F.p.g.attributes.normal.needsUpdate=true}
  const dX=new Float32Array(nT*3),Xe=new Float32Array(nb*3),Ne=new Float32Array(nb*3);
  EXP.forEach((e,j)=>{dX.fill(0);add(e,1,dX);for(let i=0;i<nT*3;i+=3){dX[i]*=-s;dX[i+1]*=s;dX[i+2]*=-s}for(let i=0;i<nb*3;i++)Xe[i]=SP[i]+dX[i];normals(Xe,hIx,nb,Ne);const mp=headG.morphAttributes.position[j],mn=headG.morphAttributes.normal[j];for(let i=0;i<nh;i++)for(let q=0;q<3;q++){const o=hV[i]*3+q;mp.array[i*3+q]=dX[o];mn.array[i*3+q]=Math.abs(dX[hV[i]*3])+Math.abs(dX[hV[i]*3+1])+Math.abs(dX[hV[i]*3+2])>1e-5?Ne[o]-SN[o]:0}mp.needsUpdate=mn.needsUpdate=true;
   for(const F of facePart){const g2=F.o.geometry,q=g2.morphAttributes.position[j];if(F.p)fit(F.p,dX,s,q.array,0);else tV.forEach((v,i)=>{for(let r=0;r<3;r++)q.array[i*3+r]=dX[v*3+r]});q.needsUpdate=true}});
  // a new morph texture is needed after the data changed
  for(const g2 of[headG,skinG,...facePart.map(F=>F.o.geometry)])g2.dispose();
  for(let e=0;e<2;e++){const v=D.g[e?'eyeR':'eyeL'].v,m=V();let r=0;for(const i of v)m.add(V(X[i*3],X[i*3+1],X[i*3+2]));m.multiplyScalar(1/v.length);for(const i of v)r=Math.max(r,Math.hypot(X[i*3]-m.x,X[i*3+1]-m.y,X[i*3+2]-m.z));st.eye[e].copy(m).sub(st.H0);st.er=r}
  // cranium box for hats
  {let mx=0,my=-9,z0=9,z1=-9;const ey=st.eye[0].y+st.H0.y;for(let i=0;i<nh;i++){const y=HP[i*3+1];my=Math.max(my,y);if(y>ey+.03*k){mx=Math.max(mx,Math.abs(HP[i*3]));z0=Math.min(z0,HP[i*3+2]);z1=Math.max(z1,HP[i*3+2])}}st.cr={x:mx,y:my-st.H0.y,z0:z0-st.H0.z,z1:z1-st.H0.z,ey:ey-st.H0.y}}
  // cloth
  const drape=(C,it,fn)=>{const Q=C.g.attributes.position.array,n=C.n,Nn=C.g.attributes.normal.array;for(let i=0;i<n;i++)for(let q=0;q<3;q++)Q[i*3+q]=(X[C.r[i*4]*3+q]+X[C.r[i*4+1]*3+q]+X[C.r[i*4+2]*3+q]+X[C.r[i*4+3]*3+q])*.25;const R0=Q.slice();let A=Q,Bf=new Float32Array(n*3);
   for(let t=0;t<it;t++){for(let i=0;i<n;i++){const o=C.off[i],e=C.off[i+1],l=e-o;let x=0,y=0,z=0;for(let j=o;j<e;j++){const v=C.lst[j]*3;x+=A[v];y+=A[v+1];z+=A[v+2]}const w=l<5?0:.6*(1-.8*THREE.MathUtils.smoothstep(R0[i*3+1],.70*st.T,.86*st.T));Bf[i*3]=A[i*3]*(1-w)+x/l*w;Bf[i*3+1]=A[i*3+1]*(1-w)+y/l*w;Bf[i*3+2]=A[i*3+2]*(1-w)+z/l*w}const t_=A;A=Bf;Bf=t_}if(A!==Q)Q.set(A);
   normals(Q,C.g.index.array,n,Nn);for(let i=0;i<n;i++){const j=i*3,nx=Nn[j],ny=Nn[j+1],nz=Nn[j+2],in_=(R0[j]-Q[j])*nx+(R0[j+1]-Q[j+1])*ny+(R0[j+2]-Q[j+2])*nz,d=Math.max(0,-in_)*(1-THREE.MathUtils.smoothstep(R0[j+1],.70*st.T,.86*st.T))-C.gp[i]/700*st.s+fn(R0[j],R0[j+1],R0[j+2],i,nx,ny,nz);Q[j]=R0[j]+nx*d;Q[j+1]=R0[j+1]+ny*d;Q[j+2]=R0[j+2]+nz*d}
   normals(Q,C.g.index.array,n,Nn);C.g.attributes.position.needsUpdate=C.g.attributes.normal.needsUpdate=true};
  const ss=THREE.MathUtils.smoothstep,T=st.T,pf=PF[c.cos|0],tp=c.cos===28?0:c.cos>=18?3:c.tp|0,bt=c.cos===28?0:c.cos>=18?3:c.bt|0,ax=Math.abs,arm0=S.lim[1].a.x,limT=(li,x,y,z)=>{const M=S.lim[li],a=((x-M.a.x)*M.du.x+(y-M.a.y)*M.du.y+(z-M.a.z)*M.du.z)/M.la;return a<1?Math.max(0,a):1+Math.max(0,((x-M.b.x)*M.dl.x+(y-M.b.y)*M.dl.y+(z-M.b.z)*M.dl.z)/M.lb)},fold=(x,y,z)=>Math.sin(y*44+Math.sin(x*21+z*13)*1.7)*Math.sin(x*15-y*11+z*17+1)*.6+Math.sin(y*71+x*37+Math.sin(z*29)*1.4)*.4,lc=cB.g.attributes.cdat.array;
  drape(cT,pf?pf.it:[5,9,3,8][tp],(x,y,z,i,nx,ny,nz)=>{const lo=1-ss(y,.10*T,.62*T),sl=ss(ax(x),arm0*.95,arm0*1.25);
   if(pf){const li=x<0?0:1,t=limT(li,x,y,z),wst=pf.b?Math.exp(-(((y-.110*k)/(.042*k))**2)):0,to=(pf.t*(1-.55*ss(y,.72*T,.98*T))+(pf.h-pf.t)*lo)*(1-.88*wst),e=ss(t,.25,1.75),am=(pf.s+(pf.c-pf.s)*e*e)*(1+.35*Math.max(0,-ny)*ss(pf.c,.02,.034)),el=Math.exp(-(((t-1)/.22)**2)),puff=pf.r?.0065*Math.cos((sl>.5?t*18:y*52))*(1-.6*wst):c.cos===26?-.0062*Math.cos(6.28319*.62*(y/st.s+.2514))*(1-sl):0;
    const wv=pf.f*(fold(x,y,z)*.0034*(1-.75*ss(y,.70*T,.95*T))*(1-sl)*(1-.8*wst)+sl*(fold(x*1.3,y*1.3,z)*.0030+el*.0042*Math.sin(t*34+Math.atan2(nz,ny)*2)));return .0056*k+(to*(1-sl)+am*sl)*k+wv*k+puff*k}
   if(tp===2)return .0042;
    const base=.0016*ss(y,.74*T,.86*T)*+(tp===0)+[.0052,.0062,0,.0052][tp],hang=[.004,.013,0,.012][tp]*lo*(1-sl),slv=[0,.010,0,.004][tp]*sl;
    const wr=(Math.sin(y*46+Math.sin(x*15+1)*1.6+z*11)*.0016*ss(y,.0,.10)*(1-ss(y,.45*T,.8*T))+Math.sin(Math.atan2(x,z)*7+y*9)*.0022*lo)*(tp===0?.5:1)*(1-sl)+Math.sin((ax(x)+y)*62+z*30)*.0012*sl*(tp?1:0);return base*k+hang+slv+wr});
  drape(cB,pf?pf.it-2:[4,5,2,5][bt],(x,y,z,i,nx,ny,nz)=>{const t=Math.max(0,(lc[i*4+3]-130)/115),inn=ss(-nx*Math.sign(x||1),.2,.8);
   if(pf){const u=limT(x<0?2:3,x,y,z),kn=Math.exp(-(((u-1)/.20)**2)),an_=ss(u,1.55,1.95),up=ss(t,.02,.24),am=(pf.th+(pf.ca-pf.th)*ss(u,.5,1.9))*up*(1-.60*inn*(1-ss(u,.6,1.4)));return .0046*k+am*k+pf.f*k*(fold(x*1.2,y,z)*.0032*up+kn*.0036*Math.sin(u*36+Math.atan2(nx,nz)*2)+an_*.0030*Math.sin(u*62+x*30))+(pf.r?.0065*Math.cos(u*17)*up*k:0)}
   if(bt===2)return .0022;const lo=[.009,.012,0,.009][bt]*ss(t,.02,bt===3?.30:.22)*(bt===3?1-.45*ss(t,.6,1):1)*(1-.45*inn);return .0045*k+lo+Math.sin(y*58+z*28+ax(x)*13)*.0013*ss(t,.05,.2)+Math.sin(ax(x)*62-y*38)*.0016*Math.exp(-(((y+.02)/.05)**2))});
  // harness belt around whatever is worn
  {const N_=48,R=new Float32Array(N_),yb=.062*k,cz=(()=>{let a=0,n=0;for(let i=0;i<cB.n;i++){const q=cB.g.attributes.position.array;if(ax(q[i*3+1]-yb)<.02){a+=q[i*3+2];n++}}return n?a/n:0})();for(const C of[cT,cB]){const q=C.g.attributes.position.array;for(let i=0;i<C.n;i++){if(ax(q[i*3+1]-yb)>.013*k||ax(q[i*3])>.3)continue;const an_=Math.atan2(q[i*3],q[i*3+2]-cz),r=Math.hypot(q[i*3],q[i*3+2]-cz),u=((an_/(2*Math.PI)+1)%1)*N_;for(let d=-1;d<=2;d++){const m=(Math.floor(u)+d+N_)%N_;R[m]=Math.max(R[m],r)}}}
   for(let t=0;t<3;t++){const c0=R.slice();for(let i=0;i<N_;i++)R[i]=(c0[(i+N_-1)%N_]+2*c0[i]+c0[(i+1)%N_])/4}
   const pr=[[-.0110,-.008],[-.0104,.0025],[-.007,.0048],[.007,.0048],[.0104,.0025],[.0110,-.008]],q=beltG.attributes.position.array;pr.forEach(([dy,o],r)=>{for(let i=0;i<N_;i++){const a_=i/N_*2*Math.PI,l=R[i]+o*k,e=(r*N_+i)*3;q[e]=Math.sin(a_)*l;q[e+1]=yb+dy*k;q[e+2]=cz+Math.cos(a_)*l}});beltG.attributes.position.needsUpdate=true;normals(q,beltG.index.array,N_*6,beltG.attributes.normal.array);beltG.attributes.normal.needsUpdate=true;st.bagR=R[0]+cz;st.yb=yb;st.bf=R[N_/2]-cz}
  kitBuild(c,k,gearKey(c));oBt.userData.off=st.belted;
  const hk=[c.g,c.hs,c.hat,c.fs,c.ey,c.no,c.mo].join();clearTimeout(st.hT);if(st.hk===hk&&c.hs!==1)st.hT=setTimeout(()=>{hairBuild(c,k);if(typeof RP==='undefined'||!RP.on)oHair.visible=oS.visible},140);else{st.hk=hk;hairBuild(c,k)}}
 // ---------- tailoring: every concept outfit has its own cut, folds and real pieces (belts, cuffs, collars, hems, armour) ----------
 // t torso, h hem, s sleeve, c cuff, th thigh, ca ankle: room between cloth and body in metres; f folds; b belted waist
 const PF={18:{it:8,t:.009,h:.011,s:.008,c:.009,th:.009,ca:.013,f:.45},19:{it:12,t:.011,h:.020,s:.020,c:.036,th:.022,ca:.036,f:1,b:1},20:{it:10,t:.011,h:.016,s:.018,c:.004,th:.022,ca:.004,f:1,b:1},21:{it:8,t:.009,h:.011,s:.010,c:.010,th:.011,ca:.012,f:.6},22:{it:14,t:.022,h:.018,s:.022,c:.020,th:.022,ca:.022,f:.5,r:1,b:1},23:{it:12,t:.013,h:.012,s:.007,c:.006,th:.008,ca:.006,f:0,b:1},24:{it:10,t:.008,h:.007,s:.006,c:.006,th:.007,ca:.006,f:.15},25:{it:16,t:.022,h:.024,s:.016,c:.014,th:.018,ca:.016,f:.55},26:{it:16,t:.024,h:.024,s:.013,c:.011,th:.014,ca:.012,f:.35},27:{it:12,t:.017,h:.022,s:.017,c:.014,th:.021,ca:.010,f:.85,b:1},28:{it:8,t:.007,h:.010,s:.006,c:.006,th:.006,ca:.006,f:.7,b:1},29:{it:9,t:.010,h:.012,s:.012,c:.018,th:.012,ca:.012,f:.7},30:{it:9,t:.009,h:.012,s:.010,c:.016,th:.010,ca:.012,f:.6},31:{it:9,t:.012,h:.014,s:.012,c:.012,th:.014,ca:.016,f:.6},32:{it:9,t:.010,h:.013,s:.011,c:.012,th:.012,ca:.012,f:.6},33:{it:9,t:.011,h:.014,s:.013,c:.020,th:.015,ca:.018,f:.8,b:1}};
 const KM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,side:THREE.DoubleSide,envMapIntensity:1});KM.onBeforeCompile=sh=>{sh.vertexShader='attribute vec3 kmr;varying vec3 vKm,vKp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvKm=kmr;vKp=position;');
  sh.fragmentShader='varying vec3 vKm,vKp;float kh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float kn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(kh(i),kh(i+vec3(1,0,0)),f.x),mix(kh(i+vec3(0,1,0)),kh(i+vec3(1,1,0)),f.x),f.y),mix(mix(kh(i+vec3(0,0,1)),kh(i+vec3(1,0,1)),f.x),mix(kh(i+vec3(0,1,1)),kh(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat kF=step(vKm.y,-.5);if(kF>.5)diffuseColor.rgb*=.66+.30*kn(vKp*260.)+.26*kn(vKp*620.);else if(vKm.y<.1)diffuseColor.rgb*=.93+.12*kn(vKp*420.);').replace('#include <roughnessmap_fragment>','float roughnessFactor=vKm.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=max(0.,vKm.y);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*vKm.z;\nif(!gl_FrontFacing)totalEmissiveRadiance+=diffuseColor.rgb*.10;')};KM.customProgramCacheKey=()=>'kit1';
 const oK=mkS(mkGeo(3),KM);S.ms.push(oK);
 function kitBuild(c,k,gear){const cos=c.cos|0,pos=[],col=[],mr=[],an=[],wt=[],ix=[],T=st.T,cl=THREE.MathUtils.clamp,ss=THREE.MathUtils.smoothstep,C3=h=>{const q=new THREE.Color(h);return[q.r,q.g,q.b]};
  let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  // --- cloth as it hangs on the body, in a hash grid
  const mkSet=(G,n,ok)=>{const p=G.attributes.position.array,nr=G.attributes.normal.array,m=new Map(),g=.03;for(let i=0;i<n;i++){if(ok&&!ok(i))continue;const q=((p[i*3]/g+99|0)*400+(p[i*3+1]/g+99|0))*400+(p[i*3+2]/g+99|0);let a=m.get(q);if(!a)m.set(q,a=[]);a.push(i)}return{G,p,nr,m,g,n}};
  const near=(S_,v,R=4)=>{const g=S_.g,a=v.x/g+99|0,b=v.y/g+99|0,e=v.z/g+99|0,L_=[];let best=1e9,bi=-1;for(let r=0;r<=R;r++){for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)for(let q=-r;q<=r;q++){if(Math.max(Math.abs(i),Math.abs(j),Math.abs(q))!==r)continue;const A=S_.m.get(((a+i)*400+(b+j))*400+(e+q));if(A)for(const x of A){const d=(S_.p[x*3]-v.x)**2+(S_.p[x*3+1]-v.y)**2+(S_.p[x*3+2]-v.z)**2;L_.push([d,x]);if(d<best){best=d;bi=x}}}if(bi>=0&&best<(r*g)**2)break}return{i:bi,d:best,L:L_}};
  const sT=mkSet(cT.g,cT.n),sB=mkSet(cB.g,cB.n),sS=mkSet(skinG,nb);
  // the point of a surface under v, smoothed over its neighbours
  const proj=(S_,v)=>{const q=near(S_,v);if(q.i<0)return{p:v.clone(),n:V(0,0,-1),i:0};const c0=V(),n0=V();let w=0;const nx=S_.nr[q.i*3],ny=S_.nr[q.i*3+1],nz=S_.nr[q.i*3+2],r2=q.d+.00045;for(const[d,i]of q.L){if(d>r2*2)continue;if(S_.nr[i*3]*nx+S_.nr[i*3+1]*ny+S_.nr[i*3+2]*nz<.2)continue;const u=1/(d+2e-5);c0.x+=S_.p[i*3]*u;c0.y+=S_.p[i*3+1]*u;c0.z+=S_.p[i*3+2]*u;n0.x+=S_.nr[i*3]*u;n0.y+=S_.nr[i*3+1]*u;n0.z+=S_.nr[i*3+2]*u;w+=u}c0.divideScalar(w);n0.normalize();return{p:v.clone().addScaledVector(n0,-v.clone().sub(c0).dot(n0)),n:n0,i:q.i}};
  const skinOf=(S_,v)=>{const q=near(S_,v,6),A=S_.G.attributes,o=[];for(let j=0;j<4;j++)o.push(A.skinIndex.array[q.i*4+j],A.skinWeight.array[q.i*4+j]);return o};
  const put=(p,cc,m,w)=>{pos.push(p.x,p.y,p.z);col.push(cc[0],cc[1],cc[2]);mr.push(m[0],m[1],m[2]||0);wt.push(w);return pos.length/3-1};
  const net=(rows,close)=>{for(let j=0;j<rows.length-1;j++){const a=rows[j],b=rows[j+1],n=a.length;for(let i=0;i<(close?n:n-1);i++){const q=(i+1)%n;ix.push(a[i],b[i],a[q],a[q],b[i],b[q])}}};
  const fv=(f,...a)=>typeof f==='function'?f(...a):f;
  // surface point at the front / back for a given x, y
  const face=(x,y,s=-1,S_=sT)=>{let b=null;for(let i=0;i<S_.n;i++){const X_=S_.p[i*3],Y_=S_.p[i*3+1];if(Math.abs(X_-x)<.022*k&&Math.abs(Y_-y)<.022*k){const z=S_.p[i*3+2];if(b===null||z*s>b*s)b=z}}return V(x,y,b===null?s*.1*k:b)};
  // a band sewn on along a path. o: S surface, n samples, cl closed loop, rd round section, fur, wf width(t), hf height(t), off lift
  const rib=(path,w,h,cc,m,o={})=>{const S_=o.S||sT,n=o.n||36,cu=new THREE.CatmullRomCurve3(path,!!o.cl,'centripetal'),B_=[];for(let i=0;i<(o.cl?n:n+1);i++)B_.push(proj(S_,cu.getPointAt(i/n)));const L_=B_.length;
   for(let t=0;t<2;t++){const q=B_.map(b=>b.p.clone());B_.forEach((b,i)=>{if(!o.cl&&(i===0||i===L_-1))return;const a=q[(i+L_-1)%L_],e=q[(i+1)%L_];const r=proj(S_,a.clone().add(e).add(q[i]).multiplyScalar(1/3));b.p=r.p;b.n=r.n;b.i=r.i})}
   const U=[-1,-.96,-.80,-.45,0,.45,.80,.96,1],rows=B_.map((b,i)=>{const t=i/(L_-1),a=B_[o.cl?(i+L_-1)%L_:Math.max(0,i-1)].p,e=B_[o.cl?(i+1)%L_:Math.min(L_-1,i+1)].p,tg=e.clone().sub(a).normalize(),sv=V().crossVectors(tg,b.n).normalize(),ww=w*k*(o.wf?o.wf(t):1),end=!o.cl&&(i===0||i===L_-1),hh=h*k*(o.hf?o.hf(t):1);
    return U.map((u,j)=>{const q=proj(S_,b.p.clone().addScaledVector(sv,u*ww)),up=q.n.dot(b.n)>.2?q.n:b.n;let y=j===0||j===8||end?-.0015*k:(o.rd?hh*Math.sqrt(1-u*u*.98):hh*(j===1||j===7?.62:1));y+=(o.off?fv(o.off,t):0)*k;const P_=q.p.addScaledVector(up,y);if(o.fur&&!(end||j===0||j===8)){const f=o.fur*k;P_.addScaledVector(up,(rn()-.3)*f).addScaledVector(sv,(rn()-.5)*f*1.3).addScaledVector(tg,(rn()-.5)*f)}return put(P_,fv(cc,t,u),fv(m,t,u),o.W?o.W(P_,t,u):skinOf(S_,q.p))})});net(rows,o.cl?0:0);if(o.cl)net([rows[L_-1],rows[0]],0);return B_};
  // widest outline of everything worn at height y
  const NA=56,out_=y=>{const R=new Float32Array(NA);let zc=0,zn=0;for(const S_ of[sT,sB])for(let i=0;i<S_.n;i++){if(Math.abs(S_.p[i*3+1]-y)<.012*k&&Math.abs(S_.p[i*3])<.12*k){zc+=S_.p[i*3+2];zn++}}zc=zn?zc/zn:0;for(const S_ of[sT,sB])for(let i=0;i<S_.n;i++){const x=S_.p[i*3],yy=S_.p[i*3+1];if(Math.abs(yy-y)>.015*k||S_===sT&&(Math.abs(x)>.235*k||yy<-.03*k))continue;const z=S_.p[i*3+2]-zc,r=Math.hypot(x,z),u=((Math.atan2(x,-z)/6.28319+1)%1)*NA;for(let d=-1;d<=2;d++){const q=(Math.floor(u)+d+NA)%NA;R[q]=Math.max(R[q],r)}}for(let t=0;t<6;t++)for(let i=0;i<NA;i++)if(!R[i])R[i]=Math.max(R[(i+1)%NA],R[(i+NA-1)%NA]);for(let t=0;t<4;t++){const q=R.slice();for(let i=0;i<NA;i++)R[i]=Math.max(q[i]*.6,(q[(i+NA-1)%NA]+2*q[i]+q[(i+1)%NA])/4)}return{R,zc}};
  const atR=(O,a)=>{const u=((a/6.28319%1)+1)%1*NA,i=Math.floor(u),f=u-i;return O.R[i%NA]*(1-f)+O.R[(i+1)%NA]*f};
  // ring round the torso. pr: [height, out] section
  const belt=(y,pr,cc,m,o={})=>{const O=out_(y*k),n=o.n||NA,rows=pr.map(([dy,e],r)=>{const q=[];for(let i=0;i<n;i++){const a=i/n*6.28319,R_=atR(O,a)+(e+(o.w?o.w(a,r):0))*k+(o.fur?(rn()-.3)*o.fur*k:0),p=V(Math.sin(a)*R_,(y+dy+(o.t?o.t(a):0)+(o.fur?(rn()-.5)*o.fur:0))*k,O.zc-Math.cos(a)*R_);q.push(put(p,fv(cc,a,r/(pr.length-1)),fv(m,a,r),o.W?o.W(p):skinOf(sT,V(Math.sin(a)*atR(O,a),Math.max(-.01,y+dy)*k,O.zc-Math.cos(a)*atR(O,a)))))}return q});net(rows,1);return O};
  // cloth that hangs from the waist: rides on the pelvis and is carried by the thighs lower down
  const legW=p=>{const w=ss((.10*k-p.y)/(.34*k),.05,1)*.84,s=ss(p.x,-.055*k,.055*k);return[0,255*(1-w),9,255*w*(1-s),12,255*w*s,0,0]};
  const skirt=(y0,y1,cc,m,o={})=>{const n=o.n||84,rN=o.r||12,a0=o.a0??0,a1=o.a1??6.28319,cl_=o.a0===undefined,O=[];for(let j=0;j<=rN;j++)O.push(out_((y0+(y1-y0)*j/rN)*k));for(let j=1;j<=rN;j++)for(let i=0;i<NA;i++)O[j].R[i]=Math.max(O[j].R[i],O[j-1].R[i]*.985);const rows=[];
   for(let j=0;j<=rN+(o.th===0?0:2);j++){const v=Math.min(1,j/rN),jj=Math.min(j,rN),q=[];for(let i=0;i<(cl_?n:n+1);i++){const a=a0+(a1-a0)*i/n,pl=o.pl?o.pl(a,v):0,R_=atR(O[jj],a)+((o.off??.004)+(o.fl||0)*Math.pow(v,1.25)+pl-(j>rN?.0035*(j-rN):0))*k,y=(y0+(y1-y0)*v+(o.hem?o.hem(a)*v:0)+(j===rN+2?.012:0))*k,p=V(Math.sin(a)*R_,y,O[jj].zc-Math.cos(a)*R_);q.push(put(p,fv(cc,a,v),fv(m,a,v),legW(p,v,o.f)))}rows.push(q)}net(rows,cl_);return{O,at:(a,v,e=0)=>{const j=Math.round(v*rN),R_=atR(O[j],a)+((o.off??.004)+(o.fl||0)*Math.pow(v,1.25)+e)*k;return V(Math.sin(a)*R_,(y0+(y1-y0)*v)*k,O[j].zc-Math.cos(a)*R_)}}};
  // ring round a limb. li 0,1 arms / 2,3 legs; t 0 root, 1 elbow or knee, 2 wrist or ankle; section [along, out]
  const limb=(li,t,pr,cc,m,o={})=>{const M=S.lim[li],lo=t>=1,A=lo?M.b:M.a,D_=lo?M.dl:M.du,L_=lo?M.lb:M.la,c0=A.clone().addScaledVector(D_,(t-(lo?1:0))*L_),arm=li<2,S_=o.S||(arm?sT:sB),n=o.n||30,x=V().crossVectors(D_,V(0,0,1)).normalize(),z=V().crossVectors(x,D_).normalize(),R=new Float32Array(n),v=V();
   const h_=(o.bw||.012)*k;for(let i=0;i<S_.n;i++){v.set(S_.p[i*3]-c0.x,S_.p[i*3+1]-c0.y,S_.p[i*3+2]-c0.z);const e=v.dot(D_);if(Math.abs(e)>h_)continue;const a=v.dot(x),b=v.dot(z),r=Math.hypot(a,b);if(r>(arm?.10:.135)*k)continue;const u=((Math.atan2(a,b)/6.28319+1)%1)*n;for(let d=0;d<=1;d++){const q=(Math.floor(u)+d)%n;R[q]=Math.max(R[q],r)}}for(let q=0;q<10;q++)for(let i=0;i<n;i++)if(!R[i])R[i]=Math.max(R[(i+1)%n],R[(i+n-1)%n]);for(let q=0;q<3;q++){const c_=R.slice();for(let i=0;i<n;i++)R[i]=(c_[(i+n-1)%n]+2*c_[i]+c_[(i+1)%n])/4}
   const rows=pr.map(([dy,e],r)=>{const q=[];for(let i=0;i<n;i++){const a=i/n*6.28319,R_=R[i]+(e+(o.w?o.w(a,r):0))*k+(o.fur?(rn()-.3)*o.fur*k:0),b0=c0.clone().addScaledVector(D_,(dy+(o.t?o.t(a):0)+(o.fur?(rn()-.5)*o.fur:0))*k),p=b0.clone().addScaledVector(x,Math.sin(a)*R_).addScaledVector(z,Math.cos(a)*R_);q.push(put(p,fv(cc,a,r/(pr.length-1)),fv(m,a,r),o.bone!==undefined?[o.bone,255,0,0,0,0,0,0]:skinOf(S_,b0.addScaledVector(x,Math.sin(a)*R[i]).addScaledVector(z,Math.cos(a)*R[i]))))}return q});net(rows,1);return{c:c0,d:D_,x,z,R}};
  // a tube that follows the limb from t0 to t1: e(v) = thickness, both ends tucked in
  const tubeL=(li,t0,t1,nr,e,cc,m,o={})=>{const n=o.n||28,rows=[],S_=o.S||(li<2?sT:sB);let last=null;for(let j=0;j<=nr;j++){const v=j/nr,b=pos.length/3,i0=ix.length,q=limb(li,t0+(t1-t0)*v,[[0,0]],cc,m,{...o,n});pos.length=b*3;col.length=b*3;mr.length=b*3;wt.length=b;ix.length=i0;const r=[];const R_=q.R.slice();if(last)for(let i=0;i<n;i++)R_[i]=(R_[i]*2+last[i])/3;last=q.R;for(let i=0;i<n;i++){const a=i/n*6.28319,w=skinOf(S_,q.c.clone().addScaledVector(q.x,Math.sin(a)*R_[i]).addScaledVector(q.z,Math.cos(a)*R_[i])),rr=R_[i]+((j===0||j===nr)?-.003:fv(e,v,a))*k;r.push(put(q.c.clone().addScaledVector(q.x,Math.sin(a)*rr).addScaledVector(q.z,Math.cos(a)*rr),fv(cc,a,v),fv(m,a,v),w))}rows.push(r)}net(rows,1)};
  // a rigid part
  const part=(g,M,cc,m,w)=>{const p=g.attributes.position,b=pos.length/3,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const c_=fv(cc,v);v.applyMatrix4(M);put(v,c_,m,typeof w==='number'?[w,255,0,0,0,0,0,0]:w)}const I=g.index;if(I)for(let i=0;i<I.count;i++)ix.push(b+I.getX(i));else for(let i=0;i<p.count;i++)ix.push(b+i)};
  const mat=(p,x,y,z,s=1)=>new THREE.Matrix4().makeBasis(x.clone().multiplyScalar(s),y.clone().multiplyScalar(s),z.clone().multiplyScalar(s)).setPosition(p);
  // frame on the cloth: z out of the surface, y up
  const onS=(p,S_=sT,up=V(0,1,0))=>{const q=proj(S_,p),z=q.n,x=V().crossVectors(up,z).normalize(),y=V().crossVectors(z,x);return{p:q.p,x,y,z,w:skinOf(S_,q.p),m:(e=0,s=k)=>mat(q.p.clone().addScaledVector(z,e*k),x,y,z,s)}};
  const box=(w,h,d,r=.004)=>{const s=new THREE.Shape(),X_=w/2,Y_=h/2;s.moveTo(-X_+r,-Y_);s.lineTo(X_-r,-Y_);s.quadraticCurveTo(X_,-Y_,X_,-Y_+r);s.lineTo(X_,Y_-r);s.quadraticCurveTo(X_,Y_,X_-r,Y_);s.lineTo(-X_+r,Y_);s.quadraticCurveTo(-X_,Y_,-X_,Y_-r);s.lineTo(-X_,-Y_+r);s.quadraticCurveTo(-X_,-Y_,-X_+r,-Y_);return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2,curveSegments:4})};
  // half shells for shoulders, elbows and knees
  const cap=(rx,ry,rz,t0=0,t1=1.5,seg=20)=>{const g=new THREE.SphereGeometry(1,seg,12,0,6.28319,t0,t1);g.scale(rx,ry,rz);return g};
  const CL=[.92,0,0],LE=[.42,.05,0],FU=[1,-1,0],GO=[.34,.72,.10],STL=[.30,.9,0],SA=[.30,0,0],em=e=>[.4,0,e];
  const nk=(dx=0,dy=0,n=20)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*6.28319,f=-Math.cos(a);o.push(V(Math.sin(a)*(.074+dx)*k,T+(.114-(f<0?.046+dy:.022+dy*.6)*Math.abs(f))*k,st.sz+(-.010+f*(.066+dx))*k))}return o};
  // V neckline: from the point up to the sides and round the back
  const vee=(yv,sl=1)=>{const o=[],y1=T+.105*k,Y0=yv*k;for(const s of[-1,1]){const q=[];for(let i=0;i<=5;i++){const t=i/5,y=Y0+(y1-Y0)*t*.93;q.push(face(s*(.004+.074*Math.pow(t,sl))*k,y))}q.push(V(s*.080*k,y1,st.sz-.004*k));if(s<0){o.push(...q)}else o.push(V(-.052*k,y1-.008*k,st.sz+.048*k),V(0,y1-.014*k,st.sz+.062*k),V(.052*k,y1-.008*k,st.sz+.048*k),...q.reverse())}return o};
  const bandP=(h,e,r=.002)=>[[-h/2,-.004],[-h/2,e*.7],[-h/2+r,e],[0,e*1.04],[h/2-r,e],[h/2,e*.7],[h/2,-.004]],furP=(h,e)=>{const o=[[-h/2,-.004]];for(let i=0;i<=8;i++){const a=-1.45+2.9*i/8;o.push([Math.sin(a)*h/2,e*Math.cos(a)])}o.push([h/2,-.004]);return o};
  const both=f=>{f(-1,0);f(1,1)};// side, arm index (x<0 is limb 0)
  const knot=(a,y,e,cc,m,L_,o={})=>{// a tied belt: knot and two hanging ends
   const O=out_(y*k),R_=atR(O,a)+e*k,p=V(Math.sin(a)*R_,y*k,O.zc-Math.cos(a)*R_),z=V(Math.sin(a),0,-Math.cos(a)),x=V().crossVectors(V(0,1,0),z);part(cap(.020,.017,.013,0,3.1416,14),mat(p.clone().addScaledVector(z,.004*k),x,V(0,1,0),z,k),cc,m,[0,255,0,0,0,0,0,0]);
   for(const s of[-1,1]){const n=10,rows=[];for(let i=0;i<=n;i++){const t=i/n,yy=y*k-L_*(s>0?1:.86)*t*k,Oy=out_(yy),aa=a+s*(.05+.20*t),rr=Math.max(atR(Oy,aa),R_*.97-.004*k)+(e*.6+.010+.012*Math.sin(t*3.1)+(o.lift||0)*Math.min(1,t*1.6))*k,c_=V(Math.sin(aa)*rr,yy,Oy.zc-Math.cos(aa)*rr),q=[];for(const[u,d]of[[-1,0],[-.9,.002],[.9,.002],[1,0],[.9,-.002],[-.9,-.002],[-1,0]]){const pp=c_.clone().addScaledVector(x,u*(o.w||.0165)*k+s*.004*k).addScaledVector(z,d*k);q.push(put(pp,fv(cc,t,u,s),fv(m,t,u,s),legW(pp,t*.8,.6)))}rows.push(q)}net(rows,0)}};
  const KITS={
   18(){const sat=C3(0x15151b),bl=C3(0x0c0c10);skirt(.035,-.085,bl,CL,{off:.005,fl:.010,a0:.16,a1:6.12,r:7,hem:a=>-.022*Math.pow(Math.abs(Math.cos(a/2)),.6)*-1-.012});const pt=vee(.205,1.05);rib(pt,.0225,.0052,(t,u)=>sat,[.20,0,0],{n:72,wf:t=>{const f=Math.abs(t-.5)*2;return f<.35?.70:f<.78?.70+.62*(f-.35)/.43:1.32-1.05*(f-.78)/.22}});
    rib(nk(-.004,.002),.0095,.0045,C3(0xe9e9ea),[.7,0,0],{cl:1,n:44,off:.001});
    const f=onS(face(0,T+.052*k)),rd=C3(0xa00c22);for(const s of[-1,1]){const g=new THREE.SphereGeometry(1,14,10);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=(p.getX(i)+1)*.5;p.setXYZ(i,s*x*.036,p.getY(i)*(.005+.0125*x),p.getZ(i)*(.004+.0045*x))}part(g,f.m(.008),rd,[.32,0,0],f.w)}part(cap(.0062,.0085,.0072,0,3.1416,12),f.m(.009),C3(0x7d0719),[.32,0,0],f.w);
    for(const y of[.165,.120,.075]){const b=onS(face(.006*k,y*k));part(cap(.0062,.0062,.0036,0,3.1416,12),b.m(.002),C3(0x23232b),[.2,.2,0],b.w)}
    for(const y of[.36,.31,.26]){const b=onS(face(0,y*k));part(cap(.0040,.0040,.0026,0,3.1416,10),b.m(.001),C3(0x111114),[.2,.2,0],b.w)}
    rib([face(-.064*k,.335*k),face(-.098*k,.341*k)],.0052,.0030,bl,CL,{n:8});{const b=onS(face(-.081*k,.346*k)),g=box(.026,.014,.002,.002);part(g,b.m(.002),rd,[.5,0,0],b.w)}
    for(const s of[-1,1])rib([face(s*.060*k,.120*k),face(s*.112*k,.128*k)],.0065,.0030,sat,[.4,0,0],{n:8});
    both((s,i)=>{limb(i,1.86,bandP(.030,.0025),C3(0xeeeeee),[.7,0,0]);limb(i,1.72,[[-.012,.001],[-.012,.004],[.018,.005],[.019,.0005]],bl,CL);const m=limb(i,1.86,[[0,0]],bl,CL);const p=m.c.clone().addScaledVector(V(s,0,0),(.004+Math.max(...m.R)));part(cap(.0042,.0042,.0042,0,3.1416,10),mat(p,V(1,0,0),V(0,1,0),V(0,0,1),k),C3(0xe0b050),GO,skinOf(sT,p))})},
   19(){const wh=C3(0xe9e7e1),bk=C3(0x0d0d10);skirt(.095,-.165,wh,CL,{off:.004,fl:.026,r:12,pl:(a,v)=>v*(.0050*Math.sin(a*6+1)+.0035*Math.sin(a*11+2)),hem:a=>.010*Math.sin(a*2)});
    rib(vee(.375,.86),.0165,.0058,bk,[.75,0,0],{n:76});belt(.108,bandP(.042,.0085),(a,r)=>bk,[.78,0,0],{t:a=>.0015*Math.sin(a*3)});belt(.108,[[-.004,.0092],[-.002,.0104],[.002,.0104],[.004,.0092]],C3(0x1c1c22),[.8,0,0]);
    knot(.02,.108,.012,(t,u,s)=>t>.80&&t<.93||s===undefined&&false?C3(0xd6a53a):bk,[.75,0,0],.235,{lift:.030});
    both((s,i)=>{limb(i,1.80,[[-.022,.0005],[-.021,.0032],[.014,.0045],[.016,.0025],[.013,-.003]],wh,CL);limb(i+2,1.90,[[-.022,.0005],[-.021,.0032],[.014,.0045],[.016,.0025],[.013,-.003]],wh,CL)})},
   20(){const bk=C3(0x17191f),rd=C3(0x8e1220),wr=C3(0x4a4a52);skirt(.10,-.125,bk,CL,{off:.004,fl:.018,r:9,pl:(a,v)=>v*.004*Math.sin(a*7+1)});rib(vee(.30,1).map((p,i)=>p),.0190,.0060,C3(0x23262f),CL,{n:72});
    belt(.112,[[-.032,-.003],[-.031,.007],[-.020,.0085],[-.0185,.0065],[-.008,.0095],[-.006,.0070],[.006,.0100],[.008,.0072],[.020,.0090],[.030,.0065],[.031,-.003]],rd,[.8,0,0],{t:a=>.0035*Math.sin(a*2+1)});knot(-.62,.108,.012,rd,[.8,0,0],.25,{w:.020,lift:.020});
    both((s,i)=>{for(let q=0;q<6;q++)limb(i,1.22+q*.115,bandP(.017,.0050),q%2?wr:C3(0x3c3c44),CL,{t:a=>.0050*Math.sin(a+q*2.4)});for(let q=0;q<7;q++)limb(i+2,1.42+q*.075,bandP(.020,.0055),q%2?wr:C3(0x3c3c44),CL,{t:a=>.0060*Math.sin(a+q*2.1)})});
    {const a=face(-.105*k,.43*k),b=face(.02*k,.27*k),c_=face(.115*k,.14*k),d=face(.09*k,.16*k,1),e=face(-.02*k,.33*k,1),g=face(-.10*k,.45*k,1);rib([V(-.118*k,T+.055*k,st.sz),a,b,c_],.0085,.0050,C3(0x5a3a22),LE,{n:30,off:.004});rib([V(-.118*k,T+.055*k,st.sz),g,e,d],.0085,.0050,C3(0x5a3a22),LE,{n:30,off:.004});const f=onS(b);part(box(.030,.026,.004,.003),f.m(.008),C3(0x8d9098),STL,f.w)}},
   21(){const bo=C3(0xdedfd2),M_=[.55,0,.10],bar=(p,w,h,o={})=>rib(p,w,h,bo,M_,{rd:1,...o}),dk=C3(0x121217);
    for(let q=0;q<5;q++){const y=.385-q*.036,w=[.098,.104,.104,.098,.086][q];for(const s of[-1,1]){const P_=[];for(let i=0;i<=5;i++){const t=i/5;P_.push(face(s*(.012+(w-.012)*t)*k,(y+.004*Math.sin(t*3.1)-.018*t*t)*k))}bar(P_,.0068,.0062,{n:16,hf:t=>1-.35*t});const B_=[];for(let i=0;i<=5;i++){const t=i/5;B_.push(face(s*(.014+(w-.014)*t)*k,(y+.010-.020*t*t)*k,1))}bar(B_,.0062,.0052,{n:14})}}
    bar([face(0,.425*k),face(0,.34*k),face(0,.235*k)],.0110,.0068,{n:16,wf:t=>1.25-.5*t});for(const s of[-1,1])bar([face(s*.016*k,.440*k),face(s*.07*k,.452*k),face(s*.13*k,.462*k)],.0074,.0072,{n:14});
    for(let q=0;q<9;q++){const f=onS(face(0,(.44-q*.045)*k,1));part(cap(.015,.012,.007,0,3.1416,12),f.m(.001),bo,M_,f.w)}for(let q=0;q<4;q++){const f=onS(face(0,(.195-q*.040)*k));part(cap(.0135,.011,.006,0,3.1416,12),f.m(.001),bo,M_,f.w)}
    for(const s of[-1,1])bar([face(s*.016*k,.030*k),face(s*.060*k,.062*k),face(s*.100*k,.044*k),face(s*.088*k,.004*k),face(s*.034*k,-.016*k)],.0092,.0066,{n:26});
    both((s,i)=>{for(const[li,a,b,w,sf]of[[i,.10,.90,.0088,sT],[i,1.10,1.78,.0060,sT],[i+2,.20,.90,.0125,sB],[i+2,1.12,1.88,.0098,sB]]){const m=S.lim[li],P_=[],at=t=>t<1?m.a.clone().addScaledVector(m.du,t*m.la):m.b.clone().addScaledVector(m.dl,(t-1)*m.lb),fd=li<2?V(0,0,-1):V(0,0,-1);for(let q=0;q<=6;q++){const t=a+(b-a)*q/6;P_.push(at(t).addScaledVector(fd,.075*k))}rib(P_,w,w*.62,bo,M_,{rd:1,n:24,S:sf,wf:t=>1+.75*Math.pow(Math.abs(t-.5)*2,5)})}for(const[li,sf,r]of[[i,sT,.014],[i+2,sB,.021]]){const f=onS(S.lim[li].b.clone().add(V(0,0,-.09*k)),sf);part(cap(r,r*1.1,r*.5,0,3.1416,14),f.m(.001),bo,M_,f.w)}limb(i,1.84,bandP(.016,.004),dk,CL);limb(i+2,1.93,bandP(.016,.004),dk,CL)});rib(nk(.002,0),.0085,.0055,dk,CL,{cl:1,n:44,rd:1})},
   22(){const wh=C3(0xe6e8ea),gr=C3(0x8b9098),or=C3(0xf0641a),dk=C3(0x20242c);rib(nk(.012,.002),.0125,.0170,gr,STL,{cl:1,n:52});rib(nk(.022,.006),.0050,.0135,or,[.4,.2,0],{cl:1,n:52,rd:1});belt(.105,bandP(.036,.0110),C3(0x4a5058),[.6,.1,0]);belt(.126,bandP(.006,.013),or,[.5,0,0]);{const f=belt,b=onS(face(0,.105*k));part(box(.046,.034,.006,.005),b.m(.013),gr,STL,b.w)}
    {const f=onS(face(0,.325*k));part(box(.150,.095,.026,.010),f.m(.002),C3(0xcdd2d8),[.45,.1,0],f.w);part(box(.124,.040,.003,.004),new THREE.Matrix4().multiplyMatrices(f.m(.030),new THREE.Matrix4().makeTranslation(0,.018,0)),dk,[.25,.1,0],f.w);[[-.045,0x35d6ff],[-.022,0x5dff8a],[.002,0xffc23a],[.026,0xff4a4a]].forEach(([x,h])=>part(cap(.0055,.0055,.004,0,3.1416,10),new THREE.Matrix4().multiplyMatrices(f.m(.034),new THREE.Matrix4().makeTranslation(x,.018,0)),C3(h),em(1.2),f.w));for(const x of[-.042,.0,.042])part(new THREE.CylinderGeometry(.0105,.0125,.010,16).rotateX(1.5708),new THREE.Matrix4().multiplyMatrices(f.m(.034),new THREE.Matrix4().makeTranslation(x,-.026,0)),x?gr:or,STL,f.w);
     for(const s of[-1,1])rib([face(s*.070*k,.290*k),face(s*.104*k,.265*k),face(s*.120*k,.21*k),face(s*.100*k,.14*k)],.0072,.0150,s<0?C3(0x3f6fc4):C3(0xc43a34),[.45,.1,0],{rd:1,n:28,hf:t=>1})}
    for(const s of[-1,1])rib([V(s*.095*k,T+.060*k,st.sz),face(s*.088*k,.42*k),face(s*.080*k,.375*k)],.0125,.0045,C3(0x6c737c),[.7,0,0],{n:18});{const b=onS(face(-.098*k,.425*k));part(box(.034,.024,.002,.002),b.m(.004),C3(0x1f4fb0),[.6,0,0],b.w)}
    both((s,i)=>{limb(i,1.74,bandP(.022,.0085),gr,STL);limb(i,1.62,bandP(.010,.0075),or,[.5,0,0]);limb(i,.42,bandP(.016,.0050),or,[.6,0,0]);limb(i+2,1.90,bandP(.026,.0080),gr,STL);limb(i+2,.62,bandP(.018,.0060),or,[.6,0,0]);const f=onS(S.lim[i+2].b.clone().add(V(0,0,-.11*k)),sB);part(cap(.052,.062,.018,0,3.1416,20),f.m(-.002),C3(0x7e858e),[.6,.05,0],15+i+2);const e=onS(S.lim[i].b.clone().add(V(s*.02*k,0,.10*k)),sT);part(cap(.036,.040,.014,0,3.1416,18),e.m(-.002),C3(0x7e858e),[.6,.05,0],15+i)})},
   23(){const sl=C3(0xc3c9d3),gd=C3(0xe6a93a),bl=C3(0x7f1420),tab=(a,v)=>{const x=a>3.14159?a-6.28319:a,b=Math.abs(Math.abs(x)>2?3.14159-Math.abs(x):x);return b>.52||v>.93?gd:bl};rib(nk(.010,.004),.0150,.0130,sl,STL,{cl:1,n:52});rib(nk(.024,.012),.0042,.0140,gd,GO,{cl:1,n:52,rd:1});
    for(const[a0,a1]of[[-.60,.60],[2.54,3.74]])skirt(.10,-.36,tab,CL,{off:.021,fl:.014,a0,a1,n:26,r:16,pl:(a,v)=>v*.006*Math.sin(a*9),f:.70});for(let q=0;q<3;q++)skirt(.075-q*.032,.030-q*.036,sl,STL,{off:.005+q*.003,fl:.008,r:3,f:.5});belt(.108,bandP(.034,.0115),C3(0x3b2414),LE);belt(.108,bandP(.004,.0135),gd,GO);{const b=onS(face(0,.108*k));part(box(.050,.042,.005,.006),b.m(.013),gd,GO,b.w);part(cap(.011,.011,.006,0,3.1416,14),b.m(.019),C3(0xc01530),[.1,.1,.25],b.w)}
    rib([face(0,.455*k),face(0,.35*k),face(0,.235*k)],.0105,.0060,gd,GO,{n:18});rib([face(-.062*k,.385*k),face(0,.385*k),face(.062*k,.385*k)],.0105,.0060,gd,GO,{n:16});
    both((s,i)=>{const M=S.lim[i],o0=M.a.clone().add(V(s*.012*k,.004*k,0)),u=V(s*.80,.60,0).normalize(),z=V(0,0,1),x=V().crossVectors(u,z);for(let q=0;q<3;q++){const p=o0.clone().addScaledVector(M.du,q*.034*k),g=cap(.076-q*.006,.066-q*.005,.082-q*.006,0,1.38,26);part(g,mat(p,x,u,z,k),sl,STL,q?3+i*3:19+i);const rg=new THREE.TorusGeometry(1,.045,8,32).rotateX(1.5708);rg.scale((.076-q*.006)*.985,.066,(.082-q*.006)*.985);part(rg,mat(p.clone().addScaledVector(u,.0125*k),x,u,z,k),gd,GO,q?3+i*3:19+i)}
     const e=M.b.clone(),bk=V(s*.55,0,.83).normalize(),ex=V().crossVectors(V(0,1,0),bk);part(cap(.044,.030,.044,0,1.45,20),mat(e.clone().addScaledVector(bk,.006*k),ex,bk,V().crossVectors(ex,bk),k),sl,STL,15+i);tubeL(i,1.22,1.90,9,v=>.006+.011*v*v,sl,STL);limb(i,1.86,bandP(.008,.0165),gd,GO);limb(i,.45,bandP(.012,.0060),gd,GO);
     const f=onS(S.lim[i+2].b.clone().add(V(0,0,-.10*k)),sB);part(cap(.050,.054,.026,0,3.1416,22),f.m(-.002),sl,STL,17+i);const w=new THREE.TorusGeometry(1,.06,8,30);w.scale(.050,.054,.03);part(w,f.m(.004),gd,GO,17+i);tubeL(i+2,1.20,1.93,10,v=>.0075+.0035*Math.sin(v*3.1),sl,STL);limb(i+2,1.88,bandP(.010,.0110),gd,GO);tubeL(i+2,.46,.84,7,v=>.0085,sl,STL)})},
   24(){const wh=C3(0xd9dee6),dk=C3(0x1b202b),cy=C3(0x22e6ff),PL=[.32,.55,0];rib(nk(.010,.003),.0120,.0120,dk,[.4,.5,0],{cl:1,n:48});belt(.100,bandP(.040,.0090),dk,[.4,.5,0]);belt(.100,bandP(.005,.0110),cy,em(1.6));
    for(const s of[-1,1]){const P_=[face(s*.018*k,.415*k),face(s*.075*k,.412*k),face(s*.115*k,.385*k)];rib(P_,.0300,.0130,wh,PL,{n:20,wf:t=>1-.25*t});rib([face(s*.026*k,.312*k),face(s*.070*k,.318*k),face(s*.104*k,.330*k)],.0270,.0105,wh,PL,{n:18});rib([face(s*.022*k,.212*k),face(s*.064*k,.206*k),face(s*.100*k,.200*k)],.0170,.0080,dk,PL,{n:16});rib([face(s*.050*k,.36*k,1),face(s*.060*k,.27*k,1),face(s*.045*k,.17*k,1)],.0230,.0110,wh,PL,{n:20})}
    {const f=onS(face(0,.350*k));part(new THREE.TorusGeometry(.027,.0058,10,30),f.m(.013),dk,PL,f.w);part(cap(.0225,.0225,.009,0,3.1416,20),f.m(.010),cy,em(2.2),f.w)}{const b=onS(face(0,.100*k));part(box(.050,.046,.010,.006),b.m(.008),wh,PL,b.w)}
    both((s,i)=>{const M=S.lim[i],u=V(s*.86,.51,0).normalize(),z=V(0,0,1),x=V().crossVectors(u,z),p=M.a.clone().add(V(s*.030*k,.030*k,0)),g=cap(.078,.060,.086,0,1.40,6).toNonIndexed();part(g,mat(p,x,u,z,k),wh,PL,19+i);part(new THREE.BoxGeometry(.080,.007,.012),mat(p.clone().addScaledVector(u,.056*k),x,u,z,k),cy,em(1.8),19+i);tubeL(i,1.20,1.84,8,v=>.010+.004*v,wh,PL,{n:10});limb(i,1.45,bandP(.006,.0150),cy,em(1.6),{n:8});limb(i,.62,bandP(.030,.007),dk,PL,{n:10});
     const f=onS(S.lim[i+2].b.clone().add(V(0,0,-.10*k)),sB);part(box(.066,.076,.016,.012),f.m(-.004),wh,PL,17+i);part(box(.034,.008,.003,.002),f.m(.014),cy,em(1.7),17+i);tubeL(i+2,1.20,1.90,8,v=>.012+.006*v,wh,PL,{n:12});tubeL(i+2,.44,.82,6,v=>.012,wh,PL,{n:12});limb(i+2,1.86,bandP(.010,.012),cy,em(1.3),{n:10})})},
   25(){const gr=C3(0x3b7a22),be=C3(0xe3c87c),or=C3(0xf07a1c),pk=C3(0x2c5e18);const N_=nk(.020,.010);rib(N_,.0240,.0230,gr,FU,{cl:1,n:60,rd:1,fur:.0016});{const h=proj(sT,V(0,T+.085*k,st.sz+.09*k));part(cap(.080,.052,.046,0,3.1416,26),mat(h.p.clone().add(V(0,.004*k,.022*k)),V(1,0,0),V(0,1,0),V(0,0,1),k),gr,FU,1);for(const s of[-1,1]){part(cap(.0165,.0165,.0165,0,3.1416,16),mat(h.p.clone().add(V(s*.040*k,.050*k,.018*k)),V(1,0,0),V(0,1,0),V(0,0,1),k),C3(0xf6f4ea),[.25,0,0],1);part(cap(.0085,.0085,.0085,0,3.1416,12),mat(h.p.clone().add(V(s*.043*k,.055*k,.030*k)),V(1,0,0),V(0,1,0),V(0,0,1),k),C3(0x101010),[.15,0,0],1)}}
    for(let q=0;q<6;q++){const y=.40-q*.062,f=onS(face(0,y*k,1)),g=new THREE.ConeGeometry(.024-.0016*q,.050-.003*q,4);g.scale(.36,1,1);g.rotateY(0);g.rotateX(1.35);part(g,f.m(.018),or,[.8,0,0],f.w)}
    for(let q=0;q<6;q++)rib([-1,-.5,0,.5,1].map(u=>face(u*(.074-.003*Math.abs(q-2))*k,(.345-q*.046+.010*u*u)*k)),.0200,.0052,be,CL,{n:18,wf:t=>1-.55*Math.pow(Math.abs(t-.5)*2,3)});
    both((s,i)=>{limb(i,1.80,furP(.026,.0085),pk,FU,{fur:.0012});limb(i+2,1.88,furP(.034,.0110),pk,FU,{fur:.0012})})},
   26(){const ye=C3(0xf3b21a),bk=C3(0x1b1712);rib(nk(.016,.006),.0230,.0260,bk,FU,{cl:1,n:70,rd:1,fur:.0062});both((s,i)=>{limb(i,1.78,furP(.030,.0110),bk,FU,{fur:.0042});limb(i+2,1.88,furP(.036,.0120),bk,FU,{fur:.0042});});{const f=onS(face(0,.02*k,1,sB),sB),g=new THREE.ConeGeometry(.026,.085,14);g.rotateX(1.5708);part(g,f.m(.030),bk,[.35,0,0],[0,255,0,0,0,0,0,0])}},
   27(){const rd=C3(0xb3121c),wh=C3(0xf3f0ea),bk=C3(0x111113),W_=[1,-1,0];const K_=skirt(.095,-.155,rd,[.88,0,0],{off:.004,fl:.030,r:11,pl:(a,v)=>v*(.0050*Math.sin(a*7)+.0025*Math.sin(a*12+1))});
    {const n=84,rows=[],pr=furP(.046,.0185);for(const[dy,e]of pr){const q=[];for(let i=0;i<n;i++){const a=i/n*6.28319,p=K_.at(a,1,e+(rn()-.3)*.0055+.0050*Math.sin(a*7)+.0025*Math.sin(a*12+1));p.y+=(dy+(rn()-.5)*.005)*k;q.push(put(p,wh,W_,legW(p,1)))}rows.push(q)}net(rows,1)}
    rib([0,.2,.4,.6,.8,1].map(t=>face(0,(.125+.355*t)*k)),.0190,.0135,wh,W_,{n:56,rd:1,fur:.0050});rib(nk(.016,.008),.0265,.0250,wh,W_,{cl:1,n:76,rd:1,fur:.0060});
    {const rows=[],n=22,U=[-1,-.92,-.6,0,.6,.92,1];for(let j=0;j<=n;j++){const v=j/n,g=K_.at(0,v,0);rows.push(U.map(u=>{const e=Math.sqrt(Math.max(0,1-u*u))*.0115-.001,p=g.clone().add(V(u*.0185*k,0,-e*k));if(Math.abs(u)<.95)p.add(V((rn()-.5)*.005*k,(rn()-.5)*.004*k,(rn()-.6)*.004*k));return put(p,wh,W_,legW(p,v))}))}net(rows,0)}
    belt(.110,bandP(.046,.0105,.003),bk,LE);{const b=onS(face(0,.110*k)),g=C3(0xffcf5a),q=(w,h,x,y)=>part(box(w,h,.006,.002),new THREE.Matrix4().multiplyMatrices(b.m(.0125),new THREE.Matrix4().makeTranslation(x,y,0)),g,GO,b.w);q(.076,.011,0,.0265);q(.076,.011,0,-.0265);q(.011,.060,-.0325,0);q(.011,.060,.0325,0);q(.034,.006,.012,0)}
    both((s,i)=>{limb(i,1.78,furP(.046,.0165),wh,W_,{fur:.0052,n:36});tubeL(i+2,1.44,2.03,12,v=>.0065+.0035*Math.sin(v*22)*(v>.6?1:.2)+.004*ss(v,.75,1),bk,LE);limb(i+2,1.45,furP(.044,.0190),wh,W_,{fur:.0052,n:40});limb(i+2,1.88,bandP(.014,.0130),C3(0x26262a),LE)});for(const s of[-1,1])rib([face(s*.052*k,.215*k),face(s*.105*k,.222*k)],.0110,.0060,C3(0x8c0d15),CL,{n:10})},
   28(){const g_=C3(0xe9a92c),bl=C3(0x16409c),tq=C3(0x1f9d92),ln=C3(0xe9e0c8);const cs=[g_,bl,tq,g_,bl,g_];for(let q=0;q<6;q++)rib(nk(.004+q*.0165,q*.0125),.0088,.0070-.0004*q,q===5||q%3===0?g_:(t,u)=>Math.sin(t*(180+q*50))>.55?g_:cs[q],q%3===0||q===5?GO:[.35,.2,0],{cl:1,n:72,rd:1});for(let i=0;i<34;i++){const a=i/34*6.28319,f=-Math.cos(a);const p=proj(sT,V(Math.sin(a)*.166*k,T+(.114-(f<0?.046+.082:.022+.05)*Math.abs(f)-.012)*k,st.sz+(-.010+f*.155)*k));part(cap(.0052,.0080,.0046,0,3.1416,8),mat(p.p.addScaledVector(p.n,.003*k),V(1,0,0),V(0,1,0),V(0,0,1),k),i%2?tq:g_,i%2?[.3,.1,0]:GO,skinOf(sT,p.p))}
    skirt(.095,-.300,(a,v)=>v>.955?g_:ln.map(x=>x*(.80+.22*Math.abs(Math.sin(a*22)))),(a,v)=>v>.955?GO:CL,{off:.004,fl:.030,n:132,r:14,pl:(a,v)=>.0042*Math.abs(Math.sin(a*22))*(.35+.65*v),f:.80});
    skirt(.085,-.270,(a,v)=>{const b=Math.floor(v*11);return Math.abs(a)>.215?g_:[g_,bl,g_,C3(0xb02a22),g_,tq][b%6]},(a,v)=>Math.abs(a)>.215||Math.floor(v*11)%2===0?GO:[.5,.1,0],{off:.022,fl:.034,a0:-.25,a1:.25,n:16,r:18,f:.62});belt(.106,bandP(.040,.0110),g_,GO);belt(.106,bandP(.010,.0125),bl,[.3,.2,0]);{const b=onS(face(0,.106*k));part(cap(.026,.020,.009,0,3.1416,20),b.m(.012),C3(0xb02a22),[.15,.2,.12],b.w);part(new THREE.TorusGeometry(.024,.0040,8,26).scale(1.12,.88,1),b.m(.013),g_,GO,b.w)}
    both((s,i)=>{for(const[t,h]of[[.52,.030],[1.72,.052]]){limb(i,t,bandP(h,.0075,.003),g_,GO,{S:sS});limb(i,t,bandP(h*.34,.0092),bl,[.3,.2,0],{S:sS})}limb(i+2,1.86,bandP(.034,.0070,.003),g_,GO,{S:sS});limb(i+2,1.86,bandP(.010,.0086),tq,[.3,.2,0],{S:sS})})},
   29(){const fe=(p,n,d,l,w,c0,c1,W,e)=>{const g=featherG(l,w),x=V().crossVectors(d,n).normalize(),z=V().crossVectors(x,d).normalize();part(g,mat(p,x,d.clone().negate(),z,k),v=>{const t=cl(-v.y/l,0,1);return c0.map((q,i)=>q+(c1[i]-q)*t)},[.55,0,e??.35],W)},a_=C3(0xffb52a),b_=C3(0xf04a10),c_=C3(0x8e0c18);
    for(let r=2;r>=0;r--)for(let i=0;i<30;i++){const a=(i+r*.5)/30*6.28319,f=-Math.cos(a),q=proj(sT,V(Math.sin(a)*(.080+r*.020)*k,T+(.112-(f<0?.046+r*.016:.022+r*.010)*Math.abs(f))*k,st.sz+(-.010+f*(.070+r*.020))*k)),d=V(Math.sin(a),-.75,f).normalize();d.addScaledVector(q.n,-d.dot(q.n)*.8).normalize();fe(q.p.clone().addScaledVector(q.n,(.007-.0016*r)*k),q.n,d,.070+r*.010,.0145,r?b_:a_,r?c_:b_,skinOf(sT,q.p))}
    for(let r=0;r<3;r++){const O=out_((.075-r*.012)*k);for(let i=0;i<34;i++){const a=(i+r*.5)/34*6.28319,R_=atR(O,a)+(.010-.002*r)*k,p=V(Math.sin(a)*R_,(.085-r*.014)*k,O.zc-Math.cos(a)*R_),n=V(Math.sin(a),0,-Math.cos(a)),d=V(Math.sin(a)*.30,-1,-Math.cos(a)*.30).normalize(),w=legW(p.clone().add(V(0,-.09*k,0)));fe(p,n,d,.12+.045*r+.02*Math.sin(i*2.1),.0165,r?b_:a_,r===2?c_:b_,w)}}belt(.100,bandP(.030,.0100),C3(0xe8a83a),GO);
    both((s,i)=>{limb(i,1.55,bandP(.012,.0065),C3(0xe8a83a),GO);limb(i+2,1.20,bandP(.014,.0070),C3(0xe8a83a),GO);for(const[li,t,l,n_,sf]of[[i,1.30,.085,12,sT],[i,1.45,.075,12,sT],[i,.10,.080,14,sT],[i,.28,.070,12,sT],[i+2,1.30,.10,14,sB]]){const M=S.lim[li],lo=t>=1,D_=lo?M.dl:M.du,c0=(lo?M.b:M.a).clone().addScaledVector(D_,(t-(lo?1:0))*(lo?M.lb:M.la)),x=V().crossVectors(D_,V(0,0,1)).normalize(),z=V().crossVectors(x,D_);for(let j=0;j<n_;j++){const a=j/n_*6.28319,o=x.clone().multiplyScalar(Math.sin(a)).addScaledVector(z,Math.cos(a));if(t<1&&o.x*s<-.2)continue;const q=proj(sf,c0.clone().addScaledVector(o,.06*k)),d=D_.clone().addScaledVector(q.n,.26).normalize();fe(q.p.clone().addScaledVector(q.n,.004*k),q.n,d,l,.0135,t<1||t<1.4?a_:b_,c_,skinOf(sf,q.p))}}})},
   30(){const cy=C3(0x2ff0dc),bl=C3(0x0b3b63),vi=C3(0x8a5cff),fr=(a,q)=>.010*Math.sin(a*9+q)+.005*Math.sin(a*17);for(let r=0;r<2;r++)skirt(.095-r*.012,-.115-r*.085,(a,v)=>{const e=ss(v,.80,1);return bl.map((x,i)=>x*(1-e)+(r?vi:cy)[i]*e)},(a,v)=>[.18,.1,.10+1.1*ss(v,.80,1)],{off:.005+.004*(1-r),fl:.042-.012*r,n:120,r:12,pl:(a,v)=>v*fr(a,r*2),hem:a=>.012*Math.sin(a*9+r*2)});belt(.100,bandP(.024,.0090),cy,em(.8));for(let r=0;r<2;r++)rib(nk(.010+r*.018,.006+r*.014),.0150,.0150-.004*r,r?bl:cy,r?[.2,.1,.15]:em(.7),{cl:1,n:110,rd:1,hf:t=>1+.55*Math.sin(t*6.28319*12)});
    both((s,i)=>{limb(i,1.76,[[-.020,.001],[-.010,.010],[.012,.020],[.026,.034],[.026,.031],[.008,.012]],(a,t)=>t>.45?cy:bl,(a,r)=>r>1&&r<5?em(.8):[.2,.1,0],{n:56,w:(a,r)=>r>1?.0050*Math.sin(a*8)*(r-1)/3:0});limb(i+2,1.86,[[-.026,.001],[-.012,.012],[.016,.024],[.030,.038],[.030,.034],[.010,.014]],(a,t)=>t>.45?cy:bl,(a,r)=>r>1&&r<5?em(.8):[.2,.1,0],{n:56,w:(a,r)=>r>1?.0055*Math.sin(a*8)*(r-1)/3:0})});for(let i=0;i<16;i++){const s=i%2?1:-1,f=onS(face(s*(.03+.075*rn())*k,(.16+.27*rn())*k));part(cap(.0052,.0052,.0040,0,3.1416,8),f.m(.001),i%3?cy:vi,em(1.6),f.w)}},
   31(){const P5=[0xe8344a,0xffb52e,0x37c4ff,0x6ad24a,0xffffff,0x6a4bff].map(C3),cu=(f,x,y,z,s,cc,e)=>part(new THREE.BoxGeometry(s*.96,s*.96,s*.96),new THREE.Matrix4().multiplyMatrices(f.m(0),new THREE.Matrix4().makeTranslation(x,y,z)),cc,[.5,0,e||.05],f.w);{const f=onS(face(0,.335*k)),H_=['.XX.XX.','XWXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'],q=.0135;H_.forEach((r,j)=>[...r].forEach((h,i)=>{if(h!=='.')cu(f,(i-3)*q,(2.5-j)*q,.012,q,h==='W'?P5[4]:P5[0],.25)}))}
    {const O=out_(.104*k),n=26;for(let i=0;i<n;i++){const a=i/n*6.28319,R_=atR(O,a)+.008*k,p=V(Math.sin(a)*R_,.104*k,O.zc-Math.cos(a)*R_),z=V(Math.sin(a),0,-Math.cos(a)),x=V().crossVectors(V(0,1,0),z);part(new THREE.BoxGeometry(.0255,.026,.018),mat(p,x,V(0,1,0),z,k),i===0||i===1||i===n-1?P5[1]:i%2?C3(0x23252e):C3(0x343743),[.5,.1,0],skinOf(sT,p))}}
    for(let i=0;i<24;i++){const a=i/24*6.28319,f=-Math.cos(a),q=proj(sT,V(Math.sin(a)*.088*k,T+(.112-(f<0?.05:.026)*Math.abs(f))*k,st.sz+(-.010+f*.078)*k)),z=q.n,x=V().crossVectors(V(0,1,0.01),z).normalize();part(new THREE.BoxGeometry(.022,.022,.020),mat(q.p,x,V().crossVectors(z,x),z,k),i%2?P5[2]:P5[5],[.5,0,.05],skinOf(sT,q.p))}
    both((s,i)=>{const M=S.lim[i],u=V(s*.8,.6,0).normalize(),z=V(0,0,1),x=V().crossVectors(u,z);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const h=a||b?a&&b?-.010:0:.014,p=M.a.clone().add(V(s*.026*k,.028*k,0)).addScaledVector(x,a*.030*k).addScaledVector(z,b*.034*k).addScaledVector(u,h*k);part(new THREE.BoxGeometry(.029,.034,.033),mat(p,x,u,z,k),P5[(a+b*3+13)%4],[.5,0,.06],19+i)}for(const[li,t,cc]of[[i,1.72,P5[1]],[i+2,1.86,P5[1]],[i+2,1.72,P5[2]]])limb(li,t,[[-.016,-.003],[-.016,.011],[.016,.011],[.016,-.003]],(a)=>Math.floor(a*2.55)%2?cc:P5[4],[.5,0,.05],{n:8});const f=onS(S.lim[i+2].b.clone().add(V(0,0,-.10*k)),sB);for(let a=0;a<2;a++)for(let b=0;b<2;b++)part(new THREE.BoxGeometry(.030,.030,.022),new THREE.Matrix4().multiplyMatrices(f.m(.004),new THREE.Matrix4().makeTranslation((a-.5)*.031,(b-.5)*.031,0)),P5[(a+b)%2?2:5],[.5,0,.05],17+i)})},
   32(){const h=a=>{const c=new THREE.Color().setHSL((.52+.34*(.5+.5*Math.sin(a*2)))%1,.9,.62);return[c.r,c.g,c.b]},E_=em(1.1),ri=(y,o,t=0)=>belt(y,[[-.003,o],[-.0015,o+.0035],[.0015,o+.0035],[.003,o],[-.003,o]],a=>h(a+y*20),E_,{t:a=>t*Math.sin(a+y*9),n:72});ri(.300,.026,.020);ri(.105,.022,.012);ri(.075,.030,-.012);rib(nk(.012,.006),.0110,.0160,t=>h(t*6.28),[.12,.7,.45],{cl:1,n:64});for(const s of[-1,1])rib([V(s*.092*k,T+.062*k,st.sz),face(s*.082*k,.42*k),face(s*.050*k,.33*k),face(s*.012*k,.235*k)],.0075,.0055,t=>h(t*3),[.12,.7,.7],{n:34,rd:1});
    both((s,i)=>{for(const[li,t,o]of[[i,1.62,.018],[i,1.78,.024],[i,.50,.020],[i+2,1.70,.022],[i+2,1.86,.028],[i+2,.45,.018]])limb(li,t,[[-.003,o],[-.0015,o+.0035],[.0015,o+.0035],[.003,o],[-.003,o]],a=>h(a+t*4),E_,{n:44});const M=S.lim[i],u=V(s*.8,.6,0).normalize(),z=V(0,0,1),x=V().crossVectors(u,z);part(cap(.066,.040,.074,0,1.25,24),mat(M.a.clone().add(V(s*.012*k,.022*k,0)),x,u,z,k),v=>h(v.x*40+v.z*30),[.10,.85,.22],19+i)})},
   33(){const gd=C3(0xf0a83c),bk=C3(0x0b0a12),vi=C3(0x7a35ff);skirt(.10,-.20,(a,v)=>v>.93?gd:bk.map((x,i)=>x+vi[i]*.10*v),(a,v)=>v>.93?GO:[.6,0,.10*v],{off:.005,fl:.034,r:12,pl:(a,v)=>v*(.006*Math.sin(a*6)+.003*Math.sin(a*13)),a0:.20,a1:6.08,hem:a=>-.05*Math.cos(a)});belt(.110,bandP(.034,.0100),gd,GO);
    {const O=out_(.110*k),n=96,rows=[];for(let j=0;j<=9;j++){const t=j/9,q=[];for(let i=0;i<n;i++){const a=i/n*6.28319,R_=atR(O,a)*(1-.5*t)+.17*k*.5*t+(.026+.070*t)*k,p=V(Math.sin(a)*R_,(.112+.030*Math.sin(a)*(.4+t)+.004*Math.sin(a*3))*k,O.zc-Math.cos(a)*R_),e=(1-t)*(.55+.45*Math.sin(a*3+t*9))*Math.min(1,j*.9);q.push(put(p,[.9*e+.10*t,.42*e*(1-t*.4)+.02,.10*e+.35*t*(.4+.6*Math.sin(a*2+t*7)**2)*(1-t)],em(1.25),[0,255,0,0,0,0,0,0]))}rows.push(q)}net(rows,1)}
    rib(nk(.014,.004),.0170,.0190,bk,[.5,.1,0],{cl:1,n:52});rib(nk(.027,.012),.0050,.0170,gd,GO,{cl:1,n:52,rd:1});{const f=onS(face(0,.350*k));part(cap(.021,.021,.013,0,3.1416,22),f.m(.004),[0,0,0],[.05,0,0],f.w);part(new THREE.TorusGeometry(.027,.0036,10,36),f.m(.008),C3(0xffb347),em(2),f.w);part(new THREE.TorusGeometry(.034,.0016,8,36),f.m(.005),vi,em(1.6),f.w)}
    both((s,i)=>{const M=S.lim[i],u=V(s*.8,.6,0).normalize(),z=V(0,0,1),x=V().crossVectors(u,z);for(let q=0;q<2;q++){const p=M.a.clone().add(V(s*.012*k,.012*k,0)).addScaledVector(M.du,q*.036*k);part(cap(.074-q*.006,.058,.080-q*.006,0,1.3,26),mat(p,x,u,z,k),bk,[.35,.4,0],q?3+i*3:19+i);const g=new THREE.TorusGeometry(1,.045,8,32).rotateX(1.5708);g.scale((.074-q*.006)*.965,.058,(.080-q*.006)*.965);part(g,mat(p.clone().addScaledVector(u,.0155*k),x,u,z,k),gd,GO,q?3+i*3:19+i)}limb(i,1.76,bandP(.034,.0075),gd,GO);limb(i+2,1.86,bandP(.040,.0085),gd,GO)})}
  };
  if(KITS[cos])KITS[cos]();
  // support gear that has been put on
  const G_=gear||'',sl=cos>=18,GS=i=>i<2?(sl||(c.tp|0)===3&&cos<18?sT:sS):(sl||(c.bt|0)>1?sB:sS),nv=C3(0x20242f),hi=C3(0xff7a2f);
  if(G_.includes('w'))for(const i of[0,1]){limb(i,1.80,bandP(.046,.0052,.004),nv,[.75,0,0],{S:GS(i)});limb(i,1.80,bandP(.010,.0066),hi,[.6,0,0],{S:GS(i)})}
  if(G_.includes('s'))tubeL(1,.62,1.80,18,.0030,(a,t)=>t<.07||t>.93?hi:nv,[.6,0,0],{S:GS(1)});
  if(G_.includes('k'))for(const i of[2,3]){const S_=GS(i);limb(i,1.0,[[-.062,.0005],[-.060,.0045],[-.03,.0060],[.03,.0060],[.060,.0045],[.062,.0005]],nv,[.75,0,0],{S:S_});const f=onS(S.lim[i].b.clone().add(V(0,0,-.10*k)),S_);part(cap(.036,.042,.013,0,3.1416,18),f.m(.004),hi,[.55,0,0],15+i)}
  if(G_.includes('b')&&!(PF[cos]&&PF[cos].b)){belt(.112,bandP(.060,.0075,.004),nv,[.7,0,0]);belt(.112,bandP(.012,.0090),hi,[.6,0,0]);const b=onS(face(0,.112*k));part(box(.044,.040,.006,.005),b.m(.009),C3(0xb8bec8),STL,b.w)}
  oK.userData.on=ix.length>0;const g=new THREE.BufferGeometry(),n=pos.length/3;if(!n){pos.push(0,0,0);col.push(0,0,0);mr.push(1,0,0);wt.push([0,255,0,0,0,0,0,0]);ix.push(0,0,0)}
  const P_=new Float32Array(pos),N_=new Float32Array(P_.length),si=new Uint8Array(P_.length/3*4),sw=new Uint8Array(P_.length/3*4);normals(P_,ix,P_.length/3,N_);wt.forEach((w,i)=>{for(let j=0;j<4;j++){si[i*4+j]=w[j*2];sw[i*4+j]=Math.round(w[j*2+1])}});
  g.setAttribute('position',new BA(P_,3));g.setAttribute('normal',new BA(N_,3));g.setAttribute('color',new BA(new Float32Array(col),3));g.setAttribute('kmr',new BA(new Float32Array(mr),3));g.setAttribute('skinIndex',new BA(si,4));g.setAttribute('skinWeight',new BA(sw,4,true));g.setIndex(n>65535?new BA(new Uint32Array(ix),1):new BA(new Uint16Array(ix),1));oK.geometry.dispose();oK.geometry=g;st.belted=cos>=18||G_.includes('b')}
 // ---------- hats grown from the wearer's own skull: panelled cap with a curved brim, ribbed cuff beanie, bucket, helmet ----------
 function hatBuild(kind,k,cr,H,C,rad,ey,cy,zc,zd){if(!HATS.length)return;const SS=THREE.MathUtils.smoothstep,NA=96,pos=[],col=[],ix=[],ao=(v)=>col.push(Math.round(255*Math.min(1,Math.max(0,v))),0,0,0),cap=kind===2||kind===5,bk5=kind===5,hel=kind===4,buc=kind===3,bean=kind===1;
  // edge plane y = a + b*z (z grows toward the back of the head)
  const yf=ey+(cap?.045:bean?.044:buc?.060:.054)*k,yb=ey+(cap?.004:bean?-.006:buc?.022:.010)*k,z0=H.z+cr.z0,z1=H.z+cr.z1,b=(yb-yf)/(z1-z0),a=yf-b*z0,edge=z=>a+b*z,gap=(cap?.0085:bean?.0080:buc?.0100:.0150)*k,T=V();
  // smooth skull section at height fraction t over the edge, by azimuth (0 = forehead)
  const sec=(az,t)=>{const dx=Math.sin(az),dz=-Math.cos(az),yt=cy+(cap?.016:bean?.020:buc?.020:.024)*k;let r=.08*k;for(let q=0;q<5;q++){const z=zc+dz*r,y=edge(z)+(yt-edge(z))*t,L_=V(dx*r,y-C.y,z-zc),l=L_.length()||1,R0=rad(T.copy(C).add(L_))[0]+gap;const h=y-C.y;const r2=R0*R0-h*h;r=r2>0?Math.sqrt(r2):r*.6}return r};
  const M=22,RR=[];for(let j=0;j<=M;j++){const t=j/M,row=new Float32Array(NA);for(let i=0;i<NA;i++)row[i]=sec(i/NA*6.2832,Math.min(.80,t));for(let s=0;s<6;s++){const c=row.slice();for(let i=0;i<NA;i++)row[i]=(c[(i+NA-1)%NA]+2*c[i]+c[(i+1)%NA])/4}RR.push(row)}
  const yt=cy+(cap?.015:bean?.019:buc?.006:.022)*k,put=(x,y,z,c)=>{pos.push(x,y-H.y,z-H.z);ao(c);return pos.length/3-1};
  // crown: section shrinks to the button along a superellipse that starts nearly vertical
  const e=cap?2.5:bean?2.25:buc?3.0:2.35;const rib=48;const P_=(i,j)=>{const az=i/NA*6.2832,t=j/M,dx=Math.sin(az),dz=-Math.cos(az),r0=RR[0][i],lim=RR[Math.min(M,Math.round(t*M))][i];let s=Math.pow(Math.max(0,1-Math.pow(t,e)),1/e),r=r0*s;if(t<.8)r=Math.max(r,lim*SS(.8-t,0,.12));let c=1;
   if(cap){const p=Math.abs(((az/6.2832*6+.0)%1+1)%1-.5),sm=Math.exp(-(((.5-p)/.020)**2));r-=.0011*k*sm*s;c-=.42*sm;const st=Math.exp(-((((.5-p)-.045)/.008)**2));c-=.16*st}
   if(bean){const w=Math.cos(az*rib);r+=.0011*k*w*(.4+.6*s);c-=.26*(1-w)*.5;r+=.0022*k*Math.sin(az*3+t*5)*SS(t,.45,.8)*s}
   if(hel){const v=Math.abs(((az/6.2832*8)%1+1)%1-.5)}
   const zz=zc+dz*r,y=edge(zc+dz*r0)+(yt-edge(zc+dz*r0))*t;return[dx*r,y,zz,c]};
  const rows=[];for(let j=0;j<=M;j++){const u=j/M,t=1-Math.pow(1-u,1.35),r=[];for(let i=0;i<NA;i++){const q=P_(i,t*M);r.push(put(q[0],q[1],q[2],j===M?.75:q[3]))}rows.push(r)}
  const strip=(A,B)=>{for(let i=0;i<NA;i++){const n=(i+1)%NA;ix.push(A[i],B[i],A[n],A[n],B[i],B[n])}};for(let j=0;j<M;j++)strip(rows[j],rows[j+1]);
  // sweatband: the edge rolls inside so no gap shows
  {const inr=[];for(let i=0;i<NA;i++){const q=P_(i,0),dx=Math.sin(i/NA*6.2832),dz=-Math.cos(i/NA*6.2832);inr.push(put(q[0]-dx*.0090*k,q[1]+.004*k,q[2]-dz*.0090*k,.35))}const lip=[];for(let i=0;i<NA;i++){const q=P_(i,0),dx=Math.sin(i/NA*6.2832),dz=-Math.cos(i/NA*6.2832);lip.push(put(q[0]-dx*.0012*k,q[1]-.0016*k,q[2]-dz*.0012*k,.7))}strip(lip,rows[0]);strip(inr,lip)}
  if(bean){const c=[[.0010,-.002],[.0050,-.0005],[.0062,.008],[.0062,.026],[.0050,.0345],[.0006,.036]],rw=c.map(([o,h],q)=>{const r=[];for(let i=0;i<NA;i++){const az=i/NA*6.2832,p=P_(i,Math.max(0,h*k/(yt-edge(zc))*M)),w=Math.cos(az*rib/1.5),dx=Math.sin(az),dz=-Math.cos(az);r.push(put(p[0]+dx*(o+.0010*w)*k,edge(p[2])+h*k,p[2]+dz*(o+.0010*w)*k,(q===0||q===5?.45:1)-.30*(1-w)*.5))}return r});for(let q=0;q<5;q++)strip(rw[q],rw[q+1])}
  const btn=(r,h)=>{const o=put(0,yt+h*k,zc,1),g=[];for(let q=0;q<2;q++){const R=[];for(let i=0;i<16;i++){const u=i/16*6.2832;R.push(put(Math.sin(u)*r*(q?1:.72)*k,yt+h*(q?.1:.75)*k,zc-Math.cos(u)*r*(q?1:.72)*k,q?.5:1))}g.push(R)}for(let i=0;i<16;i++){const n=(i+1)%16;ix.push(o,g[0][n],g[0][i],g[0][i],g[0][n],g[1][i],g[0][n],g[1][n],g[1][i])}};
  if(cap)btn(.0062,.0040);
  if(cap||buc){ // brim: a curved sheet with thickness; the cap's faces forward (or back), the bucket's goes all round
   const full=buc,sp=full?Math.PI:1.12,NU=full?96:44,NV=9,len=(buc?.040:.066)*k,flip=bk5?Math.PI:0,sheet=dn=>{const G=[];for(let u=0;u<=NU;u++){const s=(u/NU*2-1),az=s*sp+flip,fi=((az/6.2832%1+1)%1)*NA,i0=Math.floor(fi)%NA,f=fi-Math.floor(fi),qa=P_(i0,full?.25:.02),qb=P_((i0+1)%NA,full?.25:.02),q=qa.map((v,x)=>v*(1-f)+qb[x]*f),dx=Math.sin(az),dz=-Math.cos(az),ln=full?len:len*Math.pow(Math.max(0,1-Math.pow(Math.abs(s),2.8)),.55)+.004*k,R=[];
      for(let v=0;v<=NV;v++){const t=v/NV,sg=bk5?-1:1;let x=q[0],y=q[1],z=q[2];if(full){x+=dx*ln*t*.62;z+=dz*ln*t*.62;y-=ln*t*(.78+.10*t)+.002*k}else{const zf=-sg;const tk=v===0?-.10:t;z+=zf*ln*tk;x+=dx*ln*tk*.22;const xr=x/(cr.x*1.02),b1=ln/len;y-=((.0230*xr*xr+.0150)*t+.0125*t*t)*k*(bk5?.8:1)*b1-(v===0?.0030:.0006)*k}
       const ed=v===NV?.6:v===NV-1?.82:1,row_=!full&&(v===3||v===5||v===7)?.86:1;y-=dn*.0030*k*(v===NV?.55:1);R.push(put(x,y,z,dn?.62:(v===0?.50:ed*row_*1.0)))}G.push(R)}return G},A=sheet(0),B_=sheet(1),fl=bk5?1:1;
   for(let u=0;u<NU;u++)for(let v=0;v<NV;v++){const p=A[u][v],q=A[u+1][v],r=A[u][v+1],s=A[u+1][v+1];ix.push(p,q,r,q,s,r);const p2=B_[u][v],q2=B_[u+1][v],r2=B_[u][v+1],s2=B_[u+1][v+1];ix.push(p2,r2,q2,q2,r2,s2);if(v===NV-1)ix.push(r,s,r2,s,s2,r2)}}
  if(hel){ // vents and a brim lip
   for(const sd of[-1,1])for(let q=0;q<4;q++){const az0=sd*(.42+q*.60),t0=(.50+.02*q)*M,at=(da,dt,l)=>{const az=az0+da,i=((az/6.2832%1+1)%1)*NA,i0=Math.floor(i)%NA,f=i-Math.floor(i),A_=P_(i0,t0+dt*M),B2=P_((i0+1)%NA,t0+dt*M),x=A_[0]*(1-f)+B2[0]*f,y=A_[1]*(1-f)+B2[1]*f,z=A_[2]*(1-f)+B2[2]*f;return put(x*l,y+.0004*k,zc+(z-zc)*l,.05)};const o=at(0,0,1.004),g=[];for(let u=0;u<20;u++){const w=u/20*6.2832;g.push(at(Math.cos(w)*.105,Math.sin(w)*.155,1.011))}for(let u=0;u<20;u++){const n=(u+1)%20;ix.push(o,g[u],g[n],o,g[n],g[u])}}}
  const n=pos.length/3,g=new THREE.BufferGeometry(),nr=new Float32Array(n*3),pa=new Float32Array(pos);g.setIndex(ix);g.setAttribute('position',new BA(pa,3));normals(pa,ix,n,nr);
  // the crown's own shading must point outward whatever the winding
  {let s=0;for(let i=0;i<NA;i++){const v=rows[6][i]*3;s+=nr[v]*pa[v]+nr[v+2]*(pa[v+2]+H.z-zc)}if(s<0){for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}g.setIndex(ix);normals(pa,ix,n,nr)}}
  g.setAttribute('normal',new BA(nr,3));g.setAttribute('cdat',new BA(new Uint8Array(col),4,true));const o=HATS[kind-1];o.geometry.dispose();o.geometry=g;st.hat=[a,b]}

 // ---------- hair: hundreds of tapered locks grown from the scalp, combed by a flow field per style, kept outside the skull and off the eyes ----------
 const hairTex=(()=>{const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;x.clearRect(0,0,512,512);x.lineCap='round';
  for(let q=0;q<4;q++){const x0=q*128;for(let i=0;i<64;i++){const a=(i<30?(i+.5)/30:r()),cx=x0+12+a*104,e=512*(.60+.40*Math.pow(1-Math.abs(a-.5)*2,.6)*(.62+.38*r())),v=Math.round(80+165*r()),w=2.2+3.6*r(),d=(r()-.5)*12;x.strokeStyle=`rgb(${v},${v},${v})`;for(let j=0;j<16;j++){const y0=e*j/16,y1=e*(j+1)/16,t=(j+.5)/16;x.lineWidth=w*(t>.75?1-(t-.75)*2.6:1);x.beginPath();x.moveTo(cx+d*Math.sin(t*5+q+i)*t,y0);x.lineTo(cx+d*Math.sin((t+1/16)*5+q+i)*(t+1/16),y1);x.stroke()}}}
  const im=x.getImageData(0,0,512,512),D_=im.data;for(let i=0;i<D_.length;i+=4)if(D_[i+3]<8)D_[i]=D_[i+1]=D_[i+2]=120;x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.anisotropy=8;t.flipY=false;t.premultiplyAlpha=false;return t})();
 mHair.map=hairTex;
 const lineF=[[0,.585],[.35,.61],[.62,.63],[.82,.52],[.98,.26],[1.10,.0],[1.22,-.20],[1.38,.02],[1.60,.20],[1.90,.08],[2.15,-.28],[2.5,-.50],[3.15,-.56]];
 const lineAt=a=>{for(let i=1;i<lineF.length;i++)if(a<=lineF[i][0]){const p=lineF[i-1],q=lineF[i],t=(a-p[0])/(q[0]-p[0]);return p[1]+(q[1]-p[1])*t*t*(3-2*t)}return -.8};
 function hairBuild(c,k){const hs=c.hs|0,H=st.H0,cr=st.cr,cl=THREE.MathUtils.clamp,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},HP=headG.attributes.position.array;
  const ey=H.y+cr.ey,cy=H.y+cr.y,zc=H.z+(cr.z0+cr.z1)/2,zd=(cr.z1-cr.z0)/2,C=V(0,ey+.30*(cy-ey),zc),f=c.g==='f';
  // hairline: a drawn curve round the head, the ears stay clear
  const hm=new Float32Array(nh),tA=hTint[f?1:0],raw=tA.raw||(tA.raw=tA.array.slice());for(let i=0;i<nh;i++){const x=HP[i*3],y=HP[i*3+1],z=HP[i*3+2],uy=(y-ey)/(cy-ey),a=Math.atan2(Math.abs(x),-(z-zc));let m=ss(-.07,.07,uy-lineAt(a)+(f?.02:0));if(a>1.18&&a<2.2&&uy<.30)m=Math.min(m,ss(.10,.5,raw[i*4+3]/255));hm[i]=m;tA.array[i*4+3]=Math.round(m*255)}tA.needsUpdate=true;
  st.CHN=null;st.hair=hs===1?'':'y';if(hs===1&&!c.hat)return;
  // skull distance by direction
  const NA=72,NE=36,G=new Float32Array(NA*NE);const cell=(x,y,z)=>{const l=Math.hypot(x,y,z)||1;return[(Math.atan2(x,-z)/Math.PI*.5+.5)*NA,(Math.asin(cl(y/l,-1,1))/Math.PI+.5)*NE,l]};
  for(let i=0;i<hI2.length;i+=3){const a=hI2[i]*3,b=hI2[i+1]*3,d=hI2[i+2]*3;for(const[u,v]of[[.33,.33],[.8,.1],[.1,.8],[.1,.1],[.45,.45],[.45,.1],[.1,.45]]){const w=1-u-v,g=cell(HP[a]*u+HP[b]*v+HP[d]*w,HP[a+1]*u+HP[b+1]*v+HP[d+1]*w-C.y,HP[a+2]*u+HP[b+2]*v+HP[d+2]*w-C.z),q=Math.min(NE-1,g[1]|0)*NA+((g[0]|0)%NA);if(g[2]>G[q])G[q]=g[2]}}
  for(let t=0;t<6;t++){const o=G.slice();for(let e=0;e<NE;e++)for(let a=0;a<NA;a++){let s=0,n=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const e2=e+i;if(e2<0||e2>=NE)continue;const v=o[e2*NA+(a+j+NA)%NA];if(v>0){s+=v;n++}}const q=e*NA+a;if(!o[q]){if(n)G[q]=s/n}else if(t>4)G[q]=Math.max(o[q]*.6+s/n*.4,o[q]-.002)}}
  const rad=p=>{const g=cell(p.x,p.y-C.y,p.z-C.z),a=g[0]-.5,e=cl(g[1]-.5,0,NE-1.001),a0=Math.floor(a),e0=e|0,fa=a-a0,fe=e-e0,A=i=>(i+NA)%NA,q=(i,j)=>G[Math.min(NE-1,j)*NA+A(i)];return[(q(a0,e0)*(1-fa)+q(a0+1,e0)*fa)*(1-fe)+(q(a0,e0+1)*(1-fa)+q(a0+1,e0+1)*fa)*fe,g[2]]};
  if(c.hat)hatBuild(c.hat,k,cr,H,C,rad,ey,cy,zc,zd);if(hs===1)return;
  // back of the neck and shoulders for long hair
  const BX=22,BYn=26,bk=new Float32Array(BX*BYn).fill(-9),SP=skinG.attributes.position.array,by0=H.y-.46*k,byh=.50*k,bxw=.24*k;for(let i=0;i<nb;i++){const x=SP[i*3],y=SP[i*3+1];if(Math.abs(x)>bxw||y<by0||y>by0+byh)continue;const q=Math.min(BYn-1,((y-by0)/byh*BYn)|0)*BX+Math.min(BX-1,((x+bxw)/(2*bxw)*BX)|0);bk[q]=Math.max(bk[q],SP[i*3+2])}
  for(let t=0;t<4;t++){const o=bk.slice();for(let j=0;j<BYn;j++)for(let i=0;i<BX;i++){let m=-9,s=0,n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const x=i+a,y=j+b;if(x<0||y<0||x>=BX||y>=BYn)continue;const v=o[y*BX+x];if(v>-8){s+=v;n++;m=Math.max(m,v)}}const q=j*BX+i;if(o[q]<-8){if(n)bk[q]=s/n}else if(t>2)bk[q]=Math.max(o[q],(o[q]+s/n)/2)}}
  const back=(x,y)=>{const a=cl((x+bxw)/(2*bxw)*BX-.5,0,BX-1.001),b=cl((y-by0)/byh*BYn-.5,0,BYn-1.001),i=a|0,j=b|0,u=a-i,v=b-j;return(bk[j*BX+i]*(1-u)+bk[j*BX+i+1]*u)*(1-v)+(bk[(j+1)*BX+i]*(1-u)+bk[(j+1)*BX+i+1]*u)*v};
  // solid torso for the simulation: front and back depth per cell, empty where there is no body
  const TX=24,TY=26,tw=.21*k,th=.48*k,ty0=st.T-.42*k,zA=new Float32Array(TX*TY).fill(9),zB=new Float32Array(TX*TY).fill(-9);for(const A of[SP,cT.g.attributes.position.array,cB.g.attributes.position.array])for(let i=0;i<A.length;i+=3){const x=A[i],y=A[i+1];if(Math.abs(x)>=tw||y<ty0||y>=ty0+th||y>H.y-.05*k)continue;const q=((y-ty0)/th*TY|0)*TX+((x+tw)/(2*tw)*TX|0);if(A[i+2]<zA[q])zA[q]=A[i+2];if(A[i+2]>zB[q])zB[q]=A[i+2]}
  for(let t=0;t<2;t++){const a=zA.slice(),b=zB.slice();for(let j=0;j<TY;j++)for(let i=0;i<TX;i++){const q=j*TX+i;if(a[q]<8)continue;let n=0,s=0,u=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const X_=i+x,Y_=j+y;if(X_<0||Y_<0||X_>=TX||Y_>=TY)continue;const r=Y_*TX+X_;if(a[r]<8){n++;s+=a[r];u+=b[r]}}if(n>=4){zA[q]=s/n;zB[q]=u/n}}}
  const solid=(x,y)=>{const a=(x+tw)/(2*tw)*TX-.5,b=(y-ty0)/th*TY-.5,i=Math.floor(a),j=Math.floor(b);let n=0,s=0,u=0;for(let q=0;q<4;q++){const X_=i+(q&1),Y_=j+(q>>1);if(X_<0||Y_<0||X_>=TX||Y_>=TY)continue;const r=Y_*TX+X_,w=(q&1?a-i:1-a+i)*(q>>1?b-j:1-b+j);if(zA[r]<8){n+=w;s+=zA[r]*w;u+=zB[r]*w}}return n>.5?[s/n,u/n]:null},topAt=(x,z)=>{for(let y=ty0+th;y>ty0;y-=.01*k){const v=solid(x,y);if(v&&z>v[0]-.005*k&&z<v[1]+.005*k)return y}return -9};
  const chest=(x,y)=>{let m=9;for(let i=0;i<FV.length;i+=3)if(Math.abs(FV[i]-x)<.028*k&&Math.abs(FV[i+1]-y)<.022*k)m=Math.min(m,FV[i+2]);return m>8?H.z:m},FV=[];if(hs===8||hs===12)for(let i=0;i<nb;i++){const x=SP[i*3],y=SP[i*3+1];if(Math.abs(x)<.16*k&&y<H.y&&y>H.y-.34*k&&SP[i*3+2]<H.z+.03*k)FV.push(x,y,SP[i*3+2])}
  const CHT={};const chestZ=(x,y)=>{const a=Math.round(x/k*60),b=Math.round((y-H.y)/k*60),q=a*1000+b;return CHT[q]===undefined?CHT[q]=chest(a/60*k,H.y+b/60*k):CHT[q]};
  const zF=(x,y)=>{let s=0,n=0;for(let a=-1;a<2;a++)for(let b=-2;b<3;b++){s+=chestZ(x+a*.014*k,y+b*.014*k);n++}return s/n};
  // roots
  let sd=1234+hs*77;const rn=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},rs=()=>rn()*2-1;
  const TR=[],CA=[];let ar=0;for(let i=0;i<hI2.length;i+=3){const a=hI2[i],b=hI2[i+1],d=hI2[i+2],m=(hm[a]+hm[b]+hm[d])/3;if(m<.42)continue;const A=V().fromArray(HP,a*3),B2=V().fromArray(HP,b*3),D2=V().fromArray(HP,d*3);ar+=B2.clone().sub(A).cross(D2.clone().sub(A)).length();TR.push([A,B2,D2]);CA.push(ar)}
  let gr=rn();const root=()=>{gr=(gr+.6180339887)%1;const x=gr*ar;let lo=0,hi=CA.length-1;while(lo<hi){const m=lo+hi>>1;CA[m]<x?lo=m+1:hi=m}let u=rn(),v=rn();if(u+v>1){u=1-u;v=1-v}const t=TR[lo];return t[0].clone().multiplyScalar(1-u-v).addScaledVector(t[1],u).addScaledVector(t[2],v)};
  // mesh output
  const oP=[],oN=[],oU=[],oT=[],oH=[],oI=[],oC=[],oV=[];
  const lock=(pts,w,out,o={})=>{const n=pts.length,col=(rn()*4)|0,br=.80+.40*rn(),tilt=(o.tilt===undefined?.45:o.tilt)*rs(),b0=oP.length/3,fl=rn()<.5;for(let i=0;i<n;i++){const p=pts[i],t=i/(n-1),tg=pts[Math.min(n-1,i+1)].clone().sub(pts[Math.max(0,i-1)]).normalize(),u=out(p,t),s=V().crossVectors(tg,u).normalize(),nn=V().crossVectors(s,tg).normalize();s.applyAxisAngle(tg,tilt);const wd=w*(o.wf?o.wf(t):(.62+.5*Math.sin(Math.min(1,t*1.6)*1.57))*(1-.55*ss(.6,1,t)));
    nn.lerp(u,.55).normalize();const cu=CD&&o.cu?o.cu(p,t):null;for(const e of[-1,1]){oP.push(p.x+s.x*wd*e,p.y+s.y*wd*e,p.z+s.z*wd*e);const q=nn.clone().addScaledVector(s,e*.35).normalize();oN.push(q.x,q.y,q.z);oU.push((col+((e<0)===fl?.06:.94))/4,o.uv?o.uv(t):t);oT.push(tg.x,tg.y,tg.z);oH.push(br,o.ao!==undefined?o.ao:.66+.40*(o.l||0),t);oC.push(cu?cu[0]:0);oV.push(cu?cu[1]:-9)}if(i<n-1){const a=b0+i*2;oI.push(a,a+1,a+2,a+1,a+3,a+2)}}};
  const rel=p=>[p.x/cr.x,(p.y-C.y)/(cy-C.y),(p.z-zc)/zd],outH=p=>V(p.x/cr.x/cr.x,(p.y-C.y)/((cy-C.y)*(cy-C.y))*.8,(p.z-zc)/zd/zd).normalize();
  const jaw=H.y-.045*k,brow=ey+.030*k;
  // one lock combed by a flow function
  const grow=(p0,S)=>{const L_=S.len*k,seg=S.seg||7,ds=L_/seg,l=S.l,p=p0.clone(),u0=outH(p0),d=u0.clone().multiplyScalar(S.lift).add(S.dir(p0,0)).normalize(),pts=[p0.clone().addScaledVector(u0,-.002*k)],sg=S.sg||(p0.x>=0?1:-1),ph=rn()*6.28;
   for(let i=1;i<=seg;i++){const t=i/seg,u=outH(p),g=S.dir(p,t);{const gu=g.dot(u);if(p.y>jaw&&gu<0||!S.plumb&&p.y>jaw)g.addScaledVector(u,-gu)}if(g.lengthSq()>1e-8)g.normalize();g.y-=S.grav*t;g.addScaledVector(u,S.lift*Math.max(0,.55-t));d.lerp(g.normalize(),S.stiff||.5).normalize();p.addScaledVector(d,ds);
    if(p.y>jaw-.03*k){const[R0,r]=rad(p),want=R0+(.0022+S.vol*(.25+.75*l)*Math.min(1,t*2.4)*(S.tap?1-.55*t:1))*k,q=p.clone().sub(C);if(r<want)p.copy(C).addScaledVector(q,want/r);else{const hg=S.hug||(S.plumb?.65*cl(u.y*1.6,0,1):0);if(hg)p.copy(C).addScaledVector(q,1+(want/r-1)*hg)}}
    if(!S.bang&&p.z<zc-.28*zd&&p.y<ey+.050*k){const m=cr.x*(.76+.18*ss(ey+.05*k,ey-.02*k,p.y)+.10*l),x=Math.max(m,p.x*sg);p.x+=(sg*x-p.x)*.8}
    if(!S.bang&&hs!==2&&p.z<zc){const a=Math.atan2(Math.abs(p.x),-(p.z-zc)),m=lineAt(a)+.02+.05*l-(p.y-ey)/(cy-ey);if(a<.95&&m>0)p.y+=m*(cy-ey)*.85*(1-ss(.70,.95,a))}
    if(S.fro&&p.y<jaw+.012*k){const q0=p.clone(),yE=S.cut,n=11,tx=sg*(.066+.034*l)*k;for(let j=1;j<=n;j++){const u=j/n,y=q0.y+(yE-q0.y)*u,w=ss(0,.42,u),x=q0.x+(tx-q0.x)*w-sg*.010*k*ss(.55,1,u),zf=(zF(x,y)-(.010+.014*l)*k),z=q0.z+(Math.min(zf,q0.z+.02*k)-q0.z)*w,o=V(x,y,z);if(S.amp){const a=S.amp*k*ss(0,.4,u)*.8,g=S.fr*u*.75+l*1.5+(sg>0?0:2);o.x+=Math.cos(g)*a;o.z-=(Math.sin(g)*.5+.5)*a*.8}pts.push(o)}break}
    if(S.long&&p.y<jaw+.05*k){const z=back(p.x,p.y)+(.014+.026*l)*k,w=ss(jaw+.05*k,jaw-.075*k,p.y);if(p.z<z)p.z+=(z-p.z)*w;const xt=cl(S.be/1.40,-1,1)*(.120+.020*l)*k;p.x+=(xt-p.x)*.30*w}
    const o=p.clone();if(S.amp){const a=S.amp*k*ss(.05,.5,t)*(S.long?ss(ey,jaw-.04*k,p.y)*.85+.15:1),b=V().crossVectors(d,u).normalize(),w=S.fr*t+(S.sync?ph*.18+l:ph);o.addScaledVector(b,Math.cos(w)*a).addScaledVector(u,(Math.sin(w)*.8+.55)*a)}
    if(S.cut&&p.y<S.cut||S.nape&&p.y<S.nape){pts.push(o);break}pts.push(o)}
   if(S.tie&&(pts[pts.length-1].distanceTo(st.tie)>.035*k||pts.some(q=>q.y<p0.y-.012*k&&q.y<jaw+.03*k)))return;
   if(c.hat&&st.hat)for(const q of pts){const e=st.hat[0]+st.hat[1]*q.z,dn=(e-q.y)/k;if(dn>.075||dn<-.06)continue;const[R0,r]=rad(q),w=R0+(.0035+.0045*l+.20*Math.max(0,dn))*k;if(r>w&&q.y>jaw)q.sub(C).multiplyScalar(w/r).add(C)}
   if(pts.length>2)lock(pts,S.w*k,S.fro?(q=>{const w=ss(jaw+.03*k,jaw-.05*k,q.y);return outH(q).lerp(V(q.x*4/k,.1,-1).normalize(),w).normalize()}):S.long?(q=>{const w=ss(jaw+.09*k,jaw-.13*k,q.y);return outH(q).lerp(V(q.x*5/k,.12,1).normalize(),w).normalize()}):outH,{l,uv:S.uv,cu:S.cu})};
  const wh=V(.10*cr.x,C.y+.80*(cy-C.y),zc+.55*zd),whorl=(p,s=.3)=>{const a=p.clone().sub(wh),u=outH(p);a.addScaledVector(u,-a.dot(u));if(a.lengthSq()<1e-7)a.set(0,0,-1);a.normalize();return a.add(V().crossVectors(u,a).multiplyScalar(s))},mul=c.hat?.30:1;
  const many=(n,fn)=>{for(let i=0;i<n;i++){const p=root(),S=fn(p,rel(p),i/n);if(S){S.l=S.l===undefined?rn():S.l;S.vol*=mul;if(c.hat)S.lift*=.25;if([0,2,3,7,11,13,15].includes(hs))S.nape=ey-(.66+.08*rn())*(cy-ey);grow(p,S)}}};
  const ball=(p,q,pr)=>{const a=(Math.abs(q[0])<.02?rs():q[0]-pr);return a>=0?1:-1};
  // a straight lock from the scalp to a tip, bowed a little away from the skull
  const spk=(p,T,w,l,u,bow)=>{const pts=[p.clone().addScaledVector(u,-.002*k)];for(let i=1;i<=6;i++){const t=i/6;pts.push(p.clone().lerp(T,t).addScaledVector(u,bow*k*Math.sin(Math.PI*t)))}const n_=T.clone().sub(p).normalize();lock(pts,w*k,q=>{const o=q.clone().sub(p.clone().lerp(T,.5)).addScaledVector(u,.02*k);o.addScaledVector(n_,-o.dot(n_));return o.lengthSq()<1e-9?u.clone():o.normalize().add(u).normalize()},{l:.35+.65*l,tilt:.6,wf:t=>1.15*(1-.80*ss(.35,1,t))})};
  const longH=hs===8||hs===12,yA=longH?ey+.034*k:ey+.012*k,yB=longH?H.y-.285*k:hs===5?jaw-.012*k:jaw-.045*k,SEG=longH?7:3,gN=longH?9:8,dY=(yA-yB)/SEG;
  const CD=longH?{n:gN,m:SEG,kind:'long',st:[.30,.10,.022,.004,0,0,0]}:hs===5||hs===10?{n:gN,m:3,wrap:1,kind:'bob',st:[.30,.12,.05]}:hs===4||hs===6&&c.hat?{n:1,m:6,kind:'tail',st:[.30,.12,.04,.01,0,0]}:hs===9?{n:1,m:6,kind:'braid',st:[.12,.04,.02,.01,.01,.01]}:null;
  if(hs===0)many(1500,(p,q)=>{const t=ss(.05,.55,q[1]),fr=ss(-.45,-.85,q[2])*t;return{len:.017+.022*t+.006*rn()+.004*fr,w:.0040,vol:.003+.013*t,lift:.35+.75*t-.35*fr,grav:.35,seg:5,stiff:.55,dir:p=>whorl(p,.35).add(V(rs()*.35,0,0)),bang:1}});
  else if(hs===13)many(1700,(p,q)=>{const c0=Math.abs(q[0])<.21&&(q[2]<-.1?q[1]>.44:q[1]>-.05);if(!c0)return{len:.007+.003*rn(),w:.0036,vol:.0022,lift:.3,grav:.3,seg:3,dir:p=>whorl(p,.1),bang:1};const l=rn(),e=p.clone().sub(C);e.x*=.25;e.normalize();const h=.052+.026*Math.max(0,q[1])+.012*rn(),fan=Math.round(q[2]*7)/7-q[2],T=C.clone().addScaledVector(e,rad(p)[0]+h*k).add(V(0,.004*k,fan*zd*.55+.012*k));spk(p,T,.0052,l,p.clone().sub(C).normalize(),.006);return null});
  else if(hs===14)many(1900,(p,q)=>{const fr=q[2]<-.55&&q[1]<.35;return{len:fr?.020:.055+.012*rn(),w:.0052,vol:fr?.012:.052,lift:1.25,grav:0,seg:11,stiff:.5,amp:.0060,fr:20+8*rn(),dir:p=>outH(p).add(V(rs()*.8,rs()*.8,rs()*.8)),bang:1}});
  else if(hs===15)many(1700,(p,q)=>{const e=p.clone().sub(C).normalize(),low=q[1]<.02;if(low)return{len:.024+.010*rn(),w:.0046,vol:.005,lift:.3,grav:.5,seg:5,dir:p=>whorl(p,.2),bang:1};const NB=[13,10,6],el=Math.asin(cl(e.y,-1,1)),b=Math.min(2,Math.max(0,Math.floor((el+.05)/.46))),n=NB[b],a=Math.round(Math.atan2(e.x,-e.z)/6.2832*n+b*.5),aa=(a-b*.5)/n*6.2832,h=Math.abs(Math.sin(a*12.9898+b*78.233)*43758.5453)%1,ee=-.05+.46*(b+.55),d0=V(Math.sin(aa)*Math.cos(ee),Math.sin(ee),-Math.cos(aa)*Math.cos(ee)).normalize(),front=d0.z<-.5&&b===0,L_=(front?.022:.034+.026*h)*k,T=C.clone().addScaledVector(d0,rad(C.clone().add(d0))[0]+L_).add(V(0,front?-.030*k:.022*k,front?-.006*k:.014*k)),D1=T.distanceTo(p)/k;spk(p,T.lerp(p,.22*rn()),.0060,rn(),e,-.002+.02*D1);return null});
  else if(hs===11)many(1300,(p,q)=>{const t=ss(-.05,.5,q[1]),fr=ss(-.35,-.8,q[2])*t;return{len:.034+.040*t+.012*rn()-.012*fr,w:.0048,vol:.006+.014*t,lift:.3+.5*t,grav:.45,seg:7,dir:(p,s)=>whorl(p,.45).add(V(fr*1.0,0,0)).add(V(rs()*.2,0,0)),bang:fr>.2,cut:fr>.2?brow+(.012+.012*rn())*k:0}});
  else if(hs===7)many(1300,(p,q)=>{const t=ss(-.05,.45,q[1]);return{len:.030+.055*t+.01*rn(),w:.0046,vol:.003+.013*t,lift:.25+.75*t*ss(.4,-.8,q[2]),grav:.10,seg:8,stiff:.6,dir:p=>V(p.x*3,-.15-.6*(1-t),1)}});
  else if(hs===3)many(1250,(p,q)=>{const t=ss(-.1,.45,q[1]),fr=ss(-.4,-.85,q[2])*t;return{len:.030+.045*t+.014*rn(),w:.0052,vol:.005+.019*t,lift:.5+.6*t,grav:.35,seg:12,stiff:.4,amp:.0035+.0040*t,fr:9+5*rn(),dir:p=>whorl(p,.2).add(V(rs()*.5,0,rs()*.2)),bang:1,cut:fr>.1?brow+(.006+.014*rn())*k:0}});
  else if(hs===2)many(1350,(p,q)=>{const t=ss(.10,.42,q[1]),pr=-.12,sg=ball(p,q,pr),fr=ss(-.1,-.7,q[2]);if(t<.35)return{len:.018+.008*rn(),w:.0040,vol:.003,lift:.25,grav:.5,seg:4,dir:p=>whorl(p,.1),bang:1};return{len:.075+.030*fr+.012*rn(),w:.0052,vol:.016,lift:.95*ss(.65,.05,Math.abs(q[0]-pr)),grav:.95,seg:10,stiff:.42,sg,dir:(p,s)=>V(sg*(1.15-.5*s),-.2,q[2]<.35?-.32*(1-s)+.55*s:.8),cut:jaw+.045*k}});
  else if([5,10,8,12].includes(hs)){const long=hs===8||hs===12,pr=hs===10?.10:hs===5?-.14:.04;
   many(long?1200:1250,(p,q)=>{const sg=ball(p,q,pr),l=rn(),fr=ss(-.35,-.75,q[2]);
    if(hs===10&&fr>.3&&q[1]>.25&&Math.abs(q[0])<.50&&rn()<.42)return{len:.085,w:.0032,vol:.007,lift:.35,grav:1.1,seg:9,l,dir:p=>V(q[0]*.75-.18+rs()*.12,-.35,-.75),bang:1,cut:brow-.004*k+(.018*rn())*k+.010*k*Math.abs(q[0])};
    const fro=0,be=Math.atan2(p.x,p.z-zc),fa=ss(1.45,2.35,Math.abs(be)),cut=hs===5?jaw-.012*k+.004*rs()*k:hs===10?jaw-(.004+.050*rn())*k:H.y-(.285-.055*Math.pow(Math.min(1.6,Math.abs(be)),2)*.4+.075*Math.pow(rn(),1.7))*k+fa*(.07+.05*rn())*k,az=Math.atan2(p.x,-(p.z-zc));
    return{plumb:1,fro,az,be,len:long?.56:.27,w:long?.0066:.0060,vol:hs===10?.014:long?.008:.010,lift:.55*ss(.5,.02,Math.abs(q[0]-pr))*ss(-.2,.4,q[1]),grav:.9,seg:long?24:17,stiff:.62,sg,l,long,cut:fro?H.y-(.215+.045*rn())*k:cut,amp:hs===12?.011:hs===10?.0025:0,fr:hs===12?21:6,sync:1,
     dir:(p,s)=>{const y=(p.y-ey)/(cy-ey),on=ss(.30,.85,y);return V(sg*1.25*on,-.25-1.2*(1-on),(q[2]<-.2?-.10*on+.34*(1-on):.55*on))},cu:pt=>{const v=(yA-pt.y)/dY;return[long?cl(be/2.1*.5+.5,0,1)*(gN-1):(az/Math.PI*.5+.5)*gN,v]}}})}
  else{const br=hs===9,ta=br?V(0,-.62,.95):c.hat?V(0,-.42,.95):V(0,.42,.95),td=ta.clone().multiply(V(cr.x,cy-C.y,zd)).normalize(),tr=rad(C.clone().add(td))[0]+.006*k,tie=C.clone().addScaledVector(td,tr);st.tie=tie;
   many(1350,(p,q)=>{const D0=p.distanceTo(tie);if(D0<.012*k)return null;const ra=Math.atan2(Math.abs(p.x),-(p.z-zc)),ru=(p.y-ey)/(cy-ey);if(ra>.92&&ra<1.55&&ru<.32)return null;if(0)return{len:.06+.03*rn(),w:.0016,vol:.004,lift:.2,grav:1.3,seg:8,dir:()=>V(0,-1,.1)};const L0=D0*1.13/k;return{len:L0,tie:1,w:.0052,vol:.0045,hug:.75,lift:.12,grav:0,seg:Math.max(5,Math.round(L0/.014)),stiff:.8,dir:p=>tie.clone().sub(p).add(V(0,.018*k*(br?0:ss(0,.10*k,p.distanceTo(tie))),0)),uv:t=>t*.55}});
   const bx=V(1,0,0),bz=td.clone(),byy=V().crossVectors(bz,bx).normalize();
   if(hs===6&&!c.hat){const r=.031*k,o0=tie.clone().addScaledVector(td,.017*k);for(let i=0;i<190;i++){const lat=(rn()*2-1)*1.25,a0=rn()*6.28,ln=1.5+1.2*rn(),rr=r*(.90+.14*rn()),pts=[];for(let j=0;j<=9;j++){const a=a0+ln*j/9,la=lat+.30*(j/9-.5);pts.push(o0.clone().addScaledVector(bz,rr*.80*Math.sin(la)).addScaledVector(bx,Math.cos(a)*Math.cos(la)*rr).addScaledVector(byy,Math.sin(a)*Math.cos(la)*rr))}lock(pts,.0058*k,q=>q.clone().sub(o0).normalize(),{l:rn(),tilt:.35,uv:t=>.08+t*.62})}
    for(let i=0;i<14;i++){const a=rn()*6.28,p=o0.clone().addScaledVector(bx,Math.cos(a)*r*.8).addScaledVector(byy,Math.sin(a)*r*.8),e=V(rs(),rs(),.6*rn()).normalize(),pts=[];for(let j=0;j<6;j++){pts.push(p.clone());e.y-=.12;p.addScaledVector(e.normalize(),.007*k)}lock(pts,.0014*k,()=>td,{l:1})}}
   if(hs===4||hs===6&&c.hat){for(let i=0;i<170;i++){const a=rn()*6.28,r=Math.sqrt(rn()),e=td.clone().multiplyScalar(1.1).add(V(Math.cos(a)*r*.38,Math.sin(a)*r*.38+.10,0)).normalize(),p=tie.clone().add(V(Math.cos(a)*r*.008*k,Math.sin(a)*r*.008*k,0)),L_=(.21+.055*rn())*k,n=13,pts=[];for(let j=0;j<=n;j++){pts.push(p.clone());e.lerp(V(Math.cos(a)*r*.06,-1,.02),.40).normalize();p.addScaledVector(e,L_/n);const cn=1-ss(.45,1,j/n)*.05;p.x*=cn}lock(pts,.0056*k,q=>V(q.x-tie.x+Math.cos(a)*r*.004,.1,q.z-tie.z-.03*k+Math.sin(a)*.004).add(V(Math.cos(a),0,Math.sin(a)*.9).multiplyScalar(.03)).normalize(),{l:r,tilt:.9,cu:(q,t)=>[0,t*L_/(.265*k)*6]})}
    ring(tie.clone().addScaledVector(td,.004*k),td,.0105*k)}
   if(br){const N_=46,Ln=.27*k,p0=tie.clone().addScaledVector(td,.006*k),ax=t=>V(0,p0.y-Ln*t,Math.max(p0.z+.004*k,back(0,p0.y-Ln*t)+.020*k)),am=t=>(1-.45*t)*k;for(let s=0;s<3;s++){const ct=[];for(let j=0;j<=N_;j++){const t=j/N_,a=2*Math.PI*(t*3.6+s/3);ct.push(ax(t).add(V(.0165*Math.sin(a)*am(t),0,.0085*Math.sin(2*a)*am(t))))}for(let i=0;i<13;i++){const th=i/13*6.28,rr=(.0098+.0012*rn());for(let b=0;b<3;b++){const j0=Math.floor(b*N_/3),pts=[];for(let j=j0;j<=Math.min(N_,j0+17);j++){const t=j/N_;pts.push(ct[j].clone().add(V(Math.cos(th)*rr*am(t)*1.05,0,Math.sin(th)*rr*am(t))))}lock(pts,.0046*k,()=>V(Math.cos(th),.1,Math.sin(th)),{l:.35+.65*Math.max(0,Math.sin(th)),tilt:.15,uv:t=>.06+t*.55,cu:(q,t)=>[0,Math.min(1,(j0+t*(pts.length-1))/N_)*5.4]})}}}
    const e0=ax(1);ring(e0,V(0,-1,.05).normalize(),.0085*k,()=>[0,5.4]);for(let i=0;i<34;i++){const a=rn()*6.28,r=Math.sqrt(rn()),p=e0.clone(),pts=[];for(let j=0;j<7;j++){pts.push(p.clone());p.add(V(Math.cos(a)*r*.0024*k*(j<4?1:-.4),-.0078*k,Math.sin(a)*r*.0022*k*(j<4?1:-.4)))}lock(pts,.0040*k,()=>V(Math.cos(a),0,Math.sin(a)),{l:r,cu:(q,t)=>[0,5.4+t*.9]})}}}
  function ring(p,ax_,r,cu=null){const a=V(1,0,0),b=V().crossVectors(ax_,a).normalize();for(let s=0;s<2;s++){const pts=[];for(let j=0;j<=16;j++){const t=j/16*6.2832;pts.push(p.clone().addScaledVector(a,Math.cos(t)*r).addScaledVector(b,Math.sin(t)*r).addScaledVector(ax_,(s-.5)*.004*k))}lock(pts,.0034*k,q=>q.clone().sub(p).normalize(),{ao:-1,tilt:0,cu,wf:()=>1,uv:()=>.2})}}
  const n=oP.length/3,g=new THREE.BufferGeometry(),si=new Uint8Array(n*4),sw=new Uint8Array(n*4);
  if(CD){const{n:gn,m}=CD,ND=Array.from({length:gn*(m+1)},()=>[0,0,0,0]);for(let i=0;i<n;i++){const v=oV[i];if(v<-.45)continue;const j=Math.min(m,Math.max(0,Math.round(v))),w=Math.max(.05,1-1.6*Math.abs(v-j)),g0=CD.wrap?((Math.round(oC[i])%gn)+gn)%gn:cl(Math.round(oC[i]),0,gn-1),q=ND[g0*(m+1)+j];q[0]+=oP[i*3]*w;q[1]+=oP[i*3+1]*w;q[2]+=oP[i*3+2]*w;q[3]+=w}
   const root0=a=>{const w=CD.kind==='long'?(a/(gn-1)*2-1)*2.1:CD.wrap?Math.PI-(a/gn*2-1)*Math.PI:0,d=V(Math.sin(w),0,Math.cos(w)),r=rad(C.clone().add(d))[0];return CD.n===1&&st.tie?st.tie.clone():V(d.x*r,yA,zc+d.z*r)},cs=[];for(let a=0;a<gn;a++){const pt=[];for(let j=0;j<=m;j++){const q=ND[a*(m+1)+j];pt.push(q[3]>.2?V(q[0]/q[3],q[1]/q[3],q[2]/q[3]):j?pt[j-1].clone().add(V(0,-(longH?dY:.03*k),0)):root0(a))}for(let j=1;j<=m;j++)if(pt[j].distanceTo(pt[j-1])<.008*k)pt[j].copy(pt[j-1]).add(V(0,-.012*k,0));cs.push(pt);for(let j=0;j<m;j++)inv[32+a*m+j].makeTranslation(-pt[j].x,-pt[j].y,-pt[j].z)}
   st.CHN={...CD,rest:cs,rad,C,jaw,back,solid,topAt,k,x:null}}
  for(let i=0;i<n;i++){const I=[[2,0]],v=oV[i];const add2=(b,w)=>{if(w<=.004)return;const q=I.find(e=>e[0]===b);q?q[1]+=w:I.push([b,w])};if(!CD||v<=-.5)I[0][1]=1;else{const{n:gn,m}=CD,c0=CD.wrap?((oC[i]%gn)+gn)%gn:cl(oC[i],0,gn-1),a=Math.floor(c0),fa=c0-a,b=CD.wrap?(a+1)%gn:Math.min(gn-1,a+1),v0=v-.5,j=Math.floor(v0),fv=v0-j;for(const[g0,wg]of[[a,1-fa],[b,fa]])for(const[jj,wj]of[[j,1-fv],[j+1,fv]]){const w=wg*wj;jj<0?add2(2,w):add2(32+g0*m+Math.min(m-1,jj),w)}}
   I.sort((a,b)=>b[1]-a[1]);let t=0;const K=I.slice(0,4);K.forEach(e=>t+=e[1]);let r=255;K.forEach((e,q)=>{si[i*4+q]=e[0];const w=q===K.length-1?r:Math.min(r,Math.round(e[1]/t*255));sw[i*4+q]=w;r-=w})}
  g.setIndex(n>65535?new BA(new Uint32Array(oI),1):new BA(new Uint16Array(oI),1));for(const[nm,a,q]of[['position',oP,3],['normal',oN,3],['uv',oU,2],['htn',oT,3],['hvr',oH,3]])g.setAttribute(nm,new BA(new Float32Array(a),q));g.setAttribute('skinIndex',new BA(si,4));g.setAttribute('skinWeight',new BA(sw,4,true));oHair.geometry.dispose();oHair.geometry=g;st.ht=oI.length/3}

 return{geo,fjoint,oS,sculpt,S,st,bones,inv,wear,build,mkF,tex,facePart,hairU,scalpU,hatU,oH,oHair,oBt,oK,KM,mS,mHd,mT,mP,mH:mHair,mBrow,mLash,mTe,mSh,mRb,mSt,mBg,mBt}})();
// ---------- hands: 15 finger joints each, posed per hold by closing every finger until its pad meets the surface ----------
// angles per hand: 4 fingers x [knuckle, middle, tip, spread] + thumb [base, middle, tip, oppose, lift]
const HREL=[.42,.50,.30,.05, .46,.58,.34,.0, .50,.64,.36,-.05, .52,.66,.36,-.12, .06,.10,.14,.10,.0],
 HFIST=[1.34,1.62,.95,0, 1.38,1.66,.95,0, 1.42,1.64,.92,0, 1.46,1.60,.90,0, .30,.62,.55,.95,-.05],
 HOPEN=[.10,.16,.10,.09, .10,.16,.10,.01, .12,.18,.11,-.07, .14,.20,.12,-.17, -.05,.04,.06,-.10,.10],
 HREADY=[.30,.42,.26,.07, .30,.46,.28,.01, .33,.48,.28,-.06, .36,.50,.30,-.14, .0,.10,.12,.25,.05];
const HANDS=BODY?[0,1].map(i=>({i,cur:HREL.slice(),q:new THREE.Quaternion(),p:V(),w:0,J:null})):[];
const _hr=[0,1,2,3].map(()=>new THREE.Quaternion()),_hv=V(),_hw=V();
// rest geometry in hand space (origin wrist, y knuckles, z back of the hand)
function handRig(li){const m=BODY.S.lim[li],key=BODY.st.key+li;if(HANDS[li].key===key)return HANDS[li].J;const h=HANDS[li],I=BODY.inv[5+li*3],J=[];for(let f=0;f<5;f++){const p=[0,1,2,3].map(q=>BODY.fjoint(f*4+q,li?-1:1).applyMatrix4(I)),s=[0,1,2].map(q=>p[q+1].clone().sub(p[q])),L_=s.map(v=>v.length()),d=s.map((v,q)=>v.clone().divideScalar(L_[q]));
  let ax=V().crossVectors(d[0],d[1]).add(V().crossVectors(d[1],d[2]));if(f){if(ax.x>0)ax.negate();ax.normalize();if(ax.x>-.8)ax.set(-1,0,0)}else ax.normalize();
  const sg=(a,b)=>Math.atan2(V().crossVectors(a,b).dot(ax),a.dot(b)),y=V(0,1,0);y.addScaledVector(ax,-y.dot(ax)).normalize();
  J.push({p,s,L:L_,d,ax,r:f?[sg(y,d[0]),sg(d[0],d[1]),sg(d[1],d[2])]:[0,sg(d[0],d[1]),sg(d[1],d[2])]})}
 h.ts=Math.sign(J[1].p[0].x-J[4].p[0].x)||1;h.mc=J[1].p[0].clone().add(J[2].p[0]).add(J[3].p[0]).add(J[4].p[0]).multiplyScalar(.25);h.key=key;h.sc=1;
 {const t=J[0],tip=t.p[3].clone().sub(t.p[0]),c=V().crossVectors(t.ax,tip);if(c.dot(V(h.ts*-.6,.2,-.6))<0){t.ax.negate();t.r=t.r.map(v=>-v)}}
 return h.J=J}
// forward kinematics of finger f (0 thumb): fills P[0..3] and the three rotations
function fingerFK(h,A,f,P,Q){const j=h.J[f],o=f?(f-1)*4:16,q0=_hr[3];
 if(f){Q[0].setFromAxisAngle(_hv.set(0,0,1),-A[o+3]*h.ts).multiply(q0.setFromAxisAngle(j.ax,A[o]-j.r[0]))}
 else Q[0].setFromAxisAngle(_hv.set(0,1,0),A[19]*h.ts).multiply(q0.setFromAxisAngle(_hv.set(0,0,1),-A[20]*h.ts)).multiply(q0.setFromAxisAngle(j.ax,A[16]));
 P[0].copy(j.p[0]);P[1].copy(j.s[0]).applyQuaternion(Q[0]).add(P[0]);Q[1].copy(Q[0]).multiply(q0.setFromAxisAngle(j.ax,A[o+1]-(f?j.r[1]:0)));P[2].copy(j.s[1]).applyQuaternion(Q[1]).add(P[1]);
 Q[2].copy(Q[1]).multiply(q0.setFromAxisAngle(j.ax,A[o+2]-(f?j.r[2]:0)));P[3].copy(j.s[2]).applyQuaternion(Q[2]).add(P[2])}
const _fP=[V(),V(),V(),V()],_fQ=[0,1,2].map(()=>new THREE.Quaternion()),_fm=new THREE.Matrix4(),_one=V(1,1,1);
function handBones(i,M,bn){const h=HANDS[i];handRig(i);for(let f=0;f<5;f++){fingerFK(h,h.cur,f,_fP,_fQ);for(let q=0;q<3;q++){const j=h.J[f].p[q];_hw.copy(j).applyQuaternion(_fQ[q]).negate().add(_fP[q]);bn[96+i*15+f*3+q].matrixWorld.compose(_hw,_fQ[q],_one).premultiply(M)}}}
// ---- the surface of a hold in the frame of its wall: x right, y up, z out
const HSURF=new WeakMap();
function holdSurf(h){let s=HSURF.get(h);if(s)return s;const m=h.mesh,g=m.geometry.attributes,pn=h.pan,r=pn.r||V(1,0,0);m.updateMatrixWorld(true);const n=g.position.count,seen=new Set(),o=[],nm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),st=.0058*Math.max(1,h.w/.09);
 const push=(v,c)=>{const x=v.x,y=v.y,z=v.z,k=Math.round(x/st)+','+Math.round(y/st)+','+Math.round(z/st);if(seen.has(k))return;seen.add(k);o.push(x,y,z,c.x,c.y,c.z)};const W=v=>{_hv.copy(v);return V(_hv.dot(r),_hv.dot(pn.u),_hv.dot(pn.n))},A=[];
 for(let i=0;i<n;i++){const v=W(V().fromBufferAttribute(g.position,i).applyMatrix4(m.matrixWorld).sub(h.pos)),c=W(V().fromBufferAttribute(g.normal,i).applyMatrix3(nm).normalize());A.push([v,c]);push(v,c)}
 if(n<200){const ix=m.geometry.index;for(let t=0;t<(ix?ix.count:n);t+=3){const a=A[ix?ix.getX(t):t],b=A[ix?ix.getX(t+1):t+1],c=A[ix?ix.getX(t+2):t+2],N=Math.ceil(a[0].distanceTo(b[0])/.012);for(let p=0;p<=N;p++)for(let q=0;q<=N-p;q++){const u=p/N,w=q/N;push(a[0].clone().multiplyScalar(1-u-w).addScaledVector(b[0],u).addScaledVector(c[0],w),a[1])}}}
 s=new Float32Array(o);HSURF.set(h,s);return s}
// signed distance to the hold (negative inside) and to the wall plane
function surfD(S,p,wall){let b=1e9,k=-1;for(let i=0;i<S.length;i+=6){const x=p.x-S[i],y=p.y-S[i+1],z=p.z-S[i+2],d=x*x+y*y+z*z;if(d<b){b=d;k=i}}let d=Math.sqrt(b);if(k>=0){const s=(p.x-S[k])*S[k+3]+(p.y-S[k+1])*S[k+4]+(p.z-S[k+2])*S[k+5];if(s<0&&d<.06)d=-d}return wall?Math.min(d,p.z):d}
const GKIND={jug:'hook',horn:'hook',edge:'hook',crimp:'hook',rail:'hook',pocket:'hook',mono:'hook',sidepull:'side',undercling:'under',sloper:'palm',ball:'palm',volume:'palm',pinch:'pinch',tufa:'pinch',foot:'hook'};
// one grip = wrist position, hand orientation and 21 finger angles, all found once per hold and hand
function gripOf(i,h,mx){const h0=HANDS[i];handRig(i);const c0=h.gr||(h.gr={}),key=i+'_'+Math.round(mx*100)+BODY.st.key;if(c0[key])return c0[key];
 let S=holdSurf(h);const sd=L[i].side,k=B.k,J=h0.J,pad=.0062*k,kind=GKIND[h.type]||'hook',w=h.w,hh=h.h,d=h.d,rock=h.pan.id>=8;let A=HREL.slice(),X=V(),Yd=V(),Z=V(),mc=V(),T=null,use=[1,2,3,4];
 const R_=()=>{Z.addScaledVector(Yd,-Z.dot(Yd)).normalize();X.crossVectors(Yd,Z)};
 // a reachable spot to hook: the surface facing 'up' for this grip, inside the depth window, at lateral offset q
 const spot=(up,q,z0,z1,ymax)=>{const lat=V().crossVectors(up,V(0,0,1));let b=null,bs=1e9;for(let e=0;e<S.length;e+=6){const a=S[e]*lat.x+S[e+1]*lat.y,y=S[e]*up.x+S[e+1]*up.y,z=S[e+2],n=S[e+3]*up.x+S[e+4]*up.y;if(n<.35||z<z0||z>z1||y>ymax)continue;const s=Math.abs(a-q)*3+Math.abs(z-(z0*.45+z1*.55))*.6-n*.004-(y+hh)*.05;if(s<bs){bs=s;b=[a,y,z]}}return b&&{p:V(lat.x*b[0]+up.x*b[1],lat.y*b[0]+up.y*b[1],b[2]),lat}};
 let anchor=null;
 if(kind==='hook'||kind==='side'||kind==='under'){
  const up=kind==='side'?V(sd*.80,.60,0).normalize():kind==='under'?V(0,-1,0):V(0,1,0),jug=h.type==='jug',hrn=h.type==='horn',und=kind==='under',cav=h.type==='pocket'||h.type==='mono';
  const z0=jug||und?d*.10:cav?d*.05:Math.min(.006,d*.2),z1=jug||und?d*.62:cav?d*.45:hrn?d*.50:Math.max(.012,d*.62),ym=jug||und?hh*.40:cav?hh*.45:9;
  if(hrn)mx+=sd*.044*k;const s0=spot(up,mx,z0,z1,ym)||{p:V(mx,hh*.6,d*.5),lat:V().crossVectors(up,V(0,0,1))},t0=s0.p.clone().addScaledVector(up,pad);
  // outer lip in front of that spot
  let lz=t0.z,ly=t0.dot(up);for(let e=0;e<S.length;e+=6){const a=S[e]*s0.lat.x+S[e+1]*s0.lat.y,y=S[e]*up.x+S[e+1]*up.y;if(Math.abs(a-t0.dot(s0.lat))<(hrn?.016:.03)&&y>ly-.02&&y<ly+hh*.5&&S[e+4]*up.y+S[e+3]*up.x>-.2){lz=Math.max(lz,S[e+2])}}
  const reach=(J[2].L[0]+J[2].L[1]+J[2].L[2]),deep=lz-t0.z;
  if(und){Yd.set(0,.22,-1).normalize();Z.set(0,-1,-.22);R_();anchor=V(t0.x,t0.y-.020*k,Math.max(lz+.012*k,t0.z+reach*.60))}
  else{const lean=h.type==='crimp'||h.type==='edge'?.10:jug||h.type==='horn'?.34:.22;Yd.copy(up).addScaledVector(V(0,0,1),-lean).normalize();Z.set(0,0,1);R_();
   const out=Math.max(deep+.013*k,h.type==='crimp'?.047*k:h.type==='edge'?.052*k:.050*k),dn=h.type==='crimp'?.020*k:h.type==='edge'?.030*k:Math.max(.004,.030*k-deep*.6);
   anchor=t0.clone().addScaledVector(up,-dn).add(V(0,0,out))}
  T=f=>{const q=(J[f].p[0].x-h0.mc.x);return q};
  if(h.type==='mono')use=[2];else if(h.type==='pocket')use=[2,3];
  mc.copy(h0.mc);if(use.length<4){mc.x=use.reduce((a,f)=>a+J[f].p[0].x,0)/use.length}
  var TG_=f=>{const lx=(J[f].p[0].x-mc.x)*Math.sign(X.dot(s0.lat)||1)*.92,q=t0.dot(s0.lat)+lx,s=spot(up,use.length<4?t0.dot(s0.lat)+lx*.6:q,z0,z1,ym);return s?s.p.addScaledVector(up,pad):t0.clone().addScaledVector(s0.lat,lx)}}
 else if(kind==='palm'){const dir=V(mx*2,h.type==='volume'?.62:.56,.80).normalize();let b=null,bs=-9;for(let e=0;e<S.length;e+=6){const s=S[e]*dir.x+S[e+1]*dir.y+S[e+2]*dir.z-Math.abs(S[e]-mx)*.35;if(s>bs){bs=s;b=e}}if(h.type==='volume'){let q=1e9;for(let e=0;e<S.length;e+=6){const z=Math.hypot(S[e]-mx,S[e+1]-hh*.52,S[e+2]-d*.55)-(S[e+4]>.2?.05:0);if(z<q){q=z;b=e}}}
  const n=V();let c=0;for(let e=0;e<S.length;e+=6)if(Math.hypot(S[e]-S[b],S[e+1]-S[b+1],S[e+2]-S[b+2])<.035){n.x+=S[e+3];n.y+=S[e+4];n.z+=S[e+5]}n.normalize();n.x*=.6;if(h.type!=='volume')n.lerp(dir,.35);n.normalize();
  Z.copy(n);Yd.set(-sd*.10,.86,-.50);Yd.addScaledVector(Z,-Yd.dot(Z)).normalize();R_();mc.copy(h0.mc);anchor=V(S[b],S[b+1],S[b+2]).addScaledVector(Z,.0135*k).addScaledVector(Yd,.012*k)}
 else{ // pinch: fingers on the outer side, thumb on the inner side
  let xo=0,zo=0,top=-9;const y0=Math.min(hh*.25,.02);for(let e=0;e<S.length;e+=6)if(Math.abs(S[e+1]-y0)<.02){const q=S[e]*sd;if(q>xo)xo=q;zo=Math.max(zo,S[e+2])}
  Z.set(sd*.86,.10,.50).normalize();Yd.set(-sd*.10,.70,-.72);R_();mc.copy(h0.mc);anchor=V(sd*(xo+.012*k),y0-.004,Math.max(zo*.62,.036*k)+.012*k)}
 const Q=new THREE.Quaternion().setFromRotationMatrix(_fm.makeBasis(X,Yd,Z)),W=anchor.clone().sub(mc.clone().applyQuaternion(Q));
 {const o=[];for(let e=0;e<S.length;e+=6)if(Math.hypot(S[e]-anchor.x,S[e+1]-anchor.y,S[e+2]-anchor.z)<.125*k)for(let q=0;q<6;q++)o.push(S[e+q]);if(o.length>60)S=new Float32Array(o)}
 const P=[V(),V(),V(),V()],QQ=[0,1,2].map(()=>new THREE.Quaternion()),pt=V(),wl=(v)=>v.applyQuaternion(Q).add(W);
 // palm and knuckles must stay outside: slide the hand off the surface if they are not
 for(let t=0;t<8;t++){let m=9;for(const f of[1,2,3,4])for(const u of[0,.5,.9]){pt.copy(J[f].p[0]).multiplyScalar(1-u*.75);pt.z-=.009*k;wl(pt);m=Math.min(m,surfD(S,pt,1)-.003)}if(m>=0)break;const o=kind==='palm'?Z:kind==='under'?V(0,-1,.4).normalize():kind==='pinch'?V(sd*.8,0,.6):V(0,0,1);W.addScaledVector(o,Math.min(.008,-m+.001))}
 const cost=(f,a,b,c,sp,tg)=>{const o=(f-1)*4;A[o]=a;A[o+1]=b;A[o+2]=c;A[o+3]=sp;fingerFK(h0,A,f,P,QQ);for(const v of P)wl(v);let e=0;
  if(tg){e+=P[3].distanceToSquared(tg)*9e3}else{const s=surfD(S,P[3],1)-pad;e+=(s>0?s*s*5e3:s*s*3e4);const s2=surfD(S,P[2],1)-pad*1.25;e+=(s2>0?s2*s2*2.2e3:s2*s2*3e4)}
  for(let q=0;q<3;q++)for(const u of q?[.5]:[.55]){pt.copy(P[q]).lerp(P[q+1],u);const s=surfD(S,pt,1)-pad*1.15;if(s<0)e+=s*s*4e4}for(const q of[1,2]){const s=surfD(S,P[q],1)-pad*1.2;if(s<0)e+=s*s*4e4}
  return e};
 for(const f of[1,2,3,4]){const o=(f-1)*4,sp0=[.05,.0,-.04,-.09][f-1]*(kind==='palm'?1.7:.6);if(!use.includes(f)){const c=[[.25,1.60,.9],[.35,1.70,.9],[.45,1.70,.9],[.5,1.65,.85]][f-1];A[o]=c[0];A[o+1]=c[1];A[o+2]=c[2];A[o+3]=0;continue}
  const tg=T?TG_(f):null;let b=[1e9],s=[.9,.9,.55];const scan=(a0,a1,b0,b1,n)=>{for(let x=0;x<=n;x++)for(let y=0;y<=n;y++){const a=a0+(a1-a0)*x/n,q=b0+(b1-b0)*y/n;for(const m of tg?[.30,.62]:[.55]){const c=q*m,e=cost(f,a,q,c,sp0,tg)+.010*(a-.5)*(a-.5)+.006*(q-.7)*(q-.7);if(e<b[0])b=[e,a,q,c,m]}}};
  scan(-.35,1.5,.05,1.9,8);{const[,a,q]=b;scan(Math.max(-.45,a-.2),Math.min(1.6,a+.2),Math.max(.03,q-.2),Math.min(1.95,q+.2),6)}
  A[o]=b[1];A[o+1]=b[2];A[o+2]=b[3];A[o+3]=sp0}
 // thumb: pinches from the other side, otherwise rests against the hold or locks beside the index finger
 {let b=[1e9];const tgt=kind==='pinch'?(()=>{let xi=0;for(let e=0;e<S.length;e+=6)if(Math.abs(S[e+1]-.005)<.025&&S[e+2]>d*.2)xi=Math.min(xi,S[e]*sd);return V(sd*(xi-pad),.012,Math.max(d*.42,.020))})():null;
  if(h.type==='crimp'){fingerFK(h0,A,1,P,QQ);pt.copy(P[2]).add(V(h0.ts*.004*k,.0,.012*k));b[9]=pt.clone()}
  for(const op of[-.15,.15,.45,.75,1.05,1.35])for(const a of[-.35,-.1,.15,.4,.65,.9])for(const q of[.05,.35,.7])for(const lf of[-.75,-.45,-.15,.15,.45]){A[16]=a;A[17]=q;A[18]=q*.8;A[19]=op;A[20]=lf;fingerFK(h0,A,0,P,QQ);const loc=P[3].clone();for(const v of P)wl(v);let e=.03*(op-.4)*(op-.4)+.03*(a-.05)*(a-.05)+.02*(q-.3)*(q-.3)+.02*(lf+.2)*(lf+.2);if(e>=b[0])continue;
   for(const u of[[1,2,.0],[1,2,.5],[2,3,0],[2,3,.5],[2,3,1]]){pt.copy(P[u[0]]).lerp(P[u[1]],u[2]);const s=surfD(S,pt,1)-pad*1.2;if(s<0){e+=s*s*4e4;if(e>b[0])break}}
   if(e>=b[0])continue;if(tgt)e+=P[3].distanceToSquared(tgt)*6e3;else if(b[9])e+=loc.distanceToSquared(b[9])*4e3;else{const s=surfD(S,P[3],1)-pad;e+=Math.max(0,s)*Math.max(0,s)*(kind==='palm'?900:500)}
   if(e<b[0]){const z=b[9];b=[e,a,q,q*.8,op,lf];b[9]=z}}
  for(let q=0;q<5;q++)A[16+q]=b[q+1]}
 const pn=h.pan,r=pn.r||V(1,0,0),wm=new THREE.Quaternion().setFromRotationMatrix(_fm.makeBasis(r,pn.u,pn.n)),g={A,q:wm.clone().multiply(Q),o:W.clone().applyQuaternion(wm),p:V()};g.p.copy(h.pos).add(g.o);return c0[key]=g}
// lateral place of the hand when the other one shares the hold
function gripMx(i,h){const l=L[i],m=L[i^1],on=m.hold===h&&!m.mv||h===ROUTES[route]?.top&&l.hold===h&&m.mv&&m.mv.h===h;return on?l.side*(h.type==='rail'?.10:Math.max(.048,Math.min(h.w*.62,.075))):0}
// where the drawn wrist goes for a hand on (or arriving at) a hold
const HMOV=[{},{}];
function gripNow(i){const l=L[i],h=l.hold||(l.mv&&l.mv.h);if(!BODY||!l.hand||!h||!h.mesh)return null;return gripOf(i,h,gripMx(i,h))}
// grips are worked out ahead of time, one hold every few frames, so that grabbing never stutters
const GQ={k:null,l:[],n:0};
function gripAhead(){if(!BODY||RP.on||state!=='play')return;const key=holds.length?holds[0].mesh.uuid+BODY.st.key:'';if(GQ.k!==key){GQ.k=key;GQ.l=[];const R=ROUTES[route],seen=L.map(l=>l.hold);for(const h of holds){if(h.type==='foot'||seen.includes(h)||h.route!==undefined&&route<2&&h.route!==route)continue;GQ.l.push([0,h],[1,h])}if(GQ.l.length>90)GQ.l.length=90}
 if(!GQ.l.length||++GQ.n%5||L.some(l=>l.mv))return;const y=P.y;let b=0;for(let i=1;i<GQ.l.length;i++)if(Math.abs(GQ.l[i][1].pos.y-y-.5)<Math.abs(GQ.l[b][1].pos.y-y-.5))b=i;const[i,h]=GQ.l.splice(b,1)[0];if(h.mesh&&holds.includes(h))gripOf(i,h,0)}

const _bq=[0,1,2,3,4,5,6,7].map(()=>new THREE.Quaternion()),_bm=new THREE.Matrix4();
function bodyPose(Pv,R,fw){if(!BODY)return;const S=BODY.S,T=BODY.st,bn=BODY.bones,SS=THREE.MathUtils.smoothstep;
 const qt=_bq[0].setFromRotationMatrix(basis(R.r,R.tu,fw)),ft=1-Math.min(L[0].st,L[1].st)/100;WB.bp=(WB.bp||0)+.0165*(1.5+3.4*ft);const br=1+(.008+.014*ft)*Math.sin(WB.bp);
 // pelvis hangs a little toward gravity / the feet for a natural spine curve
 const pu=R.tu.clone().multiplyScalar(1.7).add(F.u);{const kn=L[2].mid.clone().add(L[3].mid).multiplyScalar(.5).sub(Pv);pu.addScaledVector(kn.normalize(),-.35).normalize()}
 const fq=R.fh||fw,pr=V().crossVectors(pu,fq).normalize(),pf=V().crossVectors(pr,pu),qp=_bq[1].setFromRotationMatrix(basis(pr,pu,pf));
 bag.position.copy(Pv).addScaledVector(pu,T.yb-.052*B.k).addScaledVector(pf,T.bagR+.046*B.k);bag.quaternion.copy(qp);
 const ys=B.sh/T.T;bn[0].matrixWorld.compose(Pv,qp,V(1,1,1));bn[1].matrixWorld.compose(Pv,qt,V(1,ys,br));bn[2].matrixWorld.compose(head.position,head.quaternion,head.scale);
 {const q=_bq[6].copy(qp).slerp(qt,.5),a=T.sp.clone().applyMatrix4(bn[0].matrixWorld).add(T.sp.clone().applyMatrix4(bn[1].matrixWorld)).multiplyScalar(.5);bn[29].matrixWorld.compose(a,q,V(1,(1+ys)/2,1));
  _bm.multiplyMatrices(bn[2].matrixWorld,BODY.inv[2]);const q2=_bq[6].copy(qt).slerp(head.quaternion,.5),b=T.np.clone().applyMatrix4(_bm).add(T.np.clone().applyMatrix4(bn[1].matrixWorld)).multiplyScalar(.5);bn[30].matrixWorld.compose(b,q2,V(1,1,1))}
 const qs=_bq[2],qq=_bq[3],qr=_bq[4],one=V(1,1,1);
 L.forEach((l,i)=>{const m=S.lim[i],o=3+i*3,root=m.a.clone().applyMatrix4(bn[l.hand?1:0].matrixWorld).lerp(l.root,l.hand?CH.g==='f'?.15:.45:.15);
  if(l.hand){const e=SS(V().subVectors(l.mid,root).normalize().dot(R.tu),-.1,.95);root.addScaledVector(R.tu,.030*B.k*e).addScaledVector(R.r,-.010*B.k*e*l.side)}
  const du=l.mid.clone().sub(root),dl=l.end.clone().sub(l.mid),la=du.length()||1e-4,lb=dl.length()||1e-4;du.divideScalar(la);dl.divideScalar(lb);
  const qb=l.hand?qt:qp;qs.setFromUnitVectors(m.du.clone().applyQuaternion(qb),du).multiply(qb);
  let off=l.mid.clone().sub(root.clone().add(l.end).multiplyScalar(.5));off.addScaledVector(du,-off.dot(du));const om=off.length();let tw=0;
  if(om>1e-4){off.divideScalar(om);const b0=m.off.clone().applyQuaternion(qs);b0.addScaledVector(du,-b0.dot(du)).normalize();tw=Math.atan2(V().crossVectors(b0,off).dot(du),b0.dot(off))*SS(om,.01,.05)}
  const w=l.hand?1.03:1,sw=V(w,1,w),qU=qs.clone().premultiply(qr.setFromAxisAngle(du,tw));
  qq.setFromAxisAngle(du,tw*.30).multiply(qs).multiply(m.qu);bn[23+i].matrixWorld.compose(root,qq,V(w,la/m.la,w));
  qq.setFromAxisAngle(du,tw*.85).multiply(qs).multiply(m.qu);bn[o].matrixWorld.compose(root,qq,V(w,la/m.la,w));
  bn[19+i].matrixWorld.compose(root,qb.clone().slerp(qq.setFromAxisAngle(du,tw*.30).multiply(qs),.5),one);
  qs.premultiply(qr.setFromAxisAngle(du,tw));const pd=m.dl.clone().applyQuaternion(qs);qs.premultiply(qr.setFromUnitVectors(pd,dl));bn[15+i].matrixWorld.compose(l.mid,qU.slerp(qs,.5),V(w,w,w));
  if(l.hand){const e=ends[i],z0=m.hz.clone().applyQuaternion(qs),z1=V(0,0,1).applyQuaternion(e.quaternion);z1.addScaledVector(dl,-z1.dot(dl));let a=0;if(z1.lengthSq()>1e-4){z1.normalize();a=THREE.MathUtils.clamp(Math.atan2(V().crossVectors(z0,z1).dot(dl),z0.dot(z1)),-2.6,2.6)}
   qq.setFromAxisAngle(dl,a*.78).multiply(qs).multiply(m.ql);bn[27+i].matrixWorld.compose(l.mid,qq,V(w,lb/m.lb,w));qs.premultiply(qr.setFromAxisAngle(dl,a*.34));
   bn[o+2].matrixWorld.compose(e.position,e.quaternion,one);handBones(i,bn[o+2].matrixWorld,bn)}else bn[o+2].matrixWorld.identity();
  bn[o+1].matrixWorld.compose(l.mid,qs.multiply(m.ql),V(w,lb/m.lb,w))});
 hairSim(bn);
 }
// ---------- hair physics: guide chains under real gravity, sliding on the skull, neck, back, chest and arms ----------
function hairSim(bn){const T=BODY.st,H=T.CHN;bn[31].matrixWorld.copy(bn[2].matrixWorld);if(!H){for(let i=32;i<96;i++)bn[i].matrixWorld.copy(bn[2].matrixWorld);return}
 const k=H.k,m=H.m,hM=new THREE.Matrix4().multiplyMatrices(bn[2].matrixWorld,BODY.inv[2]),hI=hM.clone().invert(),cM=bn[1].matrixWorld,cI=cM.clone().invert(),now=window.__now||performance.now(),hq=head.quaternion,cq=new THREE.Quaternion().setFromRotationMatrix(cM);
 const tg=H.rest.map(c=>c.map(p=>p.clone().applyMatrix4(hM)));let jump=!H.x;if(H.x)jump=H.x[0][0].distanceTo(tg[0][0])>.30;
 const len=H.len||(H.len=H.rest.map(c=>c.map((p,j)=>j?p.distanceTo(c[j-1]):0)));
 H.cl||(H.cl=H.rest.map(c=>c.map(p=>{const[R0,r]=H.rad(p);return Math.max(.003*k,Math.min(.014*k,r-R0-.002*k))})));const nk=[T.np.clone().add(V(0,-.05*k,.004*k)).applyMatrix4(cM),T.np.clone().add(V(0,.05*k,0)).applyMatrix4(hM)],arms=[0,1].map(i=>[L[i].root,L[i].mid]);
 const cap=(p,a,b,r)=>{const d=b.clone().sub(a),t=THREE.MathUtils.clamp(p.clone().sub(a).dot(d)/(d.lengthSq()||1),0,1),q=p.clone().sub(a.clone().addScaledVector(d,t)),l=q.length();if(l<r&&l>1e-5)p.addScaledVector(q,(r-l)/l)};
 const hit=(p,g,j)=>{const h=p.clone().applyMatrix4(hI);if(h.y>H.jaw-.02*k){const[R0,r]=H.rad(h),w=R0+H.cl[g][j];if(r<w){h.sub(H.C).multiplyScalar(w/r).add(H.C);p.copy(h.applyMatrix4(hM))}}
  cap(p,nk[0],nk[1],(H.kind==='tail'||H.kind==='braid'?.060:.050)*k);
  const q=p.clone().applyMatrix4(cI),v=H.solid(q.x,q.y);if(v){const o=(H.kind==='tail'?.020:H.kind==='braid'?.018:H.kind==='long'?.031:.024)*k,zf=v[0]-o,zb=v[1]+o;if(q.z>zf&&q.z<zb){const db=zb-q.z,df=q.z-zf,fr=false,ky=g*8+j,S_=H.sd||(H.sd={}),bk=H.kind==='tail'||H.kind==='braid'||H.kind==='long'||(S_[ky]&&(S_[ky]>0?db<df*8:df<db*8)?S_[ky]>0:(S_[ky]=(fr?db*3<df:db<df*2.4)?1:-1)>0),st=.012*k;q.z+=bk?Math.min(db,st):-Math.min(df,st);if(j<3&&q.y>T.T-.03*k)q.y+=.002*k;p.copy(q.applyMatrix4(cM))}}
  if(j>1)for(const a of arms)cap(p,a[0],a[1],.052*k)};
 if(jump){H.x=tg.map(c=>c.map(p=>p.clone()));H.v=H.x.map(c=>c.map(()=>V()));H.t=now-16;H.warm=1}
 const dt=Math.min(.05,Math.max(.001,(now-H.t)/1000));H.t=now;const n=H.warm?70:Math.max(1,Math.ceil(dt/.0125)),h=H.warm?.014:dt/n;const p0=H.x.map(c=>c[0].clone());if(!H.warm){const e=V();tg.forEach((c,g)=>e.add(c[0]).sub(H.x[g][0]));e.multiplyScalar(.68/H.n);H.x.forEach(c=>c.forEach((p,j)=>j&&p.add(e)));if(H.r)H.r.forEach(c=>c.forEach((p,j)=>j&&p.add(e)))}
 const vr=.12+.45*tg[0][0].distanceTo(p0[0])/dt;for(let s=0;s<n;s++){const f=(s+1)/n,O=H.x.map(c=>c.map(p=>p.clone())),K=H.x.map(c=>c.map(()=>0));
  H.x.forEach((c,g)=>{const v=H.v[g];c[0].copy(p0[g]).lerp(tg[g][0],f);for(let j=1;j<=m;j++){v[j].y-=9.8*h;if(HWIND)v[j].addScaledVector(HWIND,h*(.4+j/m)*2.2);v[j].multiplyScalar(Math.exp(-(H.warm?6:H.kind==='long'?5.2:3.4)*h));c[j].addScaledVector(v[j],h);const a=H.st[j-1];if(a)c[j].lerp(tg[g][j],1-Math.pow(1-a,h*60))}});
  for(let r=0;r<4;r++){
   // neighbours stay together like one head of hair
   if(H.n>2&&r<2)for(let j=1;j<=m;j++)for(let g=0;g<H.n;g++){const b=H.wrap?(g+1)%H.n:g+1;if(b>=H.n)continue;const A=H.x[g][j],Bp=H.x[b][j],d=Bp.clone().sub(A),l=d.length()||1,r0=H.rest[g][j].distanceTo(H.rest[b][j]),e=(l-r0)/l*.18;A.addScaledVector(d,e);Bp.addScaledVector(d,-e)}
   H.x.forEach((c,g)=>{for(let j=1;j<=m;j++){const d=c[j].clone().sub(c[j-1]),l=d.length()||1;c[j].copy(c[j-1]).addScaledVector(d,len[g][j]/l);const q=c[j].clone();hit(c[j],g,j);K[g][j]+=q.distanceTo(c[j])}})}
  // resting contact: friction and no bounce
  H.x.forEach((c,g)=>{for(let j=1;j<=m;j++){const v=H.v[g][j],e=c[j].clone().sub(O[g][j]);const s0=v.length();v.copy(e).multiplyScalar(1/h);if(K[g][j]>1e-5)v.multiplyScalar(.40);v.clampLength(0,H.warm?5:Math.min(4,(K[g][j]>1e-5?s0*.8:s0*1.02)+vr));if(!H.warm&&e.length()<.0009*k&&K[g][j]>1e-5){c[j].copy(O[g][j]);v.set(0,0,0)}}})}
 // what is drawn follows the solver softly: tiny contact chatter is filtered, real swings pass
 if(!H.r||H.warm)H.r=H.x.map(c=>c.map(p=>p.clone()));else H.r.forEach((c,g)=>c.forEach((p,j)=>{if(!j){p.copy(H.x[g][0]);return}const d=p.distanceTo(H.x[g][j]);p.lerp(H.x[g][j],1-Math.pow(1-THREE.MathUtils.clamp((d/(.034*k))**2,.03,.97),dt*60))}));
 H.warm=0;const X2=H.r.map(c=>c.map((p,j)=>j&&j<m?p.clone().multiplyScalar(.5).addScaledVector(c[j-1],.25).addScaledVector(c[j+1],.25):p));const qh=new THREE.Quaternion(),qr=new THREE.Quaternion(),a=V(),b=V(),one=V(1,1,1);X2.forEach((c,g)=>{for(let j=0;j<m;j++){qh.copy(hq).slerp(cq,Math.min(.85,(j+.5)/m*1.2));a.copy(H.rest[g][j+1]).sub(H.rest[g][j]).normalize().applyQuaternion(qh);b.copy(c[j+1]).sub(c[j]).normalize();bn[32+g*m+j].matrixWorld.compose(c[j],qr.setFromUnitVectors(a,b).multiply(qh),one)}})}
// the gym light is warm: materials are pre-corrected so what you pick is what you see (measured on screen)
var SKM={0xf6d7bb:0xf6e8d6,0xe3b48f:0xf5cfab,0xd9a57e:0xe9bd96,0xb07a52:0xb88b62,0x7a4e30:0x785c40,0x56351f:0x503e2b},SKV={0xf6d7bb:0xe2c9b0,0xe3b48f:0xd4b08a,0xd9a57e:0xcca278,0xb07a52:0xb47e52,0x7a4e30:0x835435,0x56351f:0x5c3822};
function skinC(o,h){return o.setHex(SKM[h]||h)}
function litC(o,h){o.setHex(h);const l=o.r*.3+o.g*.59+o.b*.11,q=x=>Math.min(1,Math.max(0,x)),f=x=>l+(x-l)*1.10;o.setRGB(q(f(o.r)*.96),q(f(o.g)*.95),q(f(o.b)*1.24));return o}
// support gear shows on the career climber; bought gear can be taken off
function gearKey(){if(typeof SH==='undefined'||FREE())return'';try{return[['wr','w'],['sl','s'],['bt','b'],['kn','k']].map(([a,b])=>gearOn(a)?b:'').join('')}catch(e){return''}}
function bodySync(hide){if(!BODY)return;BODY.build(lookBody(),B.k);const f=CH.g==='f',hs=CH.hs|0;BODY.S.ms.forEach(o=>o.visible=!hide);tail.visible=false;bag.visible=!hide;if(!BODY.st.hair)BODY.oHair.visible=false;
 const W=BODY.wear,tp=CH.tp|0,bt=CH.bt|0;skinC(BODY.mS.color,CH.skin);skinC(BODY.mHd.color,CH.skin);litC(BODY.mT.color,CH.shirt);litC(BODY.mP.color,CH.pant);const hc_=ACC?dyeOf():CH.hairc;BODY.mH.color.setHex(hc_);BODY.mBrow.color.setHex(CH.hx===8?CH.hairc:hc_).multiplyScalar(.55);FBR&&FBR.forEach(o=>{o.material.opacity=f?.66:.92});BODY.hairU.value.setHex(hc_);if(ACC){accSync(!hide);FACE.lens(CH.ei|0)}BODY.scalpU.value=hs===1?.90:.985;litC(BODY.mSh.color,CH.shoe);{const q=[null,[0xb8ff2a,.45,0,0x4a7a00,.55],[0xd9dee6,.16,.95,0,0],[0x2a1512,.6,0,0xff4a08,1.1],[0xffc23a,.24,.9,0x2a1800,.5],[0x35d6b8,.25,.55,0x3a2bff,.7]][CH.sho|0]||null,m=BODY.mSh;if(q)m.color.setHex(q[0]);m.roughness=q?q[1]:.5;m.metalness=q?q[2]:0;m.emissive.setHex(q?q[3]:0);m.emissiveIntensity=q?q[4]:1}litC(BODY.mBg.color,CH.bagc);
 W.tp.value=CH.cos===28?0:CH.cos>=18?3:tp;W.bt.value=CH.cos===28?0:CH.cos>=18?3:bt;W.vn.value=CH.cos===19?3.62:9;W.fo.value=CH.cos>=18?({23:0,24:.1,21:.6,22:.5}[CH.cos]??1):.8;BODY.oBt.visible=!hide&&!BODY.st.belted;BODY.oK.visible=!hide&&!!BODY.oK.userData.on;{const q={18:[0x0c0c10,.18],20:[0x17181d,.8],27:[0x101012,.35],23:[0x9aa2ae,.3],22:[0xd8dce0,.5],24:[0x2a3140,.35],21:[0x101014,.6],25:[0x2c5e18,.9],26:[0x1b1712,.9],33:[0x0b0a12,.4],29:[0x8e0c18,.5]}[CH.cos];if(q&&!(CH.sho|0)){const m=BODY.mSh;m.color.setHex(q[0]);m.roughness=q[1]}}W.cos.value=CH.cos|0;if(GLS)GLS.visible=(CH.gl|0)>0;if(GLS)glsFit();
 const c=BODY.st.cr;HATS.forEach((o,i)=>{o.visible=CH.hat===i+1;litC(o.material.color,CH.hatc);o.scale.setScalar(1);o.position.set(0,0,0);o.rotation.x=0});{const h=BODY.st.hat;const c5=BODY.st.cr,b5=CH.hat===5?.032*B.k/(c5.z1-c5.z0):0;BODY.hatU.value.set(CH.hat&&h?h[0]+.010*B.k+b5*(c5.z0+(c5.z1-c5.z0)*.45+BODY.st.H0.z)*1:9,CH.hat&&h?h[1]-b5:0,0)}
 if(FLA)FLA.visible=f;if(FBR)FBR.forEach((o,i)=>o.visible=i===(CH.br|0));0&&(BUN.visible=hs===6&&!CH.hat,BUN.material.color.setHex(CH.hairc).multiplyScalar(.9),BUN.position.set(0,c.y-.052*B.k,c.z1+.022*B.k),BUN.scale.setScalar(B.k));
 for(const o of[torso,pelvis,neck,hairM,hairF,hairBF,...segs.flat(),...joints.flat()])o.visible=false}
var GLS=null;function glsFit(){const T=BODY.st,a=T.eye[0],b=T.eye[1],k=B.k,w=Math.abs(a.x-b.x);GLS.position.copy(a).add(b).multiplyScalar(.5);GLS.position.x=0;GLS.position.z-=T.er+.0135*k;GLS.position.y+=.001*k;GLS.scale.set(w/.064,k*1.02,k);const m=GLS.userData.m,c=[[0x111114,0x0b0d12],[0x111114,0x0b0d12],[0xc98a1c,0x6b2410],[0xf2f2f2,0x123a7a],[0xc21d22,0x2a0a10],[0xb6ff1f,0x0c2a16],[0x7a3fe0,0x24104a],[0x0c0c0e,0x9a6a12]][CH.gl|0];m[0].color.setHex(c[0]);m[1].color.setHex(c[1]);const W=T.cr.x/w*.064+.003;GLS.userData.t.forEach((o,i)=>{o.position.x=(i?1:-1)*W})}
var HATS=[],FBR=null,FLA=null,BUN=null;const HSC=1;
if(BODY){{const mk=n=>{const o=part(head,BODY.geo(n),BODY.mHat=BODY.mHat||BODY.sculpt(new THREE.MeshStandardMaterial({roughness:.92}),.3));o.visible=false;return o};HATS=[0,1,2,3,4].map(()=>mk('cap'));BODY.mHat.side=THREE.DoubleSide}
 head.children.forEach(o=>{if(!HATS.includes(o)){o.visible=false;o.userData.old=1}});
 FBR=[1,2,4,6,8].map(n=>{const m=BODY.mBrow.clone();m.map=BODY.tex('brow'+n);m.color=BODY.mBrow.color;return BODY.mkF(m,'brow'+n)});BODY.mLash.map=BODY.tex('lash2');FLA=BODY.mkF(BODY.mLash,'lash2');BODY.mkF(BODY.mTe);
 if(0){const g=new THREE.TorusKnotGeometry(.0190,.0150,110,14,2,3);g.scale(1.05,1.0,.95);BUN=new THREE.Mesh(g,new THREE.MeshStandardMaterial({roughness:.55}));BUN.castShadow=true;head.add(BUN)}
 {const g=new THREE.Group(),mf=new THREE.MeshStandardMaterial({roughness:.35}),ml=new THREE.MeshPhysicalMaterial({roughness:.08,metalness:.55,clearcoat:1,envMapIntensity:1.6});GLS=g;g.userData={m:[mf,ml],t:[]};
  const s=new THREE.Shape(),P_=[[-.0285,.0105],[.0,.0125],[.0275,.0115],[.0300,.002],[.0225,-.0165],[.002,-.0195],[-.0205,-.0150],[-.0285,-.002]];s.moveTo(...P_[0]);for(let i=0;i<8;i++){const p=P_[i],q=P_[(i+1)%8];s.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}
  for(const sd of[-1,1]){const bend=(ge,o)=>{const p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*sd+sd*.034;p.setXYZ(i,x,p.getY(i),-(p.getZ(i))+x*x*4.2+o)}ge.computeVertexNormals();return ge};
   const le=new THREE.ExtrudeGeometry(s,{depth:.0014,bevelEnabled:true,bevelSize:.0008,bevelThickness:.0008,bevelSegments:2,curveSegments:8,steps:1});const L_=new THREE.Mesh(bend(le,0),ml);L_.material.side=THREE.DoubleSide;g.add(L_);
   const pts=s.getPoints(8).map(p=>{const x=p.x*sd+sd*.034;return V(x,p.y,x*x*4.2-.0008)});g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),48,.0017,6,true),mf));
   const t=new THREE.Mesh(new THREE.BoxGeometry(.0026,.0060,.108),mf);t.position.set(sd*.074,.0065,.071);g.userData.t.push(t);g.add(t)}
  const br=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.0075,.006,-.0010),V(0,.0085,-.0022),V(.0075,.006,-.0010)]),12,.0018,6),mf);g.add(br);g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.visible=false;head.add(g)}
 for(let i=0;i<4;i++){const e=ends[i];[...e.children].forEach(c=>e.remove(c));if(i>1){const q=new THREE.Group();q.scale.x=L[i].side;e.add(q);part(q,BODY.geo('shoe'),BODY.mSh);part(q,BODY.geo('rub'),BODY.mRb);part(q,BODY.geo('strap'),BODY.mSt)}}
 [...bag.children].forEach(c=>bag.remove(c));part(bag,BODY.geo('bag'),BODY.mBg)}
const reachS=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.07,depthWrite:false}));scene.add(reachS);
const marker=new THREE.Mesh(new THREE.RingGeometry(.07,.09,28),new THREE.MeshBasicMaterial({color:0xffd23f,depthTest:false,transparent:true}));marker.renderOrder=9;scene.add(marker);

// ---------- body solver ----------
function contactPt(li,h,md=L[li].mode){
 if(h.type==='volume'){const l=L[li],p=h.pos.clone().addScaledVector(h.pan.u,h.h*(l.hand?.45:.35)).addScaledVector(h.pan.n,h.d*.62);const m=L[li^1];if(m.hold===h&&!m.mv)p.x+=l.side*.08;return p}
 const l=L[li],pn=h.pan,under=!l.hand&&(md==='thook'||md==='bike'),p=h.pos.clone().addScaledVector(pn.u,h.h*(under?-.9:l.hand?(h.type==='undercling'?-.85:.8):.9)).addScaledVector(pn.n,h.d*.55);
 const mate=L[li^1];if(mate.hold===h&&!mate.mv)p.x+=l.side*(h.type==='rail'?.10:Math.min(h.w*.55,.05));
 return p}
function endTarget(li,h,md=L[li].mode){const l=L[li],c=contactPt(li,h,md),pn=h.pan;
 if(l.hand)return c.addScaledVector(pn.u,-.06).addScaledVector(pn.n,.05);
 if(md==='heel')return c.addScaledVector(pn.u,.07).addScaledVector(pn.n,.05);
 if(md==='thook'){c.x-=l.side*.12;return c.addScaledVector(pn.n,.06).addScaledVector(pn.u,-.02)}
 if(md==='bike')return c.addScaledVector(pn.n,.09).addScaledVector(pn.u,-.04);
 if(md==='drop'){c.x-=l.side*.04;return c.addScaledVector(pn.n,.12).addScaledVector(pn.u,.08)}
 return c.addScaledVector(pn.n,.15).addScaledVector(pn.u,.08)}
const FLIM={heel:.55,thook:.45,drop:.25,bike:.35};
const kneePt=h=>h.pos.clone().addScaledVector(h.pan.u,-h.h*(h.type==='volume'?.6:.9)).addScaledVector(h.pan.n,h.d*.6+.055);
function frameOf(hs,P,cs){
 if(!hs.length){const pn=panelAt(P.x);return{u:pn.u.clone(),n:pn.n.clone()}}
 const u=V(),n=V();for(const h of hs){u.add(h.pan.u);n.add(h.pan.n)}n.normalize();u.addScaledVector(n,-u.dot(n)).normalize();return SOLO?soloFrame({u,n},cs):{u,n}}
function roots(P,F,hm){
 const tu=F.u.clone();
 if(hm){const d=hm.clone().sub(P);d.addScaledVector(F.n,-d.dot(F.n));if(d.lengthSq()>1e-4)tu.addScaledVector(d.normalize(),.6).normalize()}
 const r=V().crossVectors(tu,F.n).normalize(),sc=P.clone().addScaledVector(tu,B.sh);
 return{tu,r,sc,rt:[sc.clone().addScaledVector(r,-B.sw),sc.clone().addScaledVector(r,B.sw),P.clone().addScaledVector(r,-B.hw),P.clone().addScaledVector(r,B.hw)]}}
function means(cs){let hm=null,fm=null,nh=0,nf=0;
 for(const c of cs){if(L[c.li].hand){(hm=hm||V()).add(c.pt);nh++}else{(fm=fm||V()).add(c.pt);nf++}}
 return{hm:hm&&hm.divideScalar(nh),fm:fm&&fm.divideScalar(nf)}}
function project(P,cs,F,hm,fix){
 let err=0;
 for(const c of cs){const R=roots(P,F,hm),l=L[c.li],D=c.pt.clone().sub(R.rt[c.li]),d=D.length()||1e-6,mx=c.knee?l.a:l.max+(c.ext||0),mn=c.knee?l.a*.5:l.min;
  if(d>mx){err=Math.max(err,d-mx);if(fix)P.addScaledVector(D,(d-mx)/d)}
  else if(d<mn){err=Math.max(err,mn-d);if(fix)P.addScaledVector(D,-(mn-d)/d)}
  if(c.knee)continue;
  // posture limits (mantle / extreme high-step not yet supported)
  const v=c.pt.clone().sub(R.rt[c.li]).dot(F.u),lim=l.hand?-.2:FLIM[c.mode]||.15,bad=l.hand?lim-v:v-lim;
  if(bad>0){err=Math.max(err,bad);if(fix)P.addScaledVector(F.u,l.hand?-bad:bad)}}
 const R=roots(P,F,hm);
 const wm=cs.some(c=>c.mode==='drop')?.13:cs.some(c=>c.mode==='heel')?.17:.2;
 for(const[pt,m] of[[P,wm],[R.sc,.17]]){const w=wallDist(pt);if(w.d<m){err=Math.max(err,m-w.d);if(fix)P.addScaledVector(w.n,m-w.d)}
  for(const v of VOLS){const c=v.pos.clone().addScaledVector(v.pan.n,v.d*.3),D=pt.clone().sub(c),dd=D.length(),rr=v.w*1.05+m*.6;if(dd<rr&&dd>1e-6){err=Math.max(err,rr-dd);if(fix)P.addScaledVector(D,(rr-dd)/dd)}}}
 if(P.y<.55){err=Math.max(err,.55-P.y);if(fix)P.y=.55}
 return err}
function solve(cs,P0,it){
 const F=frameOf(cs.map(c=>c.h),P0,cs),{hm,fm}=means(cs),P=P0.clone();let des=P0.clone();
 if(hm&&fm)des=hm.clone().lerp(fm,.6).addScaledVector(F.n,.32);
 else if(hm)des=hm.clone().add(V(0,-1.05*B.k,0)).addScaledVector(F.n,.2);
 else if(fm)des=fm.clone().addScaledVector(F.u,.9).addScaledVector(F.n,.3);
 for(let i=0;i<it;i++){P.lerp(des,.06);P.y-=.004;project(P,cs,F,hm,1);project(P,cs,F,hm,1)}
 return{P,F,hm,err:project(P,cs,F,hm,0)}}
function contacts(excl=-1,extra){
 const cs=[];L.forEach((l,i)=>{if(i===excl)return;const h=l.hold||(extra&&l.mv&&l.mv.h),md=l.hold?l.mode:l.mv?l.mv.mode:'toe';if(h)cs.push({li:i,h,mode:md,pt:endTarget(i,h,md)});if(l.knee&&l.hold)cs.push({li:i,h:l.knee,mode:'knee',knee:1,pt:kneePt(l.knee)})});
 return cs}
function canReach(li,h,md='toe'){
 const l=L[li];if(l.hand)md='toe';
 if(L.some((o,j)=>j!==li&&o.hand!==l.hand&&(o.hold===h||(o.mv&&o.mv.h===h))))return{why:'손과 발은 같은 홀드를 쓸 수 없습니다'};
 if(md==='heel'&&(h.type==='foot'||h.type==='crimp'||h.type==='mono'))return{why:'힐훅을 걸기엔 홀드가 작습니다'};
 if((md==='thook'||md==='bike')&&!['jug','pinch','edge','sloper','volume','rail','ball','horn','undercling','tufa'].includes(h.type))return{why:'토훅을 걸 아랫면이 없습니다'};
 if(md==='bike'&&!(L[li^1].hold===h&&L[li^1].mode==='toe'))return{why:'바이시클은 다른 발이 토로 올라간 홀드에 겁니다'};
 let cs=contacts(li,1);if(!l.hand&&md!=='bike'&&L[li^1].hold===h)cs=cs.filter(c=>c.li!==(li^1));
 cs.push({li,h,mode:md,pt:endTarget(li,h,md)});
 const sol=solve(cs,P,90);if(sol.err>.02)return{why:'닿지 않는 거리입니다'};
 if(!l.hand&&md!=='toe'){const R=roots(sol.P,sol.F,sol.hm),c=contactPt(li,h,md),up=c.clone().sub(R.rt[li]).dot(sol.F.u),dx=Math.abs(c.x-sol.P.x);
  if(md==='heel'&&(up<-.15||dx<.15))return{why:'힐훅은 골반 높이 이상, 몸 옆 홀드에 겁니다'};
  if(md==='thook'&&(dx<.3||up<-.3))return{why:'토훅은 몸 옆으로 먼 홀드에 겁니다'};
  if(md==='drop'&&(dx<.2||up<-.4||up>.15))return{why:'드롭니는 몸 옆, 골반 높이 홀드에 씁니다'}}
 return{ok:1}}
const TOL={jug:.11,edge:.08,pinch:.07,sloper:.055,crimp:.05,foot:.03,volume:.06,sidepull:.08,horn:.08,rail:.12,ball:.07,undercling:.06,tufa:.08,mono:.04};
function runSteps(h){const dir=Math.sign(h.pos.x-P.x)||1;return holds.filter(x=>x.cx==='rs'&&(x.pos.x-P.x)*dir>0&&(h.pos.x-x.pos.x)*dir>-.15).sort((a,b)=>(a.pos.x-b.pos.x)*dir)}
function runWay(st){const n=st.length?st[0].pan.n:F.n;return st.map(x=>x.pos.clone().add(V(0,.86*B.k,0)).addScaledVector(n,.3))}
function planRun(li,h){const l=L[li],tp=endTarget(li,h,'toe');
 if(tp.y<P.y+.35)return{why:'런앤점프는 위쪽 홀드로 뜁니다'};
 const st=runSteps(h),W=runWay(st),last=W.length?W[W.length-1]:P,fy=st.length?st[st.length-1].pos.y:Math.max(L[2].end.y,L[3].end.y);
 if(tp.y>fy+2.2+.3*B.k)return{why:'뛰어도 닿지 않는 높이입니다'};
 const sol=solve([{li,h,mode:'toe',pt:tp}],last,160),D=sol.P.distanceTo(last);
 if(D>2.1*B.pw)return{why:'뛰어도 닿지 않는 거리입니다'};
 return{ok:1,kind:'run',nm:'런앤점프',ps:Math.min(.95,.55+D/(2.1*B.pw)*.38),tol:(TOL[h.type]||.06)*.9,P1:sol.P,steps:st,W}}
function runFoot(i,d){const T=d.T,tt=d.t*T,n=d.steps.length;if(!n||tt>d.Tr+.05)return null;const dt=d.Tr/(n+.5),f0=d.f0[i-2];
 const mine=d.steps.map((h,k)=>({h,k,t:(k+.6)*dt})).filter(o=>o.k%2===(i===d.lead?0:1));
 let prev={p:f0,t:0},next=null;for(const o of mine){const p=endTarget(i,o.h,'toe');if(o.t<=tt)prev={p,t:o.t};else{next={p,t:o.t};break}}
 if(!next)return prev.p.clone();const a=Math.max(0,Math.min(1,(tt-prev.t-dt*.35)/Math.max(.05,next.t-prev.t-dt*.35))),e=a*a*(3-2*a);
 return prev.p.clone().lerp(next.p,e).add(V(0,.16*Math.sin(Math.PI*e),0)).addScaledVector(F.n,.08*Math.sin(Math.PI*e))}
const endG=i=>{const l=L[i];return l.hand&&l.hold?endTarget(i,l.hold):l.end};
function planDyn(li,h){
 const l=L[li];if(!l.hand)return{why:'다이나믹 무브는 손으로 합니다'};
 if(grounded()&&L.every(o=>!o.hand||!o.hold||o.hold.cx==='gs')){if(L.some(o=>!o.hand&&o.hold===h))return{why:'발이 있는 홀드입니다'};return planRun(li,h)}
 if(l.hold===h)return{why:'이미 잡고 있는 홀드입니다'};
 if(L.some(o=>!o.hand&&o.hold===h))return{why:'발이 있는 홀드입니다'};
 const tp=endTarget(li,h,'toe'),others=contacts(li,1);
 if(others.some(c=>L[c.li].hand))for(const ext of[0,.05,.1,.15,.2,.25]){
  const sol=solve([...others,{li,h,mode:'toe',pt:tp,ext}],P,80);
  if(sol.err<.02)return{ok:1,kind:'dp',nm:'데드포인트',ps:.3+ext/.25*.4,tol:(TOL[h.type]||.07)*1.2,P1:sol.P}}
 if(tp.y<endG(li).y-.2)return{why:'아래쪽으로는 다이노할 수 없습니다'};
 const sol=solve([{li,h,mode:'toe',pt:tp}],P,120),D=sol.P.distanceTo(P);
 if(D>1.1*B.pw||tp.distanceTo(endG(li))>1.6*B.pw)return{why:'다이노로도 닿지 않는 거리입니다'};
 return{ok:1,kind:'dyno',nm:'다이노',ps:Math.min(.95,.45+D/(1.1*B.pw)*.5),tol:TOL[h.type]||.07,P1:sol.P}}
function canKnee(li,h){const l=L[li];
 if(!l.hold||!(l.mode==='toe'||l.mode==='drop'))return{why:'먼저 이 발을 홀드에 토로 올리세요'};
 if(!['jug','pinch','sloper','volume','ball','tufa','undercling'].includes(h.type))return{why:'무릎을 걸 만큼 튀어나온 홀드가 아닙니다'};
 const kp=kneePt(h),an=endTarget(li,l.hold),dv=kp.clone().sub(an),dist=dv.length();
 if(dv.dot(h.pan.u)<.18||dist>l.b*1.03||dist<l.b*.55||Math.abs(kp.x-an.x)>.3)return{why:`니바는 발 위쪽 정강이 길이(약 ${Math.round(l.b*100)}cm)에 있는 홀드에 겁니다`};
 const cs=contacts(li,1);cs.push({li,h,mode:'knee',knee:1,pt:kp});if(solve(cs,P,90).err>.03)return{why:'무릎이 닿지 않습니다'};return{ok:1}}
function flagPt(l){const x=P.x+l.fdir*.55,y=Math.max(MAT_TOP+.2,P.y-.5),pn=panelAt(x);
 if(SOLO){const q=V(x,P.y,P.z).addScaledVector(F.u,-.5),w=wallDist(q);return q.addScaledVector(w.n,.04-w.d)}return(pn.id?wallPt(pn,x,y/Math.cos(A30)):V(x,y,0)).addScaledVector(pn.n,.04)}
// knee placement: start from the natural direction, then turn around the hip-foot line only as far as wall and mat require
const _kd=V(),_kc=V(),_k1=V(),_k2=V();
function kneeIK(root,tgt,a,b,pole,mid,end,clr,fy){ik(root,tgt,a,b,pole,mid,end);const d=_kd.copy(end).sub(root),D=d.length();if(D<1e-4)return;d.divideScalar(D);const h=_k1.copy(mid).sub(root).dot(d);_kc.copy(root).addScaledVector(d,h);const r=_k1.copy(mid).sub(_kc).length();if(r<.012)return;_k1.divideScalar(1).copy(mid).sub(_kc).divideScalar(r);_k2.crossVectors(d,_k1);
 const w=wallDist(_kc),con=[[w.n,w.d-clr],[Y,_kc.y-fy]];let th=0;
 for(let it=0;it<3;it++)for(const[n,c]of con){const x=_k1.dot(n)*r,y=_k2.dot(n)*r,A=Math.hypot(x,y);if(A<1e-4)continue;const k=-c/A;if(k<=-1)continue;const ph=Math.atan2(y,x),lim=k>=1?0:Math.acos(k);let q=th-ph;q=Math.atan2(Math.sin(q),Math.cos(q));if(Math.abs(q)>lim)th=ph+Math.sign(q||1)*lim}
 mid.copy(_kc).addScaledVector(_k1,r*Math.cos(th)).addScaledVector(_k2,r*Math.sin(th))}
function ik(root,tgt,a,b,pole,mid,end){
 const D=tgt.clone().sub(root);let d=D.length();const dir=d>1e-6?D.divideScalar(d):pole.clone();
 d=THREE.MathUtils.clamp(d,Math.abs(a-b)+.01,a+b-.001);
 const ca=(a*a+d*d-b*b)/(2*a*d),sa=Math.sqrt(Math.max(0,1-ca*ca));
 const pp=pole.clone().addScaledVector(dir,-pole.dot(dir));if(pp.lengthSq()<1e-6)pp.set(0,0,1);pp.normalize();
 mid.copy(root).addScaledVector(dir,a*ca).addScaledVector(pp,a*sa);end.copy(root).addScaledVector(dir,d)}

// ---------- feel: sound / vibration / chalk / camera shake ----------
const FX=Object.assign({snd:1,vib:1,auto:1,mus:1,aft:1},LS.get('crux.fx.v1')||{});if(FX.v!==2){FX.auto=1;FX.v=2}if(FX.gfx==null)FX.gfx=TOUCH?1:2;FX.left=FX.left?1:0;if(FX.vs==null)FX.vs=FX.snd?.8:0;if(FX.vm==null)FX.vm=FX.mus?.7:0;FX.snd=FX.vs>0?1:0;FX.mus=FX.vm>0?1:0;const GFX=['낮음','보통','높음'];
function applyGfx(){const g=FX.gfx;ren.setPixelRatio(Math.min(devicePixelRatio,[.85,1.5,2][g]));sun.castShadow=g>0;liteSet(g===0);const n=[512,1024,2048][g];if(sun.shadow.mapSize.x!==n){sun.shadow.mapSize.set(n,n);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}resize()}
const REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches;
let AC=null,MB=null;const volSet=()=>{if(!AC)return;MG.gain.setTargetAtTime(.75*FX.vs*FX.vs,AC.currentTime,.03);MB.gain.setTargetAtTime(1.1*FX.vm*FX.vm,AC.currentTime,.05)};
let MG=null,NB=null,shk=0;
function audioInit(){
 if(AC){if(AC.state==='suspended')AC.resume();return}
 try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();MG=AC.createGain();MG.connect(AC.destination);MB=AC.createGain();MB.connect(AC.destination);volSet();
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){AC=null}}
['pointerdown','touchend','keydown'].forEach(ev=>addEventListener(ev,()=>{audioInit();bgm()},{passive:true}));
/* 배경음악: 절차적 앰비언트 (펜타토닉 패드 + 부드러운 플럭) */
let BG=null;
function bgm(){const on=FX.mus;if(!AC)return;if(!on){if(BG){BG.g.gain.setTargetAtTime(0,AC.currentTime,.3);clearInterval(BG.iv);const o=BG;BG=null;setTimeout(()=>{try{o.g.disconnect()}catch(e){}},1500)}return}
 if(BG)return;const g=AC.createGain();g.gain.value=0;g.connect(MB);g.gain.setTargetAtTime(.2,AC.currentTime,1.2);
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;lp.connect(g);
 const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],SC=[69,72,74,76,79,81],mf=n=>440*Math.pow(2,(n-69)/12);
 let step=0,nt=AC.currentTime+.1;
 const play=(t,f,d,v,ty)=>{const o=AC.createOscillator();o.type=ty;o.frequency.value=f;const e=AC.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+Math.min(1.2,d*.3));e.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(e);e.connect(lp);o.start(t);o.stop(t+d+.05)};
 const iv=setInterval(()=>{if(!AC)return;while(nt<AC.currentTime+1.5){const bar=Math.floor(step/8)%4;if(step%8===0)CH[bar].forEach((n,i)=>{play(nt,mf(n-12),6.5,.07,'sine');play(nt,mf(n)*1.002,6.5,.025,'triangle')});
   if(step%2===0&&Math.random()<.7)play(nt,mf(SC[Math.floor(Math.random()*SC.length)]),1.8,.05,'sine');
   step++;nt+=.9}},400);
 BG={g,iv}}
function nz(t,dur,f,q,vol,type='bandpass',f2){const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;
 const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(MG);s.start(t,Math.random());s.stop(t+dur+.03)}
// starting-gate tone: flat level, hard edges, like the timing system at a speed comp
function beep(t,f,dur,vol=.15){const g=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.setValueAtTime(vol,t+dur-.02);g.gain.linearRampToValueAtTime(0,t+dur);
 for(const[m,v,ty]of[[1,.62,'square'],[2,.22,'sine'],[1.003,.3,'sine']]){const o=AC.createOscillator(),q=AC.createGain();o.type=ty;o.frequency.value=f*m;q.gain.value=v;o.connect(q);q.connect(lp);o.start(t);o.stop(t+dur+.02)}lp.connect(g);g.connect(MG)}
var rTm=0;const react=()=>{if(route!==8||!taMode||rTm)return true;const r=(performance.now()-t0)/1000;if(r<.1){fall((LANG!=='ko'?EL('False start! Reaction '):'부정 출발! 반응 ')+r.toFixed(3)+(LANG!=='ko'?EL('s (under 0.100s)'):'초 (0.100초 미만)'));return false}rTm=r;toast((LANG!=='ko'?EL('Reaction '):'반응 속도 ')+r.toFixed(3)+(LANG!=='ko'?EL('s'):'초'),1600);return true};
function tn(t,dur,f,f2,vol,type='sine'){const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(MG);o.start(t);o.stop(t+dur+.03)}
const snd=fn=>(...a)=>{if(!FX.snd||!AC)return;if(AC.state==='suspended'){AC.resume();return}try{fn(AC.currentTime+.005,...a)}catch(e){}};
const rv=()=>.9+Math.random()*.25;
const SFX={
 grab:snd((t,ty)=>{const r=rv(),big=ty==='volume'?.6:ty==='jug'?.8:1;
  nz(t,.1,2300*r,.8,.22,'bandpass',900);tn(t+.01,.07,190*r*big,90,.4);if(ty==='sloper'||ty==='volume')nz(t,.16,1400,.6,.12,'bandpass',500)}),
 foot:snd(t=>{const r=rv();nz(t,.05,1500*r,2.4,.16);tn(t,.05,150*r,70,.26)}),
 whoosh:snd((t,big)=>{nz(t,big?.4:.25,350,1.1,big?.32:.2,'bandpass',big?2600:1800)}),
 land:snd((t,p=1)=>{tn(t,.28,120,38,.75*p);nz(t,.2,420,.7,.42*p,'lowpass',90)}),
 slip:snd(t=>{nz(t,.3,3200,1,.24,'bandpass',420)}),
 fall:snd(t=>{tn(t,.55,480,80,.16,'triangle');nz(t,.4,1800,.8,.1,'bandpass',300)}),
 warn:snd(t=>{tn(t,.08,900,760,.1,'square');tn(t+.13,.08,900,760,.1,'square')}),
 send:snd(t=>{[523,659,784,1047].forEach((f,i)=>tn(t+i*.11,.28,f,f*1.002,.2,'triangle'))})};
function vib(p){if(FX.vib&&navigator.vibrate){try{navigator.vibrate(p)}catch(e){}}}
function shake(a){if(FX.vib&&!REDUCE)shk=Math.max(shk,a)}
// chalk dust particles (pool)
const CHN=160,chPos=new Float32Array(CHN*3),chA=new Float32Array(CHN),chS=new Float32Array(CHN),chVel=new Float32Array(CHN*3),chL=new Float32Array(CHN),chM=new Float32Array(CHN);
const chG=new THREE.BufferGeometry();chG.setAttribute('position',new THREE.BufferAttribute(chPos,3));chG.setAttribute('a',new THREE.BufferAttribute(chA,1));chG.setAttribute('sz',new THREE.BufferAttribute(chS,1));const chC=new Float32Array(CHN*3).fill(.93);chG.setAttribute('co',new THREE.BufferAttribute(chC,3));const CKC=[[.96,.94,.9],[1,.42,.68],[.30,.68,1],[.68,.42,1],[1,.76,.22]],_cc=new THREE.Color();
const chMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{sc:{value:600}},
 vertexShader:'uniform float sc;attribute float a;attribute float sz;attribute vec3 co;varying float va;varying vec3 vc;void main(){va=a;vc=co;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*sc/max(.1,-mv.z);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'varying float va;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5)*2.;float al=smoothstep(1.,.15,d)*va;if(al<.01)discard;gl_FragColor=vec4(vc,al);}'});
const chPts=new THREE.Points(chG,chMat);chPts.frustumCulled=false;chPts.renderOrder=8;scene.add(chPts);let chI=0;
function chalk(p,n,pw,nrm){for(let k=0;k<n;k++){const i=chI=(chI+1)%CHN,o=i*3,sp=.12+.3*pw*Math.random();
  chPos[o]=p.x;chPos[o+1]=p.y;chPos[o+2]=p.z;{const q=CH.ck|0,c=q===5?_cc.setHSL(Math.random(),.95,.62).toArray():CKC[q]||CKC[0];chC[o]=c[0];chC[o+1]=c[1];chC[o+2]=c[2];chG.attributes.co.needsUpdate=true}
  chVel[o]=(Math.random()-.5)*sp*2+nrm.x*.15;chVel[o+1]=(Math.random()-.3)*sp*1.6+nrm.y*.15;chVel[o+2]=(Math.random()-.5)*sp*2+nrm.z*.15;
  chM[i]=chL[i]=.6+Math.random()*.6;chS[i]=.035+Math.random()*.045}}
function chalkTick(dt){let any=false;for(let i=0;i<CHN;i++){if(chL[i]<=0){if(chA[i]){chA[i]=0;any=true}continue}any=true;const o=i*3;chL[i]-=dt;
  chVel[o]*=1-1.6*dt;chVel[o+1]=chVel[o+1]*(1-1.6*dt)-.45*dt;chVel[o+2]*=1-1.6*dt;
  chPos[o]+=chVel[o]*dt;chPos[o+1]+=chVel[o+1]*dt;chPos[o+2]+=chVel[o+2]*dt;
  const f=Math.max(0,chL[i]/chM[i]);chA[i]=.75*f;chS[i]+=.03*dt}
 if(any){chG.attributes.position.needsUpdate=chG.attributes.a.needsUpdate=chG.attributes.sz.needsUpdate=true}
 chMat.uniforms.sc.value=ren.domElement.height*1.07}
function onGrab(i,h,strong){if(EN.on)enGrab(i,h);RP.grabs++;const l=L[i];USED.add(h);hnGrab(i,h);trainGrab(i,h,strong);if(l.hand){l.dcT=h.cx==='dc'?0:-1;if(h.cx==='co'){const o=L[i^1];l.coOK=!!(o.hold&&o.hold.cx==='co'&&o.hold!==h);l.coT=0}if(h.cx==='sw'&&state!=='swing'&&state!=='fall'&&!L[i^1].hold&&!L.some(o=>!o.hand&&o.hold))swingStart(h)}if(l.hand){if(route>=8||LEADC()){MAXH=Math.max(MAXH,h.pos.y);if(isLead())clipTo(h)}}if(l.hand){bumpGrab(h);SFX.grab(h.type);chalk(contactPt(i,h),strong?18:8,strong?1.6:.7,h.pan.n);vib(strong?30:10)}else SFX.foot()}
let camp=null,dynoStreak=0,lastFoot=2;
const CP=LS.get('crux.camp.v1')||{},DL=Object.assign({last:'',streak:0,done:{}},LS.get('crux.daily.v1')||{}),ACH=Object.assign({u:{},eq:'',n:{sends:0}},LS.get('crux.ach.v1')||{});
function unlock(id){if(ACH.u[id]||FREE()&&!taMode||!ACH_LIST||!ACH_LIST.some(x=>x[0]===id))return;ACH.u[id]=Date.now();ACH.n=ACH.n||{sends:0};if(!ACH.eq)ACH.eq=id;LS.set('crux.ach.v1',ACH);const a=ACH_LIST.find(x=>x[0]===id);
 setTimeout(()=>{toast('🏅 '+tr(a[1])+' · '+tr(a[2]),2600);SFX.send()},900);applyChar()}
const achTitle=()=>{if(!ACH_LIST||!ACH.eq||!ACH.u[ACH.eq])return'';const a=ACH_LIST.find(x=>x[0]===ACH.eq);return a?a[1]:ACH_OLD[ACH.eq]||''};
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const POOL=[['jug'],['jug','jug','edge','sidepull'],['jug','edge','pinch','sidepull'],['edge','pinch','sloper','jug','sidepull','pocket'],['edge','crimp','pinch','sloper','pocket','sidepull'],['edge','pinch','sloper','crimp','pocket','sidepull'],['crimp','sloper','pinch','edge','pocket','sidepull'],['crimp','sloper','pinch','edge','pocket','sidepull','sloper'],['crimp','sloper','pinch','edge','crimp','pocket','sidepull'],['crimp','sloper','crimp','pinch','pocket','edge'],['crimp','crimp','sloper','pocket','pinch','edge']];
const STYLES=['zig','diag','trav','ladder','big','cross','drift'];
const MIXT={jug:['horn','rail','jug'],edge:['rail','undercling','edge'],pinch:['tufa','ball','pinch'],sloper:['ball','ball','sloper'],sidepull:['tufa','undercling','sidepull'],pocket:['mono','pocket'],crimp:['mono','undercling','crimp']};
function genProblem(o){const R9=mulberry((o.seed||1)^0x51ed27),mixT=(ty,k)=>{if(!o.mx)return ty;const a=R9(),b=R9();if(o.fc&&(k%2===0))return o.fc;if(a>o.mx)return ty;const q=(MIXT[ty]||[ty]),r=q[(b*q.length)|0];return r==='mono'&&o.g<4?'pocket':r},R=mulberry(o.seed),pn=PAN[o.pan],g=o.g,rock=o.rock,hs=[],
 col=rock?'granite':['yellow','blue','pink','green','orange','purple'][(R()*6)|0],
 near=(s,t,r)=>hs.some(h=>Math.hypot(h.s-s,h.t-t)<r),xmin=pn.x0+.45,xmax=pn.x0+4.05,cl=x=>Math.max(xmin,Math.min(xmax,x));
 const add=(s,t,ty,c,role='',x)=>{s=cl(s);if(role===''&&near(s,t,.17))return;hs.push(Object.assign({p:o.pan,s:+s.toFixed(3),t:+t.toFixed(3),ty,col:c,rot:NOROT(ty)?0:(R()-.5)*.3,sd:((R()*1e9)|0)+1,sc:1,role},x||{}))};
 const ST=o.style||STYLES[(R()*STYLES.length)|0],dir=R()<.5?-1:1,pool=POOL[Math.min(g,POOL.length-1)];
 let sx=ST==='trav'||ST==='diag'||ST==='drift'||ST==='stair'||ST==='arch'?(dir>0?xmin+.5+R()*.5:xmax-.5-R()*.5):pn.x0+1.4+R()*1.7;
 const sy=(pn.oh>=1?1.82:1.58)+R()*.22,sw=.3+R()*.2,ytop=Math.min(pn.h-.45,4.0+R()*.12);
 add(sx-sw/2,sy+.03,'jug',col,'lh');add(sx+sw/2,sy-.02,g>=5?'edge':'jug',col,'rh');
 {const fy=pn.oh>=1?.62:.43;add(sx-.17-R()*.12,fy+R()*.06,'foot',col,'lf');add(sx+.17+R()*.12,fy+.02+R()*.06,'foot',col,'rf')}
 let n=Math.max(4,Math.round((ytop-sy)/(.38+.012*g))+((R()*3)|0)-1);if(ST==='big')n=Math.max(3,n-1);
 const P2=[];let x=sx,y=sy;
 if(ST==='trav'){const nt=2+((R()*2)|0);for(let k=0;k<nt;k++){x+=dir*(.4+R()*.12);y+=(R()-.35)*.16;P2.push([x,y])}}
 const m=n,dy=(ytop-y)/m,amp=.8+R()*.5,lean=(R()-.5)*.22;let side=R()<.5?-1:1,cx=x;
 for(let k=1;k<=m;k++){const yy=y+dy*k,top=k===m;
  if(ST==='scurve')cx=sx+dir*.62*Math.sin(k/m*6.0)+(R()-.5)*.08;else if(ST==='arch')cx+=dir*(k<=m*.5?.30:-.34)+(R()-.5)*.06;else if(ST==='comp')cx+=lean*.6;else if(ST==='stair')cx+=(k%3===0?dir*.46:0)+(R()-.5)*.05;else if(ST==='diag')cx+=dir*(.2+R()*.08);else if(ST==='drift')cx+=dir*(k<m/2?.24:-.05)+(R()-.5)*.06;else cx+=lean+(R()-.5)*.2;
  let xx;
  if(ST==='scurve'||ST==='arch')xx=cx+side*(.10+R()*.12);else if(ST==='comp')xx=cx+side*(.34+R()*.06);else if(ST==='stair')xx=cx+side*(.13+R()*.10);else if(ST==='ladder')xx=cx+side*(.1+R()*.08);
  else if(ST==='cross')xx=cx+((k>>1)%2?-1:1)*(.24+R()*.12);
  else if(ST==='big')xx=cx+side*(.3+R()*.15);
  else if(ST==='diag')xx=cx+side*(.12+R()*.1);
  else xx=cx+side*(.22+R()*.2)*amp;
  side=-side;P2.push([top?cx+(R()-.5)*.12:xx,yy+(R()-.5)*.06,top])}
 const skip=g>=6&&P2.length>=6?3:-1,volK=!rock&&g>=2&&R()<.45?1+((R()*(P2.length-2))|0):-1;
 P2.forEach(([px,py,top],k)=>{if(k===skip)return;
  let ty=top?'jug':pool[(R()*pool.length)|0];if(ST==='ladder'&&!top&&R()<.55)ty='sidepull';if(ST==='comp'&&!top&&R()<.6)ty=g>=6?'sloper':'pinch';if(!top)ty=mixT(ty,k);
  add(px,py,ty,col,top?'top':'');
  if(k===volK){const vs=px>(xmin+xmax)/2?-1:1;add(px+vs*.42,py-.42,'volume',col,'',{sc:.8+R()*.4,rot:R()*6.28})}});
 [[-.22,.85],[.3,1.12],[-.45,1.22]].forEach(([dx,yy])=>add(sx+dx*(ST==='trav'?-dir:1),yy,'foot',col));
 const nf=g<=2?2:g<=5?1.5:1;
 P2.forEach(([px,py,top],k)=>{if(top)return;const fs=k%2?1:-1;add(px+fs*(.28+R()*.1),py-1.0-R()*.12,'foot',col);if(R()<nf-1)add(px-fs*.3,py-1.32-R()*.1,'foot',col)});
 return{id:o.id,env:rock?'rock':'gym',name:o.name,holds:hs,style:ST,par:Math.round(22+5.5*n-g*1.5),g,daily:!!o.daily}}
const CTIP={co:'🤝 양손 동시 캐치: 다이노 게이지가 뜨면 반대쪽 코디 홀드를 탭해 두 손으로 동시에 잡으세요. 한 손만 닿으면 미끄러집니다.',
 dc:'⚡ 더블 클러치: 스치는 홀드는 2.4초만 버팁니다. 잡자마자 바로 다음 홀드로 이어 가세요.',
 run:'🏃 런앤점프: 매트에서 출발합니다. 멀리 있는 홀드를 탭하고 게이지에 맞춰 달려가 뛰어 잡으세요.',
 sw:'〰 스윙 컨트롤: 옆으로 멀리 뛰어 잡으면 발이 떨어지며 크게 흔들립니다. 바늘이 끝까지 갔을 때 탭해서 버티세요.',
 runco:'🏃🤝 달려가 뛰면서 두 코디 홀드를 양손으로 동시에 잡으세요 (게이지가 뜨면 두 번째 홀드 탭).',
 dcsw:'⚡〰 클러치 홀드를 스치고 바로 스윙 홀드로 뛰세요. 흔들림은 타이밍 탭으로 버팁니다.'};
function genCoord(o){const R=mulberry(o.seed),g=o.g,k=o.k,ov=k==='sw'||k==='dcsw',pn=PAN[ov?1:0],hs=[],
 col=['yellow','blue','pink','green','orange','purple'][(R()*6)|0],swd=R()<.5?1:-1;let sc=pn.x0+1.8+R()*.8;if(ov)sc=swd>0?.8+R()*.4:3.7-R()*.4;const j=()=>(R()-.5)*.08;
 const RX=(o.v||0)>=4&&(o.v||0)<8?.35:0,XV=(o.v||0)>=4&&(o.v||0)<8&&!k.startsWith('run'),XS=XV?1.14+R()*.04:1,TS=XV?.14:0;
 const add=(s,t,ty,role='',x={})=>{if(XS!==1){s=sc+(s-sc)*XS;if(t>1.2)t+=TS}hs.push(Object.assign({p:pn.id,s:+s.toFixed(3),t:+t.toFixed(3),ty,col,rot:NOROT(ty)?0:(R()-.5)*.3,sd:((R()*1e9)|0)+1,sc:1,role},x))};
 const std=()=>{const b=ov?.4:0;add(sc-.2+j(),1.62+b,'jug','lh');add(sc+.2+j(),1.58+b,'jug','rh');add(sc-.25,.45+b*.5,'foot','lf');add(sc+.25,.48+b*.5,'foot','rf');add(sc-.05,.9+b*.6,'foot');add(sc+.4,1.08+b*.6,'foot')};
 const ground=x=>{const sd=Math.sign(sc-x)||1,D=Math.abs(sc-x);add(x-.2,1.5,'jug','lh',{cx:'gs'});add(x+.2,1.46,'jug','rh',{cx:'gs'});add(x-.2,.46,'foot','lf',{cx:'gnd'});add(x+.2,.48,'foot','rf',{cx:'gnd'});
  const ns=D>1.65?3:2;for(let q=0;q<ns;q++){const f=(q+1)/(ns+1);add(x+sd*(.25+f*(D-.35)),.52+.1*q+(R()-.5)*.04,'jug','',{cx:'rs',sc:1.15})}};
 const ty=g<4?'pinch':g<6?'sloper':'sloper',hold=g<4?'jug':g<6?'pinch':'edge',v=(o.v||0)%4;
 if((o.v||0)>=8){const sd=swd,w=.82+R()*.06;
  if(k==='co'&&v===0){std();const cx=sc-sd*.35;add(cx-w/2,2.5,ty,'',{cx:'co'});add(cx+w/2,2.62,ty,'',{cx:'co'});[[-.5,1.35],[.1,1.5],[-.2,1.85],[.35,1.95]].forEach(([a,b])=>add(cx+a+.2,b,'foot'));add(cx+sd*.55,3.1,'jug');add(cx+sd*1.0,3.45,hold);add(cx+sd*.7,2.4,'foot');add(cx+sd*1.0,2.65,'foot');add(cx+sd*1.15,4.05,'jug','top')}
  else if(k==='co'){std();add(sc+sd*.45,2.05,'sidepull');add(sc+sd*.75,2.5,'jug');[[.35,1.3],[.75,1.45],[1.0,1.8],[.5,1.7]].forEach(([a,b])=>add(sc+sd*a,b,'foot'));const cx=sc+sd*.45;add(cx-w/2,3.25,ty,'',{cx:'co'});add(cx+w/2,3.2,ty,'',{cx:'co'});add(cx,2.2,'foot');add(cx-sd*.3,2.45,'foot');add(cx+sd*.4,2.6,'foot');add(cx-sd*.3,3.75,hold);add(cx-sd*.15,4.25,'jug','top')}
  else if(k==='dc'&&v===0){std();add(sc-sd*.45,2.4,'edge','',{cx:'dc'});add(sc-sd*.95,2.75,'edge','',{cx:'dc'});add(sc-sd*.65,3.25,'jug');[[-.2,1.4],[.3,1.5],[-.55,1.6],[-.8,1.9],[-.5,2.25],[-1.0,2.2]].forEach(([a,b])=>add(sc+sd*a,b,'foot'));add(sc-sd*.2,3.6,hold);add(sc+sd*.2,4.05,'jug','top')}
  else if(k==='dc'){std();add(sc+sd*.1,2.15,'pinch');add(sc+sd*.55,2.85,'edge','',{cx:'dc'});add(sc+sd*.05,3.3,'jug');[[-.3,1.35],[.3,1.45],[.55,1.8],[.1,1.9],[.35,2.3],[-.1,2.45]].forEach(([a,b])=>add(sc+sd*a,b,'foot'));add(sc-sd*.45,3.6,hold);add(sc-sd*.75,4.1,'jug','top')}
  else if(k==='run'){sc=pn.x0+(sd>0?2.3:2.2);const y=v?2.62:2.8;ground(sc-sd*(v?1.35:1.75));add(sc,y,v?'jug':'pinch');[[-.3,1.45],[.3,1.55],[0,1.2],[.1,2.0],[-.35,2.1]].forEach(([a,b])=>add(sc+sd*a,b,'foot'));
   if(v){add(sc+sd*.55,y+.05,'sidepull');add(sc+sd*1.0,y+.35,'jug');add(sc+sd*.7,1.75,'foot');add(sc+sd*1.05,2.0,'foot');add(sc+sd*.8,2.3,'foot');add(sc+sd*.75,y+.85,hold);add(sc+sd*1.0,4.1,'jug','top')}
   else{add(sc-sd*.45,y+.25,'jug');add(sc-sd*.6,1.8,'foot');add(sc-sd*.75,2.25,'foot');add(sc-sd*.8,y+.7,hold);add(sc-sd*.55,4.15,'jug','top')}}
  else{std();const sx=sc+sd*(v?1.30:1.2),st=v?3.0:2.88;add(sx,st,'jug','',{cx:'sw'});[[0,-1.0],[.25,-.8],[-.3,-1.3],[-.35,-.6],[-.7,-.75]].forEach(([a,b])=>add(sx+sd*a,st+b,'foot'));
   if(v){add(sx+sd*.42,st+.2,'pinch');add(sx+sd*.45,st-.55,'foot');add(sx+sd*.15,st+.7,'jug');add(sx+sd*.4,Math.min(4.4,st+1.2),'jug','top')}else{add(sx-sd*.4,st+.38,'jug');add(sx-sd*.8,st+.75,hold);add(sx-sd*.55,st-.2,'foot');add(sx-sd*.95,st+1.2,'jug','top')}}}
 else if(k==='co'&&v===1){std();const w=.85+R()*.1,y=2.6,sd=swd;
  add(sc+sd*.15-w/2,y-sd*.14,ty,'',{cx:'co'});add(sc+sd*.15+w/2,y+sd*.14,ty,'',{cx:'co'});
  add(sc-.35,1.42,'foot');add(sc+.38,1.55,'foot');add(sc+j(),1.25,'foot');add(sc+sd*.3,2.0,'foot');add(sc-sd*.1,1.8,'foot');
  add(sc+sd*.35,y+.65,hold);add(sc+sd*.1,Math.min(4.15,y+1.25),'jug','top')}
 else if(k==='co'&&v===2){std();add(sc+swd*.15,2.15,'jug');add(sc-.3,1.3,'foot');add(sc+.32,1.38,'foot');
  const w=.8+R()*.08,y=2.95;add(sc+swd*.1-w/2,y,ty,'',{cx:'co'});add(sc+swd*.1+w/2,y+.03,ty,'',{cx:'co'});
  add(sc-.38,1.85,'foot');add(sc+.38,1.95,'foot');add(sc+j(),1.65,'foot');add(sc+.05,2.35,'foot');
  add(sc-swd*.15,y+.55,hold);add(sc+swd*.05,4.2,'jug','top')}
 else if(k==='co'&&v>=3){std();const sd=swd,cx=sc+sd*.45,w=.8+R()*.06,y=2.7;
  add(cx-w/2,y,ty,'',{cx:'co'});add(cx+w/2,y+.05,ty,'',{cx:'co'});
  add(sc-.3,1.42,'foot');add(sc+.3,1.5,'foot');add(cx+j(),1.3,'foot');add(cx-.2,1.95,'foot');add(cx+.3,2.05,'foot');add(sc+sd*.2,1.1,'foot');
  add(cx+sd*.1,y+.6,hold);add(cx-sd*.15,Math.min(4.15,y+1.2),'jug','top')}
 else if(k==='co'){std();const w=.8+.05*g+R()*.08,y=2.62+.04*g;
  add(sc-w/2,y,ty,'',{cx:'co'});add(sc+w/2,y+.04,ty,'',{cx:'co'});
  add(sc-.38,1.45,'foot');add(sc+.38,1.5,'foot');add(sc+j(),1.25,'foot');add(sc-.15,1.85,'foot');add(sc+.2,2.0,'foot');
  add(sc-.12+j(),y+.62,hold);add(sc+.1,Math.min(4.15,y+1.22),'jug','top')}
 else if(k==='dc'&&v===1){std();const sd=swd,y=2.6;
  add(sc+j(),y,'edge','',{cx:'dc'});add(sc+sd*.4,y+.6,'jug');
  add(sc-.35,1.45,'foot');add(sc+.35,1.55,'foot');add(sc+j(),1.2,'foot');add(sc+sd*.3,1.95,'foot');add(sc+sd*.6,2.1,'foot');
  add(sc+sd*.15,y+1.0,hold);add(sc+sd*.35,Math.min(4.15,y+1.45),'jug','top')}
 else if(k==='dc'&&v===2){std();const sd=swd;
  add(sc+sd*.3,2.5,'edge','',{cx:'dc'});add(sc-sd*.1,2.95,'edge','',{cx:'dc'});add(sc+sd*.25,3.4,'jug');
  add(sc-.35,1.45,'foot');add(sc+.35,1.55,'foot');add(sc+j(),1.2,'foot');add(sc+sd*.1,1.95,'foot');add(sc-sd*.25,2.2,'foot');add(sc+sd*.3,2.45,'foot');
  add(sc,4.15,'jug','top')}
 else if(k==='dc'&&v>=3){std();const sd=swd,y=2.45;
  add(sc+sd*.5,y,'edge','',{cx:'dc'});add(sc+sd*.95,y+.45,'jug');
  add(sc-.3,1.45,'foot');add(sc+.35,1.5,'foot');add(sc+sd*.6,1.3,'foot');add(sc+sd*.85,1.75,'foot');add(sc+sd*1.1,1.6,'foot');
  add(sc+sd*.75,y+.95,hold);add(sc+sd*.9,Math.min(4.15,y+1.45),'jug','top')}
 else if(k==='dc'){std();const sd=R()<.5?-1:1,y=2.55+.05*g;
  add(sc+sd*.35,y,'edge','',{cx:'dc'});add(sc-sd*.25,y+.62,'jug');
  add(sc-.35,1.45,'foot');add(sc+.35,1.55,'foot');add(sc+j(),1.2,'foot');add(sc-sd*.15,1.95,'foot');
  add(sc+sd*.15,y+.95,hold);add(sc+j(),Math.min(4.15,y+1.4),'jug','top')}
 else if(k==='run'&&v===1){const sd=swd;sc=pn.x0+(sd>0?2.6:1.9)+R()*.3;const gx=sc-sd*(1.6+RX),y=2.72;ground(gx);
  add(sc,y,'pinch');add(sc+sd*.5,y+.3,'jug');
  add(sc-.25,1.5,'foot');add(sc+.35,1.62,'foot');add(sc+sd*.6,1.85,'foot');add(sc+sd*.25,2.1,'foot');add(sc+j(),1.25,'foot');
  add(sc+sd*.75,y+.75,hold);add(sc+sd*.5,4.2,'jug','top')}
 else if(k==='run'&&v===2){const sd=swd;sc=pn.x0+(sd>0?2.75:1.75)+R()*.2;const gx=sc-sd*(1.8+RX*.5),y=2.65;ground(gx);
  add(sc,y,'jug');add(sc-.3,1.5,'foot');add(sc+.3,1.6,'foot');add(sc+j(),1.2,'foot');add(sc-.15,2.0,'foot');add(sc+.25,2.15,'foot');
  add(sc-sd*.25,y+.6,'pinch');add(sc+sd*.15,y+1.05,hold);add(sc-sd*.1,4.2,'jug','top')}
 else if(k==='run'||k==='runco'){const sd=R()<.5?-1:1;sc=pn.x0+(sd>0?2.6:1.9)+R()*.3;const gx=sc-sd*(1.45+.03*g+RX),y=2.68+.02*g;ground(gx);
  if(k==='run')add(sc,y,g<5?'jug':'pinch');else{add(sc-.45,y,'pinch','',{cx:'co'});add(sc+.45,y+.03,'pinch','',{cx:'co'})}
  add(sc-.3,1.55,'foot');add(sc+.3,1.65,'foot');add(sc+j(),1.25,'foot');add(sc-.2,2.0,'foot');add(sc+.25,2.15,'foot');
  add(sc+sd*.3,y+.55,'jug');add(sc-sd*.1,y+1.0,hold);add(sc+j(),4.25,'jug','top')}
 else{std();const sd=swd,sx=sc+sd*(k==='dcsw'?1.5:v===1?1.2:v===2?1.42:1.1+.03*g),st=k==='dcsw'?3.15:v===1?3.05:v===2?3.0:2.9+.02*g;
  if(k==='dcsw')add(sc+sd*.45,2.75,'edge','',{cx:'dc'});add(sx,st,'jug','',{cx:'sw'});
  add(sx+sd*.3,st+.45,hold);add(sx-sd*.05,st-1.0,'foot');add(sx+sd*.3,st-.85,'foot');add(sx-sd*.2,st-1.35,'foot');add(sx+sd*.15,st-.5,'foot');
  add(sx+sd*.1,st+.85,'jug');add(sx-sd*.1,Math.min(4.45,st+1.3),'jug','top')}
 return{id:o.id,env:'gym',name:o.name,holds:hs,par:30,g,tip:CTIP[k],kind:k}}
const swO=V(),swV=V();
// visual body: follows the physical centre through a soft spring so weight reads as weight
const WB={p:V(),v:V(),o:V(),ov:V(),yw:0,rl:0,on:false,cel:0,cs:1,ct:0,cd:0};
function wbTick(dt){if(XPO){WB.on=true;WB.p.copy(P);WB.v.set(0,0,0);WB.o.set(0,0,0);WB.ov.set(0,0,0);WB.yw=WB.rl=0;swO.set(0,0,0);return}const tP=state==='play'&&WB.ld?P.clone().lerp(WB.ld,.7):P,d=WB.p.distanceTo(P);if(!WB.on||d>.7||!dt){if(!WB.on||d>.7){WB.p.copy(P);WB.v.set(0,0,0);WB.on=true}if(!dt)return}
 if(WB.vic&&WB.vic.off||WB.low&&WB.low.t>.35){const q=Math.exp(-dt*9);WB.p.lerp(P,1-Math.exp(-dt*30));if(WB.vic&&WB.vic.hit)WB.p.copy(P);WB.v.set(0,0,0);WB.o.multiplyScalar(q);WB.ov.set(0,0,0);WB.yw*=q;WB.rl*=q;return}
 const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n,fl=state==='flight',w=fl?34:state==='swing'||state==='fall'?60:route===8?22:12.5,z=fl||state==='fall'||state==='swing'?1:.58,tO=V();let ty=0,tr=0;
 const mi=L.findIndex(l=>l.mv),l=mi>=0?L[mi]:null;
 if(state==='charge'&&dyn){const to=dyn.h.pos.clone().sub(P).normalize(),k=.035+.075*dyn.v;tO.addScaledVector(to,-k).addScaledVector(F.u,-k*.55).addScaledVector(F.n,k*.35);ty=-L[dyn.li].side*.10}
 else if(l&&state==='play'){const to=l.mv.h.pos.clone().sub(l.root).normalize(),t=l.mv.t,co=THREE.MathUtils.smoothstep(t,0,.12)*(1-THREE.MathUtils.smoothstep(t,.20,.34)),re=THREE.MathUtils.smoothstep(t,.22,.5)*(1-THREE.MathUtils.smoothstep(t,.88,1)*.5);
  if(l.hand){tO.addScaledVector(to,.075*re-.060*co).addScaledVector(F.u,-.030*co).addScaledVector(F.n,-.03*re+.02*co);ty=l.side*(.36*re-.16*co);tr=l.side*(.20*re-.08*co)}
  else{const o=L[mi^1];if(o.hold)tO.addScaledVector(V(1,0,0),THREE.MathUtils.clamp(o.end.x-P.x,-.12,.12)*.5*(co+re));tO.addScaledVector(F.n,.045*(co+re)).addScaledVector(F.u,-.012*co+.018*re);ty=-l.side*.14*re}}
 for(let i=0;i<n;i++){WB.v.addScaledVector(WB.p.clone().sub(tP),-w*w*h).multiplyScalar(Math.exp(-2*z*w*h));WB.p.addScaledVector(WB.v,h);WB.ov.addScaledVector(WB.o.clone().sub(tO),-17*17*h).multiplyScalar(Math.exp(-2*.62*17*h));WB.o.addScaledVector(WB.ov,h)}
 const q=1-Math.exp(-dt*11);WB.yw+=(ty-WB.yw)*q;WB.rl+=(tr-WB.rl)*q;
 const cg=WB.ct?1:0;WB.cel+=(cg-WB.cel)*(1-Math.exp(-dt*(cg?6.5:12)));if(WB.cel<.002)WB.cel=0;if(WB.ct)WB.cd+=dt}
// keep every gripping limb long enough: pull the drawn body back inside reach
const hTgt=(i,h,md)=>{if(BODY&&L[i].hand&&h.mesh){const g=gripOf(i,h,gripMx(i,h));return g.p.clone()}return endTarget(i,h,md)};
function wbClamp(Pv,hm){for(let k=0;k<4;k++){const R=roots(Pv,F,hm);twist(R,Pv);L.forEach((l,i)=>{if(!l.hold||l.knee)return;if(WB.cel>.02&&l.hand&&l.side===WB.cs)return;const D=hTgt(i,l.hold).sub(R.rt[i]),d=D.length();if(d>l.max)Pv.addScaledVector(D,(d-l.max)/d*.9)})}}
function twist(R,Pv){const c=WB.cel,y=WB.yw*(1-c)-WB.cs*c*1.78,r=WB.rl*(1-c)+WB.cs*c*.10;if(Math.abs(y)+Math.abs(r)<1e-3){R.fh=null;return}
 const mk=(y,r)=>R.r.clone().multiplyScalar(Math.cos(y)).addScaledVector(F.n,-Math.sin(y)).addScaledVector(R.tu,r).normalize(),rs=mk(y,r),rh=mk(y*(.38+.3*c),-r*.3);
 R.fh=V().crossVectors(rh,R.tu).normalize();R.tu.addScaledVector(rs,-R.tu.dot(rs)).normalize();R.r.copy(rs);R.sc.copy(Pv).addScaledVector(R.tu,B.sh);
 R.rt[0].copy(R.sc).addScaledVector(rs,-B.sw);R.rt[1].copy(R.sc).addScaledVector(rs,B.sw);R.rt[2].copy(Pv).addScaledVector(rh,-B.hw);R.rt[3].copy(Pv).addScaledVector(rh,B.hw)}
function celebrate(ms){WB.ct=1;document.body.classList.add('cele');WB.cd=0;WB.cs=camS.th>=0?1:-1;const t=ROUTES[route].top;if(route===8)WB.cs=L[0].hold===t?1:-1;WB.d0=WB.d0||camS.dist;clearTimeout(WB.tm);WB.tm=setTimeout(celEnd,ms)}
var LOWA=null;const ROPM=new THREE.Mesh(new THREE.CylinderGeometry(.0065,.0065,1,8).translate(0,.5,0),new THREE.MeshStandardMaterial({color:0xf2702e,roughness:.7}));ROPM.castShadow=true;ROPM.visible=false;ROPM.frustumCulled=false;scene.add(ROPM);
const tallNow=()=>route>=8||LEADC(),tieIn=()=>BODY?V(0,BODY.st.yb,-BODY.st.bf-.012).applyMatrix4(BODY.bones[0].matrixWorld):P.clone();
function ropeSeg(){let A=null;if(tallNow()&&state!=='set'&&state!=='char'){if(RP.on?RP.md===3:WB.low)A=LOWA;else if(route===8){const pn=PAN[2];A=wallPt(pn,.3,pn.h+.2).addScaledVector(pn.n,.35)}else{const o=DRAWS.filter(d=>d.on).pop();A=o?o.m.position:null}}ROPM.visible=!!A;if(!A)return;const b=tieIn(),d=A.clone().sub(b),l=d.length()||1;ROPM.position.copy(b);ROPM.quaternion.setFromUnitVectors(Y,d.divideScalar(l));ROPM.scale.set(1,l,1)}
function lowerStart(ms){const pn=TALLP,tp=ROUTES[route].top.pos;document.body.classList.add('cele');LOWA=route===8?wallPt(pn,.3,pn.h+.2).addScaledVector(pn.n,.35):tp.clone().addScaledVector(pn.u,.18).addScaledVector(pn.n,.16);WB.low={t:0,y0:P.y,md:lowMood()};if(route===8&&SPT.g>0){const d=Math.abs(tNow-SPT.g).toFixed(2);toast(WB.low.md===1?(LANG!=='ko'?EL('You beat your ghost by {0}s!',[d]):`고스트를 ${d}초 앞섰어요!`):(LANG!=='ko'?EL('{0}s behind your ghost',[d]):`고스트까지 ${d}초 모자랐어요`),2600)}WB.cs=1;WB.d0=WB.d0||camS.dist;clearTimeout(WB.tm);WB.tm=setTimeout(celEnd,ms)}
// sit in the harness, walk the wall while it is close, then hang free
function lowTick(dt){const w=WB.low;w.t+=dt;w.pp=P.clone();const e=THREE.MathUtils.smoothstep(w.t,.35,1.5),q=1-Math.exp(-dt*3.2*e);if(w.t>.35)L.forEach(l=>{l.hold=null;l.mv=null;l.flag=false;l.knee=null});P.x+=(LOWA.x-P.x)*q;P.z+=(LOWA.z+.13-P.z)*q;P.y=Math.max(MAT_TOP+.93*B.k,P.y-(w.md===2?.74:.95)*e*dt+(w.md===1?.10*Math.cos(w.t*8.4)*dt*e*8.4*.3:0));const land=THREE.MathUtils.smoothstep(P.y,MAT_TOP+.93*B.k,MAT_TOP+1.5),u=V((w.md===1?.10*Math.sin(w.t*4.2):.03*Math.sin(w.t*1.7)),1,.44*e*land).normalize(),n=V(0,0,1);n.addScaledVector(u,-n.dot(u)).normalize();const k=1-Math.exp(-dt*5);F={u:F.u.clone().lerp(u,k).normalize(),n:F.n.clone().lerp(n,k)};F.n.addScaledVector(F.u,-F.n.dot(F.u)).normalize()}
function lowPose(i,l){const w=WB.low,pn=TALLP;if(l.hand)return V(LOWA.x,P.y+(l.side>0?.80:.60)*B.k,LOWA.z+.01);const ph=w.t*3.0+(i===2?0:Math.PI),y=P.y-.20*B.k+.085*Math.sin(ph),wz=wallPt(pn,0,y/pn.u.y).z,d=P.z-wz,a=THREE.MathUtils.smoothstep(d,.66,.92),on=V(P.x+l.side*.14,y,wz+.115+.07*Math.max(0,Math.cos(ph))),fr=V(P.x+l.side*.11,P.y-(.60+.03*Math.sin(w.t*1.6+i))*B.k,P.z-(.34+.05*Math.sin(w.t*1.3+i*2)));const o=on.lerp(fr,w.md===2?Math.max(a,.9*THREE.MathUtils.smoothstep(w.t,1,1.8)):a);if(w.md===1&&w.t>1.6){o.z-=.10*Math.max(0,Math.sin(w.t*7+(i===2?0:Math.PI)));o.y+=.07*Math.max(0,Math.sin(w.t*7+(i===2?0:Math.PI)))}o.y=Math.max(o.y,MAT_TOP+.085);return o}
// ---------- after the top: drop to the mat, turn round and cheer ----------
var HND=[{f:0,r:0},{f:0,r:0}];
const S2=(x,a,b)=>THREE.MathUtils.clamp((x-a)/(b-a),0,1);const standY=()=>MAT_TOP+.085+.852*B.k;
function vicStart(ms){const md=CLR&&CLR.st?CLR.st.reduce((a,b)=>a+b,0):2;const vc=!REDUCE&&md>1?CH.vc|0:0;ms=REDUCE?ms:vc?VCD[vc]+900:[0,3500,3300,4300][md];const x=P.x,Hs=standY();let z=P.z;for(let i=0;i<30&&wallDist(V(x,Hs,z)).d<.62;i++)z+=.06;WB.vic={md,vc,t:0,x,z0:P.z,z1:Math.max(z,P.z),y0:P.y,vy:0,hit:0,a:0};WB.ct=0;document.body.classList.add('cele');WB.d0=WB.d0||camS.dist;WB.cd=0;WB.cs=camS.th>=0?1:-1;clearTimeout(WB.tm);WB.tm=setTimeout(celEnd,ms)}
function vicTick(dt){const w=WB.vic,Hs=standY();w.t+=dt;WB.cd+=dt;if(w.t<.42)return;if(!w.off){w.off=1;L.forEach(l=>{l.hold=null;l.mv=null;l.flag=false;l.knee=null});w.vy=.6}
 const S=THREE.MathUtils.smoothstep;
 if(!w.hit){w.vy-=9.8*dt;P.y+=w.vy*dt;P.z+=(w.z1-P.z)*(1-Math.exp(-dt*7));if(P.y<=Hs-.10*B.k){w.hit=w.t;w.v1=Math.min(5.5,-w.vy);SFX.land&&SFX.land(.6);shake(.03);vib(18)}}
 if(w.hit){const u=w.t-w.hit;P.z+=(w.z1-P.z)*(1-Math.exp(-dt*9));w.dip=(.10+.045*w.v1)*B.k*Math.exp(-u*5.2)*(1+u*5.2)*(u<.09?.55+5*u:1);w.a=S(u,.26,.86);const hp=S(u,.95,1.1)*(1-S(u,2.1,2.7));w.hop=w.md===3?B.k*(.20*Math.max(0,Math.sin(Math.PI*S2(u,1.02,1.62)))+(1-S(u,3.0,3.5))*S(u,1.75,1.85)*.085*Math.abs(Math.sin((u-1.75)*7.4))):w.md===2?.035*B.k*hp*Math.max(0,Math.sin((u-.95)*8.2)):0;w.sp=w.md===3?S(u,1.0,1.62)*Math.PI*2:0;w.tir=w.md===1?S(u,.55,1.0)*(1-S(u,2.25,2.75)):0;w.dip+=w.tir*(.055+.012*Math.sin(u*9.5))*B.k;if(w.vc)vcBody(w,u);P.y=Hs-w.dip+w.hop;if(w.vc)P.x=w.x+(w.sx||0)}
 const a=(w.a*Math.PI*.90+(w.sp||0))*WB.cs,n=V(Math.sin(a),0,Math.cos(a)),k=1-Math.exp(-dt*10),lean=w.hit?.55*(w.dip||0)/B.k+(w.tir||0)*(.62+.035*Math.sin((w.t-w.hit)*9.5)):.0;const u_=V(0,1,0).addScaledVector(n,-lean).normalize();
 if(w.hit){F={u:u_,n:n.addScaledVector(u_,-n.dot(u_)).normalize()};if(w.vc)vcTurn(w,0)}else{F={u:F.u.clone().lerp(u_,k).normalize(),n:F.n.clone().lerp(n,k)};F.n.addScaledVector(F.u,-F.n.dot(F.u)).normalize()}}
function vicPose0(i,l,R){const w=WB.vic,S=THREE.MathUtils.smoothstep,u=w.hit?w.t-w.hit:0,k=B.k,fr=F.n.clone().negate(),T=w.t;
 if(l.hand){const air=R.rt[i].clone().addScaledVector(R.r,l.side*.30*k).addScaledVector(R.tu,.22*k+.03*Math.sin(T*9+i)).addScaledVector(fr,.16*k);if(!w.hit)return air;
  if(w.md===1){const f2=fr.clone();const lo=R.rt[i].clone().addScaledVector(R.r,l.side*.15*k).addScaledVector(R.tu,-.40*k).addScaledVector(fr,.10*k),kn=L[i+2].mid.clone().addScaledVector(R.r,-l.side*.01).add(V(0,.055*k,0)).addScaledVector(fr,-.01*k),wp=head.position.clone().addScaledVector(fr,.115*k).add(V(0,.055*k,0)).addScaledVector(R.r,l.side*(.09-.13*S(u,2.8,3.15))*k),dn=R.rt[i].clone().addScaledVector(R.r,l.side*.12*k).addScaledVector(R.tu,-.52*k).addScaledVector(fr,.07*k);const g=air.lerp(lo,S(u,0,.18)).lerp(kn,w.tir);return g.lerp(i===1?wp:dn,S(u,2.35,2.75))}
  if(w.md===2){const lo=R.rt[i].clone().addScaledVector(R.r,l.side*.16*k).addScaledVector(R.tu,-.34*k).addScaledVector(fr,.20*k),pm=Math.sin((u-.95)*6.6);if(i===0)return air.lerp(lo,S(u,0,.18)).lerp(R.rt[0].clone().addScaledVector(R.r,-.075*k).addScaledVector(R.tu,-.36*k).addScaledVector(fr,.055*k),S(u,.65,1.0));return air.lerp(lo,S(u,0,.18)).lerp(R.rt[1].clone().addScaledVector(R.r,(.17+.015*pm)*k).addScaledVector(R.tu,(.10+.22*Math.max(-.4,pm))*k).addScaledVector(fr,(.24-.06*pm)*k),S(u,.62,.98))}
  const lo=R.rt[i].clone().addScaledVector(R.r,l.side*.16*k).addScaledVector(R.tu,-.34*k).addScaledVector(fr,.20*k),pm=Math.sin((u-.95)*8.2),up=R.rt[i].clone().addScaledVector(R.r,l.side*(.215+.02*pm)*k).addScaledVector(R.tu,(.385+.030*pm)*k).addScaledVector(fr,.06*k);
  return air.lerp(lo,S(u,0,.18)).lerp(up,S(u,.62,.98))}
 const base=V(P.x,0,P.z).addScaledVector(R.r,l.side*(.125+.03*(1-S(u,.3,.9)))*k).addScaledVector(fr,(i===2?.03:-.02)*k);
 if(!w.hit){const d=P.clone().addScaledVector(R.r,l.side*.15*k).add(V(0,-(.74+.03*l.side)*k,0)).addScaledVector(fr,.10*k);d.y=Math.max(d.y,MAT_TOP+.085);return d}
 const tn=S(u,.26,.86),st=.07*k*Math.sin(Math.PI*2*Math.min(1,Math.max(0,tn)))*(i===2?1:-1);base.y=MAT_TOP+.085+Math.max(0,st)*(tn>0&&tn<1?1:0)+(w.hop||0)*.92;return base}
// hands on the rope: both fists closed round the live strand
const ROPG=[{q:V(),d:V(),z:V()},{q:V(),d:V(),z:V()}];
function ropeGrip(i,l,R){const g=ROPG[i],b=tieIn(),pp=WB.low.pp||P;b.add(P).sub(pp);const u=LOWA.clone().sub(b).normalize(),w=THREE.MathUtils.smoothstep(WB.low.t,.35,.95);
 const q=b.clone().addScaledVector(u,(i===1?.500:.355)*B.k+.012*Math.sin(WB.low.t*2.1+i)),d=q.clone().sub(R.rt[i]).addScaledVector(R.r,-l.side*.02);d.addScaledVector(u,-d.dot(u)).normalize();
 const x=u.clone().multiplyScalar(-l.side),z=V().crossVectors(x,d).normalize();g.q.copy(q);g.d.copy(d);g.z.copy(z);g.w=w;return q.clone().addScaledVector(d,-.082*B.k).addScaledVector(z,.020*B.k)}
function handTick(dt){if(!BODY)return;for(let i=0;i<2;i++){const l=L[i],h=HND[i],H_=HANDS[i];handRig(i);let f=0,r=0,T=HREL,sp=11;if(XPO){f=XPO.hand[i][0];r=XPO.hand[i][1]}else if(WB.low&&WB.low.t>.5)f=1;else if(WB.vic&&WB.vic.off){const u=WB.vic.hit?WB.vic.t-WB.vic.hit:0;f=u>.6&&![2,4,6].includes(WB.vic.vc)&&WB.vic.md!==1&&!(WB.vic.md===2&&i===0)?1:0;r=1-f}else if(PRV)r=.05;else if(WB.cel>.25&&l.side===WB.cs)f=1;else{const g=gripNow(i);if(l.hold&&g){T=g.A;sp=26}else if(l.mv&&g){const t=l.mv.t;if(t>.72){T=g.A;sp=20}else{T=HREADY;sp=t<.2?16:12}}else r=state==='fall'||state==='flight'?.9:.25}
 const k=dt?1-Math.exp(-dt*sp):1;h.f+=(f-h.f)*k;h.r+=(r-h.r)*k;const c=H_.cur;for(let q=0;q<21;q++){let v=T[q];if(T===HREL)v=v+(HOPEN[q]-v)*h.r*(1-h.f)+(HFIST[q]-v)*h.f;c[q]+=(v-c[q])*k}}}

// coming down on the rope: how the run went shows
function lowMood(){return route===8?(SPT.g>0?(tNow<SPT.g-.0001?1:2):1):1}
function lowHand(i,l,R){const w=WB.low,k=B.k,t=w.t,S=THREE.MathUtils.smoothstep,fr=F.n.clone().negate();if(i!==1||!w.md)return null;if(w.md===1){const q=S(t,.9,1.3),pm=.5+.5*Math.sin(t*8.4);if(q<=0)return null;return[R.rt[1].clone().addScaledVector(R.r,(.17+.05*(1-pm))*k).addScaledVector(V(0,1,0),(.20+.30*pm)*k).addScaledVector(fr,-(.13-.03*pm)*k),q]}
 const a=S(t,1.0,1.5)*(1-S(t,3.2,3.8)),b=S(t,3.4,4.0);if(a+b<=0)return null;const fc=head.position.clone().addScaledVector(V(0,0,-1).applyQuaternion(head.quaternion),.125*k).add(V(0,.028*k,0)).addScaledVector(R.r,.035*k),dn=R.rt[1].clone().addScaledVector(R.r,.13*k).add(V(0,-.50*k,.02));return[fc.lerp(dn,b),Math.min(1,a+b)]}

function lowKick(i,l,v){const w=WB.low;if(w.md!==1)return v;const e=THREE.MathUtils.smoothstep(w.t,.9,1.5),q=Math.sin(w.t*8.4+(i===2?0:Math.PI));return v.add(V(l.side*.05*e,.12*B.k*Math.max(0,q)*e,.13*B.k*q*e))}

function celEnd(){document.body.classList.remove('cele');const f=WB.fn;WB.fn=null;clearTimeout(WB.tm);if(f)f()}
function celStop(){WB.low=null;WB.vic=null;ROPM.visible=false;document.body.classList.remove('cele');WB.ct=0;WB.cel=0;WB.fn=null;clearTimeout(WB.tm);if(WB.d0){camS.dist=WB.d0;WB.d0=0}WB.on=false}
function kick(a){a*=1.25;const n=F.n,u=F.u;swV.addScaledVector(n,a*.9).addScaledVector(V(1,0,0),(Math.random()<.5?-1:1)*a*.5).addScaledVector(u,-a*.3)}
function swayTick(dt){swV.addScaledVector(swO,-70*dt).addScaledVector(swV,-8*dt);swO.addScaledVector(swV,dt);if(swO.length()>.15)swO.setLength(.15)}
const dragLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(),V()]),new THREE.LineBasicMaterial({color:0xffd23f,depthTest:false}));dragLine.renderOrder=9;dragLine.visible=false;dragLine.frustumCulled=false;scene.add(dragLine);
function fxSlip(){SFX.slip();vib([25,30,25])}

// ---------- game state ----------
var PRV=false;
let cdT=0,taMode=false,dyn=null,tech='toe',stab=1,barnT=0,P=V(),F={u:V(0,1,0),n:V(0,0,1)},state='play',route=0,sel=0,moves=0,t0=0,tNow=0,fallV=0;
function reset(ri=route){
 if(taMode&&(ri===8||ri===9))setTimeout(()=>{if(state==='play'&&taMode&&route===ri)guide(ri===8?'speed':'lead')},300);
 if(TTL.on)titleOff();if(!TRG.on)XPO=null;if(EN.on&&custom!==EN.data)enStop();
 PRV=false; rpReset();celStop();trainReset();
 if(ri===2&&!custom)ri=0;
 if(ri!==7)tutEnd(true);
 if(ri===7){if(tut.on&&tut.i>0){tut.i=0;tutShow()}if(layout!=='tut'){buildFrom(TUTD,'tut',7);ROUTES[7].nm='튜토리얼'}}else if(ri===2){if(layout!=='custom')buildFrom(custom,'custom')}else if(ri>=8){if(layout!==tallKey(ri))buildTall(ri)}else if(ri>=3){if(layout!=='rock')buildRock()}else if(layout!=='default')buildDefault();
 setEnv(ri>=8?(ri===8?2:LP(LEADG).pan):ri===2?envArg(custom.env):(ri>=3&&ri<7));MAXH=0;LASTCLIP=0;DRAWS.forEach(d=>{d.on=false;d.m.material.color.setHex(0xd8dde4)});
 setterUI(false);
 $('stgOv').style.display='none';$('ovB').textContent='다시 시작';$('ovB').onclick=retry;
 if(ri===8){const o=LS.get('crux.gh.r8'),b=(REC.r8||[])[0];SPT.g=o&&o.t?+o.t:b?+b.t:0;SPT.v=-1}
 route=ri;fpsDone=false;fpsN=0;fpsT=0;ghRec=null;document.body.classList.toggle('nogrip',ri===8);state='play';swO.set(0,0,0);swV.set(0,0,0);dyn=null;$('dyn').style.display='none';moves=0;t0=performance.now();delete cdn.dataset.k;cdn.className='';cdT=taMode&&ri!==7?(ri===8?4.2:3.2):0;rTm=0;if(!cdT)cdn.style.opacity=0;fallV=0;$('ov').style.display='none';
 const S=ROUTES[ri].start;USED.clear();hnReset();GOT=false;itBtn();document.body.classList.toggle('intut',ri===7);{const g=isCamp()&&moveGoal(custom);$('mvG').textContent=g?' / ★★★ '+g[0]:''}S.forEach(h=>h&&USED.add(h));L.forEach((l,i)=>{l.hold=S[i]||null;l.coOK=false;l.coT=0;l.dcT=-1;l.mv=null;l.st=100;l.mode='toe';l.flag=false;l.knee=null});barnT=0;stab=1;
 applyStats();const cs=contacts();const m=means(cs);P=(m.hm?m.hm.clone().lerp(m.fm,.6):m.fm.clone().add(V(0,.9,0))).addScaledVector((S[0]||S[2]).pan.n,.3);swg=null;if(cdn.dataset.dc){delete cdn.dataset.dc;cdn.style.opacity=0}
 P=solve(cs,P,300).P;pose(0);renderRoutes();
 if(ri>=8||(ri===2&&custom.env==='lead')){camS.dist=5.6;camS.ph=.1}camS.th=ri===2||ri===7||ri>=8?0:ROUTES[ri].start[0].pan.id?.35:-.25;if(SOLO&&ri===2){camS.th=SOLO.roof?.52:SOLOK==='b45'?.5:.22;camS.ph=SOLO.roof?-.07:.10;camS.dist=SOLO.roof?4.7:5}else if(camS.ph<0&&ri<8)camS.ph=.22;camS.tgt.copy(P)}
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||!FX.snd||!AC)return;const t=AC.currentTime+.002;beep(t,b.classList.contains('on')?620:460,.05,.035)},true);
const slP=()=>document.querySelectorAll('#cc input[type=range],#rpT').forEach(e=>e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%'));document.addEventListener('input',e=>{if(e.target.type==='range')e.target.style.setProperty('--p',(e.target.value-e.target.min)/(e.target.max-e.target.min)*100+'%')});
function toast(s,ms=1800){if(s===undefined)return;const t=$('toast');t.textContent=s;t.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.opacity=0,ms)}
const CLUTCH=2.4,CXN={co:'🤝 코디 홀드 (양손 동시)',dc:'⚡ 클러치 홀드 (2.4초만 버팀)',sw:'〰 스윙 홀드',gnd:'출발 패드'};
const grounded=()=>L.some(l=>!l.hand&&l.hold&&(l.hold.cx==='gnd'||l.hold.cx==='rs'));
let swg=null;
function swingStart(h){const piv=h.pos.clone(),r0=P.clone().sub(piv),Lr=Math.max(.6,r0.length());
 swg={t:0,piv,r0,Lr,A:.62,w:Math.sqrt(9.8/Lr)*.92,tol:TOL[h.type]||.08,dir:Math.sign(P.x-piv.x)||1,v:0,lag:0,th:0,pass:0,n:F.n.clone()};
 L.forEach(o=>{if(!o.hand){o.hold=null;o.mv=null;o.flag=false;o.knee=null}});state='swing';dyn=null;$('dynX').style.display='none';swO.set(0,0,0);swV.set(0,0,0);
 $('dyn').style.display='block';$('dynT').textContent='스윙 버티기 — 몸이 끝까지 흔들려 바늘이 초록 구간에 오면 빈 곳 탭/Space';
 $('dynZ').style.left=(1-swg.tol*2)*100+'%';$('dynZ').style.width=swg.tol*200+'%';toast('발이 떨어지며 크게 흔들립니다! 끝까지 흔들린 순간에 탭!',2400);vib([30,30,30]);SFX.whoosh(true)}
const _q=new THREE.Quaternion();
function swingTick(dt){const g=swg;g.t+=dt;const env=Math.exp(-.2*g.t),ph=g.w*g.t,sn=Math.sin(ph),cs=Math.cos(ph);
 const th=-g.dir*g.A*env*sn,om=-g.dir*g.A*env*g.w*cs;g.v=Math.abs(sn);g.th=th;
 g.lag+=(-om*.22-g.lag)*Math.min(1,dt*7);
 _q.setFromAxisAngle(g.n,th);const r=g.r0.clone().applyQuaternion(_q);
 P.copy(g.piv).add(r).addScaledVector(g.n,.14*sn*sn*env);
 const pass=Math.floor((ph+Math.PI/2)/Math.PI);if(pass!==g.pass){g.pass=pass;SFX.whoosh(false)}
 $('dynN').style.left=g.v*100+'%';if(g.t>4.6)fall('스윙을 버티지 못하고 떨어졌습니다');else dabCheck()}
function swingHit(){if(state!=='swing')return;const ok=swg.v>=1-swg.tol*2;$('dyn').style.display='none';
 if(ok){state='play';swV.set(swg.dir*-.35*Math.sign(swg.th||1),0,0);kick(.25);SFX.land(.6);vib(30);toast('스윙 제어 성공!');unlock('swing');swg.lag=0}else fall('스윙 타이밍이 어긋나 손이 빠졌습니다')}
function dabCheck(){if(route===7||cdT>0)return;const fl=MAT_TOP-.045;
 for(let i=2;i<4;i++){const l=L[i];if(l.hold&&l.hold.cx==='gnd')continue;if(l.end.y<fl||l.mid.y<fl-.03){fall('댑! 발이 매트에 닿았습니다 (볼더링에서는 바닥을 짚으면 실패)');return true}}
 if(P.y<MAT_TOP+.12){fall('댑! 몸이 매트에 닿았습니다');return true}return false}
function cxTick(dt,feet){let dcm=-1;
 L.forEach((l,i)=>{if(!l.hand||!l.hold)return;const h=l.hold;
  if(h.cx==='co'){const o=L[i^1],pair=o.hold&&o.hold.cx==='co'&&o.hold!==h,ok=l.coOK;l.coT=ok?0:(l.coT||0)+dt;
   if(l.coT>.3){l.hold=null;l.coT=0;fxSlip();kick(.4);toast('코디 홀드는 한 손으로 버틸 수 없습니다 — 양손으로 동시에 잡으세요',2400)}}
  if(h.cx==='dc'&&l.dcT>=0){l.dcT+=dt;dcm=Math.max(dcm,l.dcT);if(l.dcT>CLUTCH){l.hold=null;l.dcT=-1;fxSlip();kick(.4);toast('클러치 실패! 스치는 홀드에 너무 오래 매달렸습니다',2400)}}});
 if(dcm>=0&&!cdT){cdn.dataset.dc=1;cdn.textContent='⚡'+Math.max(0,CLUTCH-dcm).toFixed(1);cdn.style.opacity=1}else if(cdn.dataset.dc){delete cdn.dataset.dc;cdn.style.opacity=0}}
function fall(why){if(['fall','fallen','sent'].includes(state))return;fall.y0=P.y;if(isCamp())camp.falls++;$('dyn').style.display='none';dyn=null;state='fall';fallV=0;L.forEach(l=>{l.hold=null;l.mv=null;l.flag=false;l.knee=null});fall.why=why;cdn.style.opacity=0;if(tut.on&&route===7){clearTimeout(tut.h);tut.h=setTimeout(tutRedo,1200)}SFX.fall();vib(35)}
function startMove(h){
 if(state!=='play')return;if(!tutGate(sel,h))return;if(cdT>0){if(route===8)fall('부정 출발! 신호 전에 출발했습니다');return}if(!react())return;const l=L[sel],md=l.hand?'toe':autoTech(sel,h);if(!l.hand&&md!==tech&&md!=='toe')toast('자동 발 기술: '+TECH[md],1200);if(!l.hand)lastFoot=sel;
 if(l.mv)return toast(l.nm+' 이동 중');
 if(l.hold===h&&l.mode===md)return toast('이미 이 홀드에 있습니다');
 if(md==='kbar'){const r=canKnee(sel,h);if(!r.ok)return toast(l.nm+': '+r.why);l.knee=h;moves++;unlock('kbar');if(!l.hand)tech='toe';return toast(l.nm+' 니바! 무릎이 걸려 손을 쉴 수 있습니다')}
 const r=canReach(sel,h,md);if(!r.ok)return toast(l.nm+': '+r.why);
 l.mv={from:l.end.clone(),h,t:0,mode:md};l.hold=null;l.knee=null;l.flag=false;moves++;if(!l.hand)tech='toe'}
function autoTech(i,h){if(tech!=='toe'||!FX.aft||L[i].hand)return tech;
 const above=h.pos.y>P.y-.08,steep=h.pan.oh>.3;if(!above||h.type==='foot')return 'toe';
 const cs=steep&&Math.abs(h.pos.x-P.x)>.45&&h.pos.y>P.y+.2?['thook','heel']:['heel','thook'];
 for(const md of cs)if(canReach(i,h,md).ok)return md;return 'toe'}
function autoPick(h){const cand=[],hq=hnNext();if(hq&&holds[hq[1]]===h&&!L[hq[0]].mv&&L[hq[0]].hold!==h&&canReach(hq[0],h,'toe').ok)return hq[0];
 L.forEach((l,i)=>{if(l.mv||l.hold===h)return;if(h.type==='foot'&&l.hand)return;
  const md=l.hand?'toe':(tech==='kbar'?'toe':autoTech(i,h));if(!canReach(i,h,md).ok)return;
  let sc=endG(i).distanceTo(contactPt(i,h,md));
  if(l.hand){if(h.pos.y<P.y-.15)sc+=.8}else{if(h.pos.y>P.y+.15)sc+=.8;if(h.type!=='foot')sc+=.1}
  if(l.hold)sc+=.15;if((h.pos.x-P.x)*l.side<0)sc+=.12;cand.push([sc,i])});
 cand.sort((a,b)=>a[0]-b[0]);return cand.length?cand[0][1]:-1}
function clickHold(h,force,manual){
 if(EN.on)return enTap(h,manual);
 if(tut.on&&route===7&&state==='play'){const a=TUT[tut.i].a;if(a&&a.g&&h===TG(a.g)){if(a.li!=null)sel=a.li;else if(a.hand&&!manual&&(!L[sel].hand||L[sel].hold===h))sel=L[0].hold===TG(a.g)?1:L[1].hold===TG(a.g)?0:(L[0].end.distanceTo(h.pos)<L[1].end.distanceTo(h.pos)?0:1)}}
 if(FX.auto&&!manual&&!force&&!tut.on&&state==='play'&&(tech!=='kbar'||L[sel].hand)){
  const i=autoPick(h);if(i>=0){sel=i;return startMove(h)}
  const hs=[0,1].filter(i=>!L[i].mv&&planDyn(i,h).ok).sort((a,b)=>endG(a).distanceTo(h.pos)-endG(b).distanceTo(h.pos));
  if(hs.length){const hq=hnNext();sel=hq&&holds[hq[1]]===h&&hs.includes(hq[0])?hq[0]:hs[0];return startDyn(h)}}
 const l=L[sel];
 if(l.hand&&force)return startDyn(h);
 if(l.hand&&state==='play'&&!l.mv){const r=canReach(sel,h,'toe');if(!r.ok&&r.why==='닿지 않는 거리입니다'&&planDyn(sel,h).ok)return startDyn(h)}
 startMove(h)}
function setCoord(h,auto){const d=dyn;if(d.kind==='dp')return toast('데드포인트는 반대손이 홀드를 잡고 있어 코디네이션을 할 수 없습니다');
 let o=d.li^1;
 if(tut.on&&route===7)return toast('튜토리얼: 안내된 동작만 할 수 있어요');
 if(d.h2===h){d.h2.mesh.material.emissive.setHex(0);d.h2=null;d.P1=d.P10;d.tol=d.tol0;dynLabel();$('dynZ').style.left=(d.ps-d.tol)*100+'%';$('dynZ').style.width=d.tol*200+'%';return toast('코디네이션 해제')}
 if(L.some(x=>x.hand&&x.hold===h))return toast('손이 있는 홀드입니다');if((h.pos.x-d.h.pos.x)*L[o].side<0){d.li=o;o=d.li^1;sel=d.li}
 if(L.some(x=>!x.hand&&x.hold===h))return toast('발이 있는 홀드입니다');
 const sol=solve([{li:d.li,h:d.h,mode:'toe',pt:endTarget(d.li,d.h,'toe')},{li:o,h,mode:'toe',pt:endTarget(o,h,'toe')}],P,120);
 if(sol.err>.03||sol.P.distanceTo(P)>(d.kind==='run'?2.8:1.1)*B.pw)return toast(L[o].nm+'으로 동시에 잡을 수 없는 위치입니다');
 if(d.h2)d.h2.mesh.material.emissive.setHex(0);d.h2=h;h.mesh.material.emissive.setHex(0x1d4f9a);d.P1=sol.P;d.tol=auto?d.tol0*1.1:d.tol0*.75;dynLabel();
 $('dynZ').style.left=(d.ps-d.tol)*100+'%';$('dynZ').style.width=d.tol*200+'%';toast(auto?'🤝 양손 동시 캐치 — 반대손이 짝 홀드를 함께 잡습니다. 타이밍만 맞추세요!':'코디네이션: 양손 동시 캐치 (타이밍 구간 좁아짐)',auto?2600:1800)}
function dynLabel(){$('dynT').textContent=(dyn.h2?'코디네이션 ':'')+dyn.nm+' — 초록 구간에서 빈 곳 탭/Space = 점프 · 같은 홀드 다시 탭 = 취소'+(dyn.kind!=='dp'&&!dyn.h2?' · 다른 홀드 탭 = 반대손 동시':'')}
function startDyn(h){if(cdT>0){if(route===8&&state==='play')fall('부정 출발! 신호 전에 출발했습니다');return}
 if(state!=='play')return;if(!react())return;if(!tutGate(sel,h))return;const l=L[sel];if(l.mv)return toast(l.nm+' 이동 중');
 const p=planDyn(sel,h);if(!p.ok)return toast(l.nm+': '+p.why);
 if(tut.on&&route===7)p.tol=Math.max(p.tol,.17);dyn={...p,li:sel,h,t:0,tol0:p.tol,P10:p.P1,h2:null};state='charge';$('dynX').style.display='';$('dyn').style.display='block';dynLabel();if(tut.on&&route===7){$('dynX').style.display='none';$('dynT').textContent='바늘이 초록 칸에 올 때 화면을 탭!'}
 $('dynZ').style.left=(p.ps-p.tol)*100+'%';$('dynZ').style.width=p.tol*200+'%';
 if(h.cx==='co'){const pr=holds.filter(x=>x.cx==='co'&&x!==h).sort((a,b)=>a.pos.distanceTo(h.pos)-b.pos.distanceTo(h.pos))[0];if(pr)setCoord(pr,true)}}
function launch(){
 if(state!=='charge')return;const d=dyn,l=L[d.li],v=d.v;$('dyn').style.display='none';
 d.diff=v-d.ps;d.res=Math.abs(d.diff)<=d.tol?'ok':d.diff<0?'short':d.diff>d.tol*2.5?'slip':'over';
 d.P0=P.clone();d.t=0;moves++;SFX.whoosh(d.kind!=='dp');vib(14);
 if(d.kind==='run'){const n=(d.steps||[]).length;d.Tr=n?.24*n+.12:0;d.T=d.Tr+.5;d.f0=[L[2].end.clone(),L[3].end.clone()];d.lead=(Math.sign(d.h.pos.x-P.x)||1)*L[2].side>0?2:3;if(!d.W)d.W=[];d.steps=d.steps||[]}
 if(d.kind!=='dp')L.forEach((o,i)=>{if(i!==d.li){o.hold=null;o.flag=false;o.mv=null}});
 l.mv={from:l.end.clone(),h:d.h,t:0,mode:'toe',reach:d.res==='short'?.7:1};l.hold=null;l.flag=false;
 if(d.h2){const l2=L[d.li^1];l2.mv={from:l2.end.clone(),h:d.h2,t:0,mode:'toe',reach:d.res==='short'?.7:1};l2.hold=null;d.h2.mesh.material.emissive.setHex(0)}state='flight'}
function catchFix(li){
 const cut=[];
 for(let k=0;k<3;k++){const sol=solve(contacts(),P,120);if(sol.err<=.03)break;
  const o=L.map((x,i)=>i).filter(i=>i!==li&&L[i].hold).sort((a,b)=>(L[a].hand-L[b].hand)||(L[a].hold.t-L[b].hold.t))[0];
  if(o===undefined)break;L[o].hold=null;cut.push(L[o].nm)}
 return cut}
function toggleFlag(){
 if(FX.auto&&L[sel].hand)sel=lastFoot;
 if(tut.on&&route===7){if(!TUT[tut.i].a.flag)return toast('튜토리얼: 안내된 동작만 할 수 있어요');sel=TUT[tut.i].a.li}const l=L[sel];if(state!=='play')return;if(l.hand)return toast('플래깅은 발로만 할 수 있습니다');
 if(l.flag){l.flag=false;l.mode='toe';return toast(l.nm+' 플래깅 해제')}
 if(!L.some(o=>o.hand&&o.hold))return toast('손이 잡혀 있어야 플래깅할 수 있습니다');
 const cs=contacts(sel);const mx=cs.length?cs.reduce((s,c)=>s+c.pt.x,0)/cs.length:P.x;
 l.fdir=Math.sign(P.x-mx)||l.side;l.hold=null;l.mv=null;l.flag=true;l.mode='flag';moves++;unlock('flag');toast(l.nm+' 플래깅')}
function release(){const l=L[sel];if(tut.on&&route===7){const a=TUT[tut.i].a;if(!a.rel)return toast(a.flag?'튜토리얼: 플래그 버튼을 누르세요':'튜토리얼: 빛나는 홀드까지 끌어다 놓으세요');if(sel!==a.li)return toast('튜토리얼: '+L[a.li].nm+'을(를) 움직일 차례입니다')}if(state!=='play'||!(l.hold||l.flag))return;if(l.knee){l.knee=null;return toast(l.nm+' 니바 해제')}l.hold=null;l.flag=false;l.mode='toe';toast(l.nm+' 놓음')}

function update(dt){
 if(state==='set')return;
 if(state==='char'){if(TTL.on)titleTick(dt);else if(TRG.on)tgTick(dt);else if(ccVis()){ccTurn(dt);shTick(dt)}pose(dt);return}
 if(state==='sent'&&WB.low)lowTick(dt);if(state==='sent'&&WB.vic)vicTick(dt);
 swayTick(dt);
 if(state==='charge'){dyn.t+=dt;const ph=(dyn.t/(tut.on&&route===7?2.6:1.6))%1;dyn.v=ph<.5?ph*2:2-ph*2;$('dynN').style.left=dyn.v*100+'%'}
 if(state==='flight'){tNow=(performance.now()-t0)/1000;flight(dt)}
  else if(state==='swing'){tNow=(performance.now()-t0)/1000;swingTick(dt)}
 else if(state==='play'||state==='charge'){
  if(cdT>0&&state==='play'){cdT-=Math.max(dt,rawDt||0);t0=performance.now();const sp=route===8,k=sp?(cdT>2?0:cdT>1?1:cdT>0?2:3):(cdT>2.2?0:cdT>1.2?1:cdT>.2?2:3),pk=+(cdn.dataset.k??-1);
   if(k!==pk){cdn.dataset.k=k;cdn.className=sp?'sp k'+k:'';if(sp)cdn.innerHTML='<i></i><i></i><i></i><b>'+tr(['준비','삐','삐','삐!'][k])+'</b>';else cdn.textContent=k<3?3-k:'GO!';
    if(FX.snd&&AC){const T=AC.currentTime+.003;if(sp){if(k)beep(T,k===3?1320:880,k===3?.62:.16)}else beep(T,k===3?990:660,k===3?.3:.09,.08)}if(sp&&k===3)vib(40)}
   cdn.style.opacity=1;if(cdT<=0){cdT=0;setTimeout(()=>{if(!cdT)cdn.style.opacity=0},sp?700:500)}}
  const wt=waitGo();if(wt)t0=performance.now();tNow=(performance.now()-t0)/1000;
  if(taMode&&state==='play'&&!cdT&&tNow>(route===9?420:TA_LIMIT))fall('제한 시간('+(route===9?420:TA_LIMIT)+'초)이 지났습니다');
  L.forEach((l,i)=>{if(l.mv){l.mv.t+=dt/.45;if(l.mv.t>=1){l.hold=l.mv.h;l.mode=l.mv.mode;l.mv=null;onGrab(i,l.hold,0);if(!l.hand&&{heel:1,thook:1,drop:1,bike:1}[l.mode])unlock(l.mode);
   const m=L[i^1];if(!l.hand&&m.hold===l.hold&&l.mode!=='bike'&&m.mode!=='bike'){m.hold=null;m.knee=null;toast('발 교체: '+l.nm+' ↔ '+m.nm)}}}});
  // foot friction on overhang
  L.forEach((l,i)=>{if(!l.hand&&l.hold&&l.hold.pan.oh>.3&&(l.mode==='toe'||l.mode==='drop')&&!l.knee&&!(L[i^1].hold===l.hold&&L[i^1].mode==='bike')&&TYPES[l.hold.type].fs<.5){
   fxSlip();toast(l.nm+' 미끄러짐: 오버행 '+TYPES[l.hold.type].nm+'는 토로 버티기 어렵습니다');l.hold=null;l.mode='toe';l.knee=null}});
  // grip load & fatigue (contact direction aware)
  const att=L.filter(l=>l.hold),hands=att.filter(l=>l.hand),feet=att.filter(l=>!l.hand),flags=L.filter(l=>l.flag);
  const oh=att.length?att.reduce((s,l)=>s+l.hold.pan.oh,0)/att.length:0;
  if(state==='play'){if(hands.length&&feet.length<(update.pf??0))kick(.22+.3*oh);update.pf=feet.length}
  const Rt=roots(P,F,means(contacts()).hm),base=.37-.17*oh;let fs=0;
  L.forEach((l,i)=>{if(l.hand||!l.hold)return;const up=contactPt(i,l.hold).sub(Rt.rt[i]).dot(F.u);
   l.sup=l.mode==='heel'?.12+.14*oh:l.mode==='thook'?.05+.13*oh:l.mode==='bike'?.2+.12*oh:l.mode==='drop'?base*1.1+.08*oh:base*THREE.MathUtils.clamp(-up/.5,.25,1);if(l.knee)l.sup+=.45+.2*oh;if(EN.on){const q=contactPt(i,l.hold);l.sup*=1.42*(1-.80*THREE.MathUtils.smoothstep(Math.abs(q.x-P.x-l.side*.10),.20,.62))}fs+=l.sup});
  const kb=L.some(l=>l.knee&&l.hold),feetSup=Math.min(kb?.97:.8,fs);
  // barn-door: contacts lined up vertically -> body swings open
  const xs=[...att.map(l=>contactPt(L.indexOf(l),l.hold).x),...flags.map(l=>flagPt(l).x),...L.filter(l=>l.knee&&l.hold).map(l=>kneePt(l.knee).x)];
  const span=(xs.length?Math.max(...xs)-Math.min(...xs):0)+(L.some(l=>l.mode==='bike'&&l.hold)||kb?.15:0);
  const barn=hands.length&&feet.length+flags.length?THREE.MathUtils.clamp((.25-span)/.25,0,1):0;
  stab+=(1-barn-stab)*Math.min(1,dt*4);
  if(barn>.6){barnT+=dt;if(barnT>1.6){barnT=0;const w=hands.sort((a,b)=>a.st-b.st)[0];if(w){w.hold=null;fxSlip();kick(.45);toast('반도어! 몸이 돌아가며 '+w.nm+'이 빠졌습니다')}}}else barnT=0;
  for(const l of L){if(!l.hand)continue;
   if(l.hold){const T=TYPES[l.hold.type],share=(1-feetSup)/hands.length;
    l.load=share;if(!wt)l.st-=(share*2*T.drain*(T.slope&&l.hold.pan.oh>.3?1.5:1)*(1+barn*2.5*B.bn)*B.gm*(route===2&&custom&&custom.ez||1)*(EN.on?.66+.075*EN.tier:route===9?LP(LEADG).dm:route===8?0:1)*9-1)*dt;
    if(l.st<22&&!l.warn){l.warn=1;SFX.warn();vib([15,25,15])}else if(l.st>45)l.warn=0;
    if(l.st<=0){l.st=0;l.hold=null;fxSlip();kick(.5);toast('펌핑! '+l.nm+'이 미끄러졌습니다')}}
   else{l.load=0;l.st=Math.min(100,l.st+B.rec*dt)}l.st=Math.min(100,l.st)}
  cxTick(dt,feet.length);if(dabCheck())return;
  if(!L.some(l=>l.hand&&l.hold)&&!kb&&!grounded())fall(L.some(l=>l.hand&&l.st<=0)?'악력이 모두 소진되었습니다':'손이 모두 홀드에서 떨어졌습니다');
  const R=ROUTES[route];
  if(state==='play'&&(route===8?(L[0].hold===R.top||L[1].hold===R.top):(L[0].hold===R.top&&L[1].hold===R.top))){if(route===8){toast('⏱ 스톱 패드 터치!');}state='sent';SFX.send();vib([20,40,20,40,90]);trainEnd(1);if(route===7){tutDone();return}if(RL){RL.t+=tNow;if(RL.i<2){setTimeout(()=>{if(state==='sent'&&RL)relayNext()},850);return}tNow=RL.t}if(taMode)ghSave(+tNow.toFixed(2));const rk=addRecord(+tNow.toFixed(1),moves);
   showOv('완등!',`${CH.name} · ${R.nm} · ${tNow.toFixed(1)}초 · ${moves}무브 · ${rk===0?'개인 최고 기록!':rk>0?'내 기록 '+(rk+1)+'위':'TOP 5 밖'}`);if(rk>=0)openRank(true);CLR=null;afterSend();$('ov').style.display='none';{const T=tNow;tallNow()?lowerStart(REDUCE?1800:6400):vicStart(REDUCE?1300:3150);WB.fn=()=>{if(state==='sent'){tNow=T;clearScreen(rk)}}}}
  const sol=solve(contacts(),P,20);WB.ld=state==='play'&&L.some(l=>l.mv&&l.mv.t>.28)?solve(contacts(-1,1),WB.p.distanceTo(P)<.6?WB.p:P,14).P:null;P.lerp(sol.P,1-Math.exp(-8*dt));
 }else if(state==='fall'){
  fallV+=9.8*dt;P.y-=fallV*dt;P.addScaledVector(F.n,.5*dt);
  const catchY=isLead()&&LASTCLIP?Math.max(MAT_TOP+.55,LASTCLIP-(fall.y0-LASTCLIP)-.7):MAT_TOP+.55;
  if(P.y<=catchY){P.y=catchY;state='fallen';trainEnd(0);WB.ov.addScaledVector(Y,-2.6);const roped=catchY>MAT_TOP+.56;if(route===9){var nb=leadSave();fall.why+=(roped?' (로프가 잡아 줬어요)':'')+(nb?' · 개인 최고 높이 갱신!':'')}SFX.land(roped?.5:1.1);shake(.12);vib([60,40,90]);if(RL){$('ovB').textContent='처음부터 다시 (R)'}if(!EN.on)showOv(/^(부정|False)/.test(fall.why||'')?'부정 출발':'추락',fall.why+(RL?` · 릴레이 ${RL.i+1}/3에서 실패 — 1번째 문제부터 다시 시작합니다`:'')+(route>=8||LEADC()?` · 최고 높이 ${MAXH.toFixed(1)}m (${ROUTES[route].top.pos.y.toFixed(1)}m 중)`:'')+(route===7?' — 다시 시작하면 튜토리얼이 처음부터 이어집니다':'')+(CRX?trainLine():''))}}
 enTick(dt);pose(dt)}
function flight(dt){
 const d=dyn,l=L[d.li],l2=d.h2?L[d.li^1]:null;d.t=Math.min(1,d.t+dt/(d.kind==='run'?d.T:d.kind==='dyno'?.6:.42));{const jt=d.kind==='run'?Math.max(0,Math.min(1,(d.t*d.T-d.Tr)/(d.T-d.Tr))):d.t;l.mv.t=jt;if(l2&&l2.mv)l2.mv.t=jt}
 const e=d.t*d.t*(3-2*d.t),k=d.res==='short'?(d.kind==='dyno'?.7:.55):1;
 P.copy(d.P0).lerp(d.P1,e*k);if(d.kind==='dyno')P.y+=.28*Math.sin(Math.PI*d.t)*k;
 if(d.kind==='run'){const tt=d.t*d.T,W=[d.P0,...d.W],n=d.W.length;
  if(tt<d.Tr&&n){const u=tt/d.Tr*n,a=Math.min(n-1,Math.floor(u)),f=u-a,e2=f*f*(3-2*f);P.copy(W[a]).lerp(W[a+1],e2);P.y+=.07*Math.abs(Math.sin(u*Math.PI))}
  else{const S=n?W[n]:d.P0,j=n?Math.min(1,(tt-d.Tr)/(d.T-d.Tr)):d.t,ej=j*j*(3-2*j);P.copy(S).lerp(d.P1,ej*k);P.y+=.38*Math.sin(Math.PI*j)*k}}
 if(d.t<1)return;
 l.mv=null;if(l2)l2.mv=null;state='play';dyn=null;
 if(d.res==='ok'||d.res==='over'){l.hold=d.h;l.mode='toe';if(l2){l2.hold=d.h2;l2.mode='toe'}
  {const dy=d.kind!=='dp',ov=d.res==='over';if(d.kind==='run')unlock('run');onGrab(d.li,d.h,1);if(l2)onGrab(d.li^1,d.h2,1);
   kick(dy?(ov?1.1:.8):.25);if(dy){dynoStreak++;bump('dyno');if(dynoStreak>=3)unlock('dyno3')}if(dy){SFX.land(ov?1.2:1);shake(ov?.1:.065);vib(ov?[50,30,70]:[40,25,55])}else{SFX.land(.5);shake(.02);vib(22)}}
  if(d.res==='over'){l.st=Math.max(1,l.st-25);toast('과한 힘! 잡았지만 악력을 크게 썼습니다')}else toast((d.h2?'코디네이션 ':'')+d.nm+' 성공!');if(d.h2)bump('co');
  const cut=catchFix(d.li);if(cut.length)setTimeout(()=>toast(cut.join('·')+' 떨어짐 (몸이 늘어남)'),900)}
 else{const why=d.res==='short'?'힘이 부족해 닿지 않았습니다':'너무 세게 뛰어 홀드에서 튕겨 나갔습니다';
  if(d.kind!=='dp'){dynoStreak=0;fall((d.kind==='run'?'런앤점프 실패: ':'다이노 실패: ')+why)}
  else{L.forEach(o=>{if(o.hand&&o.hold)o.st=Math.max(0,o.st-8)});fxSlip();kick(.4);toast('데드포인트 실패: '+why)}}}
const _hq2=new THREE.Quaternion();
var GOT=false;const waitGo=()=>{if(route===7)return true;if(GOT||!isCamp())return false;if(moves>0||state!=='play'||L.some((l,i)=>l.mv||l.hand&&!l.hold)){GOT=true;return false}return true};
function pose(dt){
 const cs=contacts();if(cs.length){const G_=frameOf(cs.map(c=>c.h),P,cs);if(SOLO&&dt&&SOLO.ps.length>1){const q=1-Math.exp(-dt*7);F={u:F.u.clone().lerp(G_.u,q).normalize(),n:F.n.clone().lerp(G_.n,q)};F.n.addScaledVector(F.u,-F.n.dot(F.u)).normalize()}else F=G_}else if((state==='fall'||state==='fallen')&&dt){const q=1-Math.exp(-dt*(state==='fall'?4:10));F={u:F.u.clone().lerp(Y,q).normalize(),n:F.n.clone().lerp(V(0,0,1),q).normalize()};F.n.addScaledVector(F.u,-F.n.dot(F.u)).normalize()}
 const {hm}=means(cs);wbTick(dt);const Pv=(WB.on?WB.p.clone():P.clone()).add(swO).add(WB.o);if(WB.cel)Pv.addScaledVector(F.n,.10*WB.cel).addScaledVector(F.u,.022*WB.cel*Math.abs(Math.sin(WB.cd*7.5)));
 if(state==='play'||state==='charge'||state==='sent')wbClamp(Pv,hm);const R=roots(Pv,F,hm);twist(R,Pv);
 L.forEach((l,i)=>{
  let tgt;
  const md=l.hold?l.mode:l.mv?l.mv.mode:l.flag?'flag':'toe';
  if(l.hold)tgt=hTgt(i,l.hold);
  else if(l.flag)tgt=flagPt(l).addScaledVector(F.n,.1);
  else if(l.mv&&l.hand&&state==='flight'&&dyn&&dyn.kind==='run'&&l.mv.t<=0){const ph=dyn.t*dyn.T*9;tgt=R.rt[i].clone().add(V(0,-.42,0)).addScaledVector(F.n,.18+.1*Math.sin(ph+i*Math.PI)).addScaledVector(R.tu,.08*Math.sin(ph+i*Math.PI));l.mv.from.copy(tgt)}
  else if(l.mv){const tq=state==='flight'?l.mv.t:THREE.MathUtils.clamp((l.mv.t-(l.hand?.20:.12))/(l.hand?.66:.72),0,1),e=state==='flight'?tq*tq*(3-2*tq):tq*tq*tq*(tq*(tq*6-15)+10);tgt=l.mv.from.clone().lerp(hTgt(i,l.mv.h,l.mv.mode),e*(l.mv.reach??1)).addScaledVector(F.n,(l.hand?.13:.17)*Math.sin(Math.PI*tq));if(!l.hand&&state!=='flight')tgt.addScaledVector(F.u,-.035*Math.sin(Math.PI*tq))}
  else if(!l.hand&&state==='flight'&&dyn&&dyn.kind==='run'&&runFoot(i,dyn))tgt=runFoot(i,dyn);
  else{tgt=l.hand?R.rt[i].clone().add(V(0,-.55,0)).addScaledVector(F.n,.1):R.rt[i].clone().add(V(0,-.85,0)).addScaledVector(F.n,.2);
   if(state==='flight'&&dyn&&dyn.kind!=='run'){const a=Math.sin(Math.PI*Math.min(1,dyn.t*1.05)),T0=l.hand?R.rt[i].clone().addScaledVector(R.tu,.30).addScaledVector(R.r,.20*l.side).addScaledVector(F.n,.12):R.rt[i].clone().addScaledVector(R.tu,i===2?-.70:-.50).addScaledVector(R.r,.10*l.side).addScaledVector(F.n,i===2?.30:.14);tgt.lerp(T0,Math.min(1,a*1.4))}
   else if(state==='fall'){const w=performance.now()*.012+i*2.1,k=Math.min(1,fallV/1.6);tgt.lerp(l.hand?R.rt[i].clone().addScaledVector(R.r,(.33+.04*Math.sin(w))*l.side).addScaledVector(R.tu,.20+.09*Math.cos(w)).addScaledVector(F.n,.16):R.rt[i].clone().addScaledVector(R.tu,-.60+.04*Math.sin(w)).addScaledVector(R.r,.09*l.side).addScaledVector(F.n,.02),k)}
   else if(state==='fallen'&&l.hand)tgt.copy(R.rt[i]).addScaledVector(R.r,.24*l.side).addScaledVector(R.tu,-.34).addScaledVector(F.n,-.16);
   if(XPO)tgt=XPO.tgt(i,l,R);else if(WB.low&&WB.low.t>.35){if(l.hand){const g=ropeGrip(i,l,R);tgt=g.lerp(l.end.lengthSq()?l.end.clone():g,1-Math.min(1,ROPG[i].w*1.02));const q=lowHand(i,l,R);if(q){tgt.lerp(q[0],q[1]);ROPG[i].w*=1-q[1]}}else tgt=lowKick(i,l,lowPose(i,l))}
   else if(WB.vic&&WB.vic.off)tgt=vicPose(i,l,R);
   else if(PRV){const w=performance.now()/1000,sw=.004*Math.sin(w*1.4+l.side);tgt=l.hand?R.rt[i].clone().addScaledVector(R.r,l.side*(.115+sw)*B.k).addScaledVector(R.tu,-.530*B.k).addScaledVector(F.n,-.07*B.k):V(P.x,MAT_TOP+.085,P.z).addScaledVector(R.r,l.side*(i===2?.15:.12)*B.k).addScaledVector(F.n,i===2?-.05:.03)}
   else if(state==='swing'&&swg){tgt.addScaledVector(R.r,swg.lag*(l.hand?.6:1));if(!l.hand)tgt.addScaledVector(R.tu,.12*swg.v).addScaledVector(F.n,.08*swg.v)}
   if(PRV||XPO||WB.low||WB.vic){}else if(!l.hand&&state==='fallen'&&P.y<MAT_TOP+.7)tgt.set(Pv.x+l.side*.17,MAT_TOP+.085,Pv.z+(i===2?.16:-.05));
   else if(!l.hand){const fl=MAT_TOP+.07;if(tgt.y<fl){const d=fl-tgt.y;tgt.y=fl;tgt.addScaledVector(F.n,Math.min(.35,d*.8))}}}
  if(WB.cel&&l.hand&&l.side===WB.cs){const pm=Math.sin(WB.cd*7.5),pu=R.sc.clone().addScaledVector(R.r,l.side*(B.sw+.20)).addScaledVector(R.tu,(.36+.075*pm)*B.k).addScaledVector(V().crossVectors(R.r,R.tu),-.10);tgt.lerp(pu,WB.cel)}
  if(l.hand&&l.hold&&l.st<35){const k=1-l.st/35,tm=performance.now();tgt.addScaledVector(F.u,Math.sin(tm*.05+i*2)*.014*k).addScaledVector(R.r,Math.cos(tm*.063+i)*.014*k)}
  const cp=WB.cel&&l.hand&&l.side===WB.cs;const pole=XPO?XPO.pole(i,l,R):WB.vic&&WB.vic.vc===6&&!l.hand&&WB.vic.fl>.25?R.r.clone().multiplyScalar(l.side).addScaledVector(R.tu,.12).addScaledVector(F.n,-.5):WB.low&&l.hand?(WB.low.md===1&&i===1&&WB.low.t>1.1?R.r.clone().addScaledVector(R.tu,-.35).addScaledVector(F.n,.45):R.tu.clone().multiplyScalar(-1).addScaledVector(R.r,.55*l.side).addScaledVector(F.n,.25)):WB.vic&&WB.vic.off&&l.hand?R.r.clone().multiplyScalar(l.side).addScaledVector(R.tu,-.55).addScaledVector(F.n,.35):PRV&&l.hand?R.r.clone().multiplyScalar(l.side*.55).addScaledVector(F.n,1):cp?R.r.clone().multiplyScalar(l.side).addScaledVector(R.tu,-.35):l.hand?R.tu.clone().multiplyScalar(-.85).addScaledVector(R.r,.34*l.side).addScaledVector(F.n,.55)
   :md==='heel'?R.r.clone().multiplyScalar(.75*l.side).addScaledVector(R.tu,.6).addScaledVector(F.n,.1)
   :md==='thook'?R.r.clone().multiplyScalar(.6*l.side).addScaledVector(R.tu,.4).addScaledVector(F.n,.2)
   :md==='drop'?R.tu.clone().multiplyScalar(-.7).addScaledVector(R.r,-.6*l.side).addScaledVector(F.n,.15)
   :md==='bike'?R.r.clone().multiplyScalar(.7*l.side).addScaledVector(R.tu,.3).addScaledVector(F.n,.1)
   :md==='flag'?F.n.clone().multiplyScalar(-.7).addScaledVector(R.r,.35*l.side).addScaledVector(R.tu,.2)
   :R.r.clone().multiplyScalar((l.hold?.85:.22)*l.side).addScaledVector(R.tu,.45).addScaledVector(F.n,l.hold?-.30:-.8);
  l.root.copy(R.rt[i]);
  if(l.knee&&l.hold){l.mid.copy(kneePt(l.knee));const dk=tgt.clone().sub(l.mid);l.end.copy(l.mid).addScaledVector(dk.normalize(),Math.min(tgt.distanceTo(l.mid),l.b))}
  else if(l.hand){ik(l.root,tgt,l.a,l.b,pole,l.mid,l.end);if(!XPO&&wallDist(l.mid).d<.06)ik(l.root,tgt,l.a,l.b,F.n,l.mid,l.end)}
  else kneeIK(l.root,tgt,l.a,l.b,pole,l.mid,l.end,.075*B.k,MAT_TOP+.06);
  placeSeg(segs[i][0],l.root,l.mid);placeSeg(segs[i][1],l.mid,l.end);if(l.hand)placeSeg(segs[i][2],l.root,l.mid);else placeSeg(segs[i][2],l.mid,l.end);
  joints[i][0].position.copy(l.root);joints[i][1].position.copy(l.mid);joints[i][0].scale.setScalar(B.th);joints[i][1].scale.setScalar(B.th);
  const e=ends[i];e.scale.setScalar(B.k);
  if(l.hand){const g=l.hold&&!(WB.cel>.25&&l.side===WB.cs)?contactPt(i,l.hold):l.end.clone().add(l.end.clone().sub(l.mid).normalize().multiplyScalar(.1));
   const d=g.sub(l.end).normalize(),zr=PRV?R.r.clone().multiplyScalar(l.side).addScaledVector(F.n,.35):F.n,z=zr.clone().addScaledVector(d,-zr.dot(d));if(z.lengthSq()<1e-4)z.copy(R.tu);z.normalize();
   if(WB.low&&WB.low.t>.35){const g=ROPG[i],m=g.w;d.lerp(g.d,m).normalize();z.lerp(g.z,m);z.addScaledVector(d,-z.dot(d)).normalize()}
   e.position.copy(l.end);_hq2.setFromRotationMatrix(basis(V().crossVectors(d,z),d,z));
   const gr=!XPO&&!WB.low&&!(WB.vic&&WB.vic.off)&&!PRV&&!(WB.cel>.25&&l.side===WB.cs)?gripNow(i):null;if(gr){const w=l.hold?1:l.mv?THREE.MathUtils.smoothstep(l.mv.t,.30,.86):0;_hq2.slerp(gr.q,w)}
   const H_=HANDS[i];if(H_&&dt&&H_.on)H_.q.slerp(_hq2,1-Math.exp(-dt*(l.hold?30:18)));else if(H_){H_.q.copy(_hq2);H_.on=1}e.quaternion.copy(H_?H_.q:_hq2)}
  else{const side=md==='heel'||md==='thook',td=side?V(l.side,0,0):F.n.clone().negate();
   e.position.copy(l.end).addScaledVector(td,md==='thook'?.1:side?.07:.08).addScaledVector(F.u,md==='thook'?-.02:side?-.04:-.05);
   e.quaternion.setFromRotationMatrix(basis(V().crossVectors(F.u,td),F.u,td))}});
 const fw=V().crossVectors(R.r,R.tu);
 torso.position.copy(Pv).addScaledVector(R.tu,.6*B.sh);torso.quaternion.setFromRotationMatrix(basis(R.r,R.tu,fw));torso.scale.set(.33*B.sw/.19*B.th,.46*B.sh,.2*B.th);
 pelvis.position.copy(Pv).addScaledVector(R.tu,-.01);pelvis.quaternion.copy(torso.quaternion);pelvis.scale.set(3.3*B.hw*B.th,.09*B.k,.2*B.th);
 neck.position.copy(R.sc).addScaledVector(R.tu,.07*B.k);neck.quaternion.copy(torso.quaternion);neck.scale.setScalar(B.k);
 head.position.copy(R.sc).addScaledVector(R.tu,.174*B.k);head.scale.setScalar(BODY?1:B.k);
 {const lk=L.find(l=>l.mv)?.mv,lt=XPO?XPO.look():WB.low&&WB.low.md===1&&WB.low.t>.8?cam.position.clone().lerp(P.clone().add(V(0,2.6,0)),.25):WB.low&&WB.low.md===2&&WB.low.t>.8?P.clone().add(V(.25,-2.4,1.0)):WB.vic&&WB.vic.off&&WB.vic.hit&&WB.vic.a>.2?cam.position.clone():WB.low?(WB.low.t%4<2.2?cam.position.clone():P.clone().add(V(.2,-2,1.2))):state==='char'&&ccVis()?head.position.clone().addScaledVector(F.n,-3).add(V(0,.10,0)):WB.cel>.3?cam.position.clone():lk?endTarget(L.findIndex(l=>l.mv),lk.h,lk.mode):hov&&state==='play'?hov.pos:(hm||P.clone().addScaledVector(R.tu,1.2));
  const d=lt.clone().sub(head.position),cer=!XPO&&(WB.low||WB.vic||WB.cel>.3),SM=THREE.MathUtils.smoothstep,lim=XPO?1.45:cer?1.05:.8,yr=Math.atan2(d.dot(R.r),-d.dot(fw)),pr=THREE.MathUtils.clamp(Math.atan2(d.dot(R.tu),Math.hypot(d.dot(R.r),d.dot(fw))),-.5,.7);
  // what lies behind the back is not looked at: the head comes round to the front instead of flipping from shoulder to shoulder
  const bk=XPO?1:1-SM(Math.abs(yr),1.75,2.55),yt=THREE.MathUtils.clamp(yr,-lim,lim)*bk,pt=pr*(XPO?1:.35+.65*bk),H=HEADA,kk=dt?1-Math.exp(-(cer?7:6)*dt):1,mv=(a,b,m)=>a+(dt?THREE.MathUtils.clamp((b-a)*kk,-m*dt,m*dt):b-a);
  H.y=mv(H.y,yt,4.2);H.p=mv(H.p,pt,3.2);
  head.quaternion.setFromRotationMatrix(basis(R.r,R.tu,fw)).multiply(_hq.setFromEuler(_he.set(H.p*(1-VH_('hw'))+VH_('hd'),-(H.y*(1-VH_('hw'))+VH_('hy')),0,'YXZ')));
  const hs=L.filter(l=>l.hand&&l.hold),low=hs.length?Math.min(...hs.map(l=>l.st)):100,cc=ccVis(),w={ef:0,sm:0,sh:0};
  if(XPO)Object.assign(w,XPO.face);else if(state==='sent'){w.sm=WB.low?(WB.low.md===2?0:1):WB.vic?[0,.35,.8,1][WB.vic.md]:1;if(WB.low&&WB.low.md===2){w.ef=.55;w.sh=.12}else if(WB.vic&&WB.vic.md===1)w.sh=.35}else if(state==='char')w.sm=cc?.62:.5;else if(state==='fall')w.sh=1;else if(state==='fallen'){w.ef=.35;w.sh=.15}else if(state==='flight')w.ef=1;else if(state==='charge')w.ef=.45+.4*dyn.v;else if(state==='swing')w.ef=.9;else{w.ef=THREE.MathUtils.clamp((70-low)/60,0,1)*.95+(L.some(l=>l.mv&&l.hand)?.35:0);w.ef=Math.min(1,w.ef);w.sm=.42*(1-w.ef)}
  const ld=lt.clone().sub(head.position).applyQuaternion(head.quaternion.clone().invert()),gx=THREE.MathUtils.clamp(Math.atan2(-ld.x,-ld.z),-.42,.42),gy=THREE.MathUtils.clamp(Math.atan2(ld.y,Math.hypot(ld.x,ld.z)),-.30,.30);FACE.tick(dt,w,[gx,-gy])}
 torso.scale.y*=1+.012*Math.sin(performance.now()/650);
 bag.position.copy(Pv).addScaledVector(fw,.195*B.th*B.k).addScaledVector(R.tu,-.05*B.k).addScaledVector(R.tu,.02);bag.quaternion.copy(torso.quaternion);bag.scale.setScalar(B.k);
 handTick(dt);bodyPose(Pv,R,fw);if(ACC){accTick();dyeTick()}
 const s=L[sel];reachS.visible=marker.visible=state==='play'||state==='charge';reachS.position.copy(s.root);reachS.scale.setScalar(s.max);
 marker.position.copy(ends[sel].position);marker.quaternion.copy(cam.quaternion)}

// ---------- camera ----------
const camS={th:0,ph:.22,dist:4.6,tgt:V(0,1.5,0),setT:V(0,2.2,.4)};
function updCam(dt){
 if(TTL.on)return titleCam();if(TRG.on)return tgCam(dt);
 const goal=PRV&&ccVis()?(ccTab===1||ccTab===2?head.position.clone().add(V(0,ccTab===2?-.01:.028,0).multiplyScalar(B.k)):P.clone().add(V(0,-.17,0))):state==='set'?camS.setT:state==='fall'||state==='fallen'?P.clone():P.clone().add(V(0,VH()>VW()?.6:.25,0));
 if(TALLP&&state!=='set'&&!RP.on&&!WB.low)goal.y+=1.2;
 if(EN.on&&enNext()&&!WB.vic)goal.copy(P).lerp(enNext().pos,.38).add(V(0,.10,0));if(WB.vic&&!WB.vic.pv){const w=WB.vic,k=1-Math.exp(-3.4*dt);goal.copy(P).add(V(0,w.hit?.18:0,0));if(w.off){camS.th+=(WB.cs*.34-camS.th)*k;camS.ph+=(.07-camS.ph)*k;camS.dist+=((VH()>VW()?3.4:2.75)-camS.dist)*k}}else if(WB.low){const k=1-Math.exp(-2.6*dt);goal.copy(P).add(V(0,.30,0));camS.th+=(.98-camS.th)*k;camS.ph+=(.06-camS.ph)*k;camS.dist+=((VH()>VW()?3:2.35)-camS.dist)*k}else if(WB.ct&&state==='sent'){const k=1-Math.exp(-3.2*dt);goal.copy(head.position).lerp(P,.35);camS.th+=(WB.cs*.95-camS.th)*k;camS.ph+=(.02-camS.ph)*k;camS.dist+=((VH()>VW()?2.4:1.75)-camS.dist)*k}
 camS.tgt.lerp(goal,1-Math.exp(-(WB.vic?6.5:WB.ct?5:3)*dt));
 const c=Math.cos(camS.ph);cam.position.set(Math.sin(camS.th)*c,Math.sin(camS.ph),Math.cos(camS.th)*c).multiplyScalar(camS.dist).add(camS.tgt);
 if(shk>.0006){cam.position.x+=(Math.random()-.5)*shk;cam.position.y+=(Math.random()-.5)*shk;cam.position.z+=(Math.random()-.5)*shk;shk*=Math.exp(-8*dt)}else shk=0;
 if(cam.position.y<.4)cam.position.y=.4;
 {const o=camS.tgt,d=cam.position.clone().sub(o),len=d.length();d.divideScalar(len||1);let mx=len;
  for(const pn of TALLP?[TALLP]:SOLO?SOLO.ps:PAN.slice(0,2)){const nd=d.dot(pn.n);if(nd>-.02)continue;const w0=wallPt(pn,0,0),t=(.22-o.clone().sub(w0).dot(pn.n))/nd;if(t<=.3||t>=mx)continue;const q=o.clone().addScaledVector(d,t).sub(w0),u=q.dot(pn.u),x=q.x,x0=TALLP?-3:pn.x0;if(u>-.3&&u<pn.h+.3&&x>x0-.2&&x<x0+(TALLP?6:4.7))mx=t}
  if(mx<len)cam.position.copy(o).addScaledVector(d,Math.max(.9,mx));
  if(!camS.ray)camS.ray=new THREE.Ray();const R=camS.ray,hp=V();R.origin.copy(cam.position);R.direction.copy(o).sub(cam.position);const L0=R.direction.length();R.direction.divideScalar(L0||1);
  for(const c of OCC){if(!c.g.visible)continue;const ins=c.b.containsPoint(cam.position),hit=ins||(R.intersectBox(c.b,hp)&&hp.distanceTo(cam.position)<L0-.35);c.m.visible=!hit}
  const tp=ROUTES[route]&&ROUTES[route].top;if(tp&&tp.pos&&rockG&&rockG.visible&&state!=='set'){const T=tp.pos;R.direction.copy(T).sub(cam.position);const L1=R.direction.length();R.direction.divideScalar(L1||1);for(const c of OCC){if(c.g===rockG&&c.m.visible&&(c.b.containsPoint(cam.position)||R.intersectBox(c.b,hp)&&hp.distanceTo(cam.position)<L1-.1)){camS.rc=camS.rc||new THREE.Raycaster();camS.rc.set(cam.position,R.direction);camS.rc.far=L1-.06;if(!camS.occT||performance.now()-camS.occT>120||c.tb==null){c.tb=camS.rc.intersectObject(c.m,false).length>0}if(c.tb)c.m.visible=false}else c.tb=null}if(!camS.occT||performance.now()-camS.occT>120)camS.occT=performance.now()}}
 cam.lookAt(camS.tgt);
 const on=ccVis(),cc=on&&shVis()?$('shp'):$('cc'),W=VW(),H=VH();
 if(on){const ox=W>H?cc.offsetWidth/2:0,oy=W>H?0:cc.offsetHeight/2;if(!cam.view||!cam.view.enabled||cam.view.offsetX!==ox||cam.view.offsetY!==oy||cam.view.fullWidth!==W)cam.setViewOffset(W,H,ox,oy,W,H)}
 else if(!LVW&&cam.view&&cam.view.enabled)cam.clearViewOffset()}
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();let down=null,hov=null,hovOk=false,hovT=0;
function pick(e){mp.set(ex(e)/VW()*2-1,-ey(e)/VH()*2+1);ray.setFromCamera(mp,cam);const hit=ray.intersectObjects(holdMeshes)[0];if(hit)return hit.object.userData.h;
 let best=null,bd=e.pointerType==='mouse'?26:46;const v=new THREE.Vector3();
 for(const h of holds){v.copy(h.pos).project(cam);if(v.z>1||v.z<-1)continue;const d=Math.hypot((v.x+1)/2*VW()-ex(e),(1-v.y)/2*VH()-ey(e));if(d<bd){bd=d;best=h}}return best}
function setHover(h,e){
 if(hov&&hov!==h)hov.mesh.material.emissive.setHex(0);
 hov=h;const tip=$('hover');
 if(!h||state!=='play'){tip.style.display='none';return}
 if(FX.auto&&!tut.on&&!(down&&down.drag&&down.limb!=null)&&(tech!=='kbar'||L[sel].hand)){
  const i=autoPick(h),tip2=$('hover');let ok=i>=0,txt;
  if(ok)txt=`${L[i].nm} 이동 가능`;else{const hs=[0,1].filter(j=>!L[j].mv&&planDyn(j,h).ok);ok=hs.length>0;txt=ok?'다이노 가능 · 탭하면 게이지':'닿지 않습니다'}
  hovOk=ok;h.mesh.material.emissive.setHex(ok?(i>=0?0x1d7a45:0x1d4f9a):0x7a1d1d);tip2.style.display='block';if(e){tip2.style.left=Math.min(ex(e)+14,VW()-270)+'px';tip2.style.top=ey(e)+10+'px'}
  tip2.textContent=(h.cx?CXN[h.cx]+' · ':'')+`${CNM[h.col]} ${TYPES[h.type].nm}${h.role==='top'?' · TOP':''} · ${txt}`;return}
 const md=L[sel].hand?'toe':tech,rr=md==='kbar'?canKnee(sel,h):canReach(sel,h,md);hovOk=!!rr.ok;
 if(!hovOk&&L[sel].hand&&rr.why==='닿지 않는 거리입니다'){const p=planDyn(sel,h);if(p.ok){h.mesh.material.emissive.setHex(0x1d4f9a);tip.style.display='block';if(e){tip.style.left=Math.min(ex(e)+14,VW()-270)+'px';tip.style.top=ey(e)+10+'px'}
  tip.textContent=`${CNM[h.col]} ${TYPES[h.type].nm} · ${L[sel].nm} ${p.nm} 가능 · 클릭하면 게이지 · 필요 힘 ${Math.round(p.ps*100)}%`;return}}
 h.mesh.material.emissive.setHex(hovOk?0x1d7a45:0x7a1d1d);
 tip.style.display='block';if(e){tip.style.left=Math.min(ex(e)+14,VW()-270)+'px';tip.style.top=ey(e)+10+'px'}
 tip.textContent=`${CNM[h.col]} ${TYPES[h.type].nm}${h.role==='top'?' · TOP':''} · ${h.pan.nm} · ${L[sel].nm}${L[sel].hand?'':' '+TECH[md]} ${hovOk?'가능':'✕ '+rr.why}`}
cv.addEventListener('contextmenu',e=>e.preventDefault());
const PT=new Map();let pinch=0;const pd=()=>{const[a,b]=[...PT.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.addEventListener('pointerdown',e=>{if(state==='sent'&&WB.fn&&WB.cd>.5){celEnd();return}if(e.isPrimary){PT.clear();pinch=0}PT.set(e.pointerId,{x:ex(e),y:ey(e)});cv.setPointerCapture(e.pointerId);if(PT.size===2){down=null;pinch=pd();return}if(PT.size>2)return;down={x:ex(e),y:ey(e),drag:false,b:e.button};
 if(e.button===0&&state==='play'){let bi=-1,bd=TOUCH?42:26;const v=V();L.forEach((l,i)=>{v.copy(ends[i].position).project(cam);if(v.z>1)return;const d=Math.hypot((v.x+1)/2*VW()-ex(e),(1-v.y)/2*VH()-ey(e));if(d<bd){bd=d;bi=i}});if(bi>=0&&!L[bi].mv)down.limb=bi}
 if(state==='set'&&e.button===0&&stSel!=null){const hit=setterPick(e),h=hit&&hit.object.userData.h;if(h&&h.di===stSel)down.mv=h}});
const ptEnd=e=>{PT.delete(e.pointerId);if(PT.size<2)pinch=0};cv.addEventListener('pointercancel',e=>{ptEnd(e);down=null;dragLine.visible=false});cv.addEventListener('lostpointercapture',ptEnd);
addEventListener('dblclick',e=>e.preventDefault(),{passive:false});for(const g of['gesturestart','gesturechange','gestureend'])document.addEventListener(g,e=>e.preventDefault(),{passive:false});document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
cv.addEventListener('pointermove',e=>{
 if(PT.has(e.pointerId))PT.set(e.pointerId,{x:ex(e),y:ey(e)});
 if(PT.size===2&&pinch){const d=pd();camS.dist=THREE.MathUtils.clamp(camS.dist*pinch/d,1.4,11);pinch=d;return}
 if(down&&down.mv){if(Math.hypot(ex(e)-down.x,ey(e)-down.y)>(e.pointerType==='mouse'?5:14))down.drag=true;if(!down.drag)return;mp.set(ex(e)/VW()*2-1,-ey(e)/VH()*2+1);ray.setFromCamera(mp,cam);
  const hit=ray.intersectObjects(setWalls())[0];if(hit){const pn=hit.object.userData.pn,H=down.mv;down.to={p:pn.id,s:THREE.MathUtils.clamp(hit.point.x,pn.x0+.1,pn.x0+4.4),t:THREE.MathUtils.clamp(hit.point.dot(pn.u),.25,pn.h-.15)};
   H.mesh.position.copy(wallPt(pn,down.to.s,down.to.t));if(H.ring)H.ring.position.copy(H.mesh.position).addScaledVector(pn.n,.005)}return}
 if(down&&down.limb!=null){if(!down.drag&&Math.hypot(ex(e)-down.x,ey(e)-down.y)>(e.pointerType==='mouse'?6:16)){down.drag=true;sel=down.limb;dragLine.visible=true}
  if(down.drag){const h=pick(e);setHover(h,e);const a=dragLine.geometry.attributes.position,en=ends[down.limb].position,tp=h?h.pos:en;a.setXYZ(0,en.x,en.y,en.z);a.setXYZ(1,tp.x,tp.y,tp.z+.02);a.needsUpdate=true}return}
 if(down){const dx=ex(e)-down.x,dy=ey(e)-down.y;if(!down.drag&&Math.hypot(dx,dy)>(e.pointerType==='mouse'?5:14))down.drag=true;
  if(down.drag&&state==='char'&&ccVis()){CCR.g+=dx*.0095;$('ccV').classList.add('dn');camS.ph=THREE.MathUtils.clamp(camS.ph+dy*.004,-.12,.75);down.x=ex(e);down.y=ey(e)}else if(down.drag){camS.th=THREE.MathUtils.clamp(camS.th-dx*.006,-1.45,1.45);camS.ph=THREE.MathUtils.clamp(camS.ph+dy*.005,-.35,1.35);down.x=ex(e);down.y=ey(e)}return}
 if(state==='set')return setterHover(e);setHover(pick(e),e)});
cv.addEventListener('pointerup',e=>{ptEnd(e);if(down&&down.limb!=null&&down.drag){dragLine.visible=false;const h=pick(e);setHover(null);if(state==='play'){sel=down.limb;if(h)clickHold(h,e.shiftKey,true);else release()}down=null;return}dragLine.visible=false;if(down&&down.mv&&down.drag){if(down.to){Object.assign(draft.holds[stSel],down.to,{z:0});commit()}else commit(false);down=null;return}if(down&&!down.drag&&state!=='char'){if(state==='set'){if(down.b===0)setterClick(e)}else if(state==='swing'){swingHit()}else if(state==='charge'){if(down.b!==0)cancelDyn();else if(tut.on&&route===7)launch();else{const h=pick(e);h===dyn.h?cancelDyn():h?setCoord(h):launch()}}else if(down.b===0){const h=pick(e);if(h&&e.pointerType!=='mouse'){setHover(h,e);clearTimeout(setHover.t);setHover.t=setTimeout(()=>$('hover').style.display='none',1800)}if(h)clickHold(h,e.shiftKey)}}down=null});
function cancelDyn(){if(state==='charge'){if(dyn.h2)dyn.h2.mesh.material.emissive.setHex(0);state='play';dyn=null;$('dyn').style.display='none';toast('취소')}}
cv.addEventListener('wheel',e=>{e.preventDefault();camS.dist=THREE.MathUtils.clamp(camS.dist*(1+e.deltaY*.001),1.4,TALLP?13:9)},{passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('rpv').style.display==='flex')$('rpvX').click();else if(RP.on)rpClose();else if($('shr').style.display==='flex')$('shr').style.display='none';else if($('inv').style.display==='flex')invClose();else if($('mis').style.display==='flex')misClose();else if($('bas').style.display==='flex'&&!BAS.first)basEnd();else if(shVis()){shClose();openTitle()}else if($('cc').style.display==='flex')ccCancel();else if($('cfg').style.display==='flex')closeCfg();else if(paused&&$('pm').style.display==='flex')pause(false);else if(state!=='set'&&state!=='char')pause(true);return}if(paused)return;const k=e.key.toLowerCase(),i=L.findIndex(l=>l.k===k);
 if(e.target.matches?.('input,textarea'))return;
 if(state==='char')return;
 if(state==='set'){const T=camS.setT;if(k==='z'&&(e.ctrlKey||e.metaKey)){e.preventDefault();undo()}else if(k==='delete'||k==='backspace'){e.preventDefault();delHold()}else if(k==='e')rotHold();
  else if(k==='a')T.x-=.3;else if(k==='d')T.x+=.3;else if(k==='w')T.y+=.3;else if(k==='s')T.y-=.3;
  else if(k==='arrowleft')camS.th-=.1;else if(k==='arrowright')camS.th+=.1;else if(k==='arrowup')camS.ph+=.08;else if(k==='arrowdown')camS.ph-=.08;
  T.x=THREE.MathUtils.clamp(T.x,-4.5,4.5);T.y=THREE.MathUtils.clamp(T.y,.5,draft.env==='lead'?14.6:4.3);return}
 if(state==='charge'||state==='flight')return;if(i>=0){sel=i;setHover(hov)}else if(k.length===1&&'1234'.includes(k)){sel=+k-1;setHover(hov)}
 else if('zxcvbn'.includes(k)&&k.length===1){tech={z:'toe',x:'heel',c:'thook',v:'drop',b:'bike',n:'kbar'}[k];setHover(hov)}else if(k==='f')toggleFlag();
 else if(k===' '){e.preventDefault();state==='charge'?launch():state==='swing'?swingHit():release()}else if(k==='escape')cancelDyn();else if(k==='r')retry();
 else if(k==='arrowleft')camS.th-=.1;else if(k==='arrowright')camS.th+=.1;else if(k==='arrowup')camS.ph+=.08;else if(k==='arrowdown')camS.ph-=.08});

// ---------- UI ----------
function showOv(t,p){if(tut.on&&state==='fallen')return;track(t==='추락'?'level_fail':'level_complete',{route:route,camp:isCamp()?camp.id:''});$('ovC').style.display=(isCamp()||taMode)?'inline-block':'none';$('ovC').textContent=taMode&&!isCamp()?'⏱ 코스 선택':'🏔 캠페인';$('ovH').style.display='';$('ovK').style.display=t==='추락'&&hintCan()&&!HT.on?'inline-block':'none';$('ovK').classList.toggle('gl',isCamp()&&camp.falls>=3);$('ovT').textContent=t;$('ovT').style.color=t==='추락'?'var(--bad)':'var(--acc)';$('ovP').textContent=p;{const e=$('ovI'),tp=t==='추락'&&route!==8?/악력/.test(p)?'지친 손을 잠깐 놓으면 힘이 돌아와요. 손을 옮기기 전에 발부터 높이 디디면 훨씬 덜 지칩니다.':/손이 모두/.test(p)?'한 손은 늘 홀드를 잡고 있어야 해요. 먼 홀드는 발을 먼저 올린 다음 뻗어 보세요.':'':'';e.textContent=tp;e.style.display=tp?'block':'none'}$('ov').style.display='grid'}
$('ovB').onclick=retry;
let taTab='b';
function renderRoutes(){document.querySelectorAll('#taTabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===taTab));const RT=$('routes');RT.classList.toggle('lead',taTab==='l');
 const rec=k=>(REC[k]||[])[0];
 if(taTab==='l'){RT.innerHTML='<div class="sub">5.9부터 5.15d까지 등급별 리드 루트입니다. 등급이 오를수록 벽이 가팔라지고(12° → 22° → 32°) 홀드가 작아지며 휴식 홀드가 줄어듭니다. 퀵드로에 클립하면 추락해도 로프가 잡아 줍니다.</div>'+LGN.map((n,g)=>{const Q=LP(g),b=rec('r9_'+g),lb=leadBest(g);
   return`<button class="lg ${route===9&&LEADG===g?'on':''}" data-r="9" data-g="${g}"><span class="dot" style="background:#${COL[Q.col].toString(16).padStart(6,'0')}"></span><b>${n}</b> <span style="opacity:.6">${PAN[Q.pan].deg}°</span><small>${b?'✓ '+(+b.t).toFixed(1)+'s':lb?lb.toFixed(1)+'m':''}</small></button>`}).join('')}
 else if(taTab==='s'){const b=rec('r8');RT.innerHTML=`<div class="sub">IFSC 공인 15m 스피드 루트(홀드 20개 + 발 홀드 11개)입니다. 왼발은 바닥 출발 패드, 오른발은 첫 발 홀드에 두고 시작합니다. 삐 · 삐 · 삐! 세 번째 신호에 맞춰 출발하세요. 신호 전이나 신호 후 0.1초 안에 움직이면 부정 출발이고, 꼭대기 스톱 패드를 손으로 치면 기록이 멈춥니다. 악력 게이지는 없습니다.</div><button data-r="8" data-g="" class="${route===8?'on':''}"><span class="dot" style="background:#${COL.red.toString(16).padStart(6,'0')}"></span>${ROUTES[8].nm}<small>${b?(+b.t).toFixed(2)+'s':''}</small></button>`}
 else{const best=k=>{const b=rec(k);return b?+b.t:null},card=(at,nm,sub,dot,t,g,on)=>`<button class="tc ${on?'on':''}" ${at}><span class="md m${1+MEDS.findIndex(m=>t!=null&&t<=g*m[1])}">${medal(t,g)||'<i></i>'}</span><span class="tn2"><b>${nm}</b><small>${dot?`<span class="dot" style="background:${dot}"></span>`:''}${sub}</small></span><span class="tt">${t!=null?t.toFixed(1)+'s':'—'}<small>🥇 ${g}s</small></span></button>`,hx=c=>'#'+COL[c].toString(16).padStart(6,'0');
  const gt=(d,i)=>[`data-t="${i}"`,d.name,d.env==='rock'?'자연 암벽':d.holds[0].p?'30° 오버행':'수직벽',hx(d.holds[0].col),best(rkOf(2,d)),goldOf(d),route===2&&custom===d&&!RL],TL=taList();
  const fix=i=>[`data-r="${i}" data-c="" data-g=""`,ROUTES[i].nm.replace(/ · .*/,''),ROUTES[i].rock?'자연 암벽':ROUTES[i].holds[0][0]?'30° 오버행':'수직벽',hx(ROUTES[i].col),best('r'+i),goldOf(ROUTES[i].holds),route===i&&!RL];
  RT.innerHTML='<div class="sub">🔥 릴레이 — 세 문제를 쉬지 않고 이어서 완등! 떨어지면 첫 문제부터 다시 시작합니다.</div>'+RLY.map((r,k)=>{const g=r[2].reduce((a,i)=>a+goldOf(TL[i]),0);return card(`data-rl="${k}"`,r[0],r[1],'',best('rl'+k),g,RL&&RL.k===k)}).join('')
   +'<div class="sub">🏢 실내 — 내 최고 기록은 고스트로 함께 오릅니다</div>'+[0,1].map(i=>card(...fix(i))).join('')+TL.map((d,i)=>d.env==='rock'?'':card(...gt(d,i))).join('')
   +'<div class="sub">⛰ 자연 암벽</div>'+[3,4,5,6].map(i=>card(...fix(i))).join('')+TL.map((d,i)=>d.env==='rock'?card(...gt(d,i)):'').join('')
   +(LIB.some(plOK)?'<div class="sub">★ 내가 만든 루트</div>'+LIB.map((d,ci)=>!plOK(d)?'':card(`data-r="2" data-c="${ci}" data-g=""`,esc(d.name),d.by&&d.by!==CH.name?'🔗 <span data-nt>'+esc(d.by)+'</span>'+(d.bt?' · '+d.bt.toFixed(1)+'s':''):d.env==='rock'?'자연 암벽':d.env==='lead'?'리드 벽':'실내','',best(rkOf(2,d)),goldOf(d),route===2&&custom===d&&!RL)).join(''):'')}
 RT.querySelectorAll('button').forEach(b=>b.onclick=()=>{closeTA();hideTitle();taMode=true;RL=null;if(b.dataset.rl)return relay(+b.dataset.rl);if(b.dataset.t){custom=taList()[+b.dataset.t];layout='';reset(2);return}if(b.dataset.g){LEADG=+b.dataset.g;LS.set('crux.leadg.v1',LEADG)}if(b.dataset.c){custom=LIB[+b.dataset.c];layout=''}reset(+b.dataset.r)});if(typeof renderRank==='function')renderRank()}
document.querySelectorAll('#taTabs button').forEach(b=>b.onclick=()=>{taTab=b.dataset.tab;renderRoutes()});
$('limbs').innerHTML=L.map((l,i)=>`<button class="limb ${i%2?'r':'l'}" id="lb${i}"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="38"/><circle cx="42" cy="42" r="38"/></svg><i class="gi">${l.hand?'\ue003':'\ue005'}</i><span class="nm">${l.nm}</span></button>`).join('')+`<div class="tech"><div id="tray">${[['toe','Z'],['heel','X'],['thook','C'],['drop','V'],['bike','B'],['kbar','N']].map(([t,k])=>`<button data-t="${t}">${TECH[t]}<small>${TH[t]}</small></button>`).join('')}</div><button id="techB"><i class="gi">🦶</i><span class="lb">발 기술</span></button><button id="flagB"><i class="gi">\ue006</i><span class="lb">플래그</span></button><button id="relB"><i class="gi">\ue007</i><span class="lb">놓기</span></button></div>`;
document.body.append($('limbs'));document.body.append(document.querySelector('.tech'));
L.forEach((l,i)=>$('lb'+i).onclick=()=>{sel=i;setHover(hov)});
document.querySelectorAll('.tech [data-t]').forEach(b=>b.onclick=()=>{tech=b.dataset.t;document.body.classList.remove('techopen');setHover(hov);ui()});$('techB').onclick=()=>{document.body.classList.toggle('techopen');ui()};$('flagB').onclick=toggleFlag;$('relB').onclick=release;$('menuB').onclick=()=>$('top').classList.toggle('open');
const drawer=on=>document.body.classList.toggle('drawer',on);$('menuB2').onclick=()=>state==='set'?drawer(!document.body.classList.contains('drawer')):pause(true);$('drawX').onclick=()=>drawer(false);
$('dynX').onclick=e=>{e.stopPropagation();cancelDyn()};
function ui(){
 {const nm=(ROUTES[route]&&ROUTES[route].nm)||'',g=nm.match(/V\d+|5\.\d+[a-d]?/);if(ui.nm!==nm){ui.nm=nm;$('rpG').textContent=g?g[0]:'';$('mRoute').textContent=nm.replace(/^★ /,'').replace(/V\d+(-\d+)?|5\.\d+[a-d]?/,'').replace(/ +· +· +/,' · ').replace(/^[ ·]+|[ ·]+$/g,'').replace(/ {2,}/g,' ').trim()}}
 L.forEach((l,i)=>{$('lb'+i).classList.toggle('on',i===sel);$('lb'+i).classList.toggle('att',!!(l.hold||l.flag));
  if(l.hand){const b=$('lb'+i),g=(l.st/100).toFixed(2),c=l.st<30?'var(--bad)':l.st<60?'#ffc21a':'var(--ok)';if(b._g!==g+c){b._g=g+c;b.style.setProperty('--g',g);b.style.setProperty('--gc',c);b.classList.toggle('low',l.st<30)}}});
 {const m=state==='play'&&!document.body.classList.contains('nogrip')?Math.min(L[0].st,L[1].st):100,v=m<34?((34-m)/34*.95).toFixed(2):'0';if(ui.vg!==v)$('vig').style.opacity=ui.vg=v}
 {const t=tech==='toe'?'발 기술':TECH[tech],b=$('techB').lastChild;if(ui.tc!==t)b.textContent=ui.tc=t}$('techB').classList.toggle('on',tech!=='toe');document.querySelectorAll('.tech button').forEach(b=>{if(b.id==='relB'||b.id==='techB'||!b.id&&!b.dataset.t)return;b.classList.toggle('on',b.dataset.t===tech||(b.id==='flagB'&&L[sel].flag))});
 $('stb').textContent=Math.round(stab*100);$('stbar').style.width=stab*100+'%';$('stbar').style.background=stab<.4?'var(--bad)':stab<.7?'var(--acc)':'var(--ok)';
 {const b=(REC[RK()]||[])[0];$('best').textContent=b?(+b.t).toFixed(1)+'s':'—'}
 {const T=tNow+(RL&&state!=='sent'?RL.t:0),g=taMode?taGold():0,m=g&&MEDS.find(m=>T<=g*m[1]);$('tm').textContent=T.toFixed(1);$('tgm').textContent=g?(m?`${m[0]} ${(g*m[1]).toFixed(0)}s`:'—')+(RL?` · ${RL.i+1}/3`:''):'';document.body.classList.toggle('tamode',taMode)}$('mv').textContent=moves;
 const at=L.filter(l=>l.hold);$('wall').textContent=at.length?`${at[0].hold.pan.nm} · 접촉 ${at.length}점`:'공중'}

function fxUI(){document.body.classList.toggle('lefty',!!FX.left);const tg=(id,v)=>{const b=$(id);b.classList.toggle('on',!!v);b.setAttribute('aria-pressed',!!v)};tg('vibB',FX.vib);tg('autoB',FX.auto);tg('aftB',FX.aft);tg('handB',FX.left);
 document.querySelectorAll('#gfxS button').forEach(b=>b.classList.toggle('on',+b.dataset.g===FX.gfx));$('cfL').textContent=LNS.find(x=>x[0]===LANG)[1];
 for(const[r,n,v]of[['vmR','vmN',FX.vm],['vsR','vsN',FX.vs]]){const p=Math.round(v*100);$(r).value=p;$(r).style.setProperty('--p',p+'%');$(n).textContent=p?p:'OFF'}volSet();bgm()}
const fxSave=()=>LS.set('crux.fx.v1',FX);
$('vmR').oninput=e=>{FX.vm=+e.target.value/100;FX.mus=FX.vm>0?1:0;fxSave();audioInit();fxUI()};
$('vsR').oninput=e=>{FX.vs=+e.target.value/100;FX.snd=FX.vs>0?1:0;fxSave();audioInit();fxUI()};$('vsR').onchange=()=>SFX.grab('jug');
$('aftB').onclick=()=>{FX.aft=FX.aft?0:1;fxSave();fxUI()};$('handB').onclick=()=>{FX.left=FX.left?0:1;fxSave();fxUI()};$('autoB').onclick=()=>{FX.auto=FX.auto?0:1;fxSave();fxUI()};
document.querySelectorAll('#gfxS button').forEach(b=>b.onclick=()=>{FX.gfx=+b.dataset.g;fxSave();applyGfx();fxUI()});$('cfL').onclick=async()=>{const v=await langGate(LANG,1);if(v&&v!==LANG)setLang(v)};
$('vibB').onclick=()=>{FX.vib=FX.vib?0:1;fxSave();fxUI();if(FX.vib){if(!navigator.vibrate)toast('이 기기는 진동을 지원하지 않아 화면 흔들림만 적용됩니다');vib(30);shake(.05)}};
/* range sliders: track the finger ourselves so they also work while the screen is rotated */
{let R=null;const set=e=>{const r=R.getBoundingClientRect(),q=window.ROT?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width,a=+R.min||0,b=+R.max||100,st=+R.step||1,v=String(Math.min(b,Math.max(a,a+Math.round(Math.min(1,Math.max(0,(q-.03)/.94))*(b-a)/st)*st)));if(R.value!==v){R.value=v;R.dispatchEvent(new Event('input',{bubbles:true}))}};
 addEventListener('pointerdown',e=>{const t=e.target;if(!t||t.type!=='range')return;R=t;e.preventDefault();try{t.setPointerCapture(e.pointerId)}catch(_){}set(e)},true);
 addEventListener('pointermove',e=>{if(R)set(e)},true);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{if(R){const t=R;R=null;t.dispatchEvent(new Event('change',{bubbles:true}))}},true);
 document.addEventListener('touchstart',e=>{if(e.target&&e.target.type==='range')e.preventDefault()},{passive:false,capture:true})}
let paused=false,cfgFrom='';
function openCfg(from){setTimeout(()=>guide('cfg'),60);cfgFrom=from;$('cfV').textContent='CRUX : BEYOND THE HOLD · '+VER;fxUI();$('cfg').style.display='flex'}
function closeCfg(){$('cfg').style.display='none';if(cfgFrom==='pm')pause(true)}
$('cfX').onclick=closeCfg;$('tCfg').onclick=()=>openCfg('home');$('cfTut').onclick=()=>{$('cfg').style.display='none';hideTitle();pause(false);tutStart()};
function pause(v){if(v&&!['play','sent','fallen','charge'].includes(state))return;if(v&&state==='charge')cancelDyn();paused=v;$('pm').style.display=v?'flex':'none';if(!v)return;$('pmN').style.display=hintCan()&&state==='play'?'':'none';const R=ROUTES[route],cp=isCamp()&&!camp.data.daily;
 $('pmT').textContent=(R&&R.nm||'').replace(/^★ /,'');$('pmL').textContent=taMode?'⏱ 코스 목록':'☷ 문제 목록';const rows=REC[RK()]||[];
 $('pmRk').innerHTML='<h3>🏆 내 기록</h3>'+(rows.length?rows.map((r,i)=>`<div><i>${i+1}</i><b>${(+r.t).toFixed(1)}s</b><span>${r.m}무브</span></div>`).join(''):'<p>아직 완등 기록이 없습니다</p>')+(cp&&CP[camp.id]?`<div class="ps">${'★'.repeat(starSum(CP[camp.id].s))}<s>${'★'.repeat(3-starSum(CP[camp.id].s))}</s></div>`:'')}
$('pmGo').onclick=()=>pause(false);$('pmR').onclick=()=>{pause(false);retry()};$('pmS').onclick=()=>{$('pm').style.display='none';openCfg('pm')};$('pmH').onclick=()=>{pause(false);openTitle()};$('pmL').onclick=()=>{const t=taMode;pause(false);t?openTA():openCamp()};
$('pm').onclick=e=>{if(e.target===$('pm'))pause(false)};
fxUI();applyGfx();

// ---------- route setter ----------
const ROLE={'':'없음',lh:'왼손 시작',rh:'오른손 시작',h2:'양손 시작',lf:'왼발 시작',rf:'오른발 시작',top:'TOP'};
let setTy='jug',setCol='green';
const bodyMeshes=[...segs.flat(),...joints.flat(),...ends,torso,pelvis,neck,head,bag,tail,reachS,marker];
function setterUI(on){cdT=0;cdn.style.opacity=0;document.body.classList.toggle('setmode',on);drawer(on);$('setter').style.display=on?'grid':'none';$('limbs').style.display=on?'none':'flex';$('setB').classList.toggle('on',on);bodyMeshes.forEach(m=>m.visible=!on);bodySync(on);if(!on)$('hover').style.display='none'}
function enterSetter(){if(state==='set')return exitSetter();state='set';dyn=null;$('dyn').style.display='none';$('ov').style.display='none';setterUI(true);
 $('rname').value=tr(draft.name);commit(false);focusPan(draft.holds[0]?draft.holds[0].p:([1,4,6].includes(route)?1:0));camS.dist=5.6;camS.ph=.12;camS.th=0;setTimeout(()=>{if(state==='set')guide('setter')},350)}
$('stHm').onclick=()=>{const b=document.querySelector('#setter [data-end],#sExit');if(b)b.click();else openTitle()};
function exitSetter(){reset(custom&&route===2?2:route===2?0:route)}
let HIST=[],lastSnap=JSON.stringify(draft);
function commit(save=true){if(save){HIST.push(lastSnap);if(HIST.length>60)HIST.shift();LS.set('crux.draft.v1',draft)}lastSnap=JSON.stringify(draft);buildFrom(draft,'draft');setEnv(envArg(draft.env));
 if(stSel!=null&&!draft.holds[stSel])stSel=null;
 for(const h of holds)if(h.di===stSel)h.mesh.material.emissive.setHex(0x8a6a00);setterInfo()}
let curPan=0;function focusPan(pi){curPan=pi;const pn=PAN[pi];camS.setT.copy(wallPt(pn,pn.x0+2.25,2.2))}
const ROCKC=['granite','sand','rust','black'];
function setterInfo(){const rk=draft.env==='rock';document.querySelectorAll('#setter [data-c]').forEach(b=>b.style.display=(ROCKC.includes(b.dataset.c)===rk)||b.dataset.c==='black'?'':'none');const vb=document.querySelector('#setter [data-ty=volume]');if(vb)vb.style.display=rk?'none':'';if(rk&&setTy==='volume')setTy='jug';if(rk&&!ROCKC.includes(setCol))setCol='granite';if(!rk&&ROCKC.includes(setCol)&&setCol!=='black')setCol='green';
 const d=stSel!=null?draft.holds[stSel]:null,r=d?d.role:null;
 document.querySelectorAll('#setter [data-ty]').forEach(b=>b.classList.toggle('on',b.dataset.ty===(d?d.ty:setTy)));
 document.querySelectorAll('#setter [data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===setCol));
 document.querySelectorAll('#setter [data-role]').forEach(b=>{b.disabled=!d;b.classList.toggle('on',!!d&&b.dataset.role===r)});
 document.querySelectorAll('#setter [data-env]').forEach(b=>b.classList.toggle('on',b.dataset.env===(draft.env||'gym')));$('sUD').style.display=draft.env==='lead'?'':'none';$('sUndo').disabled=!HIST.length;$('sSm').disabled=$('sBg').disabled=!(d&&d.ty==='volume');
 $('sSave').textContent=!wallDirty()&&draft.holds.length?'✓ 저장됨':'💾 벽 저장';
 const sl=$('sLib');sl.replaceChildren(...[{id:'',name:'— 저장된 루트 불러오기 —'},...LIB].map(x=>{const o=document.createElement('option');o.value=x.id;o.textContent=x.id&&x.id===draft.id?'● '+x.name+' (편집 중)':x.name;return o}));sl.value='';
 const has=k=>draft.holds.some(x=>x.role===k),ok=(has('h2')||(has('lh')&&has('rh')))&&has('lf')&&has('rf')&&has('top');
 $('sInfo').textContent=`홀드 ${draft.holds.length}개 · ${d?'선택: '+CNM[d.col]+' '+TYPES[d.ty].nm+' ('+ROLE[d.role]+')':'선택 없음'} · ${ok?'테스트 가능':'시작 손·발과 TOP을 지정하세요'}`}
const setWalls=()=>draft.env==='lead'?[TALLW[3]]:wallMeshes;
function setterPick(e){mp.set(ex(e)/VW()*2-1,-ey(e)/VH()*2+1);ray.setFromCamera(mp,cam);return ray.intersectObjects([...holdMeshes,...setWalls()])[0]}
function setterClick(e){const hit=setterPick(e);if(!hit)return;
 const h=hit.object.userData.h;let z=0;
 if(h&&(h.type!=='volume'||setTy==='volume')){stSel=h.di;commit(false);return}
 const pn=h?h.pan:hit.object.userData.pn;if(pn.id!==curPan){curPan=pn.id;focusPan(curPan)}const s=THREE.MathUtils.clamp(hit.point.x,pn.x0+.1,pn.x0+4.4),t=THREE.MathUtils.clamp(hit.point.dot(pn.u),.25,pn.h-.15);
 if(h)z=THREE.MathUtils.clamp(hit.point.dot(pn.n)-wallPt(pn,s,t).dot(pn.n)-.012,.02,.6);
 if(h&&setTy==='foot'&&0)return;
 if(draft.holds.some(d=>d.p===pn.id&&(!h||d.ty!=='volume')&&Math.abs((d.z||0)-z)<.15&&Math.hypot(d.s-s,d.t-t)<.12))return toast('다른 홀드와 너무 가깝습니다');
 if(draft.holds.length>=150)return toast('홀드는 150개까지 놓을 수 있습니다');
 const nd={p:pn.id,s,t,ty:setTy,col:setCol,rot:NOROT(setTy)?0:(Math.random()-.5)*.3,sd:(Math.random()*1e9|0)+1,role:''};if(z)nd.z=z;draft.holds.push(nd);stSel=draft.holds.length-1;commit()}
function setterHover(e){const hit=setterPick(e),tip=$('hover');if(!hit){tip.style.display='none';return}
 const h=hit.object.userData.h;tip.style.display='block';tip.style.left=Math.min(ex(e)+14,VW()-270)+'px';tip.style.top=ey(e)+10+'px';
 tip.textContent=h?`${CNM[h.col]} ${TYPES[h.type].nm}${h.type==='volume'?' ×'+h.sc:''} · ${ROLE[draft.holds[h.di]?.role||'']} · 클릭해서 선택`:`${hit.object.userData.pn.nm} · 클릭해서 ${CNM[setCol]} ${TYPES[setTy].nm} 배치`;if(h&&h.type==='volume'&&setTy!=='volume')tip.textContent=`볼륨 위에 ${TYPES[setTy].nm} 배치 (볼륨 선택: 홀드 종류를 볼륨으로)`}
const wyD=d=>{const pn=PAN[d.p];return wallPt(pn,d.s,d.t).y+pn.n.y*(d.z||0)};
function startLow(d,r){const mt=draft.env==='rock'?.12:.32,y=wyD(d),foot=r==='lf'||r==='rf';return y<mt+(foot?.08:.95)}
function setRole(r){const d=draft.holds[stSel];if(!d)return;
 if(['lh','rh','h2','lf','rf'].includes(r)&&d.role!==r&&startLow(d,r))return toast((r==='lf'||r==='rf'?'발 시작 홀드가 매트에 너무 가깝습니다':'손 시작 홀드가 너무 낮아 시작 자세가 바닥에 닿습니다')+' — 더 높은 곳에 놓으세요');
 if(d.role===r)d.role='';else{const clash={lh:['lh','h2'],rh:['rh','h2'],h2:['lh','rh','h2'],lf:['lf'],rf:['rf'],top:['top']}[r]||[];
  for(const x of draft.holds)if(clash.includes(x.role))x.role='';d.role=r}commit()}
function undo(){if(!HIST.length)return toast('되돌릴 작업이 없습니다');draft=JSON.parse(HIST.pop());lastSnap=JSON.stringify(draft);stSel=null;$('rname').value=draft.name;LS.set('crux.draft.v1',draft);commit(false)}
function rotHold(){const d=draft.holds[stSel];if(d){d.rot+=Math.PI/12;commit()}}
function delHold(){if(stSel==null)return;const v=draft.holds[stSel];
 if(v&&v.ty==='volume'){const w=TYPES.volume.dim[0]*1.3*(v.sc||1),hh=TYPES.volume.dim[1]*1.3*(v.sc||1);draft.holds=draft.holds.filter((d,i)=>i!==stSel&&!(d.p===v.p&&(d.z||0)>0&&Math.abs(d.s-v.s)<w&&Math.abs(d.t-v.t)<hh))}
 else draft.holds.splice(stSel,1);stSel=null;commit()}
function testRoute(){const has=k=>draft.holds.some(x=>x.role===k);
 if(!((has('h2')||(has('lh')&&has('rh')))&&has('lf')&&has('rf')&&has('top')))return toast('시작 손·발 4곳과 TOP을 먼저 지정하세요');
 const prev=custom;custom=structuredClone(draft);layout='';reset(2);
 const err=solve(contacts(),P,20).err,lowY=draft.holds.some(x=>['lh','rh','h2','lf','rf'].includes(x.role)&&startLow(x,x.role));if(lowY){custom=prev;layout='';enterSetter();return toast('시작 홀드가 바닥(매트)에 너무 가까워 시작하자마자 추락합니다 — 시작 홀드를 더 높이 지정하세요')}if(P.y<(draft.env==='rock'?.12:.32)+.62){custom=prev;layout='';enterSetter();return toast('시작 자세에서 몸이 바닥에 닿습니다 — 시작 홀드를 더 높이 지정하세요')}if(err>.05){custom=prev;layout='';enterSetter();toast(`시작 자세가 불가능합니다 (${Math.round(err*100)}cm 부족) — 시작 홀드 간격을 줄이세요`)}
 else toast('테스트 플레이 시작: ★ '+custom.name)}
// saving never needs a finished route: unfinished walls stay in the list and show up in time attack once playable
const playable=d=>{const has=k=>d.holds.some(x=>x.role===k);return(has('h2')||(has('lh')&&has('rh')))&&has('lf')&&has('rf')&&has('top')};
const wallKey=d=>JSON.stringify([d.name,d.env||'gym',d.holds]);
const wallDirty=()=>{const o=LIB.find(x=>x.id===draft.id);return draft.holds.length>0&&(!o||wallKey(o)!==wallKey(draft))};
function saveWall(){if(!draft.holds.length)return toast('홀드를 먼저 배치하세요');if(!draft.id)draft.id=Math.random().toString(36).slice(2,10);draft.name=($('rname').value.trim()||'내 루트').slice(0,24);$('rname').value=draft.name;
 const o=structuredClone({...draft,alt:undefined});delete o.alt;const i=LIB.findIndex(x=>x.id===o.id);if(i>=0)LIB[i]=o;else{if(LIB.length>=30)return toast('벽은 30개까지 저장됩니다. 하나를 지운 뒤 다시 시도하세요');LIB.push(o)}
 LS.set('crux.lib.v1',LIB);LS.set('crux.draft.v1',draft);if(playable(o))custom=o;renderRoutes();setterInfo();toast((i>=0?'다시 저장했습니다: ':'저장했습니다: ')+o.name+(playable(o)?' · 타임어택에서 플레이할 수 있어요':' · 시작 손·발과 TOP을 정하면 플레이할 수 있어요'),2800)}
let delArm=0;
$('setter').innerHTML=`<label class="sh" for="rname">벽 이름</label><input id="rname" maxlength="24"><div class="row"><button id="sSave" class="on">💾 벽 저장</button><button class="qm" data-gd="setter" aria-label="도움말"></button><button id="sTest">▶ 테스트 플레이</button></div><div class="row"><button id="sShare">🔗 링크로 공유</button></div><div class="sh">홀드 종류</div><div class="row">${Object.keys(TYPES).map(k=>`<button data-ty="${k}">${TYPES[k].nm}</button>`).join('')}</div>
<div class="sh">문제 색 (모든 홀드 동일)</div><div class="row">${Object.keys(COL).filter(k=>CNM[k]).map(k=>`<button data-c="${k}" title="${CNM[k]}" aria-label="${CNM[k]}" class="sw" style="background:#${COL[k].toString(16).padStart(6,'0')}"></button>`).join('')}</div>
<div class="sh">선택한 홀드 역할</div><div class="row">${Object.keys(ROLE).filter(k=>k).map(k=>`<button data-role="${k}">${ROLE[k]}</button>`).join('')}</div>
<div class="sh">벽 환경</div><div class="row"><button data-env="gym">🏢 실내 짐</button><button data-env="rock">⛰ 자연 암벽</button><button data-env="lead">🪢 리드 벽</button></div><div class="row" id="sUD"><button id="sUp">▲ 위로 1.5m</button><button id="sDn">▼ 아래로 1.5m</button></div>
<div class="row"><button id="sRot">\ue017 회전</button><button id="sDel">\ue016 삭제</button><button id="sUndo">↶ 되돌리기</button></div>
<div class="row"><button id="sSm">볼륨 작게 −</button><button id="sBg">볼륨 크게 ＋</button></div>
<div class="sh">저장한 벽</div><select id="sLib" aria-label="저장된 루트"></select><div class="row"><button id="sNew">＋ 새 루트</button><button id="sRm">저장 목록에서 삭제</button></div>
<div class="row"><button id="sClr">벽 비우기</button><button id="sDef">기본 벽 가져오기</button></div><div class="row"><button id="sExit" class="on">저장하고 홈으로</button></div>
<div class="sub" id="sInfo"></div><div class="sub">빈 벽 클릭 = 배치 · 선택한 홀드 끌기 = 이동 · Ctrl+Z 되돌리기 · 💾 벽 저장으로 보관(최대 30개)</div>`;
document.querySelectorAll('#setter [data-ty]').forEach(b=>b.onclick=()=>{setTy=b.dataset.ty;let d=draft.holds[stSel];if(d&&d.ty==='volume'&&setTy!=='volume'){stSel=null;d=null;toast('볼륨 위를 눌러 홀드를 올려 보세요')}if(d){d.ty=setTy;commit()}else{commit(false)}});
document.querySelectorAll('#setter [data-c]').forEach(b=>b.onclick=()=>{setCol=b.dataset.c;draft.holds.forEach(d=>d.col=setCol);commit()});
document.querySelectorAll('#setter [data-role]').forEach(b=>b.onclick=()=>setRole(b.dataset.role));
document.querySelectorAll('#setter [data-env]').forEach(b=>b.onclick=()=>{const ne=b.dataset.env,ce=draft.env||'gym';if(ne===ce)return;draft.alt=draft.alt||{};draft.alt[ce]=draft.holds;draft.holds=draft.alt[ne]||[];draft.env=ne;stSel=null;HIST=[];setCol=draft.holds[0]?draft.holds[0].col:(ne==='rock'?'granite':'green');commit();focusPan(draft.holds[0]?draft.holds[0].p:ne==='lead'?3:0);camS.dist=ne==='lead'?7:5.6;toast(ne==='rock'?'자연 암벽에서 세팅합니다':ne==='lead'?'15m 리드 벽(12°)에서 세팅합니다 · ▲▼ 버튼이나 W/S로 위아래 이동':'실내 짐에서 세팅합니다')});
$('sUp').onclick=()=>{camS.setT.y=Math.min(14.6,camS.setT.y+1.5)};$('sDn').onclick=()=>{camS.setT.y=Math.max(.5,camS.setT.y-1.5)};
$('sUndo').onclick=undo;
const volSz=k=>{const d=draft.holds[stSel];if(!d||d.ty!=='volume')return toast('볼륨을 먼저 선택하세요');d.sc=Math.round(THREE.MathUtils.clamp((d.sc||1)+k,.6,1.8)*10)/10;commit();toast('볼륨 크기 ×'+d.sc)};$('sSm').onclick=()=>volSz(-.2);$('sBg').onclick=()=>volSz(.2);$('sNew').onclick=()=>{draft={id:Math.random().toString(36).slice(2,10),env:draft.env,name:'새 루트',holds:[]};stSel=null;$('rname').value=draft.name;commit();toast('새 루트를 시작합니다')};
$('sLib').onchange=e=>{const o=LIB.find(x=>x.id===e.target.value);if(!o)return;draft=structuredClone(o);stSel=null;$('rname').value=draft.name;commit();toast('불러옴: '+o.name)};
$('sRm').onclick=()=>{const i=LIB.findIndex(x=>x.id===draft.id);if(i<0)return toast('아직 목록에 저장되지 않은 루트입니다');if(Date.now()-delArm>2500){delArm=Date.now();return toast('한 번 더 누르면 목록에서 삭제합니다')}
 LIB.splice(i,1);LS.set('crux.lib.v1',LIB);if(custom&&custom.id===draft.id)custom=LIB.find(playable)||null;renderRoutes();setterInfo();toast('목록에서 삭제했습니다 (편집 중인 내용은 남아 있음)')};
$('sRot').onclick=rotHold;$('sDel').onclick=delHold;$('sTest').onclick=testRoute;$('sExit').onclick=()=>{if(draft.holds.length&&wallDirty())saveWall();openTitle()};$('setB').onclick=enterSetter;
$('rname').oninput=e=>{draft.name=e.target.value.slice(0,24);LS.set('crux.draft.v1',draft);$('sSave').textContent=wallDirty()?'💾 벽 저장':'✓ 저장됨'};
$('sSave').onclick=()=>saveWall();$('sShare').onclick=()=>{draft.name=($('rname').value.trim()||'내 루트').slice(0,24);if(draft.holds.some(x=>['lh','rh','h2','lf','rf'].includes(x.role)&&startLow(x,x.role)))return toast('시작 홀드가 바닥(매트)에 너무 가까워 시작하자마자 추락합니다 — 시작 홀드를 더 높이 지정하세요');if(plOK(draft)&&wallDirty())saveWall();shareWall(draft)};
$('sClr').onclick=()=>{draft.holds=[];stSel=null;commit()};
$('sDef').onclick=()=>{draft.holds=structuredClone(defaultData);stSel=null;commit();toast('기본 벽의 홀드를 가져왔습니다 (역할은 비어 있음)')};

// ---------- character ----------
const CDEF={name:LANG!=='ko'?EL('Climber'):'클라이머',g:'m',h:175,ape:2,wt:68,grip:45,end:5,skin:0xe3b48f,shirt:0xe2543a,pant:0x2b3440,hairc:0x2a1d16,hs:0,hat:0,tp:0,bt:1,fs:0,ey:0,no:0,mo:0,br:0,shoe:0xf0b321,cos:0,gl:0,sho:0,ck:0,fx:0,hd:0,bk:0,hx:0,ei:0,vc:0,hatc:0x2f3540,bagc:0x2f8f9e};
const PAL={skin:[0xf6d7bb,0xe3b48f,0xd9a57e,0xb07a52,0x7a4e30,0x56351f],shirt:[0xe2543a,0x2f7de1,0x36b37e,0xf2c230,0x8a5cd6,0xef7fae,0xf2f2f2,0x23252b],pant:[0x2b3440,0x1a1a1a,0x6b6f76,0x55402e,0x3d5a80,0x6b7a4a,0xb9a58a,0x8c2f39],hairc:[0x17120f,0x2a1d16,0x5a3a22,0x8c5a2e,0xc9a35b,0x9aa0a8,0xb5432e,0xe58fb0,0x3f6fb5],shoe:[0xf0b321,0xe2543a,0x2f7de1,0x36b37e,0xf2f2f2,0x2b2b31],hatc:[0x2f3540,0xe2543a,0xf2c230,0x2f7de1,0xf2f2f2,0x6b7a4a],bagc:[0x2f8f9e,0xe07a24,0x8a5cd6,0x36b37e,0xd7263d,0x3a3f48]};
const OPT={fs:['계란형','둥근형','브이라인','긴 얼굴','광대형','각진형'],ey:['기본 눈','크고 둥근 눈','고양이 눈','강아지 눈','무쌍','깊은 눈','나른한 눈','여우 눈','초롱초롱한 눈'],no:['기본 코','작은 코','오똑한 코','넓은 코','매부리코'],mo:['기본 입','도톰한 입','얇은 입','작은 입','큰 입','웃는 입'],br:['자연 눈썹','아치 눈썹','일자 눈썹','얇은 눈썹','짙은 눈썹'],hs:['크롭컷','버즈컷','가르마','펌','포니테일','단발','똥머리','슬릭백','긴 생머리','땋은 머리','레이어드 단발','숏컷','긴 웨이브','모히칸','아프로','뾰족 머리'],hat:['없음','비니','캡모자','버킷햇','헬멧','뒤로 쓴 캡'],tp:['나시','반팔','크롭탑','긴팔'],bt:['숏팬츠','반바지','레깅스','긴바지'],cos:['없음','러너 스트라이프','포레스트 카모','네온 서킷','대표팀 져지','용암','오로라','갤럭시','골드 마스터','레전드','레드 체크','타이다이','호랑이','얼음 결정','카본 레이서','벚꽃','썬더','용의 비늘','턱시도','태권도복','닌자','해골','우주비행사','황금 십자 기사','메카 파일럿','아기 공룡','꿀벌','산타','파라오','불사조','심해의 빛','픽셀 히어로','홀로그램','블랙홀'],gl:['없음','스포츠','골드','아이스','레드','네온','퍼플','블랙 골드'],sho:['없음','네온 라임','크롬','용암','골드','오로라'],ck:['없음','핑크','블루','퍼플','골드','무지개'],fx:['없음','별 폭죽','벚꽃잎','불꽃','번개','황금 비','하트 이펙트','불꽃놀이','눈꽃 이펙트','네온 픽셀 이펙트'],hd:['없음','고양이 귀','토끼 귀','헤드폰','악마 뿔','천사 고리','왕관','사슴뿔','닌자 두건','우주 헬멧','꽃 화관','유니콘 뿔'],bk:['없음','천사 날개','악마 날개','빛나는 나비 날개','제트팩','영웅 망토','거북이 등껍질','크래시패드','로프 배낭','수호 구슬'],hx:['없음','파스텔 핑크 염색','스카이 블루 염색','민트 염색','실버 염색','라벤더 염색','파이어 레드 염색','골드 염색','무지개 염색'],ei:['없음','블루 렌즈','그린 렌즈','그레이 렌즈','바이올렛 렌즈','골드 렌즈','루비 렌즈','오드아이','고양이 눈동자','은하수 눈동자'],vc:['별 개수에 따라','백플립','웨이브 댄스','로봇 댄스','정중한 인사','히어로 착지','공중부양']};
function chKey(){return LS.get('crux.mode.v1')==='free'?'crux.char.f1':'crux.char.v1'}function chLoad(){const o=LS.get(chKey())||LS.get('crux.char.v1'),c={...CDEF,...(o||{})};if(o&&o.hs==null&&o.g==='f')c.hs=4;for(const k in OPT)if(!(c[k]>=0&&c[k]<OPT[k].length))c[k]=CDEF[k];if(LANG!=='ko'&&c.name==='클라이머')c.name=EL('Climber');return c}function chSave(){LS.set(chKey(),CH)}let CH=chLoad();
// ---------- animated face: real lids, brows and mouth through expression targets, eyeballs that look around ----------
const FACE=(()=>{const c={ef:0,sm:0,sh:0,gx:0,gy:0};if(!BODY)return{tick(){},c,build(){}};const mBall=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.10,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.0});
 const bg=new THREE.SphereGeometry(1,36,48).rotateX(-Math.PI/2),p=bg.attributes.position,col=[],k=new THREE.Color();for(let i=0;i<p.count;i++){const a=Math.acos(THREE.MathUtils.clamp(-p.getZ(i),-1,1)),t=Math.atan2(p.getY(i),p.getX(i));if(a<.25)k.setRGB(.003,.003,.004);else if(a<.60){const f=(a-.25)/.35;k.setRGB(.050+.085*f,.022+.040*f,.010+.014*f).multiplyScalar(.75+.45*Math.abs(Math.sin(t*11)))}else if(a<.67)k.setRGB(.018,.011,.009);else{const w=1-.22*THREE.MathUtils.smoothstep(p.getY(i),.10,.6);k.setRGB(.74*w,.70*w,.67*w)}col.push(k.r,k.g,k.b)}bg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 const eyes=[0,1].map(()=>{const o=new THREE.Mesh(bg.clone(),mBall);head.add(o);const g=new THREE.Mesh(new THREE.SphereGeometry(.125,10,8),new THREE.MeshBasicMaterial({color:0xffffff}));g.position.set(-.20,.25,-.955);g.scale.z=.25;o.userData.g=g;head.add(g);return o});
 let bt=1.5,lz=0;const col0=col.slice();function lens(n){if(n===lz)return;lz=n;eyes.forEach((e,q)=>{const L=n===7?LNS2[q?1:5]:LNS2[n],A=e.geometry.attributes.color;for(let i=0;i<p.count;i++){let r=col0[i*3],g=col0[i*3+1],b=col0[i*3+2];if(L){const a=Math.acos(THREE.MathUtils.clamp(-p.getZ(i),-1,1)),x=p.getX(i),y=p.getY(i),pu=n===8?(x/.075)**2+(y/.43)**2<1:a<(n===9?.15:.20);if(a<.52){if(pu)r=g=b=.003;else{const f=Math.min(1,Math.max(0,(a-.14)/.34)),t=Math.atan2(y,x),m=(.72+.5*Math.abs(Math.sin(t*11)))*(n===9&&Math.sin(t*5+a*30)>.93?3:1);r=(L[0][0]*(1-f)+L[1][0]*f)*m;g=(L[0][1]*(1-f)+L[1][1]*f)*m;b=(L[0][2]*(1-f)+L[1][2]*f)*m}}}A.setXYZ(i,r,g,b)}A.needsUpdate=true})}
 function tick(dt,want,gz){dt=Math.min(.1,Math.max(0,dt||.016));const k=1-Math.exp(-dt*9);for(const n of['ef','sm','sh'])c[n]+=((want[n]||0)-c[n])*k;c.gx+=(gz[0]-c.gx)*Math.min(1,k*1.6);c.gy+=(gz[1]-c.gy)*Math.min(1,k*1.6);
  bt-=dt||.016;if(bt<0)bt=want.sh>.5?1.2:1.6+Math.random()*3.2;const b=bt<.16?Math.sin((bt/.16)*Math.PI):0;
  const w=[Math.min(1,b),c.sm*(1-.5*c.ef),c.ef*.85,Math.max(c.sh,c.ef*.22)],T=BODY.st;for(const o of[BODY.oH,...BODY.facePart.map(f=>f.o)]){const m=o.morphTargetInfluences;if(m)for(let i=0;i<4;i++)m[i]=Math.min(1,Math.max(0,w[i]))}
  BODY.facePart[BODY.facePart.length-1].o.visible=w[3]>.3;eyes.forEach((e,i)=>{e.position.copy(T.eye[i]);e.scale.setScalar(T.er);e.rotation.set(-c.gy*.8,c.gx*.8,0);const g=e.userData.g;g.position.set(-.20,.25,-.955).multiplyScalar(T.er).add(e.position);g.scale.set(T.er,T.er,T.er*.25);g.visible=b<.4})}
 return{tick,c,lens,build(){}}})();
let BEST=LS.get('crux.best.v1')||{};
// ---------- career: what you climb with is what gets stronger ----------
var CAR=null,CTXO=null,TRN=null,CRX=null;const CST=[['f','✊','손가락 힘','악력이 천천히 닳아요'],['x','🤸','유연성','높은 발이 쉬워지고 몸이 덜 흔들려요'],['l','🦵','하체 힘','다이노와 런앤점프로 더 멀리 뛰어요'],['e','🔋','지구력','쉴 때 악력이 빨리 돌아와요']];
function car(){if(!CAR){CAR=LS.get('crux.career.v1')||{x:{f:0,x:0,l:0,e:0},n:{},mig:0};CAR.md=LS.get('crux.mode.v1')||'career';if(!CAR.cv){carCv(CAR);LS.set('crux.career.v1',{x:CAR.x,n:CAR.n,mig:CAR.mig,cv:1})}}return CAR}
function FREE(){return car().md==='free'}
const carNeed=l=>60+30*(l-1)+4*(l-1)*(l-1),carOld=l=>30+14*(l-1);
// the curve got steeper: everyone keeps the level (and the share of the bar) they already had
function carCv(c){for(const k in c.x){let v=c.x[k]||0,l=1,s=0;while(l<20&&v>=carOld(l)){v-=carOld(l);s+=carNeed(l);l++}c.x[k]=+(s+(l>=20?0:v/carOld(l)*carNeed(l))).toFixed(1)}c.cv=1}
function carLv(k){let v=car().x[k]||0,l=1;while(l<20&&v>=carNeed(l)){v-=carNeed(l);l++}return{l,v:l>=20?1:v/carNeed(l),h:l>=20?0:v,n:l>=20?0:carNeed(l)}}
const carAll=()=>CST.reduce((a,s)=>a+carLv(s[0]).l,0)-3;
// free: the sliders. career: levels. time attack, speed, lead and shared walls: one standard climber for everyone
function sctx(){if(CTXO)return CTXO;try{if(route===7||taMode||route>=8)return'std';if(FREE())return'free';if(state==='char'||isCamp())return'career'}catch(e){return FREE()?'free':'career'}return'std'}
function statNow(){const c=CH,m=sctx(),cl=THREE.MathUtils.clamp;
 if(m==='free')return{m,ape:c.ape,gm:(c.wt/68)/(c.grip/45)*(1.15-c.end*.03),rec:8*(.6+c.end*.08),pw:cl(.75+.5*(c.grip/c.wt-.4)/.4,.7,1.3),bn:1,fx:0};
 if(m==='std'){const o={m,ape:2,gm:1,rec:8,pw:1.077,bn:1,fx:0};return isLead()&&!CTXO?boostIt(o):o}
 const q=k=>carLv(k).l-1;return boostStats({m,ape:2,gm:1.04-.0232*q('f'),rec:7.7+.234*q('e'),pw:1.077+.0115*q('l'),bn:1-.018*q('x'),fx:q('x')/19})}
function applyStats(){const c=CH,k=c.h/175,s=statNow(),ka=(c.h+s.ape)/177;L.forEach(l=>{const q=l.hand?ka:k;if(l.hand){l.a=.29*q;l.b=.27*q;l.min=.12*q}else{l.a=.44*q;l.b=.42*q;l.min=(.30-.10*s.fx)*q}l.max=(l.a+l.b)*.995});
 Object.assign(B,{gm:s.gm,rec:s.rec,pw:s.pw,bn:s.bn,ctx:s.m});const w=$('who');if(w)w.textContent=`${c.name}${achTitle()?' 『'+achTitle()+'』':''} · ${c.h}cm · `+(s.m==='free'?`${LANG!=='ko'?EL('Grip'):'악력'} ${c.grip}kg`:s.m==='std'?(LANG!=='ko'?EL('Standard stats'):'표준 능력치'):`Lv.${carAll()}`)}
// the drawn body follows: stronger climbers look stronger
function lookBody(){if(FREE())return CH;const p=(carLv('f').l+carLv('l').l-2)/38,f=CH.g==='f';return Object.assign({},CH,{grip:CH.wt*(f?.56+.30*p:.62+.34*p)})}
const TRF={crimp:3,pocket:3,sloper:2.6,pinch:2.6,edge:1.6,sidepull:1.6,jug:.9,volume:1.2,horn:1.1,rail:1.4,ball:2.4,undercling:1.8,tufa:2.4,mono:3.6},TRS={f:2,x:1.35,l:1.45,e:3.7};
function trainReset(){TRN={f:0,x:0,l:0,e:0,s:new Set()}}
function trainGrab(i,h,strong){if(FREE()||route===7||!TRN||state==='char')return;const l=L[i],k=(l.hand?'h':'f')+holds.indexOf(h);if(TRN.s.has(k)&&!strong)return;const nw=!TRN.s.has(k);TRN.s.add(k);
 if(l.hand){if(nw){TRN.f+=TRF[h.type]||1;TRN.e+=1}if(strong&&nw)TRN.l+=h.cx==='rs'?0:7}
 else if(nw){const up=h.pos.y-P.y;TRN.x+=l.mode&&l.mode!=='toe'?6:up>-.45*B.k?3.5:1.2;TRN.l+=up>-.45*B.k?2.2:1.1}}
function trainEnd(sent){CRX=null;if(FREE()||route===7||!TRN||state==='char')return;const c=car(),key=(isCamp()&&!RL?camp.id:RK()),n=c.n[key]||0,mu=sent?(n===0?1.5:n<3?.6:.3):(n<3?.35:.15),t=TRN;t.e+=Math.min(tNow,120)*.06;TRN=null;const o=[],day=sent&&n===0&&isCamp()&&camp.data.daily,nt=sent&&isCamp()&&boost('nte')?2:1;
 for(const[k]of CST){const g0=t[k]*TRS[k]*mu*.6,g=nt*(day?Math.max(g0*3,(carLv(k).n||0)*(k==='f'?.15:.10),k==='f'?60:40):g0);if(g<.05){o.push({k,g:0,a:carLv(k),b:carLv(k)});continue}const a=carLv(k);c.x[k]=+(c.x[k]+g).toFixed(1);o.push({k,g,a,b:carLv(k)})}
 if(sent)c.n[key]=n+1;carSave();const up=o.filter(q=>q.b.l>q.a.l);CRX={sent,o,up};{const A1=carAll(),A0=A1-up.reduce((s,q)=>s+q.b.l-q.a.l,0),rw=rwGain(A0,A1);if(rw.length)setTimeout(()=>rwPop(rw),sent?5200:1500)}
 if(up.length)setTimeout(()=>{const s=CST.filter(z=>up.some(q=>q.k===z[0])).map(z=>z[1]+' '+T_(z[2])+' Lv.'+carLv(z[0]).l).join(' · ');toast('⬆ '+(LANG!=='ko'?EL('Level up! '):'레벨 업! ')+s,2600);SFX.warn&&SFX.send()},sent?3400:700)}
function carSave(){const c=car();LS.set('crux.career.v1',{x:c.x,n:c.n,mig:c.mig,cv:1})}
const T_=s=>LANG!=='ko'?EL(({'손가락 힘':'Fingers','유연성':'Flexibility','하체 힘':'Legs','지구력':'Endurance'}[s]||s)):s;
const carBars=(o)=>CST.map(([k,ic,nm,ds])=>{const v=carLv(k),q=o&&o.find(z=>z.k===k),up=q&&q.b.l>q.a.l;return`<div class="cb${up?' up':''}" data-nt><span>${ic} ${T_(nm)}</span><b>Lv.${v.l}${q&&q.g>=.5?` <i>+${Math.round(q.g)}</i>`:''}</b><em><u style="width:${(v.v*100).toFixed(0)}%"></u></em></div>`}).join('');
function carPanel(){const s=statNow();return`<div class="cbs">${carBars()}</div><div class="sub">${CST.map(([k,ic,,d])=>`${ic} ${d}`).join('<br>')}</div><div class="sub">등반에서 쓴 동작만큼 자랍니다. 크림프·포켓은 손가락 힘, 높은 발과 힐훅은 유연성, 점프는 하체 힘, 긴 등반은 지구력을 키워요.</div>`}
function modeUI(){const f=FREE();document.querySelectorAll('#mseg button').forEach(b=>b.classList.toggle('on',b.dataset.m===car().md));document.body.classList.toggle('free',f);$('tCamp').querySelector('.lb').textContent=f?'모든 문제':'캠페인';const tot=starTotal(),dn=Object.keys(FRD()).length;$('tStar').textContent=f?`✓ ${dn}/${ALLP.length}`:`★ ${tot}`;$('tBar').style.width=(f?dn/ALLP.length:tot/ALLP.length/3)*100+'%';$('tDaily').style.display=f?'none':'';$('tDaily').classList.toggle('dn',!!DL.done[todayKey()]);
 const nx=ALLP.find(p=>f?!FRD()[p.id]:!CP[p.id]&&probOpen(p));$('tNx').textContent=nx?`${LANG!=='ko'?EL('Next'):'다음'} ${nx.i+1}-${+nx.id.split('p')[1]+1} · V${nx.g}`:'';
 const l=carAll(),q=rwNext(),pv=[...RWL].reverse().find(r=>r[0]<=l);$('pcL').textContent=l;$('tWho').textContent=CH.name+(achTitle()?' · '+tr(achTitle()):'');$('pcS').textContent=CST.map(z=>z[1]+carLv(z[0]).l).join('  ');$('pcB').style.width=q?((l-(pv?pv[0]:1))/(q[0]-(pv?pv[0]:1))*100).toFixed(0)+'%':'100%';$('pcN').textContent=q?`Lv.${q[0]} ${T3(q[3])}`:rkName();$('tFree').textContent=f?'능력치를 마음대로 정하고 모든 문제를 열어 연습해요':''}
const esc_=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])),T2=s=>s;
var FRC=null;function FRD(){return FRC||(FRC=LS.get('crux.free.v1')||{})}
function setMode(m){if(m===car().md)return;chSave();car().md=m;LS.set('crux.mode.v1',m);CH=chLoad();chSave();campStg=null;applyChar();ccMode();modeUI();misDot()}
function ccMode(){const f=FREE();for(const k of['ape','grip','end']){const e=$('s_'+k);if(e)e.closest('label').style.display=f?'':'none'}$('ccStats').style.display=f?'':'none';$('ccWho').textContent=f?'자유 모드 캐릭터':'커리어 캐릭터'}
// earlier progress becomes a head start
function carInit(){const c=car();if(c.mig)return;const ids=Object.keys(CP).filter(id=>ALLP.some(p=>p.id===id));for(const id of ids){const p=ALLP.find(q=>q.id===id),w=24*(.6+.1*p.g);for(const[k]of CST)c.x[k]+=w*(k==='l'&&p.k?1.5:1);c.n[id]=1}for(const[k]of CST)c.x[k]=+c.x[k].toFixed(1);c.mig=1;carSave();applyChar();if(ids.length)c.note=ids.length}
function carNote(){const n=car().note;if(!n)return;car().note=0;$('crN').style.display='flex';$('crNt').textContent=LANG!=='ko'?EL('The {0} problems you have already sent were turned into training. Your stars and records are all still here.',[n]):`지금까지 완등한 ${n}문제가 훈련으로 인정됐어요. 별과 기록은 그대로입니다.`;$('crNb').innerHTML=carBars()}
const trainLine=()=>{const g=CRX.o.filter(q=>q.g>=.5);return g.length?' · '+(LANG!=='ko'?EL('Training '):'훈련 ')+g.map(q=>CST.find(z=>z[0]===q.k)[1]+'+'+Math.round(q.g)).join(' '):''};
function ctxSet(m){CTXO=m;applyStats()}
function applyChar(){const c=CH,k=c.h/175,f=c.g==='f';
 Object.assign(B,{k,sh:.5*k,sw:(f?.17:.19)*k,hw:(f?.1:.09)*k,th:Math.sqrt(c.wt/68)*(f?.9:1)});applyStats();
 mSkin.color.setHex(c.skin);mChalk.color.setHex(c.skin).lerp(new THREE.Color(0xffffff),.45);mShirt.color.setHex(c.shirt);mPant.color.setHex(c.pant);mHair.color.setHex(c.hairc);if(!BODY){hairM.visible=!f;hairF.visible=f;hairBF.visible=f}mFace.color.setHex(c.skin);bodySync();
 if(FREE())$('ccStats').innerHTML=[['팔 길이(어깨→손끝)',Math.round((L[0].a+L[0].b+.08)*100)+'cm'],['체중 대비 악력',Math.round(c.grip/c.wt*100)+'%'],['악력 소모 배율','×'+B.gm.toFixed(2)],['회복 속도',B.rec.toFixed(1)+'/s'],['다이노 거리',(1.1*B.pw).toFixed(2)+'m']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}
const SL=[['h','키',150,200,1,'cm'],['ape','암리치',-8,12,1,'cm'],['wt','체중',40,110,1,'kg'],['grip','악력',20,80,1,'kg'],['end','지구력',1,10,1,'']];
const swR=(k,n)=>`<div class="sh">${n}</div><div class="row">${PAL[k].map(c=>`<button class="sw" data-p="${k}" data-v="${c}" aria-label="${n}" style="background:#${(k==='skin'?SKV[c]||c:c).toString(16).padStart(6,'0')}"></button>`).join('')}</div>`,opR=(k,n)=>`<div class="sh">${n}</div><div class="row op">${OPT[k].map((t,i)=>`<button data-o="${k}" data-v="${i}">${t}</button>`).join('')}</div>`;
$('cc').innerHTML=`<div class="card"><div class="cch"><h2>캐릭터 꾸미기<small id="ccWho"></small></h2><button class="qm" data-gd="char" aria-label="도움말"></button><button id="ccRd">🎲 랜덤</button></div><div class="cct"><button data-tb="0"><i class="gi">\ue011</i><span>체형</span></button><button data-tb="1"><i class="gi">\ue00f</i><span>얼굴</span></button><button data-tb="2"><i class="gi">\ue010</i><span>머리</span></button><button data-tb="3"><i class="gi">\ue00e</i><span>옷</span></button></div><div class="ccb" style="display:grid;min-height:0;overflow:hidden">
<div class="ccp"><label class="sh" for="ccName">이름</label><input id="ccName" maxlength="16"><div class="sh">성별</div><div class="row"><button data-g="m">남성</button><button data-g="f">여성</button></div>
${SL.map(([k,n,a,b,st,u])=>`<label class="sl"><span>${n}</span><b id="v_${k}"></b><input type="range" id="s_${k}" min="${a}" max="${b}" step="${st}" data-u="${u}"></label>`).join('')}<div id="ccStats" class="stats"></div></div>
<div class="ccp">${swR('skin','피부')}${opR('fs','얼굴형')}${opR('ey','눈')}${opR('no','코')}${opR('mo','입')}${opR('br','눈썹')}${opR('ei','렌즈')}</div>
<div class="ccp">${opR('hs','헤어스타일')}${swR('hairc','머리 색')}${opR('hx','염색')}${opR('hat','모자')}<div id="ccHat">${swR('hatc','모자 색')}</div>${opR('hd','머리 장식')}</div>
<div class="ccp">${opR('cos','코스튬')}${opR('tp','상의')}${swR('shirt','상의 색')}${opR('bt','하의')}${swR('pant','하의 색')}${swR('shoe','암벽화 색')}${swR('bagc','초크백 색')}${opR('gl','선글라스')}${opR('sho','스페셜 암벽화')}${opR('ck','초크 이펙트')}${opR('fx','완등 이펙트')}${opR('bk','등 장식')}${opR('vc','세레모니')}</div>
</div><div class="row"><button id="ccCx">취소</button><button id="ccRst">기본값</button><button id="ccGo" class="on">완료</button></div></div>`;
let ccTab=0;function ccSetTab(i){ccTab=i;document.querySelectorAll('#cc .ccp').forEach((e,k)=>e.style.display=k===i?'grid':'none');document.querySelectorAll('#cc [data-tb]').forEach(b=>b.classList.toggle('on',+b.dataset.tb===i));document.querySelectorAll('#cc .ccp').forEach(e=>e.scrollTop=0);const fc=i===1||i===2;camS.dist=i===1?.66:i===2?1.02:3.35;camS.th=i===1?.36:i===2?.62:.42;camS.ph=fc?.13:.05;camS.tgt.copy(fc?head.position:P)}
document.querySelectorAll('#cc [data-tb]').forEach(b=>b.onclick=()=>ccSetTab(+b.dataset.tb));document.querySelectorAll('#cc [data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o,v=+b.dataset.v;if(!rwOpen(k,v)){toast(shOf(k,v)?'상점에서 살 수 있어요':LANG!=='ko'?EL('Unlocks at climber level {0}',[rwOf(k,v)[0]]):`클라이머 레벨 ${rwOf(k,v)[0]}에 열려요`);return}wearSet(k,v);ccChange()});
$('ccRd').onclick=()=>{const r=a=>a[(Math.random()*a.length)|0];for(const k in PAL)CH[k]=r(PAL[k]);for(const k in OPT)CH[k]=(Math.random()*OPT[k].length)|0;if(CH.g==='m'&&CH.tp===2)CH.tp=1;for(const k of['hat','cos','gl','sho','ck','fx'])if(!rwOpen(k,CH[k])||Math.random()<.5)CH[k]=0;for(const k in OPT)if(!rwOpen(k,CH[k])||'hd bk hx ei vc'.includes(k)&&Math.random()<.5)CH[k]=0;if(CH.hd)CH.hat=0;ccChange()};
function sexBase(){const m=[175,68,45],f=[165,56,34],to=CH.g==='f'?f:m,fr=CH.g==='f'?m:f;if(CH.h===fr[0]&&CH.wt===fr[1]&&CH.grip===fr[2])[CH.h,CH.wt,CH.grip]=to}
function ccSync(){setTimeout(slP);$('ccName').value=CH.name;document.querySelectorAll('#cc [data-g]').forEach(b=>b.classList.toggle('on',b.dataset.g===CH.g));
 SL.forEach(([k,,,,,u])=>{const e=$('s_'+k);if(k==='ape'){e.min=CH.h-8;e.max=CH.h+12;e.value=CH.h+CH.ape;$('v_'+k).textContent=(CH.h+CH.ape)+u}else{e.value=CH[k];$('v_'+k).textContent=CH[k]+u}});
 document.querySelectorAll('#cc [data-p]').forEach(b=>b.classList.toggle('on',+b.dataset.v===CH[b.dataset.p]));document.querySelectorAll('#cc [data-o]').forEach(b=>{b.classList.toggle('on',+b.dataset.v===(CH[b.dataset.o]|0));{const ok=rwOpen(b.dataset.o,+b.dataset.v);b.classList.toggle('lk',!ok);if(!ok&&!b.dataset.lk){b.dataset.lk=1;b.insertAdjacentHTML('beforeend',` <small data-nt>${shOf(b.dataset.o,+b.dataset.v)?'🪙':'🔒'+rwOf(b.dataset.o,+b.dataset.v)[0]}</small>`)}else if(ok&&b.dataset.lk){delete b.dataset.lk;b.querySelector('small')?.remove()}}if(b.dataset.o==='tp'&&b.dataset.v==='2')b.style.display=CH.g==='f'?'':'none'});$('ccHat').style.display=CH.hat?'':'none';ccMode()}
function ccChange(){chSave();applyChar();ccSync();if(state!=='set'){const was=PRV,c0={th:camS.th,ph:camS.ph,d:camS.dist,t:camS.tgt.clone()};if(!was)reset(0);state='char';PRV=true;L.forEach(l=>{l.hold=null;l.mv=null;l.flag=false;l.knee=null;l.st=100});P.set(-2.3,MAT_TOP+.085+.852*B.k,1.75);F=ccF();WB.on=false;pose(0);if(was){camS.th=c0.th;camS.ph=c0.ph;camS.dist=c0.d}else{camS.tgt.copy(P)}}}
$('ccName').oninput=e=>{CH.name=e.target.value.trim().slice(0,16)||CDEF.name;chSave();applyChar()};
document.querySelectorAll('#cc [data-g]').forEach(b=>b.onclick=()=>{if(CH.g===b.dataset.g)return;CH.g=b.dataset.g;sexBase();if(CH.g==='f'&&CH.hs===0)CH.hs=4;else if(CH.g==='m'&&CH.hs===4)CH.hs=0;if(CH.g==='m'&&CH.tp===2)CH.tp=0;ccChange()});
SL.forEach(([k])=>$('s_'+k).oninput=e=>{CH[k]=k==='ape'?+e.target.value-CH.h:+e.target.value;ccChange()});
document.querySelectorAll('#cc [data-p]').forEach(b=>b.onclick=()=>{CH[b.dataset.p]=+b.dataset.v;ccChange()});
$('ccRst').onclick=()=>{CH={...CDEF,name:CH.name,g:CH.g,hs:CH.g==='f'?4:0};sexBase();ccChange()};
let ccOld=null;function ccCancel(){if(ccOld){CH={...ccOld};chSave();applyChar()}$('cc').style.display='none';openTitle();toast('변경을 취소했습니다')}
var CCR={r:0,g:0};
function ccF(){const a=camS.th+CCR.r;return{u:V(0,1,0),n:V(-Math.sin(a),0,-Math.cos(a))}}
function ccTurn(dt){const d=CCR.g-CCR.r;CCR.r+=d*(1-Math.exp(-11*dt));F=ccF();const q=((CCR.g/6.2832%1)+1)%1,b=q<.125||q>.875?0:q>.375&&q<.625?2:1;if(CCR.b!==b){CCR.b=b;document.querySelectorAll('#ccV button').forEach((e,i)=>e.classList.toggle('on',i===b))}}
$('cc').insertAdjacentHTML('beforeend','<div id="ccV"><span>옆으로 끌면 캐릭터가 돌아가요</span><div><button data-cv="0">앞모습</button><button data-cv="1">옆모습</button><button data-cv="2">뒷모습</button></div></div>');
$('ccV').querySelectorAll('button').forEach(b=>b.onclick=()=>{const t=+b.dataset.cv*Math.PI/2;let d=(t-CCR.g)%6.2832;if(d>3.1417)d-=6.2832;if(d<-3.1417)d+=6.2832;CCR.g+=d});
function openChar(){CCR.r=CCR.g=0;CCR.b=-1;ccOld={...CH};$('title').style.display='none';closeCamp();closeTA();if(state==='set')setterUI(false);$('cc').style.display='flex';PRV=false;ccSync();ccChange();ccSetTab(0);guide('char')}
$('ccCx').onclick=ccCancel;$('ccGo').onclick=()=>{$('cc').style.display='none';chSave();openTitle()};$('ccB').onclick=()=>{drawer(false);openChar()};

// ---------- personal records (top 5 per route, this device only) ----------
function hashStr(x){let h=2166136261;for(let i=0;i<x.length;i++){h^=x.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)}
const rkOf=(i,d)=>i===9?'r9_'+LEADG:i===2&&d&&d.rk0?d.rk0:i===2&&d?'c'+hashStr((d.env==='rock'?'R':'')+JSON.stringify(d.holds.map(h=>[h.p,+h.s.toFixed(2),+h.t.toFixed(2),h.ty,h.role]))):'r'+i;
const RK=()=>RL?'rl'+RL.k:(FREE()&&!taMode&&route===2?'f':'')+rkOf(route,custom);
let REC=LS.get('crux.rec.v1');
if(!REC||typeof REC!=='object'){REC={};for(const k of Object.keys(BEST))if(/^r\d$/.test(k)&&isFinite(BEST[k].t))REC[k]=[{t:+BEST[k].t,m:BEST[k].m|0,n:String(BEST[k].n||'').slice(0,16),h:0,d:0}]}
let rankOpen=false,lastRec=null;
function addRecord(t,m){if(!(t>=1)||route===7)return -1;const k=RK(),r={t,m,n:CH.name,h:CH.h,d:Date.now()};
 const a=[...(REC[k]||[]),r].sort((x,y)=>x.t-y.t||x.m-y.m).slice(0,5);REC[k]=a;LS.set('crux.rec.v1',REC);lastRec=a.includes(r)?r:null;return a.indexOf(r)}
function openRank(on){rankOpen=on??!rankOpen;$('rank').style.display=rankOpen?'block':'none';$('rkB').classList.toggle('on',rankOpen);renderRank()}
function renderRank(){if(!rankOpen)return;const rows=REC[RK()]||[];
 $('rkT').textContent=route===2&&custom?'★ '+custom.name:ROUTES[route]?ROUTES[route].nm:'';
 $('rkL').replaceChildren(...rows.map((r,i)=>{const li=document.createElement('li');if(lastRec&&r.d===lastRec.d&&r.t===lastRec.t)li.className='me';
  const a=document.createElement('i'),n=document.createElement('span'),t=document.createElement('b'),dt=r.d?new Date(r.d):null;
  a.textContent=i+1;n.textContent=`${r.n} · ${r.m}무브${dt?' · '+(dt.getMonth()+1)+'/'+dt.getDate():''}`;t.textContent=(+r.t).toFixed(1)+'s';li.append(a,n,t);return li}));
 $('rkS').textContent=rows.length?'이 기기에만 저장됩니다':'아직 완등 기록이 없습니다'}
$('rkB').onclick=()=>openRank();

// ---------- tutorial ----------
const TUTD={name:'튜토리얼',env:'gym',holds:[[-2.45,1.70,'jug','lh'],[-2.0,1.65,'jug','rh'],[-2.45,.42,'foot','lf'],[-2.0,.45,'foot','rf'],
 [-1.85,2.3,'jug','','t1'],[-1.7,1.05,'foot','','t2'],[-2.5,2.4,'jug','','t3'],[-2.5,1.0,'foot','','t4'],[-2.15,3.5,'jug','top','top']]
 .map(([s,t,ty,role,tg],i)=>({p:0,s,t,ty,col:'yellow',rot:0,sd:i+11,role,tg}))};
const TG=k=>holds.find(h=>h.tg===k);
const TUT=[
 {a:{li:1,g:'t1'},t:'오른손을 꾹 누른 채 빛나는 홀드까지 끌어다 놓으세요. 이런 큰 홀드가 저그예요. 손잡이처럼 깊어서 잡기 쉬워요.',ok:()=>L[1].hold===TG('t1')},
 {a:{li:3,g:'t2'},t:'발도 똑같아요. 오른발을 빛나는 작은 발판까지 끌어다 놓으세요. 이건 풋칩이에요. 발로 버텨야 팔이 덜 지칩니다.',ok:()=>L[3].hold===TG('t2')},
 {a:{li:0,g:'t3'},t:'왼손도 위로 끌어 올리세요. 왼쪽 아래 초록 고리가 그 손에 남은 힘입니다.',ok:()=>L[0].hold===TG('t3')},
 {a:{li:2,g:'t4'},t:'왼발도 끌어 올려서 몸을 안정시키세요.',ok:()=>L[2].hold===TG('t4')},
 {a:{li:0,rel:1},t:'이번엔 놓기! 왼손을 홀드가 없는 바깥 빈 곳으로 끌어다 놓으면 손이 떨어집니다. 뗀 손은 힘이 회복돼요. 발도 같은 방법으로 놓습니다.',ok:()=>!L[0].hold&&!L[0].mv},
 {a:{li:0,g:'t3'},t:'잘 쉬었어요. 왼손을 다시 홀드로 끌어다 잡으세요.',ok:()=>L[0].hold===TG('t3')},
 {a:{li:3,flag:1},t:'디딜 곳이 없으면 플래그! 오른쪽 아래 플래그 버튼을 누르면 한 발을 떼고 옆으로 뻗어, 몸이 돌아가지 않게 균형을 잡습니다.',ok:()=>L[3].flag},
 {a:{hand:1,g:'top'},t:'TOP은 멀어서 점프해야 해요. 손을 TOP까지 끌어다 놓고, 바늘이 초록 칸에 올 때 화면을 누르세요!',ok:()=>L[0].hold===TG('top')||L[1].hold===TG('top')},
 {a:{hand:1,g:'top'},t:'잡았다! 남은 손도 TOP으로 끌어다 놓아 두 손을 모으면 완등!',ok:()=>state==='sent'}];
const tutHand=()=>L[0].hold===TG('top')?1:L[1].hold===TG('top')?0:1;
const tut={on:false,i:0,th0:0,d0:0};
function tutGate(li,h){if(!tut.on||route!==7)return true;const a=TUT[tut.i].a;if(!a)return true;
 if(a.rel){toast('튜토리얼: 왼손을 홀드 바깥 빈 곳으로 끌어다 놓으세요');return false}if(a.flag){toast('튜토리얼: 플래그 버튼을 누르세요');return false}
 if(a.li!=null&&li!==a.li){toast('튜토리얼: '+L[a.li].nm+'을(를) 움직일 차례입니다');return false}
 if(a.hand&&!L[li].hand){toast('튜토리얼: 손으로 해 보세요');return false}
 if(h!==TG(a.g)){toast('튜토리얼: 빛나는 홀드로 옮기세요');return false}return true}
const tutRing=new THREE.Mesh(new THREE.TorusGeometry(.13,.012,8,32),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true}));tutRing.visible=false;scene.add(tutRing);
function tutShow(){const st=TUT[tut.i];$('tut').style.display='block';$('tutN').textContent=`튜토리얼 ${tut.i+1} / ${TUT.length}`;$('tutT').textContent=st.t}
function tutStart(){tut.on=true;tut.i=0;$('cc').style.display='none';reset(7);tut.th0=camS.th;tut.d0=camS.dist;tutShow()}
function tutRedo(){if(!tut.on||route!==7||!['fall','fallen'].includes(state))return;const k=Math.min(tut.i,7);reset(7);tut.i=k;for(let i=0;i<k;i++)tutApply(i);P=solve(contacts(),P,300).P;pose(0);camS.tgt.copy(P);tutShow();toast('괜찮아요! 이 동작부터 다시 해 봐요')}
function tutApply(i){const a=TUT[i].a;if(a.rel)L[a.li].hold=null;else if(a.g&&a.li!=null){L[a.li].mv=null;L[a.li].hold=TG(a.g);USED.add(TG(a.g))}}
function tutEnd(silent){if(!tut.on)return;tut.on=false;tutRing.visible=false;$('tut').style.display='none';if(!silent)openTitle()}
function tutDone(){celebrate(4200);LS.set('crux.tut.done',1);tut.on=false;tutRing.visible=false;$('tut').style.display='none';
 showOv('튜토리얼 완료!','첫 완등을 축하해요! 이제 캠페인에 도전해 보세요. 캐릭터는 홈에서 꾸밀 수 있어요.');$('ovB').textContent='🏠 홈으로';$('ovB').onclick=openTitle;$('ovH').style.display='none';$('ov').style.display='none';clearTimeout(tut.h);tut.h=setTimeout(()=>{if(route!==7||state!=='sent')return;$('ov').style.display='grid';tut.h=setTimeout(()=>{if(route===7&&state==='sent')openTitle()},2600)},2000)}
const fgv=V();
function tutTick(){const fg=$('fing');if(!tut.on||route!==7){if(fg.style.display!=='none'||tut.gl){fg.style.display='none';$('flagB').classList.remove('gl');tut.gl=0}return}tut.gl=1;$('tut').style.visibility=state==='charge'?'hidden':'visible';const st=TUT[tut.i];
 if(st.ok()){if(tut.i<TUT.length-1){tut.i++;tutShow();toast('좋아요!')}}
 const A=TUT[tut.i].a,g=A.g&&TG(A.g),hl=A.li!=null?A.li:tutHand();tutRing.visible=!!g&&state!=='fallen';$('flagB').classList.toggle('gl',!!A.flag);
 if(g){tutRing.position.copy(g.pos).addScaledVector(g.pan.n,.03);tutRing.quaternion.setFromRotationMatrix(basis(V(1,0,0),g.pan.u,g.pan.n));const k=1+.15*Math.sin(performance.now()/180);tutRing.scale.setScalar(k);g.mesh.material.emissive.setHex(0x6a5200);fgv.copy(g.pos).project(cam)}
 const on=state==='play'&&!L.some(l=>l.mv)&&!(down&&down.drag)&&fgv.z<1;fg.style.display=on?'block':'none';fg.classList.toggle('dg',!A.flag);if(!on)return;
 const sx=v=>(v.x+1)/2*VW(),sy=v=>(1-v.y)/2*VH(),ln=$('fgl');
 if(A.flag){const e=$('flagB'),f=scrOf(e);ln.style.display='none';fg.style.transform=`translate(${f.x}px,${f.y}px)`;return}
 fgs.copy(ends[hl].position).project(cam);const x0=sx(fgs),y0=sy(fgs);let x1,y1;if(A.rel){x1=Math.max(40,x0-Math.min(170,VW()*.2));y1=y0+30}else{x1=sx(fgv);y1=sy(fgv)}
 const c=performance.now()/2100%1,q=THREE.MathUtils.smoothstep(c,.16,.70),x=x0+(x1-x0)*q,y=y0+(y1-y0)*q;fg.style.opacity=c<.06?c/.06:c>.9?(1-c)/.1:1;fg.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
 Object.assign(ln.style,{display:'block',width:Math.hypot(x-x0,y-y0).toFixed(1)+'px',transform:`rotate(${Math.atan2(y0-y,x0-x)}rad)`})}
const fgs=V();function scrOf(e){const q=e.getBoundingClientRect(),rt=innerHeight>innerWidth&&VW()>VH(),x=q.left+q.width/2,y=q.top+q.height/2;return rt?{x:y,y:innerWidth-x}:{x,y}}
$('tutB').onclick=()=>{drawer(false);tutStart()};$('tutX').onclick=()=>{LS.set('crux.tut.done',1);tutEnd()};$('tutS').onclick=()=>{if(state!=='play'&&state!=='charge')return;if(tut.i<TUT.length-1){if(state==='charge')cancelDyn();if(TUT[tut.i].a.rel)tut.i++;else tutApply(tut.i);tut.i++;tutShow()}else{LS.set('crux.tut.done',1);tutEnd()}};

// ---------- campaign / daily / achievements ----------
const STG=[{nm:'실내 수직벽',need:0,pan:0,gr:[0,0,0,1,1,1,2,2]},{nm:'실내 오버행',need:9,pan:1,gr:[2,2,3,3,3,4,4,4]},{nm:'화강암 수직',need:22,pan:0,rock:1,gr:[3,3,4,4,5,5,5]},{nm:'루프 암벽',need:40,pan:1,rock:1,gr:[5,5,6,6,7,7,8]},{nm:'코디네이션 I',need:50,co:1,gr:[3,3,4,4,4,5,5,6],ks:['co','co','dc','co','dc','dc','co','dc']},{nm:'고난도 오버행',need:65,pan:1,gr:[6,6,7,7,7,8,8]},{nm:'코디네이션 II',need:85,co:1,gr:[3,4,4,5,5,6,6,7],ks:['run','run','sw','sw','run','sw','runco','dcsw']},{nm:'하이볼 암벽',need:105,pan:0,rock:1,gr:[7,7,8,8,9,9,10]},{nm:'볼륨 & 트래버스',need:125,pan:0,gr:[3,4,4,5,5,6,6,7]},{nm:'루프 암벽 II',need:145,pan:1,rock:1,gr:[6,7,7,8,8,9,9]},{nm:'코디네이션 III',need:165,co:1,gr:[5,5,6,6,7,7,8,8],ks:['co','run','dc','sw','runco','co','dcsw','run'],vo:4},{nm:'마스터',need:190,pan:1,gr:[8,8,9,9,10,10,10]},{nm:'곡선의 벽',need:200,pan:0,gr:[2,3,3,4,4,5,5,6],st:['scurve','arch','stair','comp','arch','scurve','comp','stair']},{nm:'화강암 능선',need:214,pan:0,rock:1,gr:[4,4,5,5,6,6,7,7],st:['arch','stair','scurve','comp','stair','arch','scurve','drift']},{nm:'코디네이션 IV',need:228,co:1,gr:[4,5,5,6,6,7,7,8],ks:['co','dc','run','sw','co','dc','run','sw'],vo:8},{nm:'컴프레션 동굴',need:244,pan:1,gr:[5,5,6,6,7,7,8,8],st:['comp','scurve','stair','comp','arch','comp','scurve','stair']},{nm:'거대 루프',need:262,pan:1,rock:1,gr:[6,7,7,8,8,9,9,10],st:['arch','stair','comp','scurve','arch','stair','comp','scurve']},{nm:'그랜드 마스터',need:280,pan:1,gr:[8,8,9,9,9,10,10,10],st:['stair','comp','scurve','arch','big','comp','scurve','arch']}];
STG.forEach((S,i)=>S.id=i);{const ins=(after,S)=>STG.splice(STG.findIndex(x=>x.id===after)+1,0,S);
 ins(0,{id:24,nm:'홀드 탐험',need:6,pan:0,gr:[0,1,1,2,2,2,3,3],mx:.7,fc:['horn','rail','ball','undercling','tufa','','','mono']});ins(8,{id:25,nm:'홀드 탐험 II',need:135,pan:1,gr:[4,4,5,5,6,6,7,7],mx:.85,fc:['horn','rail','undercling','ball','tufa','','mono','']});
 ins(1,{id:18,nm:'밸런스 슬랩',need:14,solo:'slab',gr:[1,1,2,2,3,3,4,5]});ins(3,{id:19,nm:'크랙 코너',need:45,solo:'corner',gr:[2,3,3,4,4,5,5,6]});ins(5,{id:20,nm:'문라이트 보드 45°',need:75,solo:'b45',gr:[4,4,5,5,6,6,7,8]});ins(7,{id:21,nm:'더 케이브 90°',need:115,solo:'cave',gr:[4,4,5,5,6,6,7,8]});ins(10,{id:22,nm:'레드 아레트',need:178,solo:'arete',gr:[3,4,4,5,5,6,6,7]});ins(15,{id:23,nm:'천연 동굴 루프',need:253,solo:'rcave',gr:[5,6,6,7,7,8,8,9]});
 ins(18,{id:26,nm:'꺾인 벽',solo:'kick',gr:[1,2,2,3,3,4,4,5]});ins(20,{id:27,nm:'석회암 협곡',solo:'gorge',gr:[3,4,4,5,5,6,6,7]});ins(22,{id:28,nm:'프라우',solo:'prow',gr:[4,4,5,5,6,6,7,8]});ins(13,{id:29,nm:'꺾인 벽 II',solo:'kick',gr:[5,6,6,7,7,8,8,9]});ins(15,{id:30,nm:'홀드 탐험 III',pan:1,gr:[6,6,7,7,8,8,9,9],mx:1,fc:['tufa','rail','','ball','undercling','','mono','horn']});ins(17,{id:31,nm:'파이널',pan:1,gr:[9,9,9,10,10,10,10,10],mx:.45,st:['scurve','big','stair','comp','arch','diag','scurve','big']});
 // each stage opens with a share of all the stars that can be collected before it: 40% at first, 55% at the end
 {const O=[0,24,18,1,26,12,19,4,2,22,8,27,6,13,25,20,14,21,28,3,15,10,29,5,23,30,9,7,16,11,17,31];STG.sort((a,b)=>O.indexOf(a.id)-O.indexOf(b.id));const a=STG.find(x=>x.id===10),b=STG.find(x=>x.id===14),n=a.nm;a.nm=b.nm;b.nm=n}
 let sum=0;STG.forEach((S,i)=>{S.old=S.need;S.need=i?Math.round(sum*(.40+.15*Math.min(1,i/20))):0;sum+=S.gr.length*3})}
let _oi=0;const STGP=STG.map((S,i)=>S.gr.map((g,j)=>({oi:S.id<18?S.id*0:0,id:'s'+S.id+'p'+j,i,j,g,k:S.ks?S.ks[j]:'',n:S.gr.slice(0,j+1).filter(x=>x===g).length})));
const KN={co:['🤝','양손 동시 캐치'],dc:['⚡','더블 클러치'],run:['🏃','런앤점프'],sw:['〰','스윙 컨트롤'],runco:['🏃🤝','런앤점프 + 코디'],dcsw:['⚡〰','클러치 + 스윙']};
const ALLP=STGP.flat();{const o=ALLP.filter(p=>!STG[p.i].solo).sort((a,b)=>STG[a.i].id-STG[b.i].id||a.j-b.j);o.forEach((p,i)=>p.oi=i)}const PROBS={};
const LRN={basic:['기본 조작','홀드를 탭하면 가장 알맞은 손·발이 자동으로 옮겨 갑니다. 발을 먼저 올리면 팔이 덜 지쳐요. 두 손을 TOP(흰 링) 홀드에 모으면 완등! 빈 곳을 드래그하면 화면이 돌아가고, 두 손가락으로 확대·축소합니다.'],
 sidepull:['사이드풀','옆으로 당기는 홀드입니다. 홀드 반대쪽으로 몸을 기울이고, 반대쪽 발로 버티면 오래 잡을 수 있어요.'],
 pinch:['핀치','엄지와 나머지 손가락으로 집는 홀드입니다. 오래 매달리면 금방 지치니 빨리 다음 홀드로 넘어가세요.'],
 sloper:['슬로퍼','둥글고 미끄러운 홀드입니다. 몸을 홀드 아래로 낮추고 팔을 펴야 잘 버팁니다. 악력이 빨리 닳아요.'],
 edge:['엣지','얇은 턱 홀드입니다. 발을 단단히 딛고 손은 가볍게 잡으세요.'],
 crimp:['크림프','손가락 끝만 걸리는 아주 작은 홀드입니다. 악력이 빨리 줄어드니 발 위치를 먼저 좋게 만드세요.'],
 pocket:['포켓','손가락을 넣는 구멍 홀드입니다. 방향을 맞춰 잡아야 해서 몸을 홀드 쪽으로 붙이세요.'],
 horn:['혼','뿔처럼 튀어나온 홀드입니다. 손을 걸치듯 감아 잡으면 저그만큼 편해요.'],
 rail:['레일','옆으로 긴 홀드입니다. 두 손을 나란히 놓고 옆으로 옮겨 가기 좋아요.'],
 ball:['볼','공처럼 둥근 홀드입니다. 손바닥 전체로 감싸고 몸을 홀드 아래에 두세요.'],
 undercling:['언더클링','입구가 아래로 열린 홀드입니다. 손바닥을 위로 해서 당기고, 발을 높이 올리면 힘이 덜 들어요.'],
 tufa:['튜파','세로로 길게 흘러내린 기둥입니다. 양쪽에서 집어 잡고 몸을 벽에 붙이세요.'],
 mono:['모노 포켓','손가락 하나만 들어가는 구멍입니다. 악력이 아주 빨리 닳으니 바로 지나가세요.'],
 traverse:['트래버스','옆으로 이동하는 구간입니다. 손을 교차하기보다 같은 홀드에 두 손을 모으거나(매칭), 발을 먼저 옆으로 옮기세요.'],
 cross:['크로스오버','같은 쪽 홀드가 연달아 나옵니다. 반대손을 몸 앞으로 교차해서 잡으세요. 홀드를 탭하면 알맞은 손이 갑니다.'],
 dyno:['다이노 · 데드포인트','손이 닿지 않는 먼 홀드는 손 끝을 끌어다 놓으면 힘 게이지가 뜹니다. 바늘이 초록 구간일 때 빈 곳을 탭(또는 Space)하세요.'],
 overhang:['오버행','벽이 앞으로 기울어 발이 잘 떨어집니다. 발 기술(힐훅·토훅)이 자동으로 쓰이고, 팔을 펴서 매달려야 덜 지칩니다.'],
 volume:['볼륨','벽에 붙은 큰 입체 홀드입니다. 손이나 발을 올릴 수 있어요.'],
 rock:['자연 암벽','홀드가 바위 색이라 잘 보이지 않습니다. 화면을 돌려 튀어나온 돌기를 찾고, 손가락을 올려 홀드 이름을 확인하세요.'],
 flag:['플래깅','발 홀드가 적은 문제입니다. 발이 한쪽에만 있을 때 플래그(F)로 반대 다리를 뻗으면 몸이 돌지 않아요.'],
 co:['🤝 양손 동시 캐치','두 코디 홀드 중 하나로 손을 끌어 게이지를 띄우세요. 반대손은 자동으로 짝 홀드를 함께 잡습니다. 타이밍만 맞추면 돼요. 한 손으로만 잡으면 미끄러집니다.'],
 dc:['⚡ 더블 클러치','번개 표시 홀드는 2.4초만 버팁니다. 잡자마자 다음 홀드를 탭해서 바로 이어 가세요.'],
 run:['🏃 런앤점프','시작 홀드에서 출발합니다. 멀리 있는 홀드를 탭하면 게이지가 뜨고, 타이밍을 맞추면 낮은 발 홀드들을 차례로 밟고 달려가 뛰어 잡습니다.'],
 sw:['〰 스윙 컨트롤','옆으로 멀리 뛰어 스윙 홀드를 잡으면 발이 떨어지며 크게 흔들립니다. 바늘이 끝까지 갔을 때 탭/Space로 버티세요.']};
const LRN_HOLD=['sidepull','pinch','sloper','edge','crimp','pocket','horn','rail','ball','undercling','tufa','mono'];
function conceptsOf(p,d){const c=new Set();if(p.id==='s0p0')c.add('basic');
 if(d.kind){for(const k of ['co','dc','run','sw'])if(d.kind.includes(k)||(k==='sw'&&d.kind==='dcsw'))c.add(k)}
 d.holds.forEach(h=>{if(!h.role&&LRN_HOLD.includes(h.ty))c.add(h.ty);if(h.ty==='volume')c.add('volume')});
 if(d.style==='trav')c.add('traverse');if(d.style==='cross')c.add('cross');if(d.style==='big'||p.g>=3)c.add('dyno');
 if(d.holds.some(h=>h.p===1))c.add('overhang');if(d.env==='rock')c.add('rock');if(p.g>=6&&!d.kind)c.add('flag');return c}
let TEACH=null;function teachOf(id){if(!TEACH){TEACH={};const seen=new Set();for(const p of ALLP){const d=problem(p.id),nw=[...conceptsOf(p,d)].filter(k=>!seen.has(k));nw.forEach(k=>seen.add(k));TEACH[p.id]=nw}}return TEACH[id]||[]}
let HL=[];
// ---------- route hints: a verified sequence for every campaign problem and body height ----------
const HRT={"s0p0":[["142i043006162o071836091a280a"],"000000000000000000000000000000000000000000000000000"],"s0p2":[["142f0430051607172j3608180a1a"],"000000000000000000000000000000000000000000000000000"],"s0p4":[["142b043f05152h0616351707260818"],"000000000000000000000000000000000000000000000000000"],"s0p6":[["2b143e05152017073f4818"],"000000000000000000000000000000000000000000000000000"],"s24p0":[["14043b203g1506162i3517072h0818"],"000000000000000000000000000000000000000000000000000"],"s24p2":[["2c14043h05152g4919","14042e3h051607172i3j1909"],"000000000000000000000111111111111111111111111111111"],"s24p4":[["142e04300716062m083o1a0a3n1b0b"],"000000000000000000000000000000000000000000000000000"],"s24p6":[["142f043g0516062i3h1708184919","14042f3g0516062i173h08180919"],"000000000000000000000000000001111111111111111111111"],"s1p0":[["2d3c1405152e06163f0717260818"],"000000000000000000000000000000000000000000000000000"],"s1p2":[["2d3c4717091a0a"],"000000000000000000000000000000000000000000000000000"],"s1p4":[["14042e3005152g061635071808"],"000000000000000000000000000000000000000000000000000"],"s1p6":[["2b3d14042015053e06162f4717"],"000000000000000000000000000000000000000000000000000"],"s18p0":[["2c143f05152m16063l0718084919","142c043h05152j1607173l180919","14042c3006162l07183m0919"],"000000011111111110000000000000222222222222222222222"],"s18p2":[["3f2c1405152g300616352h4919"],"000000000000000000000000000000000000000000000000000"],"s18p4":[["14043g2005153i061808260919380a1a","14043g200515063i1808260919380a1a","1404153g20063i1808261909381a0a"],"000000000000000111111111111111112222222222222222222"],"s18p6":[["2a3914043c05152d06164717"],"000000000000000000000000000000000000000000000000000"],"s2p0":[["2b140430211506162g3f1707260818"],"000000000000000000000000000000000000000000000000000"],"s2p2":[["2b3a14053120153d062e164717"],"000000000000000000000000000000000000000000000000000"],"s2p4":[["2e3b1405153f2h1607173g4818"],"000000000000000000000000000000000000000000000000000"],"s2p6":[["143b2a05152e3g0617074818"],"000000000000000000000000000000000000000000000000000"],"s3p1":[["063d162l073j183m09192n4a1a","160631072j18092m3n1a0a"],"011111111111111111111111111111111111111111111111111"],"s3p3":[["2c3d15052f06163g4818","142c043e05152f06163g170818"],"000000000000000000000000111111111111111111111111111"],"s3p5":[["14042c3005152116062e4818","14042d300516062e4818","14052d3016062e4818"],"000000000000000000000000000011122222222222222222222"],"s19p0":[["06162b3e09190c1c2k1f0f3c0i1l0l"],"000000000000000000000000000000000000000000000000000"],"s19p2":[["06162b3e09190c2h1f3k0i1i2j1l4l1l"],"000000000000000000000000000000000000000000000000000"],"s19p4":[["1606253109192h0c1f0f3k1i0i2j0l1l"],"000000000000000000000000000000000000000000000000000"],"s19p6":[["0616273d19092c0b1e0e3h2i1g0g1j0j"],"000000000000000000000000000000000000000000000000000"],"s4p0":[["2a35472c0d1d4e1e"],"000000000000000000000000000000000000000000000000000"],"s4p2":[["2a3546170c1d0d"],"000000000000000000000000000000000000000000000000000"],"s4p4":[["2a35471d0e1e"],"000000000000000000000000000000000000000000000000000"],"s4p6":[["2a3d472c0e1e3b4f1f"],"000000000000000000000000000000000000000000000000000"],"s5p0":[["2d3h4718091a0a","2d3c570718091a0a"],"000000000000000000000000000000000000000000000001111"],"s5p2":[["2c3b14043005152d06164818"],"000000000000000000000000000000000000000000000000000"],"s5p4":[["14042d300516062e4818","14042d3006162e4818","14052b3016062e4818"],"000000000000000000000000000000000000000111111111112"],"s5p6":[["14042d3e0516062g3f4818"],"000000000000000000000000000000000000000000000000000"],"s20p1":[["14042e300516062i07173g1808495909","14052f3h16072i183g0919","15052f3h07172i183g0919"],"000000000000000000000000000000011111111111111112222"],"s20p3":[["143d2e05153g071724180919","14043d2005153407182g084919"],"000000000000000000111111111111111111111111111111111"],"s20p5":[["142d043015052f07173g08184959"],"000000000000000000000000000000000000000000000000000"],"s20p7":[["2a3b45152c304717","2a143b06162c0515304717","142b043c0515201707"],"000000000000000000000000000000000011111111111111112"],"s6p1":[["471d0d274e1e"],"000000000000000000000000000000000000000000000000000"],"s6p3":[["253a46170c1d0d","253456071c0d1d"],"000000000000000000000000000000000000000111111111111"],"s6p5":[["25342a3546170c1d0d"],"000000000000000000000000000000000000000000000000000"],"s6p7":[["253b4617081d0e1e","253416063921172a081d370d280e1e"],"000000000000000000000000000111111111111111111111111"],"s7p1":[["14042d3e0516062g3f4818"],"000000000000000000000000000000000000000000000000000"],"s7p3":[["2b3914043c2115052d4717"],"000000000000000000000000000000000000000000000000000"],"s7p5":[["3a142b0520153c4717"],"000000000000000000000000000000000000000000000000000"],"s21p0":[["1707263809201b0d1d3a2c3b0g1i0i2g3f0j1l0l"],"000000000000000000000000000000000000000000000000000"],"s21p2":[["1707263809211a371b0d1d2a3b2c0f1g3d2e0h1j0j"],"000000000000000000000000000000000000000000000000000"],"s21p4":[["170725300921190b1d0d293b0e5g0h1h","17072609381a0d271c3b0e2a1g0g2c0h3d1h","17072638091a270b1d0c3b2a290e5g0f2d3c0h1h"],"000000001111111111222222222222222222222222222222222"],"s21p6":[["1707263809201a274d1g0h1h","17072638091a270b1d0d3a290e4f1h0h","17072609381a270d1d3a0e1e291g0f3d2e1h0h"],"000000000000000000000000000000111111111111111222222"],"s8p0":[["14042h3007182k3409190a1a3l4b1b","14042h053018082k3l091a0b1b","15052h3j0718082l0a1a3k1b0b"],"000000000000000000000000000000000000011111122222222"],"s8p2":[["14062f043021491a0a"],"000000000000000000000000000000000000000000000000000"],"s8p4":[["3a2914042d05153c06164717"],"000000000000000000000000000000000000000000000000000"],"s8p6":[["14042d3h0616302i48190a1a"],"000000000000000000000000000000000000000000000000000"],"s25p0":[["2c3b140616302105154818"],"000000000000000000000000000000000000000000000000000"],"s25p2":[["14043c2105153i06162h18084919"],"000000000000000000000000000000000000000000000000000"],"s25p4":[["3e2i15063h4818091b0b","153d2i3e063h491b0b"],"000000000000001111111111111111111111111111111111111"],"s25p6":[["2c3b140430211505174818"],"000000000000000000000000000000000000000000000000000"],"s9p0":[["2b3a140430051521461707"],"000000000000000000000000000000000000000000000000000"],"s9p2":[["14042c3005152e16063f07174818"],"000000000000000000000000000000000000000000000000000"],"s9p4":[["3b2914042105153c16064717"],"000000000000000000000000000000000000000000000000000"],"s9p6":[["142b04300521152c06164717"],"000000000000000000000000000000000000000000000000000"],"s10p1":[["471d0e1f0f"],"000000000000000000000000000000000000000000000000000"],"s10p3":[["253a56071c0d1d"],"000000000000000000000000000000000000000000000000000"],"s10p5":[["253a284d1e0e","2a354d1e0e"],"000000000000000000000000000000000000000000000000011"],"s10p7":[["481e0e284f1f"],"000000000000000000000000000000000000000000000000000"],"s22p1":[["16062b31190c1c2k0f1f3j0i1l4l1l"],"000000000000000000000000000000000000000000000000000"],"s22p3":[["06253719092c3d0b1b3i1e0e2h0g1j4j"],"000000000000000000000000000000000000000000000000000"],"s22p5":[["061624300919210b1b3i1e0e2h0g1g4j1j"],"000000000000000000000000000000000000000000000000000"],"s22p7":[["0616273d091b2c0e3i1e2h1g0j5j"],"000000000000000000000000000000000000000000000000000"],"s11p1":[["043c142e46170818"],"000000000000000000000000000000000000000000000000000"],"s11p3":[["3c2b14041606203d05154818"],"000000000000000000000000000000000000000000000000000"],"s11p5":[["14043c2005153d074818"],"000000000000000000000000000000000000000000000000000"],"s12p0":[["042d3i140516082m3l170919270a1a","14042d300516062l07173m1909370a1a"],"000000000000000111111111111111111111111111111000000"],"s12p2":[["14042b300515240616352e170818"],"000000000000000000000000000000000000000000000000000"],"s12p4":[["142c043g05152h1607173608182i0959","14042c3105152h1607173608182i0919"],"000000000000000000000000000011111111111111111111111"],"s12p6":[["2c3b45170818"],"000000000000000000000000000000000000000000000000000"],"s13p0":[["042c3h15052i06163j1708184919","14042b3005152i0618083j1909"],"000000000000000000000000000000000000000011111111111"],"s13p2":[["2b3a0415053c2d4717"],"000000000000000000000000000000000000000000000000000"],"s13p4":[["14042b3d0516062f3e4818","14042c053d16062e344818"],"000000000000000000111111111111111111111111111000000"],"s13p6":[["2a143c051506162d302e3d4818"],"000000000000000000000000000000000000000000000000000"],"s14p0":[["28354c1d0g1g"],"000000000000000000000000000000000000000000000000000"],"s14p2":[["4d1g0h1h"],"000000000000000000000000000000000000000000000000000"],"s14p4":[["062835163a07172e4h1i0i","1606253b2a07173e4h1i0i"],"000000000000000000000000000000000000000011111111111"],"s14p6":[["4d1h0h1i0i"],"000000000000000000000000000000000000000000000000000"],"s15p0":[["3f042c142g15053h06164818","04143f2015053h0617074818"],"000000000111111111111111111111111100000000000000000"],"s15p2":[["2b143a043005152c06164717"],"000000000000000000000000000000000000000000000000000"],"s15p4":[["14042b3d05152e06163f4818","14042c3d06162f3e4818"],"000000000000000000000000000000000000000111111111111"],"s15p6":[["2b3a45160717"],"000000000000000000000000000000000000000000000000000"],"s23p0":[["1707263809201b0b1e0d3a2c3b0f1i0h2d3f0j2g1j"],"000000000000000000000000000000000000000000000000000"],"s23p2":[["1707263809211b0i3a290d1d3b1e0e2d0g1g3e2c1h4h","170726380i201d3a0d2b3i1e0g1g3d2e3c1h4h"],"000000000000000000000000000000000000000011111111111"],"s23p4":[["17072631204c1e0f1h0h"],"000000000000000000000000000000000000000000000000000"],"s23p6":[["1707263120091b0d1d273b2i5e0f1h0h","170726380i1b0b2a0d1d3b2i1e0g1f2d3e2c1h0h","170726380i201d0d3i2b1e0g1g3d2c3e1h4h"],"000011111111112222222222222222222222222222222222222"],"s16p0":[["142c043005152e3d16063f4818","14042c1530052e3d1606073f174818"],"000000000000000000000000000000000111111111111111111"],"s16p2":[["2c3d14042e15053f06174818","042c3b15302e06173f4818"],"000111111111111111111111111111111111111111111111111"],"s16p4":[["14042c30152e0617073f26081758","14042c3015210617072f364818"],"000000000000001111111111111111111111111111111111111"],"s16p6":[["2c14043005152e16073f174818"],"000000000000000000000000000000000000000000000000000"],"s17p0":[["3b2914042115053c4717"],"000000000000000000000000000000000000000000000000000"],"s17p2":[["2c3e14051606203h08182g07174919"],"000000000000000000000000000000000000000000000000000"],"s17p4":[["293a55052b304616"],"000000000000000000000000000000000000000000000000000"],"s17p6":[["2b3c45170818"],"000000000000000000000000000000000000000000000000000"],"s0p1":[["14042b3h05152j06163i07174818"],"000000000000000000000000000000000000000000000000000"],"s0p3":[["3f2e3n48190a1b0c1c","3f2o3q48190a1c0c"],"000000000000000000000000000000000000000000000000111"],"s0p5":[["14042f3015052i063g173507260818"],"000000000000000000000000000000000000000000000000000"],"s0p7":[["142e3b05153f2i1607173h260818"],"000000000000000000000000000000000000000000000000000"],"s24p1":[["04142c3h1506162l3m17081909"],"000000000000000000000000000000000000000000000000000"],"s24p3":[["14043b2005153g06162f07174818"],"000000000000000000000000000000000000000000000000000"],"s24p5":[["152e3m5a0b1c0c","152f3m061708182t3q190b1b3s0c1c"],"000000000000000000000000000011111111111111111111111"],"s24p7":[["042c3f15062g3i17072h081808370919","14042c300516062i07173h081909"],"000000000000000000000000000000000000000000001111111"],"s1p1":[["14042a3015052e170616351808"],"000000000000000000000000000000000000000000000000000"],"s1p3":[["142c04310515240618083h2g240959","14042d3006162h1707340919"],"000000000000000000000000000001111111111111111111111"],"s1p5":[["3c2d1405153e204818"],"000000000000000000000000000000000000000000000000000"],"s1p7":[["3b142a042e05153d16064717"],"000000000000000000000000000000000000000000000000000"],"s18p1":[["14043b2005153f06162507174818"],"000000000000000000000000000000000000000000000000000"],"s18p3":[["14042f300516062j0717344a1a"],"000000000000000000000000000000000000000000000000000"],"s18p5":[["042b143c05152f16063e07174818"],"000000000000000000000000000000000000000000000000000"],"s18p7":[["2b3c14043d152007173f4818"],"000000000000000000000000000000000000000000000000000"],"s2p1":[["062e3d163l204a1b0b","16062j300718082m4b1b"],"000000111111111111111111111111111111111111111111000"],"s2p3":[["04142b3005152h0617074919"],"000000000000000000000000000000000000000000000000000"],"s2p5":[["142b043005152116062f4818"],"000000000000000000000000000000000000000000000000000"],"s3p0":[["04142b3105152g16063f17074818"],"000000000000000000000000000000000000000000000000000"],"s3p2":[["14042d3e06162g34170818"],"000000000000000000000000000000000000000000000000000"],"s3p4":[["2b04391431201506163e2417074818","14042b31152d06173e240818"],"000000110000000000000000000000000000000000000000000"],"s3p6":[["3b2a14042015461707"],"000000000000000000000000000000000000000000000000000"],"s19p1":[["06162b3e09190c2h1f3k0i2j1l4l"],"000000000000000000000000000000000000000000000000000"],"s19p3":[["06162b3e091c0c2k0f1f3j1i0l5l0l"],"000000000000000000000000000000000000000000000000000"],"s19p5":[["0616273009190b2c1e3i0e2h0g1g4j1j"],"000000000000000000000000000000000000000000000000000"],"s19p7":[["0616273009192c1b0b1e3i0e2h0g1g4j1j"],"000000000000000000000000000000000000000000000000000"],"s4p1":[["2a354d1e0e"],"000000000000000000000000000000000000000000000000000"],"s4p3":[["1627063b2c4f1g0g","1606283b2d4f1g0g"],"000000000000000000000000000000000000000000000000111"],"s4p5":[["2b3547180827364f1f"],"000000000000000000000000000000000000000000000000000"],"s4p7":[["2a35570d1e0e","253a570d1e0e"],"000000000000000001111111111111111111111111111111111"],"s5p1":[["142d043f05152g0618083h07170959","14042e3f051608182h3g071909"],"000000000111111111111111111111111111111111111111111"],"s5p3":[["392a44142b1505314616"],"000000000000000000000000000000000000000000000000000"],"s5p5":[["14042b3005162d07183e08","14042b31152006173e2d074818","14042b3105152d0617073e1808"],"012222222222222222222222222222222222222222222222222"],"s20p0":[["2b3c140521153d2016064717","2b3c1405152d3016064717","142c043105152d16064717"],"000000000000000000000000001111111111111111112222222"],"s20p2":[["3c2b142e05153f2g061607173h4818"],"000000000000000000000000000000000000000000000000000"],"s20p4":[["04293214302115052406163d4717","14042b3005152406163d4717"],"000000000111111111111111111111111111111111111111111"],"s20p6":[["2c3b14043005152d0616350818"],"000000000000000000000000000000000000000000000000000"],"s6p0":[["461c0d1e0e"],"000000000000000000000000000000000000000000000000000"],"s6p2":[["25342a3546170c1d0d"],"000000000000000000000000000000000000000000000000000"],"s6p4":[["471d0e1f0f"],"000000000000000000000000000000000000000000000000000"],"s6p6":[["472c0d1e0e2d1f0f"],"000000000000000000000000000000000000000000000000000"],"s7p0":[["2a3b140530152c4717"],"000000000000000000000000000000000000000000000000000"],"s7p2":[["2a3b14043c2015052d4717"],"000000000000000000000000000000000000000000000000000"],"s7p4":[["2a39140415053b2c4717"],"000000000000000000000000000000000000000000000000000"],"s7p6":[["142e3c063j49190a1b0b"],"000000000000000000000000000000000000000000000000000"],"s21p1":[["1707263809211b370e1e2b3c1f0i1i3e2d3g2f5j0j"],"000000000000000000000000000000000000000000000000000"],"s21p3":[["1707263009211c0d1d392c1f0f3d0h1h2g3f1j0l1l"],"000000000000000000000000000000000000000000000000000"],"s21p5":[["1707253009281b0d1d293b1e0e2d0f1f3e2c1h4h"],"000000000000000000000000000000000000000000000000000"],"s21p7":[["17072631094b1c0e1f0h1h","170726380919271b0d1d391e4e0h1h","17072638091b270d1c390e1e4g1h0h","17072609381b0d291c3a1e0g3d1g2e1h0h"],"000000001111111100000000000000000022222222222223333"],"s8p1":[["142f0430051521471909"],"000000000000000000000000000000000000000000000000000"],"s8p3":[["143c2e05153i16062h0718084919","14043b2105163i07172h180959"],"000000000000000000000000000000000000000000000111111"],"s8p5":[["2b14043005152d164818"],"000000000000000000000000000000000000000000000000000"],"s8p7":[["14042c300516062f4919","14042e3f051606204919","1407172c3f0616204919"],"000000000000000000000000000000000000000000000011122"],"s25p1":[["14043e200515310817073h4a1a","14043g200516073h174a1a"],"000000000000000000000000000011111111111111111111111"],"s25p3":[["14042e30152f06172i08184919"],"000000000000000000000000000000000000000000000000000"],"s25p5":[["2a143904302d0516062e341848"],"000000000000000000000000000000000000000000000000000"],"s25p7":[["293a1445152b304616","2a3945152b304616"],"000000000000000000000000000000000001111111111111111"],"s9p1":[["042b3c143015052e0617352f0818"],"000000000000000000000000000000000000000000000000000"],"s9p3":[["2b3a14043005152d06164717"],"000000000000000000000000000000000000000000000000000"],"s9p5":[["2c3b2g3c1506164717081909"],"000000000000000000000000000000000000000000000000000"],"s10p0":[["253a472c0d1d4e1e"],"000000000000000000000000000000000000000000000000000"],"s10p2":[["2a354616071d0d"],"000000000000000000000000000000000000000000000000000"],"s10p4":[["482d0e1f0f2e1g0g"],"000000000000000000000000000000000000000000000000000"],"s10p6":[["25344616293b47180d1e0e","2534164639211647180d1e0e"],"000000000011111111111111111111111111111111111111111"],"s22p0":[["06162b3e09192h0c1f3k0i2j1i4l1l","06162b31190c1c2k1f0f3j1i0l1l"],"000000000000000000000000000000000000000000011111111"],"s22p2":[["06162b3e091c0f1f2k3j0i1l0l","06162b3e091c0c2k0f1f3j1i0i0l5l"],"011111111111111111111111111111111111111111111111111"],"s22p4":[["061627301909210b1b3i1e0e2h1g0g4j1j"],"000000000000000000000000000000000000000000000000000"],"s22p6":[["1627063109192c4g1j0j"],"000000000000000000000000000000000000000000000000000"],"s11p0":[["2b3a14560717"],"000000000000000000000000000000000000000000000000000"],"s11p2":[["042b3a1505302e0617073d4818","14042b3105152d0617073e1848"],"000000000000000000000000000000000001111111111111111"],"s11p4":[["2d153b4718091a0a"],"000000000000000000000000000000000000000000000000000"],"s11p6":[["29043b142130471808"],"000000000000000000000000000000000000000000000000000"],"s12p1":[["042b3d1405152e3f160717260818"],"000000000000000000000000000000000000000000000000000"],"s12p3":[["14042e300716062k1809193m1a4b1b","15042g053l08182m091a0a4b1b"],"000000000000000000000000000000000000000000000000011"],"s12p5":[["2a143b043d2005154717"],"000000000000000000000000000000000000000000000000000"],"s12p7":[["042b3a15053d200616253e071808"],"000000000000000000000000000000000000000000000000000"],"s13p1":[["14042d3005152g06163f17074818"],"000000000000000000000000000000000000000000000000000"],"s13p3":[["14043h2006163j07182k0a361a"],"000000000000000000000000000000000000000000000000000"],"s13p5":[["2a3914043b2005163c064717"],"000000000000000000000000000000000000000000000000000"],"s13p7":[["2a391404053021152b4717"],"000000000000000000000000000000000000000000000000000"],"s14p1":[["253429481f0g1g","25344617081f0g1g"],"000000000111111111111111111111111111111111111111111"],"s14p3":[["25394c1d0f1f"],"000000000000000000000000000000000000000000000000000"],"s14p5":[["1629063c2b1708182e0f371f284g1g"],"000000000000000000000000000000000000000000000000000"],"s14p7":[["25342935461c0e1f0f"],"000000000000000000000000000000000000000000000000000"],"s15p1":[["142f3e05152h0834164919"],"000000000000000000000000000000000000000000000000000"],"s15p3":[["3c2d1405153f162e07174818","143c2d05153f16062e071808"],"000000000000000000000000000000000000000111111111111"],"s15p5":[["14043b2005153e16062f07170818"],"000000000000000000000000000000000000000000000000000"],"s15p7":[["14042a31152006163f07172e4818"],"000000000000000000000000000000000000000000000000000"],"s23p1":[["1707263809211i370b1c0d2b3i1e0f1f3d2e4h1h"],"000000000000000000000000000000000000000000000000000"],"s23p3":[["170726381i210d1d2a3b0j1j2d0e4g1g0h1h","17072638091b0b1d2a0j1j3b2i0g1g2j3e0h1h","17072638091i0i2a0d1d3b0j1j2d0e1g0g3e2j4h1h"],"000000111111111111111111222211111111111111111111111"],"s23p5":[["1707263819210b1d0d293i4e1g0g2d3e4h1h","1707253809211i0d1d3a2i4e1g0g3c2e0h1h","17072638091a0i1i2a0d1d3i4e1f2d3c0f2e0h1h"],"011111111111111110000022222222222222220000000000000"],"s23p7":[["1707263809201i0d1d2a3b2i0e1g0f2d3c4h1h","17072638091a0i271d0d3i2b0e1f0f3d2c0h1h"],"000000000001111111111111111111111111111111111111111"],"s16p1":[["14042c300516062e345808","14042c15053406162e5808"],"000000000000000000000000000000000000000000001111111"],"s16p3":[["2c3d1404152e06163f4818","042c3b1505312e06163f174818"],"000011111111111111111111111111111111111111111111111"],"s16p5":[["2b3a14043005152c06164717"],"000000000000000000000000000000000000000000000000000"],"s16p7":[["2b143a043c0515244717"],"000000000000000000000000000000000000000000000000000"],"s17p1":[["04142a3d201506163f4818","14042b3d1506162f3e4818"],"000000000000000000000000000000000000000000000000111"],"s17p3":[["2c3d1405152e06163f07174818","142a04301505211607173e2f4818","14042d300516062f17073e1808"],"000012222222222222222222222222222222222222222222222"],"s17p5":[["2b3a1404302c15052406163d4717"],"000000000000000000000000000000000000000000000000000"],"s17p7":[["3c042e15053g17072f184919","043d142005153f07182g4919"],"000000000000000000000111111111111111111111111111111"],"s26p0":[["081820351d0n1n0i2b1i3n0k1m0m2k1o0o"],"000000000000000000000000000000000000000000000000000"],"s26p1":[["0717210h1h3f0j1m0g1g2j1i0i3g1l0n1n","07190h2d3f0m1g0g2j1i0l3g1n0n"],"011111111111111111111111111111111111111111111111111"],"s26p2":[["07172a0h1h3i1n0n2k0g1j0j3g1m0p1p"],"000000000000000000000000000000000000000000000000000"],"s26p4":[["0717283d0i1c0c2i0f1h0h3c1j0j2h1k0k"],"000000000000000000000000000000000000000000000000000"],"s26p7":[["081829350h1d0d2h1g0g3j1i0i2l0k1m0m"],"000000000000000000000000000000000000000000000000000"],"s27p0":[["08182d351k0m1e2k1j0h3m0l1l0o2j1o"],"000000000000000000000000000000000000000000000000000"],"s27p1":[["08182d351j0l1e2j1g0g3l0k1k2e0n1n","08182d350e1e0l1l2j1i0g3l0k1k0n2m1n","0515180b210j351e0g1l2j1i0i3l1k0n1n","081j0e2c3h1i0k1k2l1n0n","051518082d351j0l1e2j1i0g3l0k1k2e0n1n","081j0j2c3f0g1i0k2e1k3l1n0n"],"000000000011111111111111122222000000000333333405555"],"s27p2":[["051518082d390j1e0e3f2j0g1g3e1i0k1k0m1k2l1m","0818213c0j1e0g2h1g3e0i1k0k2l0m1m"],"000000000000111111111111111111111111111111111111111"],"s27p3":[["08180g21351c0j2a1h0h3j0i1l0l","081829350a1a0c1c2a0f1h0h3k0i1i2j1l0l"],"001111111111111111111111111111111111111110000000000"],"s27p5":[["05182008351a0c1c280d1d3f0e4g1g"],"000000000000000000000000000000000000000000000000000"],"s27p6":[["08180921351b0c291e0e3f0g1g","05180827302a091b0b390c1c2f1e0g1g"],"000000000000000000000000000000000000000000000111111"],"s29p5":[["051808203509190c1c290d1d4f1f"],"000000000000000000000000000000000000000000000000000"],"s29p6":[["0518082135091c0c2e1d0d4g1g"],"000000000000000000000000000000000000000000000000000"],"s29p7":[["0818203a1f0d1d283f0e1e4g1g"],"000000000000000000000000000000000000000000000000000"],"s30p0":[["3b2a1404200531153c4717"],"000000000000000000000000000000000000000000000000000"],"s30p1":[["14042a30152b06164717"],"000000000000000000000000000000000000000000000000000"],"s30p4":[["14042d300516062f4919","15052d3e16062f081909","14052c301506162f183e4919"],"000111111111110000000000000000000000000002222222222"],"s30p5":[["2c3b140515302d06164818"],"000000000000000000000000000000000000000000000000000"],"s30p7":[["042c3b15302106162f17074818"],"000000000000000000000000000000000000000000000000000"],"s31p1":[["3a2914042b304616","143a29042005153b4616"],"000000000000000000000000011111111111111111111111111"],"s31p4":[["3b2a140515203c16064717","043b142015053c1606174717"],"001111111111111111111111111111111111111111111111111"],"s31p5":[["2a3b14051521342c061707"],"000000000000000000000000000000000000000000000000000"],"s31p6":[["3b2a45160717"],"000000000000000000000000000000000000000000000000000"],"s26p5":[["081a200h1h3f0b1e0e2h1g0i1i3j1k0k","0818201f350h1h0b1b2f1e0e3h1g0g1i0i2j4k1k"],"000000111111111111111111111111110000000000000000000"],"s27p4":[["0518293f0b251l0g1g3m1i2l0k1n0n","081821350d1l0g2j1i0i3l0k1n0n","05180829350d1d2j1g0g1i3l0k1n0n"],"000111111222222222222222222222222000000000000000000"],"s27p7":[["0d1d082935180a2b1c0c2d0e1e4g1g","081821350a1c0c2d0e1e4g1g","081821350a2b1c0e1e2d4g1g"],"000000000000000111222222222222222222222222222222222"],"s28p0":[["06162b3e091c2h0f3k1i0i2j0l1l","061609192a3h1c0i1i2j0l1l","0616092a3e1c0f1f2k1i3j0l1l"],"000000000000000000000000000000011111222222222222222"],"s28p1":[["0619092a3h0c1f0i1i2j1l0l","06162b31190c2d1f0f3j2k0i1l0i4l"],"000111111111111111111111111111111111111111111111111"],"s28p2":[["0616273019092c0b1e3i0e2h0g1j4j"],"000000000000000000000000000000000000000000000000000"],"s29p1":[["0818091921350b1b0c1c2a1d4e1e","0818263509192a0b1c0c4d1e0e"],"000000000000001111111111111111111111111111111111111"],"s29p2":[["051518092b351c0d1e2f0e391g0g","051808273b25190c1c391d0d2f0e1g0g"],"000111111111111111111111111111111111111111111111111"],"s30p2":[["14042b31201506163e4818"],"000000000000000000000000000000000000000000000000000"],"s30p3":[["142h3e05160717213l19092m4b1b"],"000000000000000000000000000000000000000000000000000"],"s31p0":[["043c142015053d1606172e074818"],"000000000000000000000000000000000000000000000000000"],"s31p3":[["143a2b043021461707","3b2a14042031461707"],"000111111111111111111111111111111111111111111111111"],"s31p7":[["2b3a4615052c314717"],"000000000000000000000000000000000000000000000000000"],"s26p3":[["081821350d1d0g2b1i0i3l1k0m1m"],"000000000000000000000000000000000000000000000000000"],"s28p3":[["0616273d19092c0b1b1e3i0g2h1j4j","061925093c0b1b2i1e0g1g3h1j0j"],"000000000000000000000000000000000000000000000000011"],"s28p5":[["0616273d0919261b0b3i2f4j1j"],"000000000000000000000000000000000000000000000000000"],"s29p3":[["081524311825091b0b381c0c2e4f1f","0818273125091e1b0e0b384d1f0f","0818203a091e0c281c3e0d1d4f1f"],"000000111111111111111111111111111111111222222222222"],"s29p4":[["05150826311809251c0c3a0d4e1f0f"],"000000000000000000000000000000000000000000000000000"],"s31p2":[["15052e3f1608182g0919","142d043f15052g16084919","14042d3006162f0818093g19"],"000011111111222222222222222222222222222222222221111"],"s26p6":[["0717211f350b1e0e2h3j0g1i0i2k0l1l","0c071h2a0h3f0e1e2k0i1i3j0l1l"],"011111111111111111110000000000000000001111111111111"],"s28p4":[["0616273d19092c0b1b1e3i0e2h0g1j0g3e0j"],"000000000000000000000000000000000000000000000000000"],"s28p6":[["0616273d19092c0b1e3i0g2h1j0g4j"],"000000000000000000000000000000000000000000000000000"],"s28p7":[["1627063a09192c1b0b3f1e0e4g1g","0616273a091b2c0b0e3f1e4g1g"],"000011111111111111111111111111111111111111111111111"],"s29p0":[["0515180820350b1d0d2e0g1g3i0h1h2g1j0j3k0l1l","08182c1i0i350d1g0g2i0h1h3g0j1l0l"],"000000000000000000000000000000000000000000000000111"],"s30p6":[["2a3b44142c150530054717"],"000000000000000000000000000000000000000000000000000"]};
const HCOL=['#ff9f2e','#4db4ff','#ff9f2e','#4db4ff'],HNM=['왼손','오른손','왼발','오른발'];
const HT={on:false,id:'',seq:[],n:0,chg:1,ok:0,lost:0,sp:[]};
const hintCan=()=>isCamp()&&!camp.data.daily&&!!HRT[camp.id];
const hnOwn=id=>!!(SH().hn&&SH().hn[id]);
const hnCost=d=>SH().hf?120+30*(d.g||0):0;
function hnLoad(id){const[a,m]=HRT[id],b=Math.max(0,Math.min(50,Math.round(CH.h-150))),c=a[parseInt(m[b],36)],o=[];for(let i=0;i<c.length;i+=2){const l=+c[i];o.push([l>3?l-4:l,parseInt(c[i+1],36),l>3?1:0])}return o}
const hnV=V(),hnTx={};function hnTex(t,c,foot){const k=t+c+(foot?'f':'');if(hnTx[k])return hnTx[k];const[cv,g]=cvs(128,128);g.beginPath();foot?g.roundRect?g.roundRect(14,14,100,100,20):g.rect(14,14,100,100):g.arc(64,64,56,0,7);g.fillStyle='#120c1cee';g.fill();g.lineWidth=9;g.strokeStyle=c;g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`900 ${t.length>1?foot?46:58:foot?54:70}px Archivo,sans-serif`;g.fillText(t,64,foot?46:68);if(foot){g.font='400 40px CX';g.fillText('\ue005',64,90)}return hnTx[k]=cTex(cv)}
const hnRg=[0,1].map(k=>{const m=new THREE.Mesh(new THREE.TorusGeometry(k?.075:.12,k?.008:.012,8,32),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthTest:false,toneMapped:false}));m.visible=false;m.renderOrder=60;scene.add(m);return m});
function hnClr(){HT.sp.forEach(s=>{scene.remove(s);s.material.dispose()});HT.sp=[];hnRg.forEach(m=>m.visible=false);$('hnS').style.display='none'}
function hnOff(){HT.on=false;hnClr();$('hnB').classList.remove('on')}
function hnReset(){const c=hintCan();$('hnB').style.display=c?'':'none';if(!c||HT.id!==camp.id)hnOff();HT.n=0;HT.chg=1;HT.lost=0}
function hnOn(){HT.on=true;HT.id=camp.id;HT.seq=hnLoad(camp.id);HT.n=0;HT.chg=1;HT.lost=0;$('hnB').classList.add('on')}
const hnNext=()=>HT.on&&!HT.lost?HT.seq[HT.n]:null;
function hnGrab(i,h){if(!HT.on)return;const j=holds.indexOf(h);for(let k=HT.n;k<Math.min(HT.seq.length,HT.n+7);k++){const q=HT.seq[k];if(q[1]===j&&(q[0]===i||q[0]<2&&i<2)){HT.n=k+1;break}}HT.chg=1}
const hnCan=q=>{const h=holds[q[1]],l=L[q[0]];return!!h&&(canReach(q[0],h,'toe').ok||!l.hand&&canReach(q[0],h,autoTech(q[0],h)).ok||l.hand&&!!planDyn(q[0],h).ok)};
// the climber may have gone another way: join the sequence again at the first step that can be reached from here
function hnSync(){HT.chg=0;HT.lost=0;const S=HT.seq;while(HT.n<S.length&&L[S[HT.n][0]].hold===holds[S[HT.n][1]])HT.n++;if(HT.n>=S.length){const T=holds.findIndex(h=>h.role==='top'),i=[0,1].find(i=>L[i].hold!==holds[T]);if(T>=0&&i!==undefined&&HT.seq.length<90){HT.seq.push([i,T,0]);HT.n=HT.seq.length-1;if(!hnCan(HT.seq[HT.n]))HT.lost=1}hnDraw();return}for(let k=HT.n;k<Math.min(S.length,HT.n+6);k++){const q=S[k];if(L[q[0]].hold!==holds[q[1]]&&hnCan(q)){HT.n=k;hnDraw();return}}HT.lost=1;hnDraw()}
function hnDraw(){hnClr();const S=HT.seq,by=new Map();
 let ft=0;S.forEach((q,k)=>{if(k<HT.n||HT.lost)return;if(q[0]>1&&++ft>6)return;const a=by.get(q[1])||[];a.push([k+1,q[0]]);by.set(q[1],a)});
 by.forEach((a,j)=>{const h=holds[j];if(!h)return;a.slice(0,2).forEach((e,x)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:hnTex(''+e[0],HCOL[e[1]],e[1]>1),transparent:true,depthTest:false,toneMapped:false}));s.renderOrder=61;s.userData={h,x:x-(Math.min(2,a.length)-1)/2,k:e[1]<2?1:.92};scene.add(s);HT.sp.push(s)})});
 const E=$('hnS'),q=hnNext();E.style.display='flex';E.classList.toggle('bad',!!HT.lost);
 if(HT.lost){E.innerHTML='<b>안내한 순서에서 벗어났어요</b> <button id="hnR">↻ 처음부터</button>';$('hnR').onclick=retry;return}
 if(!q){E.style.display='none';return}
 const n=HT.n+1;const far=q[0]<2&&!canReach(q[0],holds[q[1]],'toe').ok;
 E.innerHTML=`<span>다음</span> <b style="color:${HCOL[q[0]]}">${HNM[q[0]]}</b> <i data-nt class="${q[0]>1?'ft':''}" style="--c:${HCOL[q[0]]}">${n}</i>${far?' <em>점프로 잡기</em>':''}`}
function hnTick(){if(!HT.on)return;const vis=(state==='play'||state==='swing')&&!RP.on&&hintCan();HT.sp.forEach(s=>{s.visible=vis;if(!vis)return;const u=s.userData,z=THREE.MathUtils.clamp(cam.position.distanceTo(u.h.pos)*.056,.15,.42);s.scale.setScalar(z*u.k);s.position.copy(u.h.pos).addScaledVector(u.h.pan.n,.10).add(hnV.set(u.x*z*.92,z*.62+.03,0).applyQuaternion(cam.quaternion))});if(!vis){hnRg.forEach(m=>m.visible=false);$('hnS').style.display='none';HT.chg=HT.chg||(state!=='charge'?1:0);return}
 if(HT.chg&&state==='play'&&!L.some(l=>l.mv))hnSync();
 const q=hnNext(),h=q&&holds[q[1]];hnRg.forEach(m=>m.visible=!!h&&!HT.chg);if(!h||HT.chg)return;const k=1+.14*Math.sin(performance.now()/180);
 hnRg[0].position.copy(h.pos).addScaledVector(h.pan.n,.04);hnRg[0].quaternion.setFromRotationMatrix(basis(h.pan.r||V(1,0,0),h.pan.u,h.pan.n));hnRg[0].scale.setScalar(k);hnRg[1].position.copy(ends[q[0]].position);hnRg[1].quaternion.copy(cam.quaternion);hnRg[1].scale.setScalar(k);hnRg.forEach(m=>m.material.color.set(HCOL[q[0]]))}
let hnPz=false;
function hnOpen(){if(!hintCan())return;if($('pm').style.display==='flex')pause(false);
 if(hnOwn(camp.id)){if(HT.on){hnOff();toast('힌트를 껐어요');return}hnUse();return}
 const c=hnCost(camp.data),ok=SH().g>=c;$('hnG').innerHTML=c?`🪙 <span data-nt>${gfmt(c)}</span>`:'첫 힌트 무료';$('hnY').disabled=!ok;$('hnY').textContent=ok?'힌트 열기':'골드가 부족해요';$('hnM').innerHTML=`<span>내 골드</span> <b data-nt>${gfmt(SH().g)}</b>`;hnPz=state==='play';if(hnPz)paused=true;$('hnP').style.display='flex'}
function hnClose(){$('hnP').style.display='none';if(hnPz)paused=false;hnPz=false}
function hnBuy(){const c=hnCost(camp.data),s=SH();if(s.g<c)return;s.g-=c;s.hf=1;(s.hn=s.hn||{})[camp.id]=1;shSave();goldUI();SFX.send();vib([20,40,30]);hnClose();hnUse()}
function hnUse(){hnOn();if(state!=='play'||moves>0){$('ov').style.display='none';reset()}else hnReset()}
$('hnB').onclick=$('pmN').onclick=$('ovK').onclick=hnOpen;$('hnX').onclick=hnClose;$('hnY').onclick=hnBuy;
// stars: 1 for the top, then for climbing it in few moves. The yardstick is the verified sequence for this body height, with room to spare
function moveGoal(d){const H=HRT[d&&(d.cid||d.id)];if(!H)return null;const n=hnLoad(d.cid||d.id).length,b=d.kind?3:0;return[Math.ceil(n*1.5)+2+b,Math.ceil(n*2.3)+4+b*2]}

function showLearn(d,again){let ks=teachOf(d.id);HL.forEach(h=>h.mesh&&h.mesh.material.emissive.setHex(0));HL=[];if(again&&!ks.length){const p=ALLP.find(x=>x.id===d.id);ks=p?[...conceptsOf(p,d)]:[]}if(!ks.length)return toast('이 문제에는 새로 나오는 동작이 없어요');
 ks.forEach(k=>{let h=null;if(LRN_HOLD.includes(k))h=holds.find(x=>x.type===k&&x.role!=='start');else if(k==='volume')h=holds.find(x=>x.type==='volume');else if(['co','dc','sw'].includes(k))holds.filter(x=>x.cx===k).forEach(x=>HL.push(x));if(h)HL.push(h)});
 $('lrnL').innerHTML=ks.map(k=>`<div class="lrn"><b>${LRN[k][0]}</b><span>${LRN[k][1]}</span></div>`).join('');$('lrnT').textContent=again&&!teachOf(d.id).length?'이 문제에 쓰이는 동작':LANG!=='ko'?(ks.length>1?ks.length+EL(' new moves in this problem'):EL('New in this problem')):ks.length>1?'이 문제에서 처음 나오는 동작 '+ks.length+'가지':'이 문제에서 처음 나오는 동작';$('learn').style.display='flex'}
function hlTick(){hnTick();gripAhead();if(!HL.length)return;const k=.5+.5*Math.sin(performance.now()/160);HL=HL.filter(h=>{if(USED.has(h)||!h.mesh||!holds.includes(h)){h.mesh&&h.mesh.material.emissive.setHex(0);return false}h.mesh.material.emissive.setRGB(.45*k,.35*k,0);return true})}
// small offsets that keep holds from touching each other; the record key stays the one of the original layout
const HFIX={"s0p6":[[7,0.015,-0.037]],"s3p1":[[4,-0.06,0]],"s19p0":[[10,-0.028,-0.028]],"s19p2":[[14,-0.092,0.038]],"s19p3":[[4,0.031,0.074],[14,0,0.08]],"s19p4":[[4,0,0.08],[14,0.028,0.028]],"s19p5":[[13,-0.028,0.028]],"s19p6":[[13,-0.055,0.023]],"s19p7":[[13,-0.074,0.031]],"s4p2":[[9,0.028,-0.028]],"s4p5":[[10,0.018,-0.008],[14,0,-0.04]],"s4p6":[[9,0.015,-0.037]],"s21p0":[[8,0.057,0.057]],"s21p1":[[8,-0.111,0.046]],"s21p2":[[8,-0.111,-0.046]],"s21p3":[[8,-0.111,-0.046]],"s21p4":[[8,0.071,0.071]],"s21p5":[[8,-0.092,-0.038]],"s21p6":[[8,0.071,0.071]],"s21p7":[[8,-0.092,0.038]],"s8p0":[[6,-0.015,-0.037]],"s8p2":[[6,0,-0.06]],"s25p2":[[17,0.023,-0.055]],"s9p5":[[4,-0.055,-0.023]],"s10p2":[[9,0.037,-0.015]],"s22p0":[[10,0,-0.02],[14,-0.023,0.055]],"s22p1":[[10,-0.015,-0.037],[14,-0.092,0.038]],"s22p2":[[4,-0.037,-0.015],[14,0.037,0.015]],"s22p3":[[10,0,-0.02],[13,-0.042,0.042]],"s22p4":[[13,-0.008,0.018]],"s22p5":[[10,0,-0.04],[13,-0.014,0.014]],"s22p6":[[4,-0.04,0],[13,0.092,-0.038]],"s22p7":[[4,-0.018,0.008]],"s11p3":[[6,0.074,0.031]],"s23p0":[[8,0.111,0.046]],"s23p1":[[8,-0.111,0.046]],"s23p2":[[8,-0.111,0.046]],"s23p3":[[8,0.054,0.129]],"s23p4":[[8,0.085,0.085]],"s23p5":[[8,0.099,0.099]],"s23p6":[[8,-0.111,0.046]],"s23p7":[[8,0.046,0.111]],"s10p3":[[6,-0.22,-0.03],[7,-0.22,-0.03],[8,-0.22,-0.03],[9,-0.22,-0.03],[10,-0.22,-0.03],[11,-0.22,-0.03],[12,-0.22,-0.03],[13,-0.22,-0.03]],"s14p7":[[6,0.11,-0.02],[7,0.11,-0.02],[8,0.11,-0.02],[9,0.11,-0.02],[10,0.11,-0.02],[11,0.11,-0.02],[12,0.11,-0.02],[13,0.11,-0.02],[14,0.11,-0.02],[15,0.11,-0.02]],"s6p5":[[6,0.11,-0.02],[7,0.11,-0.02],[8,0.11,-0.02],[9,0.11,-0.02],[10,0.11,-0.02],[11,0.11,-0.02],[12,0.11,-0.02],[13,0.11,-0.02]],"s6p3":[[6,-0.12,-0.02],[7,-0.12,-0.02],[8,-0.12,-0.02],[9,-0.12,-0.02],[10,-0.12,-0.02],[11,-0.12,-0.02],[12,-0.12,-0.02],[13,-0.12,-0.02]],"s5p0":[[7,-0.09,-0.08],[8,-0.2,-0.05]],"s27p4":[[5,-0.074,0.031],[8,-0.008,0.018]],"s28p0":[[4,0.042,0.042],[14,0.074,0.031]],"s28p1":[[14,-0.028,0.028]],"s28p2":[[13,0,0.12]],"s28p3":[[13,-0.057,0.057]],"s28p4":[[10,0,-0.08],[13,-0.042,0.042]],"s28p5":[[13,0.037,0.015]],"s28p6":[[10,0,-0.04],[13,-0.055,0.023]],"s29p7":[[12,-0.028,0.028]]},HADD={"s23p0":[[-0.166,0.58]],"s23p1":[[0.536,0.325]],"s23p2":[[-0.757,0.58]],"s23p3":[[0.876,0.58],[0.475,1.54]],"s23p4":[[0.718,0.55]],"s23p5":[[0.566,0.58]],"s23p6":[[-0.637,0.58]],"s23p7":[[-0.084,0.55]]};
// how fast the grip drains on the problems that a climber moving at a human pace could not finish
const PEZ={"s5p0":0.6,"s7p6":0.85,"s25p1":0.85,"s9p0":0.85,"s9p4":0.85,"s22p1":0.85,"s15p6":0.85,"s16p1":0.72,"s17p4":0.85,"s17p6":0.85,"s24p7":0.85,"s2p3":0.85,"s3p3":0.72,"s3p6":0.85,"s19p1":0.85,"s19p3":0.85,"s19p5":0.85,"s19p6":0.85,"s5p2":0.72,"s20p0":0.85,"s20p3":0.85,"s20p4":0.85,"s20p6":0.72,"s8p3":0.85,"s25p3":0.72,"s25p6":0.72,"s9p5":0.6,"s9p6":0.85,"s22p3":0.85,"s22p5":0.85,"s11p2":0.85,"s11p3":0.72,"s11p4":0.85,"s12p3":0.85,"s13p0":0.85,"s13p1":0.85,"s13p6":0.85,"s15p0":0.85,"s15p1":0.85,"s17p0":0.85,"s17p5":0.85,"s3p0":0.72,"s3p4":0.72,"s3p5":0.72,"s19p7":0.72,"s5p1":0.6,"s5p3":0.72,"s5p4":0.72,"s20p1":0.72,"s20p7":0.72,"s8p6":0.72,"s25p2":0.72,"s9p1":0.72,"s22p2":0.72,"s22p6":0.72,"s11p1":0.72,"s11p5":0.72,"s12p4":0.72,"s15p2":0.6,"s15p3":0.72,"s15p7":0.72,"s16p3":0.72,"s16p4":0.72,"s17p3":0.72,"s17p7":0.72,"s1p6":0.6,"s1p7":0.6,"s3p1":0.6,"s5p6":0.6,"s20p5":0.6,"s9p2":0.6,"s15p4":0.6,"s16p0":0.6,"s16p2":0.6,"s16p5":0.6,"s16p6":0.6,"s17p1":0.6,"s20p2":0.5,"s15p5":0.5,"s17p2":0.5,"s29p5":0.72,"s29p6":0.85,"s29p7":0.85,"s30p7":0.72,"s31p4":0.72,"s31p6":0.85,"s26p5":0.85,"s27p4":0.85,"s27p7":0.85,"s28p0":0.85,"s28p1":0.85,"s28p2":0.85,"s29p1":0.85,"s29p2":0.85,"s30p2":0.85,"s30p3":0.72,"s31p0":0.85,"s31p3":0.85,"s31p7":0.85,"s26p3":0.72,"s28p3":0.72,"s28p5":0.72,"s29p3":0.6,"s29p4":0.72,"s31p2":0.6,"s26p6":0.6,"s28p4":0.6,"s28p6":0.6,"s28p7":0.6,"s29p0":0.6,"s30p6":0.6};
function problem(id){if(PROBS[id])return PROBS[id];const d=problem0(id),f=HFIX[id],a=HADD[id];if(a||f){d.rk0=rkOf(2,d);for(const[i,s,t]of f||[]){const h=d.holds[i];h.s=+(h.s+s).toFixed(3);h.t=+(h.t+t).toFixed(3)}if(a)a.forEach(([s,t],i)=>d.holds.push({p:9,s,t,ty:'jug',col:d.holds[0].col,rot:.1-.2*i,sd:77001+i*13+id.charCodeAt(4)*7,sc:1,role:''}))}d.cid=id;d.ez=PEZ[id]||1;return PROBS[id]=d}
function problem0(id){const p=ALLP.find(x=>x.id===id),S=STG[p.i];if(p.k){const kv=S.ks.slice(0,p.j+1).filter(x=>x===p.k).length;return genCoord({id,k:p.k,g:p.g,v:kv-1+(S.vo||0),name:`V${p.g} · ${KN[p.k][1]} ${kv}`,seed:5000+S.id*100+p.j*13})}if(S.solo)return genSolo({id,name:`V${p.g}-${p.n} · ${S.nm}`,g:p.g,solo:S.solo,style:['comp','ladder','scurve','cross','stair','arch','diag','big'][p.j%8],seed:1000*(S.id+1)+p.j*37+11+(SEEDFIX[id]||0)});return genProblem({id,name:`V${p.g}-${p.n} · ${S.nm}`,g:p.g,pan:S.pan,rock:!!S.rock,mx:S.mx||0,fc:S.fc?S.fc[p.j]:'',style:S.st?S.st[p.j]:STYLES[(p.oi*3)%STYLES.length],seed:1000*(S.id+1)+p.j*37+11+(SEEDFIX[id]||0)})}
const SEEDFIX={s12p6:2,s12p7:2,s13p2:4,s13p4:2,s13p6:2,s13p7:2,s15p2:4,s21p5:1,s23p4:1,s15p5:2,s16p2:4,s16p6:8,s17p1:2,s17p4:2,s17p5:4,s9p0:5,s11p2:5,s8p3:5,s3p5:7,s11p4:3,s2p0:5,s2p2:9,s7p0:5,s5p2:5,s7p3:9,s2p6:5,s2p4:9,s7p5:5};
const pad=n=>String(n).padStart(2,'0'),dKey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const todayKey=()=>dKey(new Date()),ydayKey=()=>{const d=new Date();d.setDate(d.getDate()-1);return dKey(d)};
function hashNum(x){let h=2166136261;for(let i=0;i<x.length;i++){h^=x.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function dailyProblem(){const k=todayKey(),id='d'+k;if(PROBS[id])return PROBS[id];const sd=hashNum(k),g=[4,1,2,2,3,3,5][new Date().getDay()];
 return PROBS[id]=genProblem({id,name:`오늘의 문제 ${k.slice(5).replace('-','/')} · V${g}`,g,pan:(sd>>3)%2,rock:sd%3===0,seed:sd%100000+7,daily:1,mx:.5})}
// a climber who had more stages open before keeps that many, counted from stage 1, so no gaps are left
var OPN=null;function stgOpen(i){if(OPN===null){OPN=LS.get('crux.open.v2');if(OPN===null){const o=LS.get('crux.open.v1'),t=starTotal();OPN=o?Object.keys(o).length:t>0?STG.filter(S=>S.old!==undefined&&t>=S.old).length:0;LS.set('crux.open.v2',OPN)}}return i<OPN||starTotal()>=STG[i].need}
const starSum=s=>s.reduce((a,b)=>a+b,0),starTotal=()=>Object.values(CP).reduce((a,c)=>a+starSum(c.s),0);
const isCamp=()=>route===2&&!!camp&&custom===camp.data;
const ATT=LS.get('crux.att.v1')||{};function campAttempt(){if(!isCamp()||camp.data.daily||FREE())return;ATT[camp.id]=(ATT[camp.id]||0)+1;LS.set('crux.att.v1',ATT)}
function retry(){if(state==='set'||state==='char')return;if(RL)return relay(RL.k);if(isCamp())campAttempt();reset()}
function campStart(data){taMode=false;RL=null;hideTitle();custom=data;layout='';const pp=ALLP.find(x=>x.id===data.id);camp={id:data.id,data,falls:0,wasOpen:pp?STGP[pp.i].every(q=>CP[q.id]):null};closeCamp();reset(2);boostSay();campAttempt();campNavUI();const go=()=>{if(SOLO&&GDS['w_'+SOLOK]&&guide('w_'+SOLOK))return;if(!data.daily)showLearn(data)};if(!guide('play',0,go))go()}
const probOpen=p=>p&&(FREE()||stgOpen(p.i));
function campNavUI(){const on=isCamp()&&!camp.data.daily;document.body.classList.toggle('incamp',on);if(!on)return;const i=ALLP.findIndex(p=>p.id===camp.id);$('cpPv').disabled=i<=0;$('cpNx').disabled=!probOpen(ALLP[i+1])}
function campNav(dd){if(!isCamp()||camp.data.daily)return;const i=ALLP.findIndex(p=>p.id===camp.id),p=ALLP[i+dd];if(!p)return;if(!probOpen(p))return toast(`🔒 별 ${STG[p.i].need}개가 있어야 열립니다`);$('ov').style.display='none';campStart(problem(p.id))}
let CLR=null;
function fxBurst(el,q){const E=[[['#ffd23f','#ff7a2f','#fff4d0','#ff4f5e','#8f7bff'],''],[['#fff36b','#ffd23f','#ffffff','#ffb52e'],'★'],[['#ff9fc0','#ffd3e0','#ff7da8','#fff0f4'],'p'],[['#ff5a1f','#ffb02e','#ff2e1f','#ffe07a'],'🔥'],[['#7fd4ff','#ffffff','#3f8bff','#d6f1ff'],'⚡'],[['#ffd23f','#ffb52e','#fff0b0','#e89a12'],'r'],[['#ff4f7d','#ff8fb0','#ff2f5e','#ffc2d4'],'♥'],[['#ffd23f','#ff5a7a','#5ab4ff','#7dffb0','#d08bff'],'w'],[['#ffffff','#cfeeff','#9fdcff'],'❄'],[['#35f2ff','#ff3fd0','#b8ff2a','#ffe02e'],'']][q],R0=Math.random,T=E[1],g=T&&!'prw'.includes(T)?T:'',fall='pr❄'.includes(T)&&T,C_=[[-210,-70],[190,-95],[-40,-130],[90,20],[-260,30],[270,10]];el.className='fxb fx'+q;
 el.innerHTML=Array.from({length:FX.gfx?(q===7?96:q?60:46):18},(_,n)=>{const a=R0()*6.283,w=T==='w',c0=w?C_[n%6]:0,d=w?70+R0()*60:140+R0()*420,x=fall?(R0()-.5)*104:w?c0[0]+Math.cos(a)*d:Math.cos(a)*d,y=fall?-44+R0()*8:w?c0[1]+Math.sin(a)*d:Math.sin(a)*d*.75,un=fall?['vw','vh']:['px','px'],c=E[0][w?n%6%E[0].length:(R0()*E[0].length)|0];return`<b style="--x:${x.toFixed(0)}${un[0]};--y:${y.toFixed(0)}${un[1]};${w?`--cx:${c0[0]}px;--cy:${c0[1]}px;`:''}--r:${(R0()*900-450).toFixed(0)}deg;--s:${(.7+R0()*.9).toFixed(2)};${g?'color':'background'}:${c};animation-delay:${(w?(n%6)*.32:.2+R0()*(fall?2.2:.25)).toFixed(2)}s">${g}</b>`}).join('')}
function clearScreen(rk){const c=CLR||{},cp=isCamp()&&!camp.data.daily,i=cp?ALLP.findIndex(p=>p.id===camp.id):-1,R=ROUTES[route],hide=()=>{$('stgOv').style.display='none'};CLR=null;
 $('soT').textContent=(cp?`${ALLP[i].i+1}-${ALLP[i].j+1} · `:'')+(RL?RLY[RL.k][0]:cp?camp.data.name:R.nm).replace(/^★ /,'');
 const big=$('soS');big.className=c.st?'big':'big tm';
 const tg=taMode?taGold():0,md=tg?medal(tNow,tg):'';big.innerHTML=c.st?c.st.map((v,k)=>`<i class="${v?'y':'n'}" style="animation-delay:${.25+k*.28}s">★</i>`).join(''):(md?`<em>${md}</em>`:'')+`<i class="y" style="animation-delay:.2s">${tNow.toFixed(route===8?2:1)}<small>s</small></i>`;
 const chip=(a,b)=>`<div><b>${b}</b><span>${a}</span></div>`;
 $('soC').innerHTML=(c.st?chip('시간',tNow.toFixed(1)+'s'):'')+(rTm?chip('반응 속도',rTm.toFixed(3)+'s'):'')+chip('무브',moves)+(c.st?chip('별 3개 기준',c.mg[0]+'↓')+chip('시도',c.att):'')+chip('내 기록',rk>=0?'#'+(rk+1):'—')+(c.gold?`<div class="gd"><b data-nt>🪙+${gfmt(c.gold)}</b><span>골드</span></div>`:'');
 let t='';if(c.st)t=c.st[2]?(rk===0?'완벽해요! 개인 최고 기록까지 세웠습니다':'완벽해요! 별 3개를 모두 모았습니다'):(LANG!=='ko'?EL('Send it in {0} moves or fewer for one more star',[c.mg[c.st[1]?0:1]]):`${c.mg[c.st[1]?0:1]}무브 안에 완등하면 별을 하나 더 받아요`);else if(c.daily)t=`오늘의 문제 완료! 연속 ${c.daily}일`;else{const n=tg?nextMed(tNow,tg):null;t=(rk===0?'개인 최고 기록!':'')+(n?(rk===0?' · ':'')+(LANG!=='ko'?EL('{0}s off {1}',[(tNow-tg*n[1]).toFixed(1),n[0]]):`${n[0]} 까지 ${(tNow-tg*n[1]).toFixed(1)}초`):'')}
 {const x=CRX;$('soX').innerHTML=x&&x.o.some(q=>q.g>=.5)?carBars(x.o):'';$('soX').style.display=$('soX').innerHTML?'':'none'}$('soP').textContent=t;$('soR2').textContent=c.stage!=null?`🏆 스테이지 ${c.stage+1} 완료 · 별 ${c.got}/${c.mx}`:'';$('soR2').style.display=c.stage!=null?'':'none';
 {const own=route===2&&taMode&&!RL&&!cp&&custom&&(custom.by||LIB.includes(custom));$('soSh').style.display=own?'':'none';$('soSh').onclick=()=>shareWall(custom);if(own&&custom.by&&custom.by!==CH.name&&custom.bt){const df=custom.bt-tNow;$('soP').textContent=LANG!=='ko'?(df>0?EL('You beat {0} by {1}s! Send the challenge back',[custom.by,df.toFixed(1)]):EL('{0}s behind {1}. Try again!',[(-df).toFixed(1),custom.by])):(df>0?`${custom.by}님의 기록을 ${df.toFixed(1)}초 앞섰어요! 도전장을 되돌려 보내세요`:`${custom.by}님의 기록까지 ${(-df).toFixed(1)}초 남았어요`)}}
 const pv=$('soPv'),nx=$('soNx'),np=cp?ALLP[i+1]:null;pv.style.display='';nx.style.display=cp?'':'none';$('soR').classList.toggle('on',!cp);
 if(cp){pv.textContent='◀ 이전 문제';pv.disabled=i<=0;pv.onclick=()=>{hide();campNav(-1)};const op=np&&probOpen(np);nx.disabled=!op;nx.textContent=!np?'마지막 문제':op?'다음 문제 ▶':`🔒 별 ${STG[np.i].need}개 필요`;nx.onclick=()=>{hide();campNav(1)}}
 else if(taMode){pv.textContent='⏱ 코스 선택';pv.disabled=false;pv.onclick=()=>{hide();openTA()}}
 else if(isCamp()){pv.textContent='🏔 캠페인';pv.disabled=false;pv.onclick=()=>{hide();openCamp()}}else pv.style.display='none';
 $('soR').onclick=()=>{hide();RL?relay(RL.k):retry()};$('soH').onclick=()=>{hide();openTitle()};
 fxBurst($('soF'),CH.fx|0);
 $('ov').style.display='none';$('stgOv').style.display='flex';if(!FREE()&&$('soX').offsetWidth)setTimeout(()=>{if(state==='sent'&&$('stgOv').style.display==='flex'&&$('rwp').style.display!=='flex')guide('grow')},1700);SFX.land(1.2);if(c.st)c.st.forEach((v,k)=>{if(v)setTimeout(()=>{if($('stgOv').style.display==='flex'){SFX.grab?SFX.grab():SFX.land(.5);vib(25)}},380+k*280)})}
function nextProb(){if(!camp||camp.data.daily)return null;const i=ALLP.findIndex(p=>p.id===camp.id);for(let k=i+1;k<ALLP.length;k++)if(FREE()||stgOpen(ALLP[k].i))return ALLP[k].id;return null}
function afterSend(){
 if(FREE()&&isCamp()){FRD()[camp.id]=1;LS.set('crux.free.v1',FRD());CLR=null;camp.falls=0;const nx=nextProb();if(nx){$('ovB').textContent='다음 문제 ▶';$('ovB').onclick=()=>campStart(problem(nx))}return}
 bump('sends');if(taMode&&!isCamp()){bump('ta');if(route===8)bump('speed');if(isLead())bump('lead')}
 if(isLead())boostEnd();if(!isCamp())return;const c=camp,d=c.data,t=+tNow.toFixed(1);let txt='';
 if(c.falls===0)bump('clean');if(d.g>=8)bump('v8');
 if(d.daily){const key=d.id.slice(1);let gd_=0;if(!DL.done[key]){gd_=1;DL.streak=DL.last===ydayKey()?DL.streak+1:1;DL.last=key;DL.done[key]=1;const ks=Object.keys(DL.done).sort();while(ks.length>30)delete DL.done[ks.shift()];LS.set('crux.daily.v1',DL)}
  if(gd_){gd_=goldDay();ACH.n.streak=Math.max(ACH.n.streak||0,DL.streak);bump('day')}CLR={daily:DL.streak,gold:gd_};txt=` · 오늘의 문제 완료! 연속 ${DL.streak}일`}
 else{const tot0=holds.filter(h=>h.type!=='volume').length,used=[...USED].filter(h=>h.type!=='volume').length,pct=tot0?used/tot0:1,mg=moveGoal(d)||[99,999],st=[1,moves<=mg[1]?1:0,moves<=mg[0]?1:0],old=CP[c.id]?CP[c.id].s:[0,0,0],ns=old.map((v,i)=>v||st[i]);CP[c.id]={s:ns};LS.set('crux.camp.v1',CP);const gd_=goldSend(old,ns,st,d.g);
  const tot=starTotal();bump('star',starSum(ns)-starSum(old));if(starSum(st)===3)bump('s3');achCheck();
  CLR={st,mg,mv:moves,att:ATT[c.id]||1,gold:gd_};txt=` · 별 ${'★'.repeat(starSum(ns))+'☆'.repeat(3-starSum(ns))} (${moves}무브) · 총 ★${tot}`}
 $('ovP').textContent+=txt+(d.daily?'':` · ${ATT[c.id]||1}번째 시도에 완등`);c.falls=0;
 const nx=nextProb();if(nx){$('ovB').textContent='다음 문제 ▶';$('ovB').onclick=()=>campStart(problem(nx))}
 $('ovC').onclick=()=>{$('ov').style.display='none';taMode&&!isCamp()?openTA():openCamp()};
 if(!d.daily){const p=ALLP.find(x=>x.id===c.id);if(p){const ps=STGP[p.i];if(c.wasOpen===false&&ps.every(q=>CP[q.id])){c.wasOpen=true;CLR.stage=p.i;CLR.gold+=200;CLR.got=ps.reduce((a,q)=>a+starSum(CP[q.id].s),0);CLR.mx=ps.length*3}}}
 if(CLR&&CLR.gold)goldAdd(CLR.gold);boostEnd()}
$('ovC').onclick=()=>{$('ov').style.display='none';taMode&&!isCamp()?openTA():openCamp()};
let campTab='p',campStg=null;
function openCamp(tab){paused=true;if(state==='char')paused=false;if(tab)campTab=tab;{const lp=camp&&ALLP.find(p=>p.id===camp.id);if(lp)campStg=lp.i}drawer(false);closeTA();$('title').style.display='none';$('camp').style.display='flex';paused=state!=='char';renderCamp();guide('camp')}
function closeCamp(){lvwOff();paused=false;$('camp').style.display='none'}
function closeTA(){paused=false;$('ta').style.display='none'}
const TAG=[[1,0,0,'big'],[2,0,0,'diag'],[2,1,0,'zig'],[3,0,0,'cross'],[3,1,0,'big'],[4,0,0,'trav'],[4,1,0,'diag'],[5,0,0,'big'],[5,1,0,'cross'],[6,1,0,'zig'],[7,0,0,'ladder'],[8,1,0,'big'],[3,0,1,'diag'],[5,1,1,'zig'],[6,0,1,'cross'],[7,1,1,'big'],[2,0,0,'scurve'],[3,0,0,'stair'],[4,1,0,'comp'],[5,0,0,'arch'],[6,1,0,'scurve'],[4,0,1,'stair'],[6,1,1,'arch'],[8,1,0,'comp']];
const TAN=['스타트 대시','사선 질주','오버행 스프린트','크로스 러시','롱리치','횡단 레이스','비스듬한 천장','빅 무브','교차로','지그재그 루프','레이백 타워','파워 피니시','능선 달리기','동굴 탈출','그림자 교차','절벽 끝','S자 활주','계단 오르기','양손 조이기','되돌아오기','뱀길 천장','바위 계단','동굴 아치','프레스 피니시'];
const TAM=[13,14,10,14,12,7,11,9,11,12,11,10,15,14,11,13,14,13,11,12,13,13,12,10];
let TAC=null;const taList=()=>TAC||(TAC=TAG.map(([g,pan,rock,style],i)=>Object.assign(genProblem({id:'t'+i,name:`${TAN[i]} V${g}`,g,pan,rock:!!rock,style,seed:9100+i*53}),{mv:TAM[i]})));
const RLY=[['🥉 입문 릴레이','V1 → V2 → V3',[0,1,3]],['🥈 중급 릴레이','V3 → V4 → V5',[4,5,7]],['🥇 고수 릴레이','V5 → V6 → V7',[8,9,10]],['🌀 라인 릴레이','V2 → V3 → V4',[16,17,18]]];var RL=null;
const handN=hs=>hs.filter(h=>{const t=h.ty||h[3],r=h.role??h[4];return t!=='foot'&&t!=='volume'&&!['lh','rh','h2','s'].includes(r)}).length;
const goldOf=d=>{const hs=d.holds||d;return Math.round(4+1.35*(d.mv||4+1.4*handN(hs)))},MEDS=[['🥇',1],['🥈',1.5],['🥉',2.3]];
const medal=(t,g)=>t==null?'':(MEDS.find(m=>t<=g*m[1])||[''])[0];
const taGold=()=>RL?RL.gold:route===2&&custom?goldOf(custom):ROUTES[route]&&ROUTES[route].holds&&route<8?goldOf(ROUTES[route].holds):0;
function nextMed(t,g){const m=[...MEDS].reverse().find(m=>t>g*m[1]);const i=MEDS.findIndex(m=>t<=g*m[1]);return i===0?null:i<0?MEDS[2]:MEDS[i-1]}
function relay(k){const L3=RLY[k][2].map(i=>taList()[i]);RL={k,i:0,t:0,list:L3,gold:L3.reduce((a,d)=>a+goldOf(d),0)};taMode=true;custom=L3[0];layout='';reset(2)}
function relayNext(){RL.i++;custom=RL.list[RL.i];layout='';reset(2);cdT=1.25;toast(`🔥 ${RL.i+1}/3 · ${custom.name}`,1600)}
function openTA(){const ft=$('title').style.display==='grid';drawer(false);closeCamp();$('title').style.display='none';taFrom=ft;taTab=route===8?'s':route===9?'l':'b';renderRoutes();$('ta').style.display='flex';paused=!ft&&state!=='char';guide('ta')}
let taFrom=false;
var LVW=null,campSel=null;
function lvwOff(){if(!LVW)return;LVW=null;document.body.classList.remove('lvw');cv.style.filter='';cam.clearViewOffset();cam.updateProjectionMatrix()}
function lvwShow(id,lock){if(state!=='char')return;cv.style.filter=lock?'grayscale(.9) brightness(.55)':'';if(LVW===id)return;LVW=id;titleSync(false);document.body.classList.add('lvw');document.body.classList.remove('keyon');loop.kb=false;taMode=false;RL=null;custom=problem(id);layout='';reset(2);state='char';XPO=null;const r=SOLO&&SOLO.roof;camS.dist=r?5:4.9;camS.ph=r?-.05:.07;camS.th=SOLO?(r?.5:.24):.2;camS.tgt.copy(P).y-=r?.1:.25;const W=VW(),H=VH();cam.setViewOffset(W,H,-Math.round(W*.25),Math.round(H*.02),W,H);cam.updateProjectionMatrix()}
function renderCamp(){const F=FREE(),tot=starTotal(),key=todayKey(),st=n=>`<u>${'★'.repeat(n)}</u>${'★'.repeat(3-n)}`,home=state==='char';
 let h=`<div class="hdr"><button id="campX" class="bk" aria-label="닫기">\ue001</button><h2>${F?'모든 문제':'캠페인'}</h2><span class="sct" data-nt>${F?`✓ ${Object.keys(FRD()).length}/${ALLP.length}`:`★ ${tot}/${ALLP.length*3}`}</span><button class="qm" data-gd="camp" aria-label="도움말">\ue00c</button></div>`;
 if(campStg==null){campStg=0;STG.forEach((S,i)=>{if(stgOpen(i))campStg=i});const lp=camp&&ALLP.find(p=>p.id===camp.id);if(lp)campStg=lp.i;else{const nx=ALLP.find(p=>F?!FRD()[p.id]:!CP[p.id]&&probOpen(p));if(nx)campStg=nx.i}}
 const i=campStg,S=STG[i],Q=STGP[i],open=F||stgOpen(i),sc=p=>CP[p.id]?starSum(CP[p.id].s):0,done=p=>F?!!FRD()[p.id]:!!CP[p.id];
 if(!Q.some(p=>p.id===campSel))campSel=(camp&&Q.find(p=>p.id===camp.id)||Q.find(p=>!done(p))||Q[0]).id;
 if(campTab==='p'){const n=Q.length,X=k=>8+k*84/(n-1),Y=k=>50+(k%2?-21:19)+(n/2-k)*3.2,got=Q.reduce((a,p)=>a+sc(p),0),p=Q.find(q=>q.id===campSel),j=Q.indexOf(p),d=problem(p.id),b=(REC[rkOf(2,d)]||[])[0];
  h+=`<div class="cmp"><div class="cml"><div class="stn"><button id="cpP" aria-label="이전 스테이지" ${i?'':'disabled'}>◀</button><b class="no" data-nt>${String(i+1).padStart(2,'0')}</b><div><h3>${S.nm}</h3>${open?`<small data-nt><b>★ ${got}/${n*3}</b> · ${i+1}/${STG.length}</small>`:`<small class="lk"><u data-nt><s style="width:${Math.min(100,tot/S.need*100).toFixed(0)}%"></s></u><i data-nt>★ ${tot} / ${S.need}</i></small>`}</div><button id="cpX" aria-label="다음 스테이지" ${i<STG.length-1?'':'disabled'}>▶</button></div>
<div class="pg"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M${Q.map((q,k)=>X(k).toFixed(1)+' '+Y(k).toFixed(1)).join('L')}"/></svg>${Q.map((q,k)=>`<button class="nd${done(q)?' ok':''}${q===p?' on':''}" data-pid="${q.id}" style="left:${X(k)}%;top:${Y(k)}%" ${open?'':'disabled'} data-nt><b>V${q.g}</b><small>${F?(done(q)?'✓':'·'):st(sc(q))}</small>${q.k?`<em>🤝</em>`:''}</button>`).join('')}</div></div>
<div class="cmr">${F?'':`<button id="dailyB">📅 <span>오늘의 문제</span>${DL.done[key]?' <em data-nt>✓</em>':''}${(DL.last===key||DL.last===ydayKey())&&DL.streak>1?` <small data-nt>🔥 ${DL.streak}</small>`:''}</button>`}<span style="flex:1"></span><div class="pcd"><h3><i data-nt>V${p.g}</i><span>${p.k?KN[p.k][0]:S.nm} <span data-nt>${i+1}-${j+1}</span></span></h3>${F?'':`<div class="ss" data-nt>${st(sc(p))}</div>`}<p>${open?(b?`<span>내 기록</span> <b data-nt>${(+b.t).toFixed(1)}s</b>`:'<span>아직 오르지 않은 문제예요</span>')+(!F&&ATT[p.id]?` · <span>시도</span> <b data-nt>${ATT[p.id]}</b>`:''):(LANG!=='ko'?EL('{0} more stars to open this stage',[S.need-tot]):`별 ${S.need-tot}개를 더 모으면 열려요`)}</p></div><button id="cpGo" class="on" ${open?'':'disabled'}>${open?'등반 시작':'🔒 <span>별을 더 모으세요</span>'}</button></div></div>`;
  if(home)lvwShow(p.id,!open)}
 const C=$('camp');C.classList.toggle('flat',campTab!=='p'||!home);C.innerHTML=h;
 $('campX').onclick=()=>{closeCamp();if(state==='char'){custom=null;openTitle()}else if(state==='play')pause(true)};
 C.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{campTab=b.dataset.tab;renderCamp()});
 C.querySelectorAll('[data-pid]').forEach(b=>b.onclick=()=>{if(campSel===b.dataset.pid)return campStart(problem(campSel));campSel=b.dataset.pid;SFX.grab&&SFX.grab('jug');renderCamp()});
 const cp=$('cpP'),cx=$('cpX'),go=$('cpGo');if(cp)cp.onclick=()=>{campStg=Math.max(0,campStg-1);renderCamp()};if(cx)cx.onclick=()=>{campStg=Math.min(STG.length-1,campStg+1);renderCamp()};if(go)go.onclick=()=>campStart(problem(campSel));
 const d=$('dailyB');if(d)d.onclick=()=>campStart(dailyProblem())}
$('campB').onclick=()=>openCamp();

// ---------- title screen ----------
// ---------- external pose driver (title, training) ----------
var XPO=null,HWIND=null,ENVA=0;
// ---------- live title: the player's own climber on the painted wall ----------
var TTL={on:false,ready:false,t:0,hid:[],fr:0};const TO=V(0,40,0),TCM={cx:-.95,cy:-.72,half:1.55,D:5.2,p:.10,ar:16/9};
(()=>{const im=new Image();im.onload=()=>{const t=new THREE.Texture(im);t.colorSpace=THREE.SRGBColorSpace;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;const h=2*TCM.half,m=new THREE.Mesh(new THREE.PlaneGeometry(h*TCM.ar,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false,fog:false,depthWrite:false,depthTest:false}));m.renderOrder=-30;m.frustumCulled=false;m.visible=false;
  const f=V(.10,TCM.p,-1).normalize(),r=V().crossVectors(f,Y).normalize(),u=V().crossVectors(r,f);m.quaternion.setFromRotationMatrix(basis(r,u,f.clone().negate()));m.position.copy(TO).add(V(TCM.cx,TCM.cy,0));scene.add(m);TTL.pl=m;TTL.f=f;TTL.u=u;TTL.r=r;TTL.ready=true};im.src='hero.webp'})();
const TPZ={rw:V(-.020,-.060,.13),lw:V(-1.02,-.50,.16),ra:V(-.34,-1.70,.12),la:V(-1.10,-1.62,.20)};
function titleOn(){TTL.on=true;TTL.t=0;WB.on=false;L.forEach(l=>{l.hold=null;l.mv=null;l.flag=false;l.knee=null;l.st=100});const keep=new Set([...BODY.S.ms,head,...ends,bag,TTL.pl,sun.target]);TTL.hid=[];for(const o of scene.children)if(o.visible&&!o.isLight&&!keep.has(o)){o.visible=false;TTL.hid.push(o)}TTL.pl.visible=true;
 TTL.sv={fc:fill.color.getHex(),pr:cam.fov,near:cam.near};fill.color.setHex(0xa9b6ff);sun.color.setHex(0xffa95e);sun.intensity=5.2;hemi.color.setHex(0x9a94d8);hemi.groundColor.setHex(0x8a4a3a);hemi.intensity=.95;scene.environment=ENVR||ENVG;scene.fog.near=90;scene.fog.far=200;
 XPO={tgt:titleTgt,pole:(i,l,R)=>l.hand?(i===0?V(-.35,-.2,-.6):V(.1,-1,.25)):(i===3?V(-.55,.70,.55):V(.35,.45,.5)),look:()=>TO.clone().add(V(-3.2+.9*Math.sin(TTL.t*.23),-.15+.35*Math.sin(TTL.t*.31),3.6)),face:{ef:0,sm:.7,sh:0},hand:[[0,0],[0,1]]};HWIND=V(-3.2,.6,.5);document.body.classList.add('livet')}
function titleOff(){TTL.on=false;XPO=null;HWIND=null;TTL.pl.visible=false;for(const o of TTL.hid)o.visible=true;TTL.hid=[];fill.color.setHex(TTL.sv.fc);cam.fov=TTL.sv.pr;cam.clearViewOffset();cam.updateProjectionMatrix();setEnv(ENVA);WB.on=false;document.body.classList.remove('livet');camS.tgt.copy(P)}
function titleSync(kb){const on=kb&&TTL.ready&&!!BODY&&!TRG.on;if(on!==TTL.on)on?titleOn():titleOff()}
function titleTick(dt){const w=TTL;w.t+=dt;const t=w.t,sw=.035*Math.sin(t*.9)+.012*Math.sin(t*2.1),f=V(.80,.06,.30+.10*Math.sin(t*.45)).normalize(),u=V(.30+sw*.6,1,.02).normalize();f.addScaledVector(u,-f.dot(u)).normalize();F={u,n:f.clone().negate()};if(!w.p)w.p=TO.clone().add(V(-.62,-1.02,.10));P.copy(w.p);P.x+=sw*.9;P.y+=.010*Math.sin(t*1.5);
 const H=TO.clone().add(TPZ.rw);for(let q=0;q<4;q++){const R=roots(P,F,null),d=H.clone().sub(R.rt[0]),l=d.length();P.addScaledVector(d,(l-L[0].max*.975)/l)}
 HWIND.set(-3.4-1.6*Math.sin(t*1.3)-1.1*Math.sin(t*3.1),.7+.6*Math.sin(t*2.3),.5*Math.sin(t*1.7));
 sun.position.copy(P).add(V(-8,2.2,-4.4));sun.target.position.copy(P);sun.target.updateMatrixWorld();fill.position.copy(TO).add(V(-2.4,.5,3.4));fill.intensity=24;BODY.wear.ct.value=t%600}
function titleTgt(i,l,R){const t=TTL.t,o=TO,s=Math.sin(t*.9);if(i===0)return o.clone().add(TPZ.rw);if(i===1)return R.rt[1].clone().add(V(-.43-.02*s,-.13+.05*Math.sin(t*1.1),.20));if(i===3)return o.clone().add(V(-.13,-1.44,.20));return R.rt[2].clone().add(V(-.50-.05*s,-.62,-.02+.04*Math.sin(t*1.2)))}
function titleCam(){const a=VW()/VH(),w=TTL,k=TCM,z=1-.035*(.5-.5*Math.cos(w.t*.16)),hh=(a>=k.ar?k.half*k.ar/a:k.half)*z*.965;cam.position.copy(w.pl.position).addScaledVector(w.f,-k.D);cam.up.copy(Y);cam.lookAt(w.pl.position);const fv=2*Math.atan(hh/k.D)*57.29578;if(Math.abs(cam.fov-fv)>1e-4){cam.fov=fv}
 // wide screens crop top and bottom, narrow ones crop the right: keep the climber in frame
 const sx=a<k.ar?-Math.round(VW()*.06):0,sy=Math.round(VH()*.035);cam.setViewOffset(VW(),VH(),-sx,sy,VW(),VH());cam.updateProjectionMatrix()}
// ---------- rewards: outfits and gear by climber level ----------
var RWL=[[3,'hat',5,'뒤로 쓴 캡','🧢'],[5,'cos',1,'러너 스트라이프','🏁'],[8,'gl',1,'스포츠 선글라스','🕶'],[10,'hat',3,'버킷햇','👒'],[13,'cos',2,'포레스트 카모','🌲'],[17,'hat',4,'클라이밍 헬멧','⛑'],[21,'cos',3,'네온 서킷','💠'],[25,'gl',2,'골드 선글라스','🕶'],[29,'cos',4,'대표팀 져지','🏅'],[34,'cos',5,'용암','🌋'],[40,'gl',3,'아이스 선글라스','🕶'],[46,'cos',6,'오로라','🌌'],[53,'cos',7,'갤럭시','✨'],[62,'cos',8,'골드 마스터','🏆'],[77,'cos',9,'레전드','👑']].concat([[2,'ck',1,'핑크 초크'],[4,'gl',4,'레드 선글라스'],[6,'fx',1,'별 폭죽'],[7,'sho',1,'네온 라임 슈즈'],[9,'cos',10,'레드 체크'],[11,'ck',2,'블루 초크'],[12,'gl',5,'네온 선글라스'],[15,'cos',11,'타이다이'],[16,'fx',2,'벚꽃잎'],[19,'sho',2,'크롬 슈즈'],[23,'cos',12,'호랑이'],[24,'ck',3,'퍼플 초크'],[27,'fx',3,'불꽃'],[28,'gl',6,'퍼플 선글라스'],[31,'cos',13,'얼음 결정'],[33,'sho',3,'용암 슈즈'],[37,'cos',14,'카본 레이서'],[38,'ck',4,'골드 초크'],[43,'fx',4,'번개'],[44,'cos',15,'벚꽃'],[49,'gl',7,'블랙 골드 선글라스'],[50,'cos',16,'썬더'],[56,'sho',4,'골드 슈즈'],[58,'cos',17,'용의 비늘'],[66,'ck',5,'무지개 초크'],[68,'fx',5,'황금 비'],[72,'sho',5,'오로라 슈즈']]).sort((a,b)=>a[0]-b[0]);
const rwOf=(k,v)=>RWL.find(r=>r[1]===k&&r[2]===v),rwOpen=(k,v)=>{if(SHM[k+v])return shOwn(k,v);const r=rwOf(k,v);return!r||carAll()>=r[0]},rwNext=()=>RWL.find(r=>r[0]>carAll());
const RKN=[[1,'입문자','Newcomer'],[8,'로컬 클라이머','Local'],[17,'레드포인터','Redpointer'],[29,'프로젝터','Projector'],[46,'마스터','Master'],[62,'그랜드 마스터','Grand Master'],[77,'레전드','Legend']],rkName=()=>{const l=carAll();let r=RKN[0];for(const q of RKN)if(l>=q[0])r=q;return LANG!=='ko'?EL(r[2]):r[1]};
function rwGain(a,b){return RWL.filter(r=>r[0]>a&&r[0]<=b)}
function rwWear(r){wearSet(r[1],r[2]);chSave();applyChar()}
function rwPanel(){const l=carAll(),nx=rwNext();$('rwH').textContent='Lv.'+l;$('rwC').textContent=RWL.filter(r=>l>=r[0]).length+' / '+RWL.length;$('rwS').textContent=rkName();$('rwP').textContent=nx?(LANG!=='ko'?EL('{0} more level{1} to the next reward',[nx[0]-l,nx[0]-l>1?'s':'']):`다음 보상까지 ${nx[0]-l}레벨`):(LANG!=='ko'?EL('Every reward unlocked'):'모든 보상을 받았어요');
 $('rwL').innerHTML=RWL.map((r,i)=>{const o=l>=r[0],w=CH[r[1]]===r[2];return`<div class="rw${o?'':' lk'}"><i class="rwi rc_${r[1]}${r[2]}">${o?'':'<svg class="ic" viewBox="0 0 24 24"><use href="#i-lock"/></svg>'}</i><b>${r[3]}</b><small data-nt>Lv.${r[0]}</small>${o?`<button data-rw="${i}"${w?' class="on"':''}>${w?'벗기':'입기'}</button>`:''}</div>`}).join('');
 $('rwL').querySelectorAll('[data-rw]').forEach(b=>b.onclick=()=>{const r=RWL[+b.dataset.rw];if(CH[r[1]]===r[2]){CH[r[1]]=0;chSave();applyChar()}else rwWear(r);SFX.grab&&SFX.grab('jug');rwPanel()})}
function openPrf(){$('prL').textContent=carAll();$('prN').textContent=CH.name+(achTitle()?' · '+tr(achTitle()):'');$('prK').textContent=rkName()+' · '+CH.h+'cm · '+CH.wt+'kg';
 $('prS').innerHTML=CST.map(([k,ic,nm,ds])=>{const v=carLv(k);return`<div class="prs"><i class="gi">${ic}</i><div><b>${nm}</b><small>${ds}</small><u><s style="width:${(v.v*100).toFixed(0)}%"></s></u></div><span class="xp" data-nt>${v.n?`${Math.floor(v.h)} / ${v.n}`:'MAX'}</span><strong data-nt>${v.l}</strong></div>`}).join('')+(()=>{const G=SHL.filter(a=>a.s==='gr'&&gear(a.v));return G.length&&!FREE()?`<div class="prgr"><b>장착한 장비</b>${G.map(a=>`<span><i class="gi">${SHIC[a.v]}</i>${a.n}</span>`).join('')}</div>`:''})();$('prf').style.display='block';guide('prf')}
$('prX').onclick=()=>{$('prf').style.display='none';modeUI()};$('prR').onclick=()=>openRw();
function openRw(){rwPanel();$('rwd').style.display='flex';guide('rwd');LS.set('crux.rwseen.v1',carAll())}
$('rwX').onclick=()=>{$('rwd').style.display='none';modeUI()};
// reward pop-up
function rwPop(list){if(!list.length)return;if(GDE.on&&GDE.k==='grow'||document.body.classList.contains('cele')){setTimeout(()=>rwPop(list),500);return}const r=list[list.length-1];$('rpI').className='rwi big rc_'+r[1]+r[2];$('rpT').textContent=list.map(q=>T3(q[3])).join('\u00a0· ');$('rwp').style.display='flex';SFX.send();$('rpW').onclick=()=>{list.forEach(rwWear);$('rwp').style.display='none'};$('rpN').onclick=()=>{$('rwp').style.display='none'}}
const T3=s=>tr(s);
// ---------- training hall: four short drills, one per stat ----------
var TRG={on:false,g:null,run:false,t:0};
const TGN={f:['행보드','초록 구간에 힘을 맞추고 버텨요','✊'],x:['따라 뻗기','화면을 끌어 몸을 움직이고 원 안에 머물러요','🤸'],l:['박스 점프','꾹 눌러 힘을 모으고 초록 구간에서 떼요','🦵'],e:['지구력벽','번호 순서대로 손을 옮기고, 발로 버텨요','🔋']};
const TGPT={f:[['물결','Waves'],['인터벌','Intervals'],['순간 이동','Jumps'],['흔들림','Gusts'],['사다리','Ladder']],l:[['계단','Stairs'],['랜덤 높이','Random heights'],['움직이는 목표','Moving target'],['가속 게이지','Speeding gauge'],['한 번에','One shot']],x:[],e:[]};
const tgTier=k=>Math.max(1,Math.min(10,(tgD().t||{})[k]||1));
function tgD(){const d=TRG.d||(TRG.d=LS.get('crux.train.v1')||{d:'',n:{},b:{}});const k=todayKey();if(d.d!==k){d.d=k;d.n={}}d.t=d.t||{};return d}
const TGF=3,tgGrade=s=>s>=.90?'S':s>=.75?'A':s>=.50?'B':'C';
const TGP=V(-2.3,0,1.75);
// props
const TGO=(()=>{const g=new THREE.Group();g.visible=false;scene.add(g);const wood=new THREE.MeshStandardMaterial({color:0xb98a55,roughness:.62}),dk=new THREE.MeshStandardMaterial({color:0x1c1e24,roughness:.5,metalness:.4}),slot=new THREE.MeshStandardMaterial({color:0x5b3d22,roughness:.8}),pad=new THREE.MeshStandardMaterial({color:0xf0662b,roughness:.7});
 const M=(p,ge,m,x,y,z)=>{const o=new THREE.Mesh(ge,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const hb=new THREE.Group();M(hb,rbox(.70,.17,.055,.018),wood,0,0,0);for(const x of[-.21,.21])M(hb,rbox(.17,.030,.02,.008),slot,x,-.035,.022);M(hb,rbox(.12,.028,.02,.008),slot,0,-.035,.022);M(hb,rbox(1.10,.07,.07,.012),dk,0,.13,-.04);for(const x of[-.52,.52]){M(hb,rbox(.07,2.75,.07,.012),dk,x,-1.18,-.74);M(hb,rbox(.07,.07,.76,.012),dk,x,.13,-.38);M(hb,rbox(.09,.05,.9,.012),dk,x,-2.55,-.62)}M(hb,rbox(1.10,.07,.07,.012),dk,0,.13,-.74);g.add(hb);
 const bx=new THREE.Group(),top=M(bx,rbox(.62,.07,.56,.02),pad,0,0,0),body=M(bx,rbox(.56,1,.50,.012),wood,0,0,0);g.add(bx);
 return{g,hb,bx,top,body}})();
function tgBase(){const k=B.k;return{y:MAT_TOP+.085+.852*k}}
function openTrain(quiet){tgD();TRG.on=true;TRG.run=false;TRG.g=null;$('title').style.display='none';closeCamp();closeTA();titleSync(false);reset(0);state='char';L.forEach(l=>{l.hold=null;l.mv=null;l.flag=false;l.knee=null;l.st=100});TGO.g.visible=true;TGO.hb.visible=TGO.bx.visible=false;WB.on=false;for(const h of holds){}camS.th=.42;camS.ph=.05;camS.dist=3.2;tgIdle();camS.tgt.copy(P);$('trn').style.display='flex';tgMenu();document.body.classList.add('training');if(quiet!==true)guide('train')}
function closeTrain(){TRG.on=false;TRG.run=false;TRG.g=null;XPO=null;TGO.g.visible=false;$('sxR').style.display=$('sxC').style.display='none';$('trn').style.display='none';document.body.classList.remove('training');openTitle()}
function tgMenu(){$('sxR').style.display=$('sxC').style.display='none';$('tgG').style.display='none';$('tgR').style.display='none';$('tgM').style.display='';const d=tgD();$('tgL').innerHTML=CST.map(([k,ic,nm])=>{const v=carLv(k),n=d.n[k]||0,b=d.b[k+tgTier(k)];return`<button class="tgc" data-g="${k}"><i>${ic}</i><span><b>${TGN[k][0]}</b><small data-nt>${T_(nm)} <em>Lv.${v.l}</em> · ${LANG!=='ko'?EL('Stage'):'단계'} ${tgTier(k)}</small><u><s style="width:${(v.v*100).toFixed(0)}%"></s></u></span><span class="tgr"><strong data-nt>${b?tgGrade(b):'–'}</strong><small class="dots" data-nt>${[0,1,2].map(q=>q<TGF-n?'<i></i>':'<i class="u"></i>').join('')}</small></span></button>`}).join('');$('tgL').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>tgStart(b.dataset.g))}
function tgIdle(){const b=tgBase();P.set(TGP.x,b.y,TGP.z);F={u:V(0,1,0),n:V(0,0,-1)};TRG.cam={x:0,y:-.02,z:0,th:.42,ph:.05,d:3.2};XPO={tgt:(i,l,R)=>tgStand(i,l,R),pole:tgPole,look:()=>cam.position.clone(),face:{ef:0,sm:.5,sh:0},hand:[[0,1],[0,1]]}}
const tgFwd=()=>F.n.clone().negate();
function tgStand(i,l,R,w=.13){const k=B.k,f=tgFwd();return l.hand?R.rt[i].clone().addScaledVector(R.r,l.side*.115*k).addScaledVector(R.tu,-.530*k).addScaledVector(f,.07*k):V(P.x,MAT_TOP+.085,P.z).addScaledVector(R.r,l.side*w*k).addScaledVector(f,(i===2?.05:-.03)*k)}
function tgPole(i,l,R){return l.hand?R.r.clone().multiplyScalar(l.side*.55).addScaledVector(F.n,1):R.r.clone().multiplyScalar(l.side*.22).addScaledVector(F.n,-.9).addScaledVector(R.tu,.35)}
function tgStart(k){SFX.foot();if(k==='e'){if(!guide('g_e',0,()=>tgStart('e')))enStart();return}if(guide('g_'+k,0,()=>tgStart(k)))return;TRG.g=k;TRG.run=false;TRG.t=-2.4;TRG.s=0;TRG.n=0;TRG.hold=false;TRG.tap=[];TRG.lv=carLv(k).l;TRG.T=tgTier(k);{const n=TGPT[k].length;TRG.lp=TRG.lp||{};let q=n?(Math.random()*n)|0:0;if(n&&q===TRG.lp[k])q=(q+1)%n;TRG.lp[k]=q;TRG.pt=q;TRG.sd=Math.random()*100}TRG.fin=false;TRG.fx=0;TRG.cnt=9;const Gm=TGS[k];$('tgM').style.display='none';$('tgR').style.display='none';$('tgG').style.display='';$('sxR').style.display=$('sxC').style.display='none';$('tgT').textContent=TGN[k][0];$('tgP').textContent=`${LANG!=='ko'?EL('Stage'):'단계'} ${TRG.T}`+(TGPT[k].length?' · '+(LANG==='ko'?TGPT[k][TRG.pt][0]:EL(TGPT[k][TRG.pt][1])):'');$('tgH').textContent=TGN[k][1];$('tgS').textContent='0%';$('tgV').innerHTML=Gm.ui();$('tgG').className='g_'+k;$('tgJ').textContent='';TGO.hb.visible=k==='f';TGO.bx.visible=k==='l';Gm.init();WB.on=false;TRG.run=true}
function tgJudge(s,c){const e=$('tgJ');e.textContent=s;e.className='';void e.offsetWidth;e.className='pop '+c}
function tgTick(dt){if(!TRG.on)return;TRG.w=(TRG.w||0)+dt;if(GDE.on)TRG.hold=false;BODY&&(BODY.wear.ct.value=TRG.w%600);if(!TRG.g)return;const G=TGS[TRG.g];if(!G)return;if(TRG.run&&!GDE.on){TRG.t+=dt;if(TRG.t<0){const c=Math.ceil(-TRG.t/.8);if(c!==TRG.cnt){TRG.cnt=c;tgJudge(String(c),'n');SFX.warn&&tgBeep(660)}}else{if(TRG.cnt){TRG.cnt=0;tgJudge('START','g');tgBeep(990)}}
  G.tick(dt,Math.max(0,TRG.t));$('tgS').textContent=Math.round(100*G.score())+'%';$('tgB').style.transform=`scaleX(${1-THREE.MathUtils.clamp(TRG.t/G.len,0,1)})`;if(TRG.t>=G.len&&!TRG.fin)tgEnd()}else G.tick(dt,TRG.t,true)}
const tgBeep=snd((t,f)=>{tn(t,.09,f,f,.10,'sine')});
function tgEnd(){$('sxR').style.display=$('sxC').style.display='none';TRG.fin=true;TRG.run=false;const k=TRG.g,s=THREE.MathUtils.clamp(TGS[k].score(),0,1);setTimeout(()=>{if(TRG.on&&TRG.g===k)tgFinish(k,s)},800)}
function tgFinish(k,s,ex){bump('train');const d=tgD(),T=tgTier(k),n=d.n[k]||0,full=n<TGF,c=car(),a=carLv(k),A0=carAll(),gr=tgGrade(s),g=Math.round((5+17*s)*(1+.13*(T-1))*(full?1:.25));c.x[k]=+(c.x[k]+g).toFixed(1);carSave();d.n[k]=n+1;const bk=k+T,best=s>(d.b[bk]||0);if(best)d.b[bk]=+s.toFixed(3);let mv=0;if(s>=.75&&T<10){d.t[k]=T+1;mv=1}else if(s<.35&&T>1){d.t[k]=T-1;mv=-1}LS.set('crux.train.v1',d);applyStats();const b=carLv(k),A1=carAll(),z=CST.find(q=>q[0]===k);
 $('tgG').style.display='none';$('tgR').style.display='';$('trG').textContent=gr;$('trG').className='gr'+gr;$('trN').innerHTML=`<span>${z[1]} ${T_(z[2])}</span> <b>+${g}</b>`;$('trL').textContent=(b.l>a.l?`Lv.${a.l} → Lv.${b.l}`:`Lv.${b.l}`)+(ex?` · ${ex}`:'');$('trL').className=b.l>a.l?'up':'';$('trB').style.width='0%';setTimeout(()=>$('trB').style.width=(b.v*100).toFixed(0)+'%',60);
 $('trS').textContent=mv>0?(LANG!=='ko'?EL('▲ Stage {0} unlocked: harder, but worth more',[T+1]):`▲ ${T+1}단계로 올라갔어요! 더 어렵지만 더 많이 자라요`):mv<0?(LANG!=='ko'?EL('Back to stage {0}',[T-1]):`${T-1}단계로 내려갔어요`):s<.75?(LANG!=='ko'?EL('Reach grade A to move up a stage'):'A 이상이면 다음 단계로 올라가요'):(LANG!=='ko'?EL('Top stage'):'최고 단계예요');$('trS').className=mv>0?'up':'';
 $('trP').textContent=full?(LANG!=='ko'?EL('{0} full-value session{1} left today',[Math.max(0,TGF-n-1),TGF-n-1===1?'':'s']):`오늘 효과 100% 훈련 ${Math.max(0,TGF-n-1)}회 남음`):(LANG!=='ko'?EL('Tired muscles: 25% effect until tomorrow'):'근육이 지쳤어요. 내일까지 효과 25%');
 if(b.l>a.l)SFX.send();else SFX.grab('jug');vib(gr==='S'?[30,40,60]:25);const rw=rwGain(A0,A1);if(rw.length)setTimeout(()=>rwPop(rw),900)}
$('trA').onclick=()=>tgStart(TRG.g);$('tgI').onclick=()=>guide('g_'+TRG.g,1);$('trX').onclick=()=>{TRG.g=null;tgIdle();TGO.hb.visible=TGO.bx.visible=false;WB.on=false;tgMenu()};$('tgX').onclick=closeTrain;$('tgQ').onclick=()=>$('trX').onclick();
{const pd=(e,v)=>{if(!TRG.on||!TRG.g||!TRG.run)return;const t=e.target;if(t.closest&&t.closest('#tgQ'))return;if(v){TRG.hold=true;TRG.tap.push(ex(e)<VW()/2?0:1);TRG.px=ex(e);TRG.py=ey(e)}else TRG.hold=false};addEventListener('pointermove',e=>{if(!TRG.on||TRG.g!=='x'||!TRG.hold)return;const x=ex(e),y=ey(e);TRG.dx=(TRG.dx||0)+x-TRG.px;TRG.dy=(TRG.dy||0)+y-TRG.py;TRG.px=x;TRG.py=y});addEventListener('pointerdown',e=>pd(e,1));addEventListener('pointerup',e=>pd(e,0));addEventListener('pointercancel',e=>pd(e,0));
 addEventListener('keydown',e=>{if(!TRG.on||!TRG.run||e.repeat)return;if(e.code==='Space')TRG.hold=true;if(e.code==='ArrowLeft'||e.code==='KeyA')TRG.tap.push(0);if(e.code==='ArrowRight'||e.code==='KeyD')TRG.tap.push(1)});addEventListener('keyup',e=>{if(e.code==='Space')TRG.hold=false})}
const tgK=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
const TGS={
 f:{len:20,ui:()=>`<div class="gau"><i id="gZ"></i><b id="gM"></b></div><div class="gst"><small>악력</small><u><s id="gG"></s></u></div>`,
  init(){const k=B.k;TRG.gu=undefined;TRG.jk=0;TRG.v=.15;TRG.vv=0;TRG.ok=0;TRG.gr=1;TRG.fall=0;this.by=MAT_TOP+2.32*k;TGO.hb.position.set(TGP.x,this.by-.07,TGP.z-.20);TGO.hb.children.forEach(o=>o);F={u:V(0,1,0),n:V(0,0,1)};P.set(TGP.x,this.by-1.16*k,TGP.z);TRG.cam={x:.05,y:.22,z:0,th:.86,ph:-.04,d:3.3};
   XPO={tgt:(i,l,R)=>{const w=TRG.w;if(TRG.fall)return l.hand?R.rt[i].clone().addScaledVector(R.r,l.side*.32*k).addScaledVector(R.tu,.10*k).addScaledVector(tgFwd(),.12*k):tgStand(i,l,R,.16);if(l.hand)return V(TGP.x+l.side*.21,this.by-.125*k,TGP.z-.155);const s=.05*Math.sin(w*1.3);return R.rt[i].clone().add(V(s+l.side*.02,-(.78-.02*l.side)*k,.10+.03*Math.sin(w*1.1+i)))},pole:(i,l,R)=>l.hand?R.r.clone().multiplyScalar(l.side).addScaledVector(R.tu,-.5).addScaledVector(F.n,.5):tgPole(i,l,R),look:()=>TRG.fall?cam.position.clone():V(TGP.x,this.by-.02,TGP.z-.5),face:{ef:.2,sm:0,sh:0},hand:[[0,0],[0,0]]}},
  band(t){const T=TRG.T,p=TRG.pt,sp=.88+.062*(T-1),S=TRG.sd,H=i=>{const x=Math.sin((i+S)*127.1)*43758.5;return x-Math.floor(x)};if(p===0)return .51+.29*Math.sin(t*1.05*sp+S)+.11*Math.sin(t*2.5*sp+S*2);if(p===1){const c=t%7,o=4.9;return c<o?.70+.10*Math.sin(t*2.1*sp):.09}if(p===2){const d=Math.max(1.15,2.15-.10*T),i=Math.floor(t/d),f=tgK(0,.22,t/d-i);return .14+.74*((1-f)*H(i-1)+f*H(i))}if(p===3)return .52+.17*Math.sin(t*.8*sp+S);const d=Math.max(.75,1.25-.05*T),c=(t/d)%7,i=Math.floor(c);return i<6?.17+.125*(i+tgK(0,.3,c-i))-.06:.80-.70*tgK(0,.5,c-i)},
  tick(dt,t,idle){const k=B.k,w=Math.max(.050,[.150,.150,.140,.094,.115][TRG.pt]-.0078*(TRG.T-1)),c=this.band(t);if(!idle){if(TRG.pt===3&&TRG.t>0){TRG.gu=(TRG.gu===undefined?1.4:TRG.gu)-dt;if(TRG.gu<0){TRG.gu=Math.max(.9,2.1-.11*TRG.T)*(.7+Math.random()*.6);TRG.vv+=(Math.random()<.5?-1:1)*(.55+.055*TRG.T);TRG.jk=.35;vib(14)}}TRG.jk=Math.max(0,(TRG.jk||0)-dt);const a=TRG.hold?2.15:-1.95;TRG.vv+=(a-TRG.vv*2.0)*dt*1.7;TRG.v=THREE.MathUtils.clamp(TRG.v+TRG.vv*dt,0,1);if(TRG.v<=0||TRG.v>=1)TRG.vv*=.3;
    if(TRG.t>0&&!TRG.fall){const d=Math.abs(TRG.v-c),ok=d<w;if(ok)TRG.ok+=dt;TRG.n+=dt;TRG.gr=THREE.MathUtils.clamp(TRG.gr+(ok?.075:-(.085+.013*TRG.T+.55*(d-w)))*dt,0,1);if(TRG.gr<=0){TRG.fall=.001;SFX.slip();vib([25,30,25]);tgJudge(LANG!=='ko'?EL('SLIP!'):'놓쳤어요!','b');TRG.t=Math.max(TRG.t,this.len-1.2)}}
    const z=$('gZ');if(z){z.style.bottom=(c-w)*100+'%';z.style.height=2*w*100+'%';$('gM').style.bottom=TRG.v*100+'%';$('gM').className=Math.abs(TRG.v-c)<w?'ok':'';$('gG').style.width=TRG.gr*100+'%'}}
   const e=1-TRG.gr;XPO.face.ef=TRG.fall?0:.25+.75*e;XPO.face.sh=TRG.fall&&TRG.fall<.8?1:0;if(TRG.fall){TRG.fall+=dt;TRG.fv=(TRG.fv||0)+9.8*dt;const y0=tgBase().y;P.y=Math.max(y0-.06*k*Math.exp(-TRG.fall*3),P.y-TRG.fv*dt)}else{TRG.fv=0;const pull=.05*Math.max(0,TRG.v-.5);P.set(TGP.x+.012*Math.sin(TRG.w*1.3),this.by-1.17*k+pull+(.004*e+.02*(TRG.jk||0))*Math.sin(TRG.w*38),TGP.z+.02);F.u.set(.02*Math.sin(TRG.w*1.3),1,.02).normalize()}},
  score(){return TRG.n?Math.min(1,TRG.ok/Math.max(TRG.n,TRG.fall?this.len:0)*1.02):0}},
 x:{len:32,ui:()=>`<div class="gst"><small id="bN"></small><u><s id="bD"></s></u></div><div class="gst"><small>긴장도</small><u><s id="bT2"></s></u></div>`,
  // each move: which limb (or the hips) you drag, where it rests and the area the ring travels, in metres from the standing hips
  MV:[{n:['오른발 하이스텝','High step, right'],l:3,r:[-.17,-.80],b:[-.72,-.20,-.62,.13]},{n:['왼발 하이스텝','High step, left'],l:2,r:[.17,-.80],b:[.20,.72,-.62,.13]},{n:['옆구리 뻗기','Side reach'],l:1,r:[-.26,.62],b:[-.42,.60,.62,1.12]},{n:['코삭 런지','Cossack lunge'],l:9,r:[0,-.04],b:[-.34,.34,-.46,-.10]},{n:['바닥 짚기','Floor touch'],l:0,r:[.18,-.02],b:[-.34,.38,-.80,-.18]}],
  init(){TRG.ok=0;TRG.q=-1;TRG.ten=0;TRG.cr=0;const o=[0,1,2,3,4].sort(()=>Math.random()-.5);TRG.od=o.slice(0,4);TRG.cur=V(0,0,0);TRG.vis=V(0,0,0);P.set(TGP.x,tgBase().y,TGP.z);F={u:V(0,1,0),n:V(0,0,-1)};TRG.cam={x:0,y:-.02,z:0,th:.10,ph:.05,d:3.35};this.next(0);XPO={tgt:(i,l,R)=>this.tgt(i,l,R),pole:(i,l,R)=>this.pole(i,l,R),look:()=>TRG.cr>0?cam.position.clone():this.at(TRG.vis).add(V(0,.05,.25)),face:{ef:0,sm:.3,sh:0},hand:[[0,1],[0,1]]};$('sxR').style.display=$('sxC').style.display='block'},
  next(q){TRG.q=q;TRG.m=this.MV[TRG.od[q]];TRG.cur.set(TRG.m.r[0],TRG.m.r[1],0);if(!q)TRG.vis.copy(TRG.cur);TRG.a=Math.random()*6.28;TRG.b2=Math.random()*6.28;$('bN')&&($('bN').textContent=`${q+1}/4 · `+(LANG==='ko'?TRG.m.n[0]:EL(TRG.m.n[1])))},
  at(c){const m=TRG.m,k=B.k;return V(TGP.x+c.x*k,tgBase().y+c.y*k,TGP.z+(m.l===2||m.l===3?.24:m.l===0?.34:m.l===9?0:.05)*k)},
  tgt(i,l,R){const k=B.k,m=TRG.m,c=TRG.vis,f=V(0,0,1);if(m.l===i){const g=this.at(c);if(TRG.cr>0)g.x+=.012*Math.sin(TRG.w*60);if(!l.hand)g.y=Math.max(g.y,MAT_TOP+.085);return g}
   if(m.l===0&&i===1)return this.at(c).add(V(-.24*k,.02,0));
   if(l.hand){if(m.l===9)return R.sc.clone().addScaledVector(R.r,l.side*.06*k).addScaledVector(R.tu,-.12*k).addScaledVector(f,.27*k);if(m.l===2||m.l===3)return R.rt[i].clone().addScaledVector(R.r,l.side*.34*k).addScaledVector(R.tu,-.20*k).addScaledVector(f,.10*k);return R.rt[i].clone().addScaledVector(R.r,-.03*k).addScaledVector(R.tu,-.47*k).addScaledVector(f,.08*k)}
   const w=m.l===9?.45:m.l===1?.17:.12;return V(TGP.x-l.side*w*k,MAT_TOP+.085,TGP.z)},
  pole(i,l,R){const f=V(0,0,1),m=TRG.m;if(l.hand)return m.l===i&&i===1?R.r.clone().addScaledVector(R.tu,.1):R.r.clone().multiplyScalar(l.side*.8).addScaledVector(R.tu,-.5).addScaledVector(f,-.35);return f.clone().addScaledVector(R.r,l.side*(m.l===9?.8:m.l===i?.9:.15))},
  tick(dt,t,idle){const k=B.k,T=TRG.T,q=Math.min(3,(t/8)|0);if(q!==TRG.q)this.next(q);const m=TRG.m,tq=t-q*8,sp=.60+.055*T,b=m.b,am=.35+.65*tgK(0,3.2,tq),cx=(b[0]+b[1])/2,cy=(b[2]+b[3])/2,r=V(cx+(b[1]-b[0])/2*am*Math.sin(tq*sp*1.25+TRG.a),cy+(b[3]-b[2])/2*am*Math.sin(tq*sp*.93+TRG.b2),0),rad=Math.max(.056,.100-.0045*(T-1));if(tq<.9)r.lerp(V(m.r[0],m.r[1],0),1-tgK(0,.9,tq));
   const px=2*camS.dist*Math.tan(cam.fov*Math.PI/360)/VH()/k;if(!idle){let dx=(TRG.dx||0)*px*1.15,dy=-(TRG.dy||0)*px*1.15;TRG.dx=TRG.dy=0;const v=Math.hypot(dx,dy)/Math.max(dt,.004),lim=1.55;if(TRG.cr>0){TRG.cr-=dt;TRG.cur.lerp(V(m.r[0],m.r[1],0),1-Math.exp(-dt*5))}else{TRG.cur.x=THREE.MathUtils.clamp(TRG.cur.x+dx,b[0]-.12,b[1]+.12);TRG.cur.y=THREE.MathUtils.clamp(TRG.cur.y+dy,Math.min(b[2],m.r[1])-.06,b[3]+.10);if(!TRG.hold)TRG.cur.lerp(V(m.r[0],m.r[1],0),1-Math.exp(-dt*(1.3+.12*T)));
     TRG.ten=THREE.MathUtils.clamp(TRG.ten+(v>lim?(v-lim)*(.42+.03*T):-.38)*dt,0,1);if(TRG.ten>=1&&TRG.t>0){TRG.cr=1.0;TRG.ten=.35;SFX.slip();vib([30,30,30]);tgJudge(LANG!=='ko'?EL('CRAMP!'):'쥐났어요!','b')}}
    if(TRG.t>0){TRG.n+=dt;const d=TRG.vis.distanceTo(r);if(d<rad*1.12)TRG.ok+=dt;TRG.in=d<rad*1.12}}
   TRG.vis.lerp(TRG.cur,1-Math.exp(-dt*13));const c=TRG.vis,y0=tgBase().y;let lx=0,dy=0,fw=0,a=0;if(m.l===2||m.l===3){const h=tgK(-.78,.1,c.y);lx=(m.l===3?1:-1)*(.075+.05*h);a=(m.l===3?1:-1)*.26*h;dy=-.01}else if(m.l===1){a=THREE.MathUtils.clamp((c.x+.15)*.85,-.25,.62);lx=-.10*a}else if(m.l===9){lx=c.x;dy=c.y;fw=.12+.55*Math.max(0,-c.y)}else{fw=.10+1.55*tgK(-.02,-.80,c.y);dy=-.05*tgK(-.4,-.8,c.y);a=c.x*.25}
   const s5=1-Math.exp(-dt*9);TRG.lx=(TRG.lx||0)+(lx-(TRG.lx||0))*s5;TRG.ly=(TRG.ly||0)+(dy-(TRG.ly||0))*s5;TRG.lf=(TRG.lf||0)+(fw-(TRG.lf||0))*s5;TRG.la=(TRG.la||0)+(a-(TRG.la||0))*s5;P.set(TGP.x+TRG.lx*k,y0+TRG.ly*k,TGP.z-.17*Math.sin(Math.min(1.57,m.l===0?TRG.lf:TRG.lf*.3))*k);const fc=Math.cos(TRG.lf),fs=Math.sin(TRG.lf),u=V(Math.sin(TRG.la)*fc,Math.cos(TRG.la)*fc,fs).normalize(),n=V(0,fs,-fc);n.addScaledVector(u,-n.dot(u)).normalize();F={u,n};
   XPO.face.ef=TRG.cr>0?1:.1+.8*TRG.ten;XPO.face.sm=TRG.cr>0?0:TRG.in?.5:.15;const put=(e,p,R_)=>{const v=p.project(cam);e.style.transform=`translate(${(v.x+1)/2*VW()}px,${(1-v.y)/2*VH()}px) translate(-50%,-50%)`;if(R_){const d=2*R_/px;e.style.width=e.style.height=d+'px'}};const e=$('sxR');put(e,this.at(r),rad);e.className=TRG.in?'ok':'';put($('sxC'),this.at(c));$('sxC').className=TRG.cr>0?'bad':TRG.hold?'on':'';if($('bD')){$('bD').style.width=(tq/8*100)+'%';$('bT2').style.width=TRG.ten*100+'%';$('bT2').style.background=TRG.ten>.7?'#ff5a4a':TRG.ten>.4?'#ffd23f':'#8dff3a'}},
  score(){return TRG.n?Math.min(1,TRG.ok/TRG.n*1.10):0}},
 l:{len:60,ui:()=>`<div class="gau"><i id="gZ"></i><b id="gM"></b></div><div class="rds" id="rD">${'<i></i>'.repeat(6)}</div>`,
  init(){TRG.r=0;TRG.pw=0;TRG.ph='set';TRG.pt=0;TRG.pts=0;TRG.vd=0;F={u:V(0,1,0),n:V(-1,0,0)};this.set();TRG.cam={x:.34,y:.02,z:0,th:.16,ph:.06,d:3.7};XPO={tgt:(i,l,R)=>this.tgt(i,l,R),pole:(i,l,R)=>l.hand?R.r.clone().multiplyScalar(l.side*.5).addScaledVector(F.n,1).addScaledVector(R.tu,-.2):R.r.clone().multiplyScalar(l.side*.25).addScaledVector(F.n,-1).addScaledVector(R.tu,.3),look:()=>TRG.ph==='win'?cam.position.clone():V(P.x+1.4,TRG.bh+.2,P.z),face:{ef:.1,sm:.2,sh:0},hand:[[0,.7],[0,.7]]}},
  set(){const k=B.k,lv=TRG.lp.l===0||TRG.lp.l===4?TRG.r:(Math.random()*5.99)|0;TRG.h=.34+.095*lv;TRG.bh=MAT_TOP+TRG.h*k;TRG.z0=TRG.zb=.40+.085*lv+(TRG.lp.l===1?(Math.random()-.5)*.12:0);TRG.zw=Math.max(.024,.066-.0042*(TRG.T-1)-.002*TRG.r);TRG.x0=TGP.x-.34;TRG.x1=TGP.x+.40;TGO.bx.position.set(TRG.x1+.02,0,TGP.z);TGO.top.position.y=TRG.bh-.035;TGO.body.scale.y=TRG.h*k-.06;TGO.body.position.y=MAT_TOP+(TRG.h*k-.06)/2;TRG.ph='set';TRG.pt=0;TRG.pw=0;TRG.x=TRG.x0;TRG.fy=MAT_TOP;P.set(TRG.x,tgBase().y,TGP.z)},
  tgt(i,l,R){const k=B.k,f=tgFwd(),c=TRG.cr||0,a=TRG.air||0;if(l.hand){const dn=R.rt[i].clone().addScaledVector(R.r,l.side*.12*k).addScaledVector(R.tu,-.50*k).addScaledVector(f,(.10-.62*c)*k),up=R.rt[i].clone().addScaledVector(R.r,l.side*.14*k).addScaledVector(R.tu,.36*k).addScaledVector(f,.34*k);return dn.lerp(up,a)}
   const g=V(P.x,TRG.fy+.085,P.z).addScaledVector(R.r,l.side*.12*k).addScaledVector(f,(i===2?.03:-.03)*k);if(a>.02){const t=P.clone().addScaledVector(R.r,l.side*.11*k).add(V(0,-(.74-.36*a)*k,0)).addScaledVector(f,.16*a*k);t.y=Math.max(t.y,(P.x>TRG.x1-.36?TRG.bh:MAT_TOP)+.085);g.lerp(t,Math.min(1,a*3))}else g.x+=TRG.lean||0;return g},
  tick(dt,t,idle){const k=B.k,st=.852*k+.085;TRG.pt+=dt;let c=0,a=0;const Q=TRG.ph;
   if(!idle&&Q==='set'&&TRG.t>0&&TRG.hold){TRG.ph='ch';TRG.pt=0;TRG.pw=0}
   if(TRG.lp.l===2&&(TRG.ph==='ch'||TRG.ph==='set'))TRG.z0=THREE.MathUtils.clamp(TRG.zb+(.10+.012*TRG.T)*Math.sin(TRG.w*(1.7+.13*TRG.T)),.16,.90);if(TRG.ph==='ch'){const p=TRG.pt/Math.max(.46,(TRG.lp.l===4?1.15:.98)-.045*(TRG.T-1)-.015*TRG.r);let pw=(p%2)<1?p%2:2-p%2;if(TRG.lp.l===3)pw=pw*pw*(.35+.65*pw);if(TRG.lp.l===4&&p>=1){pw=1;TRG.hold=false}TRG.pw=pw;c=.25+.75*TRG.pw;if(!TRG.hold){const d=TRG.pw-TRG.z0,ab=Math.abs(d);TRG.res=ab<TRG.zw*.45?2:ab<TRG.zw?1:0;TRG.ph='jp';TRG.pt=0;TRG.y0=P.y;SFX.whoosh(true);TRG.lo=d<0;
      TRG.T=.62;TRG.ap=TRG.res?TRG.h*k+.24:TRG.lo?Math.max(.12,TRG.h*k-.10):TRG.h*k+.45}}
   if(TRG.ph==='jp'){const u=Math.min(1,TRG.pt/TRG.T),ok=TRG.res>0,xe=ok?TRG.x1:TRG.x0+.10,ye=(ok?TRG.bh:MAT_TOP)+st;const y0=MAT_TOP+st,h=4*TRG.ap;P.x=THREE.MathUtils.lerp(TRG.x0,xe,tgK(.05,.95,u));P.y=y0+(ye-y0)*u+h*u*(1-u)*(ok?.62:.9);a=Math.sin(Math.PI*Math.min(1,u*1.02));c=.5*(1-tgK(0,.2,u));if(u>=1){TRG.fy=ok?TRG.bh:MAT_TOP;TRG.ph=ok?'win':'miss';TRG.pt=0;SFX.land(.6);vib(ok?22:[20,30,20]);shake(.02);TRG.pts+=[0,.66,1][TRG.res];TRG.n=TRG.r+1;tgJudge(TRG.res===2?'PERFECT':TRG.res===1?'GOOD':TRG.lo?(LANG!=='ko'?EL('TOO WEAK'):'힘 부족'):(LANG!=='ko'?EL('TOO MUCH'):'너무 셌어요'),TRG.res===2?'p':TRG.res?'g':'b');const d=$('rD');if(d&&d.children[TRG.r])d.children[TRG.r].className=['m','g','p'][TRG.res]}}
   if(TRG.ph==='win'||TRG.ph==='miss'){c=.85*Math.exp(-TRG.pt*6);P.y=TRG.fy+st;if(TRG.pt>(TRG.ph==='win'?1.0:.8)&&!idle){TRG.r++;if(TRG.r>=6){TRG.r=5;TRG.ph='done';TRG.t=this.len}else{this.set();WB.on=false}}}
   if(TRG.ph==='done'){P.y=TRG.fy+st}
   if(TRG.ph==='set'||TRG.ph==='ch')P.y=MAT_TOP+st;TRG.cr=(TRG.cr||0)+(c-(TRG.cr||0))*(1-Math.exp(-dt*16));TRG.air=a;P.y-=.30*k*TRG.cr*(TRG.ph==='jp'?0:1);const le=.62*TRG.cr+.18*a;P.x+=TRG.ph==='jp'?0:-.10*TRG.cr*0;F={u:V(Math.sin(le),Math.cos(le),0),n:V(-Math.cos(le),Math.sin(le),0)};
   XPO.face.ef=TRG.ph==='ch'?.3+.6*TRG.pw:TRG.ph==='jp'?1:.05;XPO.face.sm=TRG.ph==='win'||TRG.ph==='done'?1:.15;const z=$('gZ');if(z){z.style.bottom=(TRG.z0-TRG.zw)*100+'%';z.style.height=2*TRG.zw*100+'%';$('gM').style.bottom=(TRG.ph==='ch'||TRG.ph==='jp'?TRG.pw:0)*100+'%';$('gM').className=Math.abs(TRG.pw-TRG.z0)<TRG.zw?'ok':''}},
  score(){return TRG.n?TRG.pts/6:0}}};
function tgCam(dt){const c=TRG.cam,k=1-Math.exp(-dt*3.5),g=(TRG.g==='l'?V((TRG.x0+TRG.x1)/2-.34,tgBase().y+.05,TGP.z):TRG.g==='f'?V(TGP.x,TGS.f.by-1.0*B.k,TGP.z):V(TGP.x,tgBase().y,TGP.z)).add(V(c.x,c.y,c.z));camS.tgt.lerp(g,k);camS.th+=(c.th-camS.th)*k;camS.ph+=(c.ph-camS.ph)*k;camS.dist+=((VH()>VW()?c.d*1.35:c.d)-camS.dist)*k;const q=Math.cos(camS.ph);cam.position.set(Math.sin(camS.th)*q,Math.sin(camS.ph),Math.cos(camS.th)*q).multiplyScalar(camS.dist).add(camS.tgt);cam.lookAt(camS.tgt);const W=VW(),H=VH(),ox=Math.round($('trn').querySelector('.tp').offsetWidth/2);if(!cam.view||!cam.view.enabled||cam.view.offsetX!==ox||cam.view.fullWidth!==W||cam.view.fullHeight!==H)cam.setViewOffset(W,H,ox,0,W,H);fill.position.copy(cam.position).lerp(P,.3).add(V(.4,.6,0));fill.intensity=7}
// ---------- endurance wall: a taped circuit, hands in order, feet decide how long the arms last ----------
var EN={on:false};const ENP=[['S자 서킷','S-circuit'],['지그재그','Zigzag'],['원형 서킷','Loop'],['오르락내리락','Up and down']];
// the free spot nearest to the wanted one: a tape number has to fit under every hold
function enRoom(hs,x,y){const ok=(a,b)=>a>-2.08&&a<2.08&&b>1.62&&b<3.72&&hs.every(h=>Math.abs(h.s-a)>.235||Math.abs(h.t-b)>.205);if(ok(x,y))return[x,y];for(let r=.03;r<.62;r+=.03)for(let i=0;i<20;i++){const a=x+Math.cos(i*.314)*r,b=y+Math.sin(i*.314)*r;if(ok(a,b))return[a,b]}return[x,y]}
function genEndu(tier,seed,pt){const R=mulberry(seed),q=Math.min(1,(tier-1)/9),hs=[],P_=14,pool=tier<3?['jug','jug','edge']:tier<5?['jug','edge','pinch']:tier<7?['jug','edge','pinch','sloper']:['edge','pinch','sloper','crimp','jug'],cols=['yellow','blue','pink','green','orange','purple'],add=(s,t,ty,col,role='',x)=>hs.push(Object.assign({p:P_,s:+s.toFixed(3),t:+t.toFixed(3),ty,col,rot:NOROT(ty)?0:(R()-.5)*.4,sd:((R()*1e9)|0)+1,sc:1,role},x||{}));
 const N=Math.min(34,14+tier*2),st=.225+.05*q,fl=R()<.5?-1:1,pts=[];
 // a route line through the wall, then left and right hands leapfrog along it
 const way=pt===0?[[-1.5,1.85],[1.35,2.05],[1.4,2.75],[-1.3,2.85],[-1.35,3.5],[1.3,3.45],[1.35,2.7],[-1.4,2.2]]:pt===1?[[-1.55,1.9],[-.8,2.7],[-.1,1.95],[.6,2.8],[1.35,2.0],[1.3,3.2],[.5,2.4],[-.3,3.3],[-1.1,2.5],[-1.4,3.3]]:pt===2?[[-1.2,1.95],[.2,1.85],[1.25,2.3],[1.2,3.1],[.1,3.5],[-1.1,3.2],[-1.35,2.4],[-.4,1.9],[1.0,2.05],[1.35,2.8]]:[[-1.3,1.9],[-1.2,3.35],[-.45,3.3],[-.4,2.05],[.35,2.0],[.4,3.35],[1.15,3.3],[1.25,2.0],[.5,2.5]];
 let seg=0,u=0;const L_=way.map((p,i)=>i?Math.hypot(p[0]-way[i-1][0],p[1]-way[i-1][1]):0);for(let k=0;k<N+2;k++){let d=k?st:0;while(seg<way.length-1&&u+d>L_[seg+1]){d-=L_[seg+1]-u;u=0;seg++}if(seg>=way.length-1)break;u+=d;const f=u/L_[seg+1],a=way[seg],b=way[seg+1];pts.push([(a[0]+(b[0]-a[0])*f)*fl,a[1]+(b[1]-a[1])*f])}
 const seq=[];pts.forEach(([x,y],k)=>{const h=k%2,X=THREE.MathUtils.clamp(x+(h?.17:-.17)+(R()-.5)*.08,-2.05,2.05),Y=y+(R()-.5)*.09;let ty=k<2?'jug':pool[(R()*pool.length)|0];const[X2,Y2]=enRoom(hs,X,Y);add(X2,Y2,ty,cols[(R()*cols.length)|0],k===0?'lh':k===1?'rh':k===pts.length-1?'top':'',{en:k});seq.push({k,h})});
 const far=(s,t,r)=>hs.every(h=>Math.hypot(h.s-s,h.t-t)>r),x0=(pts[0][0]+pts[1][0])/2;add(x0-.2,.62,'foot','black','lf');add(x0+.2,.64,'foot','black','rf');const gap=.40+.10*q;
 for(let r=0,y=.72;y<3.05;y+=gap*.92,r++)for(let x=-2.05+(r%2)*gap*.5;x<=2.06;x+=gap){const s=x+(R()-.5)*.12,t=y+(R()-.5)*.1;if(hs.every(h=>h.ty==='foot'?Math.hypot(h.s-s,h.t-t)>.15:Math.abs(h.s-s)>.15||h.t-t>.24||t-h.t>.12))add(s,t,'foot','black')}
 return{id:'en',env:'endu',name:'지구력벽',holds:hs,par:120,g:tier,seq,pt}}
function enLabel(h,k,hand){const[c,g]=cvs(96,64);g.save();g.translate(48,32);g.rotate((hand?.05:-.06));g.fillStyle='#f6f1e4';g.fillRect(-40,-24,80,48);g.fillStyle=hand?'#e2622b':'#1f73d6';g.fillRect(-40,-24,14,48);g.fillStyle='#15161a';g.font='800 40px Archivo,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(k+1,8,3);g.restore();const m=new THREE.Mesh(new THREE.PlaneGeometry(.165,.11),new THREE.MeshBasicMaterial({map:cTex(c),transparent:true,depthTest:true}));m.applyMatrix4(basis(h.pan.r,h.pan.u,h.pan.n));m.position.copy(h.pos).addScaledVector(h.pan.n,.012).addScaledVector(h.pan.u,-(h.h+.070));m.raycast=()=>{};EN.g.add(m);return m}
function enStart(){const d=tgD(),T=tgTier('e'),pt=(EN.last===undefined?(Math.random()*4)|0:(EN.last+1+(Math.random()*3)|0)%4);EN.last=pt;EN.tier=T;EN.data=(()=>{let b=null;for(let i=0;i<8;i++){const d=genEndu(T,(Math.random()*1e9)|0,pt),h=d.holds.filter(q=>q.en!==undefined).sort((a,b)=>a.en-b.en);let m=0;for(let k=2;k<h.length;k++)m=Math.max(m,Math.hypot(h[k].s-h[k-1].s,(h[k].t-h[k-1].t)*1.1),.92*Math.hypot(h[k].s-h[k-2].s,h[k].t-h[k-2].t));if(!b||m<b[0])b=[m,d]}return b[1]})();$('trn').style.display='none';document.body.classList.remove('training');TRG.on=false;TRG.g=null;XPO=null;TGO.g.visible=false;taMode=false;RL=null;camp=null;custom=EN.data;layout='';EN.on=true;EN.i=2;EN.done=false;reset(2);if(EN.g)scene.remove(EN.g);EN.g=new THREE.Group();scene.add(EN.g);EN.h=[];holds.forEach((h,j)=>{const k=EN.data.holds[j].en;if(k!==undefined)EN.h[k]=h});EN.lb=EN.h.map((h,k)=>enLabel(h,k,k%2));EN.lb.push(EN.lb[EN.h.length-1]);EN.h.push(EN.h[EN.h.length-1]);for(const h of holds)if(h.ring&&h!==ROUTES[2].top)h.ring.visible=false;const rg=new THREE.Mesh(new THREE.TorusGeometry(.115,.011,8,40),new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}));rg.renderOrder=22;rg.raycast=()=>{};EN.g.add(rg);EN.rg=rg;camS.th=.12;camS.ph=.03;camS.dist=VH()>VW()?4.6:3.5;document.body.classList.add('enon');$('enh').style.display='flex';$('enN').textContent=`${LANG!=='ko'?EL('Level'):'단계'} ${T} · ${(LANG==='ko'?ENP[pt][0]:EL(ENP[pt][1]))}`;enUI();EN.hint=0}
function enUI(){const n=EN.h.length,h=EN.i%2;$('enC').textContent=`${Math.min(EN.i,n)}/${n}`;$('enX').innerHTML=EN.i===n-1?`<b class="${h?'r':'l'}">✋</b> ${LANG!=='ko'?EL('Match both hands on the last hold'):'마지막 홀드에 합손!'}`:EN.i<n?`<b class="${h?'r':'l'}">${EN.i+1}</b> ${LANG!=='ko'?(h?EL('right hand'):EL('left hand')):(h?'오른손':'왼손')}`:'✓'}
const enNext=()=>EN.h[EN.i];
function enTap(h,manual){if(state!=='play')return;const nx=enNext();if(h===nx){const i=EN.i%2;if(manual&&L[sel].hand&&sel!==i)return toast(LANG!=='ko'?EL('Number {0} is for the {1} hand',[EN.i+1,i?'right':'left']):`${EN.i+1}번은 ${i?'오른손':'왼손'}으로 잡아요`);sel=i;const r=canReach(i,h,'toe');if(!r.ok){toast(LANG!=='ko'?EL('Too far. Move your feet closer first'):'아직 멀어요. 발을 먼저 옮기세요');return}return startMove(h)}
 if(manual&&L[sel].hand)return toast(LANG!=='ko'?EL('Hands go in order: {0} next',[EN.i+1]):`손은 순서대로! 다음은 ${EN.i+1}번`);
 let b=null;for(const i of manual?[sel]:[2,3]){const l=L[i];if(l.mv||l.hold===h)continue;const md=autoTech(i,h);if(!canReach(i,h,md).ok)continue;const o=L[i^1],sc=l.end.distanceTo(h.pos)+((h.pos.x-(o.hold?o.end.x:P.x))*l.side<-.02?.45:0);if(!b||sc<b[1])b=[i,sc]}
 if(!b)return toast(LANG!=='ko'?EL('Your feet cannot reach that hold'):'발이 닿지 않는 홀드예요');sel=b[0];startMove(h)}
function enGrab(i,h){if(!EN.on||EN.done||!L[i].hand||h!==enNext())return;L[i].st=Math.min(100,L[i].st+5);EN.lb[EN.i].material.opacity=.35;EN.i++;SFX.grab('jug');enUI();if(EN.i>=EN.h.length){EN.done=true;state='sent';SFX.send();vib([20,40,20,40,90]);tgJudge2('FINISH!');setTimeout(()=>enEnd(true),1300)}}
function tgJudge2(s){toast(s,1500)}
const enSup=()=>{let s=0;for(const l of L)if(!l.hand&&l.hold)s+=l.sup||0;return Math.min(.8,s)};
function enTick(dt){if(!EN.on)return;const n=enNext(),k=.5+.5*Math.sin(performance.now()/170);if(n&&EN.rg){EN.rg.visible=true;EN.rg.position.copy(n.pos).addScaledVector(n.pan.n,.05);EN.rg.quaternion.copy(cam.quaternion);EN.rg.scale.setScalar(1+.16*k);EN.rg.material.color.setHex(EN.i%2?0xff8a3d:0x4da3ff)}else if(EN.rg)EN.rg.visible=false;EN.ut=(EN.ut||0)+dt;if(EN.ut>.12){EN.ut=0;const s=enSup()/.8,e=$('enF');e.style.width=(s*100).toFixed(0)+'%';e.style.background=s<.4?'#ff5a4a':s<.7?'#ffd23f':'#8dff3a';$('enT').textContent=s<.4?(LANG!=='ko'?EL('Feet too far away: arms are pumping'):'발이 불안해요. 팔이 빨리 지쳐요'):s<.7?(LANG!=='ko'?EL('Feet OK'):'발 보통'):(LANG!=='ko'?EL('Solid feet'):'발이 든든해요');for(let i=0;i<2;i++){const b=$('enG'+i);b.style.width=L[i].st+'%';b.style.background=L[i].st<30?'#ff5a4a':L[i].st<60?'#ffd23f':'#8dff3a'}}
 if(state==='fallen'&&!EN.done){EN.done=true;setTimeout(()=>enEnd(false),900)}}
function enStop(){EN.on=false;if(EN.g){scene.remove(EN.g);EN.g=null}EN.rg=null;$('enh').style.display='none';$('ov').style.display='none';document.body.classList.remove('enon')}
function enEnd(win){if(!EN.on)return;const n=EN.h.length,s=THREE.MathUtils.clamp(.9*(EN.i-2)/(n-2)+(win?.10*Math.min(1,(L[0].st+L[1].st)/90):0),0,1);enStop();openTrain(true);TRG.g='e';$('tgM').style.display='none';tgFinish('e',s,`${EN.i}/${n}`)}
$('enQ').onclick=()=>{enStop();openTrain()};$('enR').onclick=()=>{enStop();openTrain(true);tgStart('e')};
// ---------- guides: the first visit to every menu and drill, and again from the ? buttons ----------
var GDE={on:false,k:'',i:0,cb:null};const GSEEN=()=>LS.get('crux.guide.v1')||{};
const GDS={
mis:[['#misT','미션 화면','출석, 주간 미션, 업적을 여기서 봐요. 빨간 점이 있으면 받을 골드가 있다는 뜻이에요.'],['#misB','골드 받기','목표를 채우면 버튼이 켜져요. 주간 미션은 월요일마다 새로 바뀝니다.']],
shop:[['#shp .sct','골드 모으기','캠페인은 별이 많을수록 골드를 더 받아요. 오늘의 문제는 날마다 가장 많이 줍니다.'],['#shL','먼저 입어보기','눌러보면 캐릭터가 바로 입어요. 끌어서 돌려 보고 마음에 들면 사세요. 날마다 3개는 30% 할인합니다.'],['#shT button:nth-child(6)','힘 아이템','소모품은 미리 사 두고 캠페인이나 리드를 오르는 중에 ⚡ 버튼으로 써요. 끝까지 오르면 효과가 끝나요.'],['#shT button:nth-child(7)','장비','한 번 사면 계속 쓰는 물건이에요. 장착하면 캐릭터가 착용하고 캠페인에서 늘 효과가 나요. 언제든 뺄 수 있어요.']],
grow:[['#soX','완등하면 능력치가 올라요','방금 쓴 동작만큼 경험치를 받았어요. 작은 홀드는 손가락 힘, 높은 발은 유연성, 점프는 하체 힘, 긴 등반은 지구력을 키웁니다.'],['#soX','레벨과 보상','막대가 다 차면 그 능력치가 1 올라요. 처음 완등하는 문제가 경험치를 가장 많이 주고, 레벨이 오르면 새 보상이 열립니다.']],
home:[['#tCamp','캠페인','벽마다 문제를 풀고 별을 모아요. 별이 모이면 케이브, 슬랩 같은 새 벽이 열립니다.'],['#tDaily','오늘의 문제','날마다 새 문제가 하나씩 나와요. 그날 첫 완등은 경험치가 3배이고 골드도 가장 많이 줍니다.'],['#tTA','타임어택','볼더링, 릴레이, 스피드, 리드를 가장 빠르게 완등하는 기록 도전이에요.'],['#tTrn','훈련장','짧은 훈련으로 손가락 힘, 유연성, 하체 힘, 지구력을 키워요.'],['#tChar','캐릭터','체형, 얼굴, 머리, 옷을 골라 내 클라이머를 꾸며요.'],['#tSet','세터','벽에 홀드를 직접 붙여 나만의 문제를 만들고 친구에게 보낼 수 있어요.'],['#pcard','내 정보','레벨과 이름을 누르면 네 가지 능력치와 보상 내역을 볼 수 있어요.'],['#mseg','커리어 · 자유','커리어는 등반하며 성장하는 모드, 자유는 능력치를 마음대로 정하는 연습 모드예요. 캐릭터도 따로 저장됩니다.'],['#title [data-gd=home]','물음표 버튼','지금 보고 있는 화면의 설명을 다시 보여 줘요. 모든 메뉴와 등반 화면에 있습니다.'],['#tTut','책 버튼','등반 방법을 처음부터 직접 따라 하며 배우는 조작 튜토리얼을 다시 시작해요.']],
prf:[['#prS','네 가지 능력치','손가락 힘은 악력, 유연성은 높은 발, 하체 힘은 점프, 지구력은 회복에 도움이 돼요.'],['.prs .xp','경험치','막대가 다 차면 그 능력치가 1 올라요. 레벨이 오를수록 필요한 경험치가 점점 많아집니다.'],['#prf .lvr','전체 레벨','네 능력치가 오른 만큼 함께 올라요. 능력치마다 최고 20, 전체 레벨은 최고 77입니다.'],['#prS','빨리 키우려면','처음 완등하는 문제가 가장 많이 줘요. 훈련은 능력치마다 하루 3번까지 100%이고, 점수와 단계가 높을수록 더 받습니다.'],['#prR','보상 내역','레벨마다 받는 코스튬과 모자를 보고 바로 입을 수 있어요.']],
play:[[null,'손발 옮기기','손이나 발을 누른 채 끌어서 원하는 홀드 위에 놓으세요. 홀드를 톡 누르면 알맞은 손발이 알아서 갑니다.','move'],[null,'손발 놓기','손이나 발을 홀드가 없는 바깥 빈 곳으로 끌어다 놓으면 홀드에서 떨어져요.','rel'],['#relB','놓기 버튼','마지막에 움직인 손이나 발을 바로 뗍니다. 지친 손을 쉬게 하거나 발을 다시 디딜 때 쓰세요. 뗀 손은 힘이 회복됩니다.'],['#limbs','손 악력','초록 고리가 손에 남은 힘이에요. 빨갛게 줄어 다 닳으면 떨어집니다.'],['#flagB','플래그','디딜 곳이 없을 때 한 발을 떼고 옆으로 뻗어 균형을 잡아요. 몸이 문처럼 돌아가는 걸 막아 줍니다. 한 번 더 누르면 풀려요.'],['#techB','발 기술','힐훅, 토훅처럼 발을 거는 방법을 직접 고릅니다. 고르지 않으면 상황에 맞게 자동으로 쓰여요.'],[null,'먼 홀드로 점프','손이 닿지 않는 홀드로 손을 끌어다 놓으면 힘 게이지가 떠요. 바늘이 초록 칸에 올 때 화면을 누르면 점프합니다.','jump'],['#menuB2','일시정지','시간과 악력이 모두 멈춰요. 다시 시도, 문제 목록, 설정도 여기 있습니다.'],['#mbar [data-gd]','물음표 버튼','이 설명을 언제든 다시 볼 수 있어요.']],
camp:[['.cml','스테이지','문제를 눌러 시작해요. 뒤로 갈수록 벽의 각도와 동작이 달라집니다.'],['.pcd','별 3개','완등하면 별 1개, 적은 무브로 효율적으로 오를수록 2개, 3개를 받아요. 기준 무브는 등반 화면 오른쪽 위에 나옵니다.'],['.stn','스테이지 넘기기','화살표로 다른 벽을 구경할 수 있어요. 잠긴 벽은 별을 모으면 열립니다.']],
ta:[['#routes','타임어택','볼더링, 릴레이, 스피드, 리드 코스를 가장 빠르게 완등해 보세요.'],['#taTabs','종목 고르기','탭을 눌러 종목을 바꿔요. 모두 같은 표준 능력치로 겨룹니다.'],['#routes','메달과 고스트','목표 시간 안에 들어오면 메달을 받고, 내 최고 기록이 고스트로 함께 달려요.']],
char:[['#cc .cct','네 가지 탭','체형, 얼굴, 머리, 옷을 자유롭게 바꿔요.'],['#cc .card','코스튬','옷 탭 맨 위에 코스튬이 있어요. 자물쇠는 표시된 레벨이 되면 풀립니다.'],['#ccGo','완료 · 취소','마음에 들면 완료, 되돌리려면 취소를 누르세요.']],
cfg:[['.cfg2','설정','소리, 진동, 그래픽 품질, 언어를 바꿀 수 있어요. 화면이 끊기면 그래픽을 낮춰 보세요.']],
setter:[['#setter','루트 세터','홀드 종류와 색을 고른 뒤 벽을 누르면 붙어요. 붙인 홀드를 누르면 옮기거나 지울 수 있어요.'],['#sTest','테스트 플레이','만든 문제를 바로 올라가 보세요.'],['#sShare','저장과 공유','벽을 저장하거나 링크로 친구에게 도전장을 보내요.']],
rwd:[['#rwL','레벨 보상','레벨이 오르면 하나씩 열려요. 입기를 누르면 바로 갈아입습니다.']],
train:[['#tgL','네 가지 훈련','능력치마다 훈련이 하나씩 있어요. 등급이 A 이상이면 다음 단계로 올라가고, 할 때마다 패턴이 바뀝니다.'],['.tgr','하루 3번','초록 점이 남아 있으면 효과가 100%예요. 다 쓰면 내일까지 25%로 줄어요.']],
g_f:[['.gau','행보드','화면을 꾹 누르면 막대가 올라가고, 떼면 내려가요.','hold'],['.gau','초록 구간','막대를 초록 구간 안에 두세요. 벗어나면 악력이 닳고, 다 닳으면 떨어집니다.'],['#tgP','매번 다른 패턴','물결, 인터벌, 순간 이동, 흔들림, 사다리 중 하나가 나와요. 인터벌은 구간이 내려가면 손을 떼고 쉬세요.']],
g_x:[['#sxR','따라 뻗기','화면을 끌면 캐릭터의 손이나 발이 따라 움직여요. 움직이는 원 안에 머무르세요.','drag'],['#sxC','손을 떼면 돌아와요','근육은 원래 자리로 돌아가려고 해요. 계속 누른 채로 따라가세요.'],['#tgV .gst:nth-child(2)','긴장도','너무 빨리 움직이면 긴장이 쌓이고, 가득 차면 쥐가 나요. 부드럽게 움직이세요.']],
g_l:[['.gau','박스 점프','화면을 꾹 눌러 힘을 모으고, 초록 구간에서 손을 떼면 뛰어요.','hold'],['.rds','6번의 점프','모자라면 못 올라가고 넘치면 넘어가요. 노란 점은 완벽, 초록 점은 성공이에요.']],
g_e:[['#tgL','지구력벽','벽에 번호가 붙어 있어요. 파란 번호는 왼손, 주황 번호는 오른손으로 순서대로 잡아요.','num'],['#tgL','발이 핵심이에요','다음 번호를 누르면 손이, 다른 홀드를 누르면 발이 움직여요. 손이 안 닿으면 발부터 옮기세요.','num'],['#tgL','팔이 덜 지치려면','발이 몸 바로 아래를 받치면 발 지지 막대가 초록이 되고 팔이 천천히 지쳐요. 발이 멀거나 떠 있으면 빨리 펌핑이 옵니다.','num']],
speed:[['#stat','스피드 클라이밍','삐, 삐, 삐! 세 번째 소리에 출발해요. 먼저 움직이면 부정 출발입니다.'],[null,'고스트','내 최고 기록이 고스트로 옆에서 달려요. 이기면 캐릭터가 신나게, 지면 아쉬워하며 내려옵니다.']],
lead:[[null,'리드 클라이밍','15m 벽을 오르며 퀵드로마다 로프가 자동으로 걸려요. 떨어지면 마지막 퀵드로 아래에서 멈춥니다.'],['#limbs','악력 관리','손을 떼면 그 손의 악력이 회복돼요. 큰 홀드에서 번갈아 쉬며 올라가세요.']],
w_slab:[[null,'밸런스 슬랩','뒤로 누운 벽이라 손 힘은 덜 들지만 홀드가 작아요. 발을 높이 올려 체중을 실으세요.']],
w_corner:[[null,'크랙 코너','책을 펼친 모양의 벽이에요. 양발을 두 벽에 벌려 디디면 손이 편해집니다.']],
w_b45:[[null,'45° 보드','많이 기울어진 보드예요. 발이 떨어지면 크게 흔들리니 발부터 단단히 디디세요.']],
w_cave:[[null,'90° 케이브','천장에 매달려 앞으로 나아가요. 몸 옆의 큰 홀드에 발을 걸면(힐훅·토훅) 팔이 훨씬 편해집니다.'],[null,'천장 끝이 목표예요','화면을 끌어 아래에서 올려다보면 홀드가 잘 보여요. 발이 다 떨어지면 몸이 아래로 처집니다.']],
w_kick:[[null,'꺾인 벽','아래는 곧고 위는 40° 앞으로 기울어요. 꺾이는 곳에서 발을 높이 올려 두면 몸이 덜 흔들려요.']],
w_gorge:[[null,'석회암 협곡','흘러내린 튜파가 많은 바위예요. 양쪽에서 집어 잡고 몸을 붙이세요.']],
w_prow:[[null,'프라우','배의 앞머리처럼 튀어나온 벽이에요. 모서리를 감싸 쥐고 발을 양쪽 면에 번갈아 디디세요.']],
w_arete:[[null,'아레트','벽의 모서리를 감싸 쥐며 올라가요. 몸이 돌아가지 않게 양쪽 면을 번갈아 디디세요.']]};
GDS.w_rcave=GDS.w_cave;
function guide(k,force,cb){const g=GDS[k];if(!g||GDE.on)return false;if(!force&&GSEEN()[k])return false;GDE={on:true,k,i:0,cb:cb||null,pz:paused,g};if(['play','charge'].includes(state)&&!EN.on)paused=true;$('tm').textContent=tNow.toFixed(1);$('gd').style.display='block';gdShow();return true}
function gdShow(re){if(!re){clearTimeout(window.__gdT);window.__gdT=setTimeout(()=>GDE.on&&gdShow(1),500)}const st=GDE.g[GDE.i],e=st[0]?[...document.querySelectorAll(st[0])].find(x=>x.offsetWidth):null,h=$('gdH'),b=$('gdB'),W=VW(),H=VH();$('gdT').textContent=tr(st[1]);$('gdP').textContent=tr(st[2]);if(!re)$('gdD').innerHTML=GDE.g.length>1?GDE.g.map((_,i)=>`<i class="${i===GDE.i?'on':''}"></i>`).join(''):'';$('gdN').textContent=GDE.i<GDE.g.length-1?'다음':'알겠어요';$('gdS').style.display=GDE.g.length>1||GDE.cb?'':'none';$('gdA').className=st[3]?'a_'+st[3]:'';$('gdA').innerHTML=st[3]==='hold'?'<u></u><b></b>':st[3]==='drag'?'<u></u><b></b>':st[3]==='move'?'<i></i><i></i><b></b>':st[3]==='rel'?'<i></i><b></b>':st[3]==='jump'?'<u></u><s></s>':st[3]==='num'?'<em class="l">3</em><em class="r">4</em><em class="l">5</em>':'';
 let r=null;if(e){const q=e.getBoundingClientRect(),c=document.documentElement.getBoundingClientRect(),rt=window.innerHeight>window.innerWidth&&W>H;r=rt?{l:q.top,t:window.innerWidth-q.right,w:q.height,h:q.width}:{l:q.left,t:q.top,w:q.width,h:q.height}}
 if(r&&r.w<W*.97){const p=7,l=Math.max(4,r.l-p),t=Math.max(4,r.t-p),w=Math.min(W-l-4,r.w+2*p),hh=Math.min(H-t-4,r.h+2*p);Object.assign(h.style,{left:l+'px',top:t+'px',width:w+'px',height:hh+'px',opacity:1});b.style.width='';const bw=b.offsetWidth,bh=b.offsetHeight;let x,y;if(l+w+bw+16<W){x=l+w+12;y=t+hh/2-bh/2}else if(l-bw-16>0){x=l-bw-12;y=t+hh/2-bh/2}else{x=l+w/2-bw/2;y=t+hh+bh+14<H?t+hh+10:t-bh-10>4?t-bh-10:H-bh-10}b.style.left=Math.max(8,Math.min(W-bw-8,x))+'px';b.style.top=Math.max(8,Math.min(H-bh-8,y))+'px'}
 else{Object.assign(h.style,{left:W/2+'px',top:H/2+'px',width:'0px',height:'0px',opacity:0});b.style.left=(W-b.offsetWidth)/2+'px';b.style.top=(H-b.offsetHeight)/2+'px'}if(!re){b.classList.remove('in');void b.offsetWidth;b.classList.add('in');const i=GDE.i,k=GDE.k;for(const w of [180,420,800])setTimeout(()=>{if(GDE.on&&GDE.k===k&&GDE.i===i)gdShow(1)},w)}}
function guideHome(n=0){setTimeout(()=>{if($('title').style.display!=='grid'||TRG.on||GSEEN().home)return;if(['crN','rwp','cfg','rwd','prf','lng','cc','shp','mis','bas','atd','camp','ta','inv'].some(i=>$(i).style.display==='flex')||$('load')||GDE.on||!LS.get('crux.tut.done')){if(n<240)guideHome(n+1);return}guide('home')},n?500:700)}
function gdEnd(){const g=GDE,s=GSEEN();s[g.k]=1;LS.set('crux.guide.v1',s);$('gd').style.display='none';GDE={on:false};if(['play','charge'].includes(state)&&!g.pz){paused=false;if(typeof cdT!=='undefined'&&route===8&&moves===0)reset(8)}if(g.cb)g.cb()}
$('gdN').onclick=()=>{if(!GDE.on)return;SFX.foot();if(GDE.i<GDE.g.length-1){GDE.i++;gdShow()}else gdEnd()};$('gdS').onclick=()=>GDE.on&&gdEnd();
const gdKey=()=>EN.on?'g_e':route===8?'speed':isLead()?'lead':SOLO&&GDS['w_'+SOLOK]?'w_'+SOLOK:'';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gd]');if(!b)return;e.stopPropagation();const k=b.dataset.gd;if(k==='play'){const q=gdKey();if(q==='g_e')guide(q,1);else{GDS._q=[...(q?GDS[q]:[]),...GDS.play];guide('_q',1)}}else guide(k,1)},true);
addEventListener('keydown',e=>{if(GDE.on&&e.code==='Escape')gdEnd()});

function hideTitle(){$('title').style.display='none'}
function openTitle(){shClose();goldInit();taMode=false;RL=null;paused=false;$('pm').style.display=$('prf').style.display='none';document.body.classList.remove('incamp');drawer(false);closeCamp();closeTA();$('cc').style.display='none';if(state==='set')exitSetter();reset(route===7?0:route);state='char';camS.dist=4.6;camS.th=0;camS.ph=.22;
 carInit();modeUI();goldUI();misDot();atPop();applyStats();$('title').style.display='grid';{const q=SH();if(q.nt){const n=q.nt;q.nt=0;shSave();setTimeout(()=>toast('모아 둔 별로 골드를 받았어요 · 🪙'+gfmt(n+200),4200),900)}}carNote();guideHome()}
$('crNo').onclick=()=>{$('crN').style.display='none'};document.querySelectorAll('#mseg button').forEach(b=>b.onclick=()=>{setMode(b.dataset.m);SFX.foot&&SFX.foot()});
$('lrnB').onclick=()=>{$('learn').style.display='none'};
$('rtB').onclick=retry;$('hmB').onclick=openTitle;$('lrnR').onclick=()=>{if(isCamp())showLearn(camp.data,true)};$('cpPv').onclick=()=>campNav(-1);$('cpNx').onclick=()=>campNav(1);$('ovH').onclick=openTitle;$('tCamp').onclick=()=>openCamp();$('tTA').onclick=()=>openTA();$('taB').onclick=()=>openTA();$('taX').onclick=()=>{closeTA();if(taFrom||state==='char')$('title').style.display='grid';else if(state==='play')pause(true)};$('tDaily').onclick=()=>campStart(dailyProblem());$('tChar').onclick=()=>openChar();$('tTrn').onclick=openTrain;$('pcard').onclick=openPrf;
$('tSet').onclick=()=>{hideTitle();enterSetter()};$('tTut').onclick=()=>{hideTitle();tutStart()};$('homeB').onclick=openTitle;
function bkExport(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('crux.')&&!k.startsWith('crux.gh'))o[k]=localStorage.getItem(k)}return 'CRUX1:'+btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
$('bkB').onclick=()=>{drawer(false);$('bkT').value=bkExport();$('bkup').style.display='flex'};$('bkX').onclick=()=>{$('bkup').style.display='none'};
$('bkC').onclick=()=>{const v=bkExport();$('bkT').value=v;$('bkT').select();(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('백업 코드를 복사했어요')).catch(()=>{try{document.execCommand('copy');toast('백업 코드를 복사했어요')}catch(e){toast('코드를 길게 눌러 직접 복사하세요')}})};
$('bkI').onclick=()=>{const v=$('bkT').value.trim();let o=null;try{if(!v.startsWith('CRUX1:')||v.length>3e6)throw 0;o=JSON.parse(decodeURIComponent(escape(atob(v.slice(6)))));if(!o||typeof o!=='object')throw 0;for(const k in o)if(!k.startsWith('crux.')||typeof o[k]!=='string')throw 0}catch(e){return toast('올바른 백업 코드가 아닙니다')}
 if(!confirm('지금 이 기기의 진행 상황을 백업 코드 내용으로 바꿀까요? 되돌릴 수 없습니다.'))return;
 const old=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('crux.'))old.push(k)}old.forEach(k=>localStorage.removeItem(k));for(const k in o)localStorage.setItem(k,o[k]);toast('불러왔어요. 다시 시작합니다');setTimeout(()=>location.reload(),700)};
cv.addEventListener('pointerdown',()=>{if(document.body.classList.contains('drawer')&&!document.body.classList.contains('setmode'))drawer(false)});$('bk').onclick=()=>drawer(false);

// ---------- share a wall as a link: the whole wall travels inside the URL, no server ----------
const TYL=['jug','edge','crimp','sloper','pinch','foot','pocket','sidepull','volume','horn','rail','ball','undercling','tufa','mono'],ROL=['','lh','rh','h2','lf','rf','top'],COLL=['granite','yellow','blue','pink','green','orange','purple','black','sand','rust','red'],ENL=['gym','rock','lead'];
const b64u=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},ub64=t=>{const s=atob(t.replace(/-/g,'+').replace(/_/g,'/')),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
const wallBest=d=>{const r=(REC[rkOf(2,d)]||[])[0];return r?+r.t:0};
function wallPack(d,by,bt){const o=[1,Math.max(0,ENL.indexOf(d.env||'gym'))],w16=v=>{v=Math.max(0,Math.min(65535,Math.round(v)));o.push(v>>8,v&255)},str=(t,n)=>{const b=[...new TextEncoder().encode(String(t).slice(0,n))];o.push(b.length,...b)};
 w16((bt||0)*10);str(d.name,24);str(by||'',16);o.push(d.holds.length);
 for(const h of d.holds){o.push(TYL.indexOf(h.ty)<<4|Math.max(0,ROL.indexOf(h.role||'')),Math.max(0,COLL.indexOf(h.col))<<4|h.p);w16((h.s+10)*1000);w16(h.t*1000);const T=Math.PI*2;o.push(Math.round((((h.rot||0)%T+T)%T)/T*256)&255);w16(Math.abs(h.sd|0)%65535||1);o.push(Math.round((h.sc||1)*100),Math.round((h.z||0)*400))}
 let c=7;for(const x of o)c=(c*31+x)&255;o.push(c);return b64u(o)}
function wallUnpack(t){try{if(typeof t!=='string'||t.length>6000||!/^[\w-]+$/.test(t))return null;const u=ub64(t),n=u.length-1;let c=7;for(let i=0;i<n;i++)c=(c*31+u[i])&255;if(c!==u[n]||u[0]!==1)return null;let i=2;const r16=()=>{const v=u[i]<<8|u[i+1];i+=2;return v},str=()=>{const l=u[i++],s=new TextDecoder().decode(u.slice(i,i+l));i+=l;return s};
  const o={env:ENL[u[1]]||'gym',holds:[]},bt=r16()/10;o.name=str();const by=str(),k=u[i++];
  for(let q=0;q<k;q++){const a=u[i++],b=u[i++],s=r16()/1000-10,t2=r16()/1000,rot=u[i++]/256*Math.PI*2,sd=r16(),sc=u[i++]/100,z=u[i++]/400;o.holds.push({p:b&15,s,t:t2,ty:TYL[a>>4],col:COLL[b>>4],role:ROL[a&15]||'',rot,sd,sc,z})}
  if(i!==n)return null;const w=sanitize(o);if(!w||w.holds.length!==k||!plOK(w))return null;w.id=('w'+hashStr(rkOf(2,w))).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12);w.by=by.slice(0,16);w.bt=bt;return w}catch(e){return null}}
const shareBase=()=>location.protocol==='https:'&&!/claude|anthropic/.test(location.hostname)?location.origin+location.pathname:'https://lsu7404.github.io/crux/';
// little map of the wall for the cards
function wallMap(cv,d){const W=cv.width=360,H=cv.height=360,q=cv.getContext('2d'),LD=d.env==='lead',hs=d.holds,x0=Math.min(...hs.map(h=>h.s))-.35,x1=Math.max(...hs.map(h=>h.s))+.35,y1=Math.max(...hs.map(h=>h.t))+.35,k=Math.min(W/(x1-x0),H/y1),ox=(W-(x1-x0)*k)/2;
 const g=q.createLinearGradient(0,0,0,H);d.env==='rock'?(g.addColorStop(0,'#8a7566'),g.addColorStop(1,'#5f4f48')):LD?(g.addColorStop(0,'#c9ced6'),g.addColorStop(1,'#a3abb8')):(g.addColorStop(0,'#dcb983'),g.addColorStop(1,'#c09a62'));q.fillStyle=g;q.fillRect(0,0,W,H);
 if(d.env!=='rock'){q.fillStyle='#0003';for(let x=ox%24;x<W;x+=24)for(let y=12;y<H;y+=24){q.beginPath();q.arc(x,y,1.5,0,7);q.fill()}}
 for(const h of[...hs].sort((a,b)=>(b.ty==='volume')-(a.ty==='volume'))){const x=ox+(h.s-x0)*k,y=H-h.t*k,T=TYPES[h.ty].dim,r=k*(h.sc||1);q.save();q.translate(x,y);q.rotate(-(h.rot||0));q.fillStyle='#'+COL[h.col].toString(16).padStart(6,'0');q.beginPath();if(h.ty==='volume'){q.moveTo(0,-T[1]*1.3*r);q.lineTo(T[0]*1.15*r,T[1]*.7*r);q.lineTo(-T[0]*1.15*r,T[1]*.7*r)}else q.ellipse(0,0,Math.max(3.5,T[0]*1.25*r),Math.max(3,T[1]*1.25*r),0,0,7);q.fill();q.restore();
  if(h.role){q.lineWidth=h.role==='top'?4:2.5;q.strokeStyle=h.role==='top'?'#fff':'#1b1b22';q.beginPath();q.arc(x,y,Math.max(9,T[0]*1.25*r+6),0,7);q.stroke();if(h.role==='top'){q.fillStyle='#fff';q.font='900 20px system-ui,sans-serif';q.textAlign='center';q.fillText('TOP',x,y<40?y+34:y-18)}}}}
function shareWall(d){if(!d||!plOK(d))return toast('시작 손·발 4곳과 TOP을 정해야 공유할 수 있어요');const bt=wallBest(d),u=shareBase()+'#wall='+wallPack(d,CH.name,bt);
 $('shT').textContent=d.name;$('shP').textContent=bt?(LANG!=='ko'?EL('Your best {0}s goes along as the time to beat.',[bt.toFixed(1)]):`내 최고 기록 ${bt.toFixed(1)}초가 도전 목표로 함께 전달됩니다.`):(LANG!=='ko'?EL('No send yet. Send it yourself first and your time becomes the target.'):'아직 완등 기록이 없어요. 먼저 완등하면 내 기록이 도전 목표로 함께 전달됩니다.');
 $('shU').value=u;wallMap($('shM'),d);$('shGo').style.display=navigator.share?'':'none';$('shr').style.display='flex';shareWall.d={u,t:LANG!=='ko'?EL('{0} challenges you on "{1}"{2} — CRUX',[CH.name,d.name,bt?` · ${bt.toFixed(1)}s to beat`:'']):`${CH.name}님의 도전장! '${d.name}'${bt?` · 기록 ${bt.toFixed(1)}초`:''} — CRUX 클라이밍`}}
const copyText=(v,el)=>{const ok=()=>toast('링크를 복사했어요. 친구에게 붙여 넣어 보내세요'),bad=()=>{try{el.focus();el.select();document.execCommand('copy')?ok():toast('링크를 길게 눌러 직접 복사하세요')}catch(e){toast('링크를 길게 눌러 직접 복사하세요')}};navigator.clipboard?navigator.clipboard.writeText(v).then(ok,bad):bad()};
$('shC').onclick=()=>copyText($('shU').value,$('shU'));$('shGo').onclick=()=>{const o=shareWall.d;navigator.share({title:'CRUX',text:o.t,url:o.u}).catch(e=>{if(e&&e.name!=='AbortError')copyText(o.u,$('shU'))})};$('shX').onclick=()=>{$('shr').style.display='none'};
let INV=null;
function invKeep(w){const k=rkOf(2,w),i=LIB.findIndex(x=>rkOf(2,x)===k);if(i>=0){if(w.by!==CH.name||w.bt){LIB[i].by=w.by;LIB[i].bt=w.bt}LS.set('crux.lib.v1',LIB);return LIB[i]}if(LIB.length<30){LIB.push(w);LS.set('crux.lib.v1',LIB)}return w}
function openInvite(w){shClose();INV=w;for(const k of['stgOv','ov','learn','shr','bkup','pm','cfg'])$(k).style.display='none';paused=false;celStop();hideTitle();tutEnd(true);closeCamp();closeTA();$('cc').style.display='none';$('inT').textContent=w.name;$('inB').textContent=w.by?(LANG!=='ko'?EL('A challenge from {0}',[w.by]):`${w.by}님이 보낸 도전장`):(LANG!=='ko'?EL('A challenge for you'):'도전장이 도착했어요');
 const n=w.holds.length,en={gym:['실내 짐','Indoor gym'],rock:['자연 암벽','Natural rock'],lead:['리드 벽 15m','Lead wall 15 m']}[w.env].map((x,i)=>i?EL(x):x)[LANG==='ko'?0:1];$('inP').innerHTML=`<span>${en}</span><span>${LANG!=='ko'?n+EL(' holds'):'홀드 '+n+'개'}</span>`;$('inR').textContent=w.bt?(LANG!=='ko'?EL('Time to beat {0}s',[w.bt.toFixed(1)]):`목표 기록 ${w.bt.toFixed(1)}초`):(LANG!=='ko'?EL('No one has sent it yet'):'아직 완등한 사람이 없어요');wallMap($('inM'),w);$('inv').style.display='flex'}
function invClose(){$('inv').style.display='none';INV=null;openTitle()}
$('inGo').onclick=()=>{const w=invKeep(INV);$('inv').style.display='none';INV=null;hideTitle();taMode=true;RL=null;custom=w;layout='';renderRoutes();reset(2)};
$('inL').onclick=()=>{const full=LIB.length>=30;invKeep(INV);renderRoutes();invClose();toast(full?'벽은 30개까지 저장됩니다. 하나를 지운 뒤 다시 시도하세요':'저장했어요. 타임어택의 내가 만든 루트에서 도전할 수 있어요',2600)};$('inX').onclick=invClose;
function readInvite(){const m=/^#wall=([\w-]+)/.exec(location.hash||'');if(!m)return false;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}const w=wallUnpack(m[1]);if(!w){toast('링크가 잘렸거나 올바르지 않아 벽을 열 수 없어요',3200);return false}openInvite(w);return true}
addEventListener('hashchange',()=>{if(state==='set')exitSetter();readInvite()});
// ---------- replay: exact body transforms are recorded, then re-shot with an automatic camera ----------
var RP={on:false,f:[],st:.05,acc:0,t:0,cap:4200,grabs:0,play:true,sp:1,cam:'auto',rec:null};
const RBN=()=>BODY?BODY.bones.length:0,RQ=[head,...ends,bag,tail];
function rpFrame(){const n=RBN()*12+RQ.length*7+16,a=new Float32Array(n);let k=0;if(BODY)for(const b of BODY.bones){const e=b.matrixWorld.elements;for(const i of[0,1,2,4,5,6,8,9,10,12,13,14])a[k++]=e[i]}
 for(const o of RQ){a[k++]=o.position.x;a[k++]=o.position.y;a[k++]=o.position.z;a[k++]=o.quaternion.x;a[k++]=o.quaternion.y;a[k++]=o.quaternion.z;a[k++]=o.quaternion.w}
 const c=FACE.c;a[k++]=c.ef;a[k++]=c.sm;a[k++]=c.sh;a[k++]=c.gx;a[k++]=c.gy;const p=WB.on?WB.p:P;a[k++]=p.x;a[k++]=p.y;a[k++]=p.z;a[k++]=tNow;a[k++]=RP.grabs;a[k++]=state==='flight'?2:state==='swing'?2:state==='sent'?3:state==='charge'?1:L.some(l=>l.mv)?1:0;a[k++]=WB.cs;a[k++]=HND[0].f;a[k++]=HND[1].f;a[k++]=HND[0].r;a[k++]=HND[1].r;return a}
function rpRec(dt){if(RP.on||route===7||!BODY)return;const ok=state==='play'||state==='charge'||state==='flight'||state==='swing'||state==='sent'&&RP.f.length&&RP.tail>0;if(!ok||cdT>0)return;if(state==='sent')RP.tail-=dt;else RP.tail=tallNow()?6:4.2;RP.acc+=dt;if(RP.acc<RP.st)return;RP.acc=Math.min(RP.acc-RP.st,RP.st);RP.f.push(rpFrame());
 if(RP.f.length>=RP.cap){RP.f=RP.f.filter((_,i)=>i%2===0);RP.st*=2}}
function rpReset(){if(RP.on)rpClose(true);RP.f=[];RP.acc=0;RP.st=.05;RP.grabs=0;RP.tail=2.6}
const rpS=(fr,k)=>fr[RBN()*12+RQ.length*7+k];
function rpCut(){const F0=RP.f,N=F0.length,w=new Float32Array(N);let idle=0,fix=0,rest=0;for(let i=0;i<N;i++){const m=rpS(F0[i],10);if(m===0)idle+=RP.st;else idle=0;let v=m===2?1.75:m===3?1:m===1?1:idle>.55?.28:.8;v*=RP.st;w[i]=v;m>=2?fix+=v:rest+=v}
 const lim=24,k=rest+fix>lim?Math.max(.06,(lim-Math.min(fix,lim*.6))/rest):1;let s=0;RP.map=new Float32Array(N);for(let i=0;i<N;i++){RP.map[i]=s;s+=rpS(F0[i],10)>=2?w[i]:w[i]*k}RP.dur=s;
 // camera plan
 const e=(()=>{for(let i=0;i<N;i++)if(rpS(F0[i],10)===3)return RP.map[i];return s})(),n=Math.max(2,Math.min(6,Math.round(e/4.2))),sd=rpS(F0[N-1],11)||1,tl=TALLP?1.25:1;
 const ST=[{th:-.62*sd,ph:.02,d:5.2*tl,dr:.05},{th:.98*sd,ph:.06,d:2.35*tl,dr:-.05},{th:.25*sd,ph:.62,d:3.3*tl,dr:.06},{th:-1.0*sd,ph:-.02,d:2.6*tl,dr:.05},{th:.12*sd,ph:.05,d:2.9*tl,dr:-.04},{th:.75*sd,ph:-.12,d:3.6*tl,dr:.05}];
 RP.shots=Array.from({length:n},(_,i)=>({a:e*i/n,b:e*(i+1)/n,...ST[i%ST.length]}));RP.shots.push({a:e,b:1e9,th:(tallNow()?.95:.34)*sd,ph:.05,d:tallNow()?2.4:2.7,dr:.02});RP.end=e}
function rpOpen(){if(RP.f.length<12)return toast('이번 등반은 기록이 너무 짧아 다시 볼 수 없어요');rpCut();RP.sv={P:P.clone(),tNow,th:camS.th,ph:camS.ph,d:camS.dist,ct:WB.ct,cel:WB.cel};WB.ct=0;RP.on=true;RP.t=0;RP.play=true;RP.sp=1;RP.cam='auto';RP.shot=-1;RP.gl=-1;$('stgOv').style.display='none';document.body.classList.add('rep');$('rpb').style.display='flex';rpUI()}
function rpClose(silent){if(RP.rec)rpAbort();RP.on=false;document.body.classList.remove('rep');$('rpb').style.display='none';$('rpv').style.display='none';const s=RP.sv;if(s){P.copy(s.P);tNow=s.tNow;camS.th=s.th;camS.ph=s.ph;camS.dist=s.d;camS.tgt.copy(P);WB.ct=s.ct;WB.cel=s.cel}RP.sv=null;if(!silent)$('stgOv').style.display='flex'}
function rpUI(){$('rpP').textContent=RP.play?'❚❚':'▶';$('rpS').textContent=RP.sp+'×';$('rpC').textContent=RP.cam==='auto'?'🎥 자동':'🎥 자유';const r=RP.rec;$('rpV').textContent=r?'✕ 취소':'⬇ 영상 저장';for(const k of['rpP','rpS','rpC','rpT'])$(k).disabled=!!r}
function rpApply(i,u){const A=RP.f[i],B=RP.f[Math.min(RP.f.length-1,i+1)],m=(x,y)=>x+(y-x)*u;let k=0;for(const b of BODY.bones){const e=b.matrixWorld.elements;for(const q of[0,1,2,4,5,6,8,9,10,12,13,14]){e[q]=m(A[k],B[k]);k++}}
 for(const o of RQ){o.position.set(m(A[k],B[k]),m(A[k+1],B[k+1]),m(A[k+2],B[k+2]));o.quaternion.set(A[k+3],A[k+4],A[k+5],A[k+6]).slerp(_q.set(B[k+3],B[k+4],B[k+5],B[k+6]),u);k+=7}
 const c=FACE.c;c.ef=m(A[k],B[k]);c.sm=m(A[k+1],B[k+1]);c.sh=m(A[k+2],B[k+2]);const gx=m(A[k+3],B[k+3]),gy=m(A[k+4],B[k+4]);c.gx=gx;c.gy=gy;FACE.tick(.02,{ef:c.ef,sm:c.sm,sh:c.sh},[gx,gy]);P.set(m(A[k+5],B[k+5]),m(A[k+6],B[k+6]),m(A[k+7],B[k+7]));tNow=m(A[k+8],B[k+8]);reachS.visible=marker.visible=false;return A}
function rpTick(dt){const R=RP,hold=R.rec?1.7:0;if(R.play)R.t+=dt*R.sp;if(R.t>=R.dur){if(R.rec){if(R.t>R.dur+hold)rpStop()}else{R.t=R.dur-.001;if(R.play){R.play=false;rpUI()}}}
 const t=Math.min(R.t,R.dur-.001);let lo=0,hi=R.f.length-1;while(lo<hi){const q=(lo+hi+1)>>1;R.map[q]<=t?lo=q:hi=q-1}const nx=lo+1<R.f.length?R.map[lo+1]:R.dur,A=rpApply(lo,Math.max(0,Math.min(1,(t-R.map[lo])/Math.max(1e-4,nx-R.map[lo]))));
 const g=rpS(A,9),md=rpS(A,10);if(R.gl>=0&&R.play){if(g>R.gl)SFX.grab?SFX.grab():SFX.land(.5);if(md===2&&R.md!==2)SFX.whoosh(true);if(md===3&&R.md!==3)SFX.send()}R.gl=g;R.md=md;
 if(R.cam==='auto'){if(down&&down.drag){R.cam='free';rpUI()}else{let j=R.shots.findIndex(s=>t>=s.a&&t<s.b);if(j<0)j=R.shots.length-1;const fly=md===2,key=fly?'f'+(R.flk||(R.flk=1)):j,s=fly?{a:R.fa??t,th:.95*(rpS(A,11)||1),ph:-.02,d:3.3*(TALLP?1.2:1),dr:.10}:R.shots[j];if(!fly)R.fa=null;else if(R.fa==null)R.fa=t;
   if(key!==R.shot){R.shot=key;camS.tgt.copy(P).y+=.25}camS.th=s.th+s.dr*(t-s.a);camS.ph=s.ph;camS.dist=s.d*(1-.02*Math.min(5,t-s.a))}}
 if(!$('rpT').matches(':active'))$('rpT').value=Math.round(t/R.dur*1000);$('rpT').style.setProperty('--p',(t/R.dur*100)+'%');$('rpN').textContent=R.rec?(LANG!=='ko'?EL('Recording '):'녹화 중 ')+Math.min(99,Math.round(R.t/(R.dur+hold)*100))+'%':tNow.toFixed(1)+'s'}
// ---- video file
const rpMime=()=>typeof MediaRecorder==='undefined'||!HTMLCanvasElement.prototype.captureStream?'':['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.4D0028,mp4a.40.2','video/mp4;codecs=avc1.64001F,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m))||'';
function rpSave(){if(RP.rec)return rpAbort(true);const mt=rpMime();if(!mt)return toast('이 기기의 브라우저는 영상 저장을 지원하지 않아요. 화면 녹화를 이용해 주세요',3200);
 try{const[c,g]=cvs(1280,720),st=c.captureStream(30);let au=null;if(AC&&(FX.vs||FX.vm)){au=AC.createMediaStreamDestination();MG.connect(au);MB.connect(au);au.stream.getAudioTracks().forEach(t=>st.addTrack(t))}
  const mr=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:7e6}),ch=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};mr.onstop=()=>{if(au){try{MG.disconnect(au);MB.disconnect(au)}catch(e){}}st.getTracks().forEach(t=>t.stop());const ab=RP.rec&&RP.rec.ab;RP.rec=null;applyGfx();RP.play=false;rpUI();if(!ab&&RP.on)rpDone(new Blob(ch,{type:mt.split(';')[0]}),mt)};mr.onerror=()=>{rpAbort();toast('영상을 만들지 못했어요. 다시 시도해 주세요')};
  RP.rec={mr,c,g};RP.t=0;RP.play=true;RP.sp=1;RP.cam='auto';RP.shot=-1;RP.gl=-1;ren.setPixelRatio(Math.min(2,Math.max(1,720/VH())));resize();mr.start(500);rpUI()}catch(e){RP.rec=null;applyGfx();toast('영상을 만들지 못했어요. 다시 시도해 주세요')}}
function rpStop(){const r=RP.rec;if(!r||r.done)return;r.done=1;try{r.mr.stop()}catch(e){RP.rec=null}}
function rpAbort(say){const r=RP.rec;if(!r)return;r.ab=1;rpStop();if(say)toast('영상 저장을 취소했습니다')}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&RP.rec){rpAbort();setTimeout(()=>toast('화면을 벗어나 영상 저장이 중단됐어요',3000),400)}});
const rpName=()=>(RL?RLY[RL.k][0]:isCamp()?camp.data.name:ROUTES[route].nm).replace(/^★ /,'');
function rpPost(){const r=RP.rec;if(!r||r.done)return;const g=r.g,W=1280,H=720,w=cv.width,h=cv.height,k=Math.max(W/w,H/h);g.drawImage(cv,(W-w*k)/2,(H-h*k)/2,w*k,h*k);
 const q=g.createLinearGradient(0,H-170,0,H);q.addColorStop(0,'rgba(10,6,16,0)');q.addColorStop(1,'rgba(10,6,16,.72)');g.fillStyle=q;g.fillRect(0,H-170,W,170);g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle='#fff';g.font='italic 900 54px Archivo,system-ui,sans-serif';g.fillText('CRUX',44,H-44);g.fillStyle='#ff9a2b';g.fillRect(46,H-34,132,5);
 g.textAlign='right';g.fillStyle='#ffd23f';g.font='italic 900 50px Archivo,system-ui,sans-serif';g.fillText(tNow.toFixed(1)+'s',W-44,H-44);g.fillStyle='#fff';g.font='700 24px system-ui,sans-serif';g.fillText(tr(rpName())+' · '+CH.name,W-44,H-100);
 const o=Math.max(0,Math.min(1,(RP.t-RP.dur)/.35));if(o>0){g.fillStyle=`rgba(12,8,20,${.62*o})`;g.fillRect(0,0,W,H);g.globalAlpha=o;g.textAlign='center';g.fillStyle='#fff';g.font='italic 900 110px Archivo,system-ui,sans-serif';g.fillText(LANG!=='ko'?EL('SENT!'):'완등!',W/2,H/2-30);g.fillStyle='#ffd23f';g.font='italic 900 84px Archivo,system-ui,sans-serif';g.fillText(RP.sv.tNow.toFixed(route===8?2:1)+'s',W/2,H/2+70);g.fillStyle='#fff';g.font='700 28px system-ui,sans-serif';g.fillText('CRUX : BEYOND THE HOLD',W/2,H/2+130);g.globalAlpha=1}}
function rpDone(b,mt){const ext=/mp4/.test(mt)?'mp4':'webm',nm='CRUX_'+tr(rpName()).replace(/[^\p{L}\p{N}]+/gu,'_').slice(0,30)+'_'+RP.sv.tNow.toFixed(1)+'s.'+ext,url=URL.createObjectURL(b);if(rpDone.u)URL.revokeObjectURL(rpDone.u);rpDone.u=url;const v=$('rpM');v.src=url;v.play&&v.play().catch(()=>{});
 let f=null;try{f=new File([b],nm,{type:b.type})}catch(e){}const can=!!(f&&navigator.canShare&&navigator.canShare({files:[f]}));$('rpvS').style.display=can?'':'none';$('rpvS').onclick=()=>navigator.share({files:[f],title:'CRUX'}).catch(()=>{});$('rpvD').onclick=()=>{const a=document.createElement('a');a.href=url;a.download=nm;document.body.appendChild(a);a.click();a.remove();toast('저장을 시작했어요. 저장되지 않으면 영상을 길게 눌러 저장하세요',3200)};
 $('rpvI').textContent=`${ext.toUpperCase()} · ${(b.size/1048576).toFixed(1)}MB`;$('rpv').style.display='flex'}
$('rpP').onclick=()=>{if(RP.t>=RP.dur-.01){RP.t=0;RP.gl=-1}RP.play=!RP.play;rpUI()};$('rpS').onclick=()=>{RP.sp=RP.sp===1?2:RP.sp===2?.25:RP.sp===.25?.5:1;rpUI()};$('rpC').onclick=()=>{RP.cam=RP.cam==='auto'?'free':'auto';RP.shot=-1;rpUI()};$('rpT').oninput=e=>{RP.t=+e.target.value/1000*RP.dur;RP.play=false;RP.gl=-1;RP.shot=-1;rpUI()};$('rpV').onclick=rpSave;$('rpX').onclick=()=>rpClose();$('rpvX').onclick=()=>{$('rpv').style.display='none';$('rpM').pause()};$('soRp').onclick=rpOpen;
// ---------- loop ----------
let last=performance.now(),acc=0;
var rawDt=0,fpsN=0,fpsT=0,fpsDone=false;
function loop(now){viewOff();document.body.classList.toggle('home',state==='char');const dt=Math.max(0,Math.min(.05,(now-last)/1000));rawDt=Math.max(0,Math.min(.4,(now-last)/1000));last=now;
 if(!fpsDone&&state==='play'){fpsT+=dt;fpsN++;if(fpsT>=3){const f=fpsN/fpsT;fpsDone=true;if(f<26&&FX.gfx>0){FX.gfx--;LS.set('crux.fx.v1',FX);applyGfx();fxUI();toast('성능을 위해 그래픽 품질을 낮췄습니다 ('+GFX[FX.gfx]+')')}}}
 if(RP.on)rpTick(Math.min(rawDt,.2));else if(paused)t0+=rawDt*1000;else{update(dt);rpRec(rawDt)}rawDt=0;if(TALLP){sun.position.set(P.x+2.5,P.y+8,P.z+7);sun.target.position.copy(P);sun.target.updateMatrixWorld();fill.position.set(-3,P.y+3,4)}{const cc=ccVis(),on=cc||WB.ct||WB.vic||WB.low||RP.on&&RP.md===3;if(on){fill.position.copy(cam.position).lerp(head.position,.35).add(V(.22,.26,0));fill.intensity=cc?5.2*Math.min(1,Math.pow(camS.dist/2.4,1.7)):3.2;WB.lt=1}else if(WB.lt){WB.lt=0;fill.intensity=ROCKON?5:14;if(!TALLP)fill.position.set(-3,4,4)}}if(route>=8||LEADC()){ropeUpd();if(ROPE&&route===8)ROPE.visible=false}ropeSeg();if(route===8)spTimer(cdT>0?0:tNow);ghTick();updCam(dt);chalkTick(dt);tutTick();hlTick();acc+=dt;if(acc>.2){acc=0;ui();if(hov)setHover(hov)}
 const kb=state==='char'&&!ccVis()&&!TRG.on&&!LVW;if(kb!==loop.kb){loop.kb=kb;document.body.classList.toggle('keyon',kb)}titleSync(kb);if(!kb&&CH.cos>4)BODY&&(BODY.wear.ct.value=now/1000%600);
 if(!kb||TTL.on&&(TTL.fr^=1))ren.render(scene,cam);if(RP.on)rpPost();requestAnimationFrame(loop)}
// ---------- the taekwondo jacket wears the flag of the chosen language ----------
function flagCv(l){const W=192,H=128,[c,g]=cvs(W,H),R=(f,x,y,w,h)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},star=(x,y,r,f,a=-Math.PI/2)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.382:r,t=a+i*Math.PI/5;g.lineTo(x+Math.cos(t)*q,y+Math.sin(t)*q)}g.closePath();g.fill()},disc=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()},hs=a=>a.forEach((f,i)=>R(f,0,H*i/a.length,W,H/a.length+1)),vs=a=>a.forEach((f,i)=>R(f,W*i/a.length,0,W/a.length+1,H));
 R('#fff',0,0,W,H);
 if(l==='ko'){const x=W/2,y=H/2,r=H/4;g.save();g.translate(x,y);g.rotate(Math.atan2(2,3));disc(0,0,r,'#0047a0');g.fillStyle='#cd2e3a';g.beginPath();g.arc(0,0,r,Math.PI,0);g.fill();disc(-r/2,0,r/2,'#cd2e3a');disc(r/2,0,r/2,'#0047a0');g.restore();
  const T=[[-1,-1,'111'],[1,1,'000'],[1,-1,'010'],[-1,1,'101']],u=H/48;for(const[sx_,sy_,b]of T){g.save();const a=Math.atan2(sy_*2,sx_*3);g.translate(x+Math.cos(a)*r*1.95,y+Math.sin(a)*r*1.95);g.rotate(a);g.fillStyle='#000';for(let i=0;i<3;i++){const X=(i-1)*u*3*(1)-u,h=u*12;if(b[i]==='1')g.fillRect(X,-h/2,u*2,h);else{g.fillRect(X,-h/2,u*2,h*.46);g.fillRect(X,h*.04,u*2,h*.46)}}g.restore()}}
 else if(l==='en'){for(let i=0;i<13;i++)R(i%2?'#fff':'#b22234',0,H*i/13,W,H/13+.5);R('#3c3b6e',0,0,W*.4,H*7/13);for(let r=0;r<5;r++)for(let k=0;k<6;k++)star(W*.4*(k+.5)/6,H*7/13*(r+.5)/5,4.2,'#fff')}
 else if(l==='ja')disc(W/2,H/2,H*.3,'#bc002d');
 else if(l==='zh'){R('#de2910',0,0,W,H);star(W/6,H/4,H*.15,'#ffde00');for(const[x,y]of[[10,2],[12,4],[12,7],[10,9]])star(W*x/30,H*y/20,H*.05,'#ffde00',Math.atan2(H/4-H*y/20,W/6-W*x/30))}
 else if(l==='tw'){R('#fe0000',0,0,W,H);R('#000095',0,0,W/2,H/2);const x=W/4,y=H/4;g.fillStyle='#fff';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(x+Math.cos(a)*H*.19,y+Math.sin(a)*H*.19);g.lineTo(x+Math.cos(a+.26)*H*.11,y+Math.sin(a+.26)*H*.11);g.lineTo(x+Math.cos(a-.26)*H*.11,y+Math.sin(a-.26)*H*.11);g.fill()}disc(x,y,H*.108,'#000095');disc(x,y,H*.095,'#fff')}
 else if(l==='es'){R('#aa151b',0,0,W,H);R('#f1bf00',0,H/4,W,H/2);R('#aa151b',W*.27,H*.40,W*.09,H*.2);R('#ad8a2b',W*.24,H*.42,W*.02,H*.18);R('#ad8a2b',W*.37,H*.42,W*.02,H*.18)}
 else if(l==='pt'){R('#009b3a',0,0,W,H);g.fillStyle='#fedf00';g.beginPath();g.moveTo(W*.09,H/2);g.lineTo(W/2,H*.12);g.lineTo(W*.91,H/2);g.lineTo(W/2,H*.88);g.fill();disc(W/2,H/2,H*.25,'#002776');g.save();g.beginPath();g.arc(W/2,H/2,H*.25,0,7);g.clip();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(W*.40,H*1.02,H*.56,-2.2,-.6);g.stroke();g.restore()}
 else if(l==='fr')vs(['#0055a4','#fff','#ef4135']);else if(l==='de')hs(['#000','#dd0000','#ffce00']);else if(l==='ru')hs(['#fff','#0039a6','#d52b1e']);
 g.strokeStyle='#0005';g.lineWidth=3;g.strokeRect(1.5,1.5,W-3,H-3);return c}
if(BODY){const t=new THREE.CanvasTexture(flagCv(LANG));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;BODY.wear.flg.value=t}
// ---------- the baby dinosaur's tail ----------
const DTL=BODY?(()=>{const n=26,m=14,g=new THREE.BufferGeometry(),N_=(n+1)*(m+1),col=[],ix=[];g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N_*3),3));for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const a=j/m*6.2832,b=Math.max(0,-Math.cos(a)),k=b>.72?[.62,.48,.20]:[.115,.40,.075],q=.88+.24*Math.abs(Math.sin(i*2.7+j*1.9)*Math.cos(j*3.1-i));col.push(k[0]*q,k[1]*q,k[2]*q);if(i<n&&j<m){const p=i*(m+1)+j;ix.push(p,p+1,p+m+1,p+1,p+m+2,p+m+1)}}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);const o=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide}));o.castShadow=true;o.frustumCulled=false;o.visible=false;scene.add(o);const sg=new THREE.ConeGeometry(.026,.052,4);sg.scale(.42,1,1);sg.translate(0,.020,0);const sm=new THREE.MeshStandardMaterial({color:0xf07a1c,roughness:.7}),sp=[0,1,2,3,4,5,6].map(()=>{const s=new THREE.Mesh(sg,sm);s.castShadow=true;o.add(s);return s});return{o,n,m,sp,lg:V(),pp:V()}})():null;
function dinoTick(){if(!DTL)return;const D=DTL,on=CH.cos===25&&BODY.oS.visible;D.o.visible=on;if(!on)return;const k=B.k,M=BODY.bones[0].matrixWorld,t=performance.now()/1000,c=[],b=V(),R0=V(1,0,0).transformDirection(M),bk=V(0,0,1).transformDirection(M),up=V(0,1,0).transformDirection(M);b.set(0,-.045*k,BODY.st.bagR-.075*k).applyMatrix4(M);
 const v=b.clone().sub(D.pp);if(v.length()>.4)v.set(0,0,0);D.pp.copy(b);D.lg.lerp(v.multiplyScalar(-9),.18).clampLength(0,.5);
 const dir=bk.clone().multiplyScalar(.92).addScaledVector(up,-.40).normalize(),p=b.clone(),st=.68*k/D.n;for(let i=0;i<=D.n;i++){const f=i/D.n;c.push([p.clone(),dir.clone()]);const sw=Math.sin(t*1.9-f*2.6)*.85+.35*Math.sin(t*.7);dir.addScaledVector(R0,sw*.052*(.3+f)).addScaledVector(Y,-.040*(1-f*3.0)).addScaledVector(D.lg,.10*(.2+f)).addScaledVector(bk,.018).normalize();p.addScaledVector(dir,st);if(p.y<MAT_TOP+.03)p.y=MAT_TOP+.03}
 const A=D.o.geometry.attributes.position,q=V(),x=V(),y=V();c.forEach(([o,d],i)=>{const f=i/D.n,r=(.092*Math.pow(1-f,.85)+.007)*k*(i===0?1.05:1);x.crossVectors(d,up);if(x.lengthSq()<1e-4)x.copy(R0);x.normalize();y.crossVectors(x,d);for(let j=0;j<=D.m;j++){const a=j/D.m*6.2832;q.copy(o).addScaledVector(x,Math.sin(a)*r).addScaledVector(y,Math.cos(a)*r*.94);A.setXYZ(i*(D.m+1)+j,q.x,q.y,q.z)}const s=(i-2)/3;if(s>=0&&s<7&&Number.isInteger(s)){const S_=D.sp[s];S_.position.copy(o).addScaledVector(y,r*.90);S_.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,d.clone().negate()));S_.scale.setScalar(k*(1.15-.11*s))}});A.needsUpdate=true;D.o.geometry.computeVertexNormals()}

// ---------- shop accessories: head pieces and back pieces, all modelled in code ----------
var ACC={h:{},b:{},H:null,B:null,t:0,fl:[]};
const AM=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.5,...o}),AT=(par,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;par.add(o);return o};
const tube=(pts,r,m,n=24,cl=false)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,cl),n,r,8,cl),m);
// a tapered tube (horns, antlers)
function hornG(pts,r0,r1=.0006,n=26,ribs=0){const c=new THREE.CatmullRomCurve3(pts),g=new THREE.TubeGeometry(c,n,1,10,false),p=g.attributes.position,v=V();for(let i=0;i<=n;i++){const t=i/n,o=c.getPointAt(t),r=(r0+(r1-r0)*Math.pow(t,.8))*(1+(ribs?.07*Math.sin(t*ribs*6.283):0));for(let j=0;j<=10;j++){const k=i*11+j;v.fromBufferAttribute(p,k).sub(o).multiplyScalar(r).add(o);p.setXYZ(k,v.x,v.y,v.z)}}g.computeVertexNormals();return g}
function mergeG(l){const pos=[],ix=[],col=[];for(const{g,m,c}of l){const p=g.attributes.position,b=pos.length/3,v=V(),n=p.count;for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);const q=c(p.getX(i),p.getY(i));col.push(q[0],q[1],q[2])}const I=g.index;if(I)for(let i=0;i<I.count;i++)ix.push(b+I.getX(i));else for(let i=0;i<n;i++)ix.push(b+i)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();return g}
// one feather: long rounded blade, slightly cupped
function featherG(l,w){const n=9,pos=[],ix=[];for(let i=0;i<=n;i++){const t=i/n,ww=w*Math.pow(Math.sin(Math.PI*Math.min(1,.10+t*.86)),.55)*(t>.8?1-(t-.8)*1.9:1);for(let j=-1;j<=1;j++)pos.push(j*ww,-t*l,(j?0:.0035)-.022*t*t*l*8*.12)}for(let i=0;i<n;i++)for(let j=0;j<2;j++){const a=i*3+j;ix.push(a,a+3,a+1,a+1,a+3,a+4)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);return g}
const eul=(x,y,z,rx,ry,rz)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(1,1,1));
// head pieces are drawn round a nominal skull: half width .082, crown .200, depth centre 0; -z is the face
const HDP=[null,
 g=>{const m=AM(0x1c1a1f,{roughness:.95}),p=AM(0xf08aa6,{roughness:.9});for(const s of[-1,1]){const e=new THREE.Group();const sh=(k,d)=>{const q=new THREE.Shape();q.moveTo(-.030*k,0);q.quadraticCurveTo(-.026*k,.040*k,.004*k,.066*k);q.quadraticCurveTo(.028*k,.036*k,.030*k,0);q.quadraticCurveTo(0,-.010*k,-.030*k,0);return new THREE.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.0035*k,bevelThickness:.0035,bevelSegments:3,curveSegments:10})};AT(e,sh(1,.006),m);AT(e,sh(.66,.003),p,0,.005,-.0055);e.position.set(s*.050,.188,-.004);e.rotation.set(-.10,s*-.25,s*-.36);e.scale.x=s;g.add(e)}},
 g=>{const m=AM(0xf4f1ee,{roughness:.95}),p=AM(0xf7a8bd,{roughness:.9});for(const s of[-1,1]){const mk=(w,l,m_)=>{const pts=[];for(let i=0;i<=14;i++){const t=i/14;pts.push(new THREE.Vector2(w*Math.pow(Math.sin(Math.PI*(.06+t*.92)),.62)*(.62+.50*t),t*l))}const q=new THREE.LatheGeometry(pts,14);q.scale(1,1,.36);const a=q.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i),b=Math.max(0,y-.09);a.setZ(i,a.getZ(i)+b*b*(s>0?5.5:1.2));a.setX(i,a.getX(i)+s*y*y*.55)}q.computeVertexNormals();return new THREE.Mesh(q,m_)};const e=new THREE.Group(),a=mk(.0225,.185,m),b=mk(.0135,.150,p);b.position.set(0,.016,-.0058);a.castShadow=b.castShadow=true;e.add(a,b);e.position.set(s*.030,.185,.004);e.rotation.z=s*-.16;g.add(e)}},
 g=>{const m=AM(0x17181d,{roughness:.4}),r=AM(0xff5a1f,{roughness:.3,emissive:0xff3a08,emissiveIntensity:.7}),pts=[];for(let i=0;i<=20;i++){const a=Math.PI*i/20;pts.push(V(Math.cos(a)*.105,.055+Math.sin(a)*.172,.012))}const b=tube(pts,.0085,m,40);b.scale.z=1.5;b.castShadow=true;g.add(b);for(const s of[-1,1]){const c=new THREE.CylinderGeometry(.037,.041,.026,28);AT(g,c,m,s*.105,.052,.012,0,0,Math.PI/2);AT(g,new THREE.TorusGeometry(.031,.0095,10,28),AM(0x2b2c33,{roughness:.9}),s*.091,.052,.012,0,Math.PI/2,0);AT(g,new THREE.TorusGeometry(.026,.0028,8,28),r,s*.1190,.052,.012,0,Math.PI/2,0)}},
 g=>{const m=AM(0x7a0f12,{roughness:.32,emissive:0x3a0204});for(const s of[-1,1]){const o=new THREE.Mesh(hornG([V(s*.040,.168,-.040),V(s*.070,.205,-.052),V(s*.082,.245,-.040),V(s*.070,.285,-.018)],.0165,.0008,30,7),m);o.castShadow=true;g.add(o)}},
 g=>{const m=AM(0xffd977,{roughness:.25,metalness:.6,emissive:0xffb62e,emissiveIntensity:1.5}),o=AT(g,new THREE.TorusGeometry(.072,.0068,12,48),m,0,.268,.006,Math.PI/2+.16);ACC.fl.push(t=>{o.position.y=.268+.005*Math.sin(t*2.1);o.material.emissiveIntensity=1.35+.25*Math.sin(t*3)})},
 g=>{const m=AM(0xffbe3c,{roughness:.26,metalness:.72,side:THREE.DoubleSide,emissive:0x7a4300,emissiveIntensity:.35}),n=80,pos=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*6.2832,w=Math.abs(((i/n*7)%1)-.5)*2,h=.030+.040*Math.pow(w,1.15);for(let j=0;j<=4;j++){const t=j/4,r=.094+.014*t*t;pos.push(Math.sin(a)*r,.148+h*t,Math.cos(a)*r*1.10)}}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*5+j;ix.push(a,a+1,a+5,a+1,a+6,a+5)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));q.setIndex(ix);q.computeVertexNormals();AT(g,q,m);const rg=new THREE.TorusGeometry(.0945,.0048,8,60);AT(g,rg,m,0,.149,0,Math.PI/2).scale.y=1.10;AT(g,rg,m,0,.164,0,Math.PI/2).scale.set(1.01,1.11,.6);const cs=[0xd3122e,0x1256d6,0x10a060];for(let i=0;i<7;i++){const a=(i+.5)/7*6.2832+Math.PI/7*0,b=i/7*6.2832;AT(g,new THREE.SphereGeometry(.0062,12,10),m,Math.sin(b+.0)*.108,.220,Math.cos(b)*.119);AT(g,new THREE.OctahedronGeometry(.0082,1),new THREE.MeshPhysicalMaterial({color:cs[i%3],roughness:.08,clearcoat:1,emissive:cs[i%3],emissiveIntensity:.35}),Math.sin(a)*.0985,.1565,Math.cos(a)*.108)}},
 g=>{const m=AM(0x6b4526,{roughness:.8});for(const s of[-1,1]){for(const[p,r]of[[[V(s*.036,.176,-.014),V(s*.070,.235,-.002),V(s*.115,.290,.010),V(s*.120,.352,-.006)],.0092],[[V(s*.058,.214,-.006),V(s*.070,.245,-.040),V(s*.074,.282,-.056)],.0066],[[V(s*.094,.266,.004),V(s*.128,.285,-.022),V(s*.150,.322,-.034)],.0062],[[V(s*.112,.300,.008),V(s*.095,.330,.022),V(s*.090,.362,.018)],.0052]]){const o=new THREE.Mesh(hornG(p,r,.0014,18),m);o.castShadow=true;g.add(o)}}},
 g=>{const m=AM(0x14161d,{roughness:.9,side:THREE.DoubleSide}),pl=AM(0xd6dbe4,{roughness:.32,metalness:.55}),n=60,pos=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*6.2832;for(let j=0;j<=5;j++){const t=j/5,b=.0045*Math.sin(t*Math.PI);pos.push(Math.sin(a)*(.0935+b),.108+.034*t+.010*Math.cos(a)*-1,Math.cos(a)*(.1200+b))}}for(let i=0;i<n;i++)for(let j=0;j<5;j++){const a=i*6+j;ix.push(a,a+6,a+1,a+1,a+6,a+7)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));q.setIndex(ix);q.computeVertexNormals();AT(g,q,m);const s=new THREE.Shape();s.moveTo(-.034,-.012);s.lineTo(-.034,.012);s.quadraticCurveTo(0,.017,.034,.012);s.lineTo(.034,-.012);s.quadraticCurveTo(0,-.008,-.034,-.012);const e=new THREE.ExtrudeGeometry(s,{depth:.002,bevelEnabled:true,bevelSize:.001,bevelThickness:.001}),pp=e.attributes.position;for(let i=0;i<pp.count;i++){const x=pp.getX(i);pp.setZ(i,-pp.getZ(i)+x*x*4.4)}e.computeVertexNormals();pl.side=THREE.DoubleSide;AT(g,e,pl,0,.134,-.1262);
  for(const s of[-1,1]){const c=new THREE.PlaneGeometry(.022,.19,2,10);c.translate(0,-.095,0);const o=AT(g,c,m,s*.010,.120,.122),p=c.attributes.position,b=p.array.slice();ACC.fl.push(t=>{for(let i=0;i<p.count;i++){const v=-b[i*3+1]/.19;p.setX(i,b[i*3]+s*.030*v+.012*v*Math.sin(t*2.2+v*3+s));p.setZ(i,.045*v+.020*v*Math.sin(t*2.7-v*4+s))}p.needsUpdate=true})}},
 g=>{const m=AM(0xe8eaee,{roughness:.3}),gl=new THREE.MeshPhysicalMaterial({color:0xaad8ff,roughness:.03,metalness:.0,transparent:true,opacity:.17,clearcoat:1,envMapIntensity:2.2,side:THREE.DoubleSide,depthWrite:false});const o=AT(g,new THREE.SphereGeometry(.186,40,28,0,6.2832,0,2.30),gl,0,.085,.004);o.castShadow=false;o.renderOrder=5;AT(g,new THREE.TorusGeometry(.139,.0125,12,48),m,0,-.040,.004,Math.PI/2);AT(g,new THREE.TorusGeometry(.150,.0045,8,48),AM(0xff6a1a,{roughness:.35}),0,-.030,.004,Math.PI/2);AT(g,new THREE.CylinderGeometry(.0035,.0035,.075,8),m,.150,.215,.03);AT(g,new THREE.SphereGeometry(.0085,12,10),AM(0xff3a2a,{emissive:0xff2010,emissiveIntensity:1.4}),.150,.255,.03)},
 g=>{const lf=AM(0x3f7a2c,{roughness:.8,side:THREE.DoubleSide}),cs=[0xff7fa8,0xffd45a,0xffffff,0xc78bff,0xff9a5a],pg=new THREE.SphereGeometry(.0105,8,6);pg.scale(1,.32,.62);pg.translate(.0105,0,0);g.add((()=>{const o=new THREE.Mesh(new THREE.TorusGeometry(.0955,.0036,6,50),lf);o.rotation.x=Math.PI/2+.10;o.scale.y=1.16;o.position.y=.138;return o})());for(let i=0;i<13;i++){const a=i/13*6.2832,f=new THREE.Group(),big=i%2?1:1.28,m=AM(cs[i%5],{roughness:.75});for(let q=0;q<5;q++){const p=new THREE.Mesh(pg,m);p.rotation.set(0,q*1.2566,0);p.rotateZ(.35);p.castShadow=true;f.add(p)}AT(f,new THREE.SphereGeometry(.0048,8,6),AM(0xf2b01e),0,.0028,0);const n=V(Math.sin(a),.62,Math.cos(a)).normalize();f.quaternion.setFromUnitVectors(V(0,1,0),n);f.position.set(Math.sin(a)*.099,.138+.009*-Math.cos(a)*-1,Math.cos(a)*.114);f.scale.setScalar(big);g.add(f);const l=new THREE.SphereGeometry(.011,6,5);l.scale(1,.18,.45);const o=AT(g,l,lf,Math.sin(a+.24)*.099,.133+.009*Math.cos(a),Math.cos(a+.24)*.114,0,a+.9,.3)}},
 g=>{const n=60,c=[V(0,.186,-.062),V(0,.245,-.092),V(0,.312,-.125)],q=hornG(c,.0165,.0006,n,0),p=q.attributes.position,col=[],k=new THREE.Color();for(let i=0;i<p.count;i++){const t=Math.floor(i/11)/n,a=(i%11)/10*6.2832,w=1+.11*Math.sin(a+t*30);const o=V(0,.186+.126*t,-.062-.063*t);p.setXYZ(i,o.x+(p.getX(i)-o.x)*w,o.y+(p.getY(i)-o.y)*w,o.z+(p.getZ(i)-o.z)*w);k.setHSL((.92+t*.7)%1,.75,.70+.12*Math.sin(a+t*30));col.push(k.r,k.g,k.b)}q.setAttribute('color',new THREE.Float32BufferAttribute(col,3));q.computeVertexNormals();AT(g,q,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.18,clearcoat:1,emissive:0xffffff,emissiveIntensity:.05}))}
];
// back pieces: origin between the shoulder blades, +z away from the back
function wingFeathers(col){const L_=[];for(let r=0;r<3;r++){const n=[13,11,9][r];for(let i=0;i<n;i++){const t=i/(n-1),l=[.30+.26*Math.pow(Math.sin(t*1.75),1.2),.21+.12*t,.13+.05*t][r],w=[.029,.029,.026][r],sx=.030+.30*Math.pow(t,.85),sy=.045+.135*Math.sin(t*2.25)-[0,-.012,-.022][r],an=.10+1.42*Math.pow(t,1.35);const br=[.80,.92,1][r];L_.push({g:featherG(l,w),m:eul(sx,sy,.004+.010*r+.002*(i%2),.05,.10,an),c:(x,y)=>{const u=-y/l;return col(u,br,t,r)}})}}const bn=hornG([V(.012,.030,.012),V(.10,.130,.018),V(.21,.178,.016),V(.335,.100,.010)],.017,.007,20);L_.push({g:bn,m:new THREE.Matrix4(),c:()=>col(0,1,0,3)});return mergeG(L_)}
function batWing(){const F=[[.10,.235],[.40,.215],[.44,-.02],[.335,-.20],[.175,-.265]],o=[.018,.02],pos=[],ix=[],col=[];const tip=F.map(f=>V(f[0],f[1],.01)),J_=V(.10,.235,.01),n=10;for(let s=0;s<4;s++){const a=tip[s],b=s===3?V(.03,-.13,.0):tip[s+1],b0=pos.length/3;const A=s===0?V(o[0],o[1],0):J_;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=i/n,v=j/n,p=A.clone().lerp(a.clone().lerp(b,v),u),sc=Math.sin(v*Math.PI)*u;p.lerp(A,sc*.17);p.z+=-.030*sc;pos.push(p.x,p.y,p.z);const q=.55+.45*u-.3*sc;col.push(.30*q,.012*q,.035*q)}for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=b0+i*(n+1)+j;ix.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();return{g,tip,J_}}
const pairW=(g,mk,amp,sp,base)=>{const w=[-1,1].map(s=>{const q=new THREE.Group(),i=mk(s);i.scale.x=s;q.add(i);q.position.set(s*.028,.055,.012);g.add(q);return q});ACC.fl.push(t=>w.forEach((q,i)=>{const s=i?1:-1,f=Math.sin(t*sp);q.rotation.set(.04*f,s*-(base+amp*f),s*.05*f)}))};
const BKP=[null,
 g=>{const q=wingFeathers((u,b)=>[.93*b*(1-.10*u),.94*b*(1-.07*u),.98*b]),m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75,side:THREE.DoubleSide,emissive:0xb8c8ff,emissiveIntensity:.06});pairW(g,()=>{const o=new THREE.Mesh(q,m);o.castShadow=true;return o},.13,2.0,.42)},
 g=>{const b=batWing(),m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,side:THREE.DoubleSide,emissive:0x5a0410,emissiveIntensity:.35}),k=AM(0x120c10,{roughness:.35});pairW(g,()=>{const o=new THREE.Group(),w=new THREE.Mesh(b.g,m);w.castShadow=true;o.add(w);o.add(new THREE.Mesh(hornG([V(.012,.015,.004),V(.05,.14,.012),b.J_.clone().add(V(0,.004,.002))],.0125,.0085,14),k));for(const t of b.tip.slice(1))o.add(new THREE.Mesh(hornG([b.J_.clone(),b.J_.clone().lerp(t,.5).add(V(.012,.018,.012)),t],.0080,.0014,16),k));o.add(new THREE.Mesh(hornG([b.J_.clone(),V(.105,.270,.0),V(.096,.292,-.012)],.0085,.0006,8),AM(0xd8c9a0)));return o},.20,2.3,.38)},
 g=>{const sh=(pts)=>{const s=new THREE.Shape();s.moveTo(0,0);for(let i=0;i<pts.length;i+=3)s.bezierCurveTo(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],pts[i+2][0],pts[i+2][1]);return new THREE.ShapeGeometry(s,18)},up=sh([[.05,.16],[.17,.30],[.33,.29],[.41,.28],[.34,.08],[.24,.02],[.14,-.02],[.05,-.01],[0,0]]),dn=sh([[.08,.0],[.22,.0],[.27,-.09],[.30,-.20],[.20,-.30],[.13,-.24],[.09,-.19],[.03,-.08],[0,0]]);
  const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,uniforms:{t:{value:0},n:{value:0}},vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t;varying vec2 p;void main(){float r=length(p),a=atan(p.y,p.x);float v=abs(fract(a*3.4+sin(r*9.)*.18)-.5);float vein=1.-smoothstep(.03,.09,v);vec2 q=p.y>0.?p-vec2(.27,.20):p-vec2(.18,-.17);float d=length(q*vec2(1.,p.y>0.?1.15:1.))/(p.y>0.?.135:.105);float ed=smoothstep(.78,1.12,d)*smoothstep(.10,.2,r);vec3 c=mix(vec3(.05,.55,1.6),vec3(.55,.12,1.5),smoothstep(.05,.36,r));c=mix(c,vec3(.15,1.5,1.6),(1.-smoothstep(.0,.5,d))*.8);c*=.62+.22*sin(t*2.4-r*22.);c=mix(c,vec3(.006,.008,.03),max(vein*.75,ed));float s=ed*(1.-smoothstep(.05,.13,abs(fract(a*5.)-.5)))*(1.-smoothstep(.02,.10,abs(d-1.08)));c+=vec3(.7,1.3,1.6)*s;gl_FragColor=vec4(c,.94);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});ACC.fl.push(t=>m.uniforms.t.value=t);pairW(g,()=>{const o=new THREE.Group();const a=new THREE.Mesh(up,m),b=new THREE.Mesh(dn,m);b.position.z=.006;b.rotation.y=-.12;a.castShadow=b.castShadow=true;o.add(b,a);return o},.34,3.1,.42);AT(g,new THREE.CapsuleGeometry(.010,.12,4,8),AM(0x0b0d18),0,.02,.014)},
 g=>{const w=AM(0xdfe2e8,{roughness:.28,metalness:.35}),o=AM(0xff6a1a,{roughness:.35}),d=AM(0x23252c,{roughness:.4,metalness:.6}),fm=new THREE.MeshBasicMaterial({color:0xffb54a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}),fb=new THREE.MeshBasicMaterial({color:0x58b8ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});AT(g,new THREE.BoxGeometry(.10,.17,.040),d,0,.0,.020);for(const s of[-1,1]){const x=s*.058,z=.058;AT(g,new THREE.CapsuleGeometry(.040,.15,8,24),w,x,.0,z);AT(g,new THREE.TorusGeometry(.0405,.005,8,28),o,x,.050,z,Math.PI/2);AT(g,new THREE.TorusGeometry(.0405,.005,8,28),o,x,-.050,z,Math.PI/2);AT(g,new THREE.CylinderGeometry(.020,.034,.045,22,1,true),Object.assign(d.clone(),{side:THREE.DoubleSide}),x,-.130,z);const f=new THREE.Mesh(new THREE.ConeGeometry(.027,.15,16,1,true),fm),b=new THREE.Mesh(new THREE.ConeGeometry(.014,.085,12,1,true),fb);f.rotation.x=b.rotation.x=Math.PI;f.position.set(x,-.215,z);b.position.set(x,-.185,z);g.add(f,b);ACC.fl.push(t=>{const q=.72+.18*Math.sin(t*31+s)+.12*Math.sin(t*47);f.scale.set(1,q,1);f.position.y=-.145-.075*q;b.scale.y=.8+.2*Math.sin(t*39)});const fin=new THREE.Shape();fin.moveTo(0,.03);fin.lineTo(.045,-.075);fin.lineTo(.012,-.07);fin.lineTo(0,-.05);const F_=AT(g,new THREE.ExtrudeGeometry(fin,{depth:.006,bevelEnabled:false}),o,x+s*.037,-.03,z);F_.scale.x=s}AT(g,new THREE.SphereGeometry(.010,12,10),AM(0x35e0ff,{emissive:0x18c8ff,emissiveIntensity:1.6}),0,.045,.044)},
 g=>{const nx=12,ny=16,W=.42,H=.80,q=new THREE.PlaneGeometry(W,H,nx,ny),p=q.attributes.position,m=new THREE.MeshStandardMaterial({color:0xb3101c,roughness:.62,side:THREE.DoubleSide});const o=AT(g,q,m);const gd=AM(0xe0a030,{roughness:.25,metalness:.9});for(const s of[-1,1])AT(g,new THREE.CylinderGeometry(.018,.018,.010,20),gd,s*.105,.165,-.075,Math.PI/2);ACC.cape={o,p,nx,ny,H,dn:V(0,-1,0)};ACC.fl.push(t=>{const c=ACC.cape,D=c.dn;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx*2-1,v=j/ny,k=j*(nx+1)+i,w=.115+.135*Math.pow(v,.8),l=H*v,wv=v*(.022*Math.sin(t*3.0-v*5+u*2.4)+.013*Math.sin(t*4.7+u*5));const top=V(u*w,.170-.020*u*u,.030-.085*u*u*(1-v)*(1-v));top.addScaledVector(D,l);top.z=Math.max(top.z,.040-.075*u*u*(1-v)*(1-v)+.055*Math.sin(Math.min(1,v*1.5)*1.57)+.05*v)+wv+.012*Math.cos(u*9.4)*v;p.setXYZ(k,top.x,top.y,top.z)}p.needsUpdate=true;q.computeVertexNormals()})},
 g=>{const n=34,m=30,pos=[],col=[],ix=[],cs=[[0,0],[0,.34],[0,-.34],[0,.68],[0,-.68]];for(const a of[.52,1.57,2.62,3.67,4.71,5.76])cs.push([Math.sin(a)*.44,Math.cos(a)*.44]);for(let i=0;i<12;i++){const a=i/12*6.2832+.26;cs.push([Math.sin(a)*.84,Math.cos(a)*.84])}for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const r=i/n,a=j/m*6.2832,x=Math.sin(a)*r,y=Math.cos(a)*r;let d1=9,d2=9;for(const c of cs){const d=Math.hypot(c[0]-x,c[1]-y);if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}const e=Math.min(1,(d2-d1)/.10),h=Math.sqrt(Math.max(0,1-r*r));pos.push(x*.150,y*.200,.015+h*.085+.008*e*(r<.95?1:0));const b=.35+.65*e;r>.94?col.push(.52,.36,.11):col.push(.10*b+.05*(1-d1*2),.30*b,.055*b)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=i*(m+1)+j;ix.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));q.setAttribute('color',new THREE.Float32BufferAttribute(col,3));q.setIndex(ix);q.computeVertexNormals();AT(g,q,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,side:THREE.DoubleSide}),0,-.045,0);const rm=AT(g,new THREE.TorusGeometry(.150,.012,10,40),AM(0x9a7432,{roughness:.6}),0,-.045,.014);rm.scale.y=1.333},
 g=>{const a=AM(0xff6a1a,{roughness:.75}),b=AM(0x1d2029,{roughness:.8}),w=AM(0xf2f2f2,{roughness:.6}),bx=(x,y,z,m,px,py,pz)=>{const s=new THREE.Shape(),r=.016,X=x/2,Y=y/2;s.moveTo(-X+r,-Y);s.lineTo(X-r,-Y);s.quadraticCurveTo(X,-Y,X,-Y+r);s.lineTo(X,Y-r);s.quadraticCurveTo(X,Y,X-r,Y);s.lineTo(-X+r,Y);s.quadraticCurveTo(-X,Y,-X,Y-r);s.lineTo(-X,-Y+r);s.quadraticCurveTo(-X,-Y,-X+r,-Y);return AT(g,new THREE.ExtrudeGeometry(s,{depth:z,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:3}),m,px,py,pz)};bx(.36,.50,.048,b,0,-.08,.014);bx(.36,.50,.040,a,0,-.08,.078);bx(.37,.030,.112,b,0,.02,.012);bx(.37,.030,.112,b,0,-.20,.012);bx(.13,.060,.004,w,0,-.09,.126);AT(g,new THREE.TorusGeometry(.028,.006,8,20,Math.PI),b,0,.178,.07)},
 g=>{const m=new THREE.MeshStandardMaterial({color:0x22a06a,roughness:.85}),m2=AM(0xf2c230,{roughness:.85});for(let i=0;i<9;i++){const r=.105-.004*Math.abs(i-4)+.003*(i%2),o=AT(g,new THREE.TorusGeometry(r,.0078,8,44),i%3===1?m2:m,(i%3-1)*.004,-.045+.004*(i%2),.018+i*.0088,.03*(i%3-1),.02*(i%2));o.scale.y=1.42}for(let i=0;i<5;i++)AT(g,new THREE.TorusGeometry(.046,.0082,8,24),m,0,.080+i*.0145-.03,.052,Math.PI/2+.06*(i%2)).scale.set(.62,1.05,1)},
 g=>{const cs=[0xffb52e,0x35d6ff,0xc24dff],cg=new THREE.IcosahedronGeometry(.026,1);for(let i=0;i<3;i++){const c=cs[i],o=new THREE.Group();o.add(new THREE.Mesh(cg,new THREE.MeshPhysicalMaterial({color:c,roughness:.1,clearcoat:1,emissive:c,emissiveIntensity:1.5,flatShading:true})));const h=new THREE.Mesh(new THREE.SphereGeometry(.043,20,14),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.20,blending:THREE.AdditiveBlending,depthWrite:false}));o.add(h);const r=new THREE.Mesh(new THREE.TorusGeometry(.045,.0016,6,36),new THREE.MeshBasicMaterial({color:c}));o.add(r);g.add(o);ACC.fl.push(t=>{const a=t*1.25+i*2.0944;o.position.set(Math.sin(a)*.36,.10+.05*Math.sin(t*1.8+i*2),-.05+Math.cos(a)*.36);r.rotation.set(t*1.7+i,t*1.1,0);h.scale.setScalar(1+.14*Math.sin(t*4+i))})}}
];
function accGet(k,i){const S=k==='h'?ACC.h:ACC.b,T=k==='h'?HDP:BKP;if(!T[i])return null;if(!S[i]){const g=new THREE.Group(),f0=ACC.fl;ACC.fl=[];T[i](g);S[i]={g,fl:ACC.fl,cape:i===5&&k==='b'?ACC.cape:null};ACC.fl=f0;g.traverse(o=>{o.frustumCulled=false})}return S[i]}
function accSync(show=true){if(!BODY)return;if(!ACC.H){ACC.H=new THREE.Group();head.add(ACC.H);ACC.B=new THREE.Group();scene.add(ACC.B)}
 const h=accGet('h',CH.hd|0),b=accGet('b',CH.bk|0),c=BODY.st.cr;ACC.ch=h;ACC.cb=b;ACC.H.clear();ACC.B.clear();if(h){ACC.H.add(h.g);ACC.H.position.set(0,0,(c.z0+c.z1)/2);ACC.H.scale.set(c.x/.0819,c.y/.2005,(c.z1-c.z0)/.216)}if(b){ACC.B.add(b.g);ACC.B.scale.setScalar(B.k*[1,1.08,1.12,1.32,1.28,1,1.2,1,1.3,1.15][CH.bk|0])}ACC.H.visible=!!h&&show;ACC.B.visible=!!b&&show;if(BODY.oHair)accHide()}
function accHide(){}
const _cq=new THREE.Quaternion();
function accTick(){dinoTick();if(!ACC.H||!(ACC.ch||ACC.cb))return;const t=performance.now()/1000%900;if(ACC.cb){const f=V(0,0,1).applyQuaternion(torso.quaternion),u=V(0,1,0).applyQuaternion(torso.quaternion);ACC.B.position.copy(torso.position).addScaledVector(u,.10*B.k).addScaledVector(f,.108*B.k*Math.min(1.12,B.th));ACC.B.quaternion.copy(torso.quaternion);if(ACC.cb.cape){const d=V(0,-1,0).applyQuaternion(_cq.copy(torso.quaternion).invert());d.z=Math.max(d.z,.04);d.normalize();const D=ACC.cb.cape.dn;ACC.cape=ACC.cb.cape;D.lerp(d,ACC.t?1-Math.exp(-Math.min(.1,t-ACC.t)*6):1).normalize()}ACC.cb.fl.forEach(f=>f(t))}if(ACC.ch)ACC.ch.fl.forEach(f=>f(t));ACC.t=t}
// hair dye and contact lenses
const DYE=[null,0xff9ec4,0x63b9ff,0x7fe6c0,0xd4dae4,0xb48cff,0xe01222,0xf5c13a,0xffffff],dyeOf=()=>{const d=DYE[CH.hx|0];return d==null?CH.hairc:d};
function dyeTick(){if((CH.hx|0)!==8||!BODY)return;const h=performance.now()/9000%1;BODY.mH.color.setHSL(h,.85,.58);BODY.hairU.value.setHSL(h,.8,.45)}
const LNS2=[null,[[.10,.34,.95],[.03,.10,.42]],[[.12,.62,.22],[.02,.20,.08]],[[.50,.56,.62],[.16,.19,.24]],[[.56,.20,.95],[.18,.04,.40]],[[1.0,.62,.08],[.42,.18,.01]],[[.95,.06,.06],[.32,.0,.01]],null,[[.95,.80,.10],[.35,.42,.02]],[[.35,.75,1.3],[.55,.08,.75]]];
// ---------- bought celebrations ----------
function VH_(k){const w=WB.vic;return w&&w.vc&&w.hit&&!XPO?w[k]||0:0}
const VCD=[0,3600,5000,5200,3900,4300,5200],SS_=(x,a,b)=>THREE.MathUtils.smoothstep(x,a,b);
function vcBody(w,u){const k=B.k,x=u-.95,v=w.vc,b=SS_(u,.6,.95);w.tir=0;w.sp=0;w.pt=0;w.sx=0;w.hd=w.hy=w.hw=0;let dip=0,hop=0;
 if(v===1){const j=S2(x,.34,1.04);dip=.24*SS_(x,0,.26)*(1-SS_(x,.27,.38))+.17*SS_(x,1.0,1.10)*(1-SS_(x,1.14,1.5));hop=.78*Math.sin(Math.PI*j);w.pt=6.2832*(j<=0?0:j>=1?1:j*j*(3-2*j)*.35+j*.65);if(j>=1)w.pt=0;w.fl=j>0&&j<1?Math.sin(Math.PI*j):0;w.hw=SS_(x,.1,.3)*(1-SS_(x,1.25,1.6));w.hd=.34*SS_(x,.22,.40)*(1-SS_(x,.46,.60))-.55*SS_(x,.50,.66)*(1-SS_(x,.84,1.0))-.22*SS_(x,1.0,1.1)*(1-SS_(x,1.2,1.55))}
 else if(v===2){const p=x*5.2;dip=(.045+.030*Math.cos(p*2))*b;w.sx=.085*Math.sin(p)*b;w.sp=.22*Math.sin(p)*b;w.rl=.10*Math.sin(p)*b;w.hy=.24*Math.sin(p+.7)*b;w.hd=(.03+.10*Math.cos(p*2+.5))*b;w.hw=.45*b}
 else if(v===3){const q=Math.floor(x*2.1),e=SS_(x*2.1-q,0,.22),A=[0,.28,-.28,0,.4,-.4],a=n=>A[((n%6)+6)%6];dip=.035*b*(q%2?e:1-e);w.sp=(a(q-1)*(1-e)+a(q)*e)*b;{const h=n=>[.55,-.55,0,-.75,.75,0][((n%6)+6)%6],e2=SS_(x*2.1-q,.18,.34);w.hy=(h(q-1)*(1-e2)+h(q)*e2)*b;w.hd=-.10*(q%2?e2:1-e2)*b;w.hw=.85*b}}
 else if(v===4){w.pt=-(1.02*SS_(x,.05,.55)*(1-SS_(x,1.45,1.95)));dip=.03*Math.abs(w.pt);w.hw=SS_(x,0,.35)*(1-SS_(x,1.5,1.95));w.hd=-.34*w.hw}
 else if(v===5){const j=S2(x,.24,.90),dn=SS_(x,.84,.93)*(1-SS_(x,2.75,3.35)),im=x>.90?Math.exp(-(x-.90)*6.5)*Math.sin((x-.90)*21):0;dip=.22*SS_(x,0,.2)*(1-SS_(x,.2,.3))+(.47+.045*im)*dn;hop=.72*Math.sin(Math.PI*j);w.pt=-(.56+.05*im)*dn+.16*Math.sin(Math.PI*Math.min(1,j*1.25))*(1-dn);w.hw=SS_(x,.35,.80)*(1-SS_(x,2.05,2.55));w.hd=-.92*SS_(x,.62,.92)*(1-SS_(x,1.95,2.55))+.10*Math.sin(Math.PI*S2(x,.2,.7));if(!w.th&&x>.90&&x<1.2){w.th=1;SFX.land(1.3);shake(.09);vib([50,20,40])}}
 else if(v===6){const e=SS_(x,.1,1.2)*(1-SS_(x,3.5,4.1));hop=(.44+.035*Math.sin(x*2.6))*e;w.sp=6.2832*SS_(x,.9,3.4);w.fl=e;w.hw=.9*e;w.hd=(-.30+.42*SS_(x,1.6,2.8))*e}
 w.dip=(w.dip||0)*(1-b)+dip*k;w.hop=hop*k}
// lean about the hips, on top of wherever the body faces
function vcTurn(w,on){if(on)F=ccF();if(w.pv&&w.sp){const q=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),w.sp);F.n.applyQuaternion(q);F.u.applyQuaternion(q)}const r=V().crossVectors(F.u,F.n).normalize();if(w.rl&&w.vc===2)F.u.applyAxisAngle(F.n,w.rl),F.u.normalize();if(w.pt){F.u.applyAxisAngle(r,w.pt);F.n.applyAxisAngle(r,w.pt)}}
function vcLimb(i,l,R,w,u){const k=B.k,x=u-.95,v=w.vc,sd=l.side,fr=F.n.clone().negate(),at=(a,b,c)=>R.rt[i].clone().addScaledVector(R.r,sd*a*k).addScaledVector(R.tu,b*k).addScaledVector(fr,c*k),rest=()=>at(.115,-.53,.07),up=()=>at(.20,.42,.05);
 if(l.hand){
  if(v===1){const a=SS_(x,.0,.22),b=SS_(x,.26,.40),t=SS_(x,.42,.56)*(1-SS_(x,.86,.98)),c=SS_(x,1.02,1.34);return rest().lerp(at(.14,-.36,-.32),a).lerp(up(),b).lerp(at(.02,-.36,.30),t).lerp(c>0?up():at(.24,-.30,.24),c)}
  if(v===2){const p=x*5.2,q=Math.sin(p+(sd>0?0:.9));return at(.40+.05*q,.02+.26*Math.sin(p+(sd>0?0:Math.PI)),.22+.06*q)}
  if(v===3){const q=Math.floor(x*2.1),e=SS_(x*2.1-q,0,.22),T=[[[.24,-.24,.34],[.24,.28,.20]],[[.24,.28,.20],[.24,-.24,.34]],[[.40,.02,.30],[.40,.02,.30]],[[.24,.28,.20],[.24,.28,.20]],[[.06,-.02,.44],[.40,-.30,.14]],[[.40,-.30,.14],[.06,-.02,.44]]],g=n=>{const m=((n%6)+6)%6;return at(...T[m][sd>0?1:0])};return g(q-1).lerp(g(q),e)}
  if(v===4){const a=SS_(x,.0,.5)*(1-SS_(x,1.5,2.0)),wv=SS_(x,2.05,2.4);if(sd>0){const h=at(-.13,-.18,.22),W=at(.24+.07*Math.sin(x*11),.36,.12);return rest().lerp(h,a).lerp(W,wv)}return rest().lerp(at(.30,-.30,-.22),a)}
  if(v===5){const c=SS_(x,.0,.2),j=SS_(x,.24,.42),d=SS_(x,.80,.93),e=SS_(x,2.80,3.35),kn=sd>0?V(P.x,MAT_TOP+.10,P.z).addScaledVector(fr,.40*k).addScaledVector(R.r,.10*k):at(.30,.06,-.40),hip=R.rt[i+2].clone().addScaledVector(R.r,sd*.055*k).addScaledVector(R.tu,.13*k).addScaledVector(fr,.05*k);return rest().lerp(at(.16,-.32,-.30),c).lerp(at(.26,.36,.10),j).lerp(kn,d).lerp(hip,e)}
  if(v===6){const e=w.fl||0,o=at(.27,-.40+.015*Math.sin(x*2.6),.24);return rest().lerp(o,SS_(e,.1,.9))}
  return rest()}
 const st=V(P.x-(w.sx||0)*.55,MAT_TOP+.085,P.z).addScaledVector(R.r,sd*.125*k).addScaledVector(V(-Math.sin(0),0,0),0).addScaledVector(V(fr.x,0,fr.z).normalize(),(i===2?.03:-.02)*k);
 if(v===1){const f=w.fl||0;if(f>0){const t=R.rt[i].clone().addScaledVector(R.tu,-(.80-.42*Math.min(1,f*1.25))*k).addScaledVector(R.r,sd*.05*k).addScaledVector(fr,.20*Math.min(1,f*1.3)*k);return t}return st}
 if(v===2){const p=x*5.2,q=Math.max(0,sd>0?-Math.sin(p):Math.sin(p));st.y+=.075*q*k;st.addScaledVector(R.r,sd*.05*q*k);return st}
 if(v===3){const q=Math.floor(x*2.1),e=x*2.1-q;if((q%2?1:-1)===sd)st.y+=.055*k*Math.sin(Math.PI*S2(e,0,.35));return st}
 if(v===5){const j=S2(x,.24,.90),d=SS_(x,.78,.92)*(1-SS_(x,2.75,3.25));const s2=st.clone().addScaledVector(V(fr.x,0,fr.z).normalize(),(sd<0?.20:-.30)*d*k).addScaledVector(R.r,sd*.05*d*k);if(j>0&&j<1){s2.y+=(w.hop||0)*.92+.10*Math.sin(Math.PI*j)*k}return s2}
 if(v===6){const e=SS_(w.fl||0,.15,.95),c=R.rt[i].clone().addScaledVector(R.r,-sd*.17*k).addScaledVector(R.tu,-(.10+(sd>0?.03:0))*k).addScaledVector(fr,(.22+(sd>0?.07:0))*k);st.y+=(w.hop||0)*.9;return st.lerp(c,e)}
 return st}
function vicPose(i,l,R){const w=WB.vic,u=w.hit?w.t-w.hit:0;if(!w.vc||!w.hit)return vicPose0(i,l,R);if(w.pv)return vcLimb(i,l,R,w,u);const e=SS_(u,.62,.95);if(e<=0)return vicPose0(i,l,R);const q=vcLimb(i,l,R,w,u);return e>=1?q:vicPose0(i,l,R).lerp(q,e)}
// ---------- gold and the shop ----------
var GSH=null;function SH(){if(!GSH)GSH=Object.assign({g:0,own:{},it:{},on:{},i:0,e:0},LS.get('crux.shop.v1')||{});return GSH}
function shSave(){LS.set('crux.shop.v1',SH())}
// [slot, value, name, price, tab, note]
const SHL=[['cos',19,'태권도복',900,0],['cos',26,'꿀벌',1000,0],['cos',27,'산타',1200,0],['cos',25,'아기 공룡',1300,0],['cos',18,'턱시도',1500,0],['cos',21,'해골',1600,0],['cos',20,'닌자',1700,0],['cos',31,'픽셀 히어로',1900,0],['cos',22,'우주비행사',2400,0],['cos',23,'황금 십자 기사',2800,0],['cos',28,'파라오',3000,0],['cos',24,'메카 파일럿',3400,0],['cos',30,'심해의 빛',3800,0],['cos',29,'불사조',4600,0],['cos',32,'홀로그램',5200,0],['cos',33,'블랙홀',8000,0],
['hd',1,'고양이 귀',400,1],['hd',2,'토끼 귀',450,1],['hd',10,'꽃 화관',500,1],['hd',8,'닌자 두건',600,1],['hd',3,'헤드폰',700,1],['hd',7,'사슴뿔',700,1],['hd',4,'악마 뿔',900,1],['hd',11,'유니콘 뿔',1100,1],['hd',5,'천사 고리',1400,1],['hd',9,'우주 헬멧',2000,1],['hd',6,'왕관',3000,1],
['bk',8,'로프 배낭',600,2],['bk',7,'크래시패드',800,2],['bk',6,'거북이 등껍질',1200,2],['bk',5,'영웅 망토',1800,2],['bk',4,'제트팩',2600,2],['bk',3,'빛나는 나비 날개',3000,2],['bk',2,'악마 날개',3200,2],['bk',1,'천사 날개',3600,2],['bk',9,'수호 구슬',4200,2],
['hx',1,'파스텔 핑크 염색',250,3],['hx',2,'스카이 블루 염색',250,3],['hx',3,'민트 염색',250,3],['hx',4,'실버 염색',300,3],['hx',5,'라벤더 염색',300,3],['hx',6,'파이어 레드 염색',300,3],['hx',7,'골드 염색',600,3],['hx',8,'무지개 염색',1500,3],['hs',13,'모히칸',500,3],['hs',14,'아프로',600,3],['hs',15,'뾰족 머리',700,3],
['ei',1,'블루 렌즈',200,3],['ei',2,'그린 렌즈',200,3],['ei',3,'그레이 렌즈',200,3],['ei',4,'바이올렛 렌즈',300,3],['ei',5,'골드 렌즈',400,3],['ei',6,'루비 렌즈',400,3],['ei',7,'오드아이',700,3],['ei',8,'고양이 눈동자',800,3],['ei',9,'은하수 눈동자',1200,3],['ey',6,'나른한 눈',300,3],['ey',7,'여우 눈',300,3],['ey',8,'초롱초롱한 눈',400,3],
['vc',4,'정중한 인사',500,4],['vc',2,'웨이브 댄스',900,4],['vc',3,'로봇 댄스',1200,4],['vc',5,'히어로 착지',1600,4],['vc',1,'백플립',2000,4],['vc',6,'공중부양',3000,4],['fx',6,'하트 이펙트',500,4],['fx',8,'눈꽃 이펙트',600,4],['fx',9,'네온 픽셀 이펙트',900,4],['fx',7,'불꽃놀이',1500,4],
['it','gel','파워 젤',80,5,'악력이 20% 천천히 닳아요'],['it','drk','이온 음료',80,5,'쉴 때 악력이 40% 빨리 돌아와요'],['it','tap','탄력 테이프',80,5,'점프 거리가 6% 늘어요'],['it','nte','코치의 노트',150,5,'완등 경험치가 2배예요'],['gr','wr','손목 보호대',1200,6,'악력이 5% 천천히 닳아요'],['gr','sl','압박 슬리브',1600,6,'악력 회복이 10% 빨라져요'],['gr','bt','코어 벨트',1600,6,'몸 흔들림이 8% 줄어요'],['gr','kn','무릎 보호대',1800,6,'점프 거리가 3% 늘어요'],['gr','rg','그립 링',2600,6,'악력이 7% 천천히 닳아요']].map(a=>({s:a[0],v:a[1],n:a[2],p:a[3],t:a[4],d:a[5],id:a[0]+a[1]}));
const SHM={};SHL.forEach(a=>SHM[a.id]=a);const shOf=(k,v)=>SHM[k+v],shOwn=(k,v)=>!!SH().own[k+v];
const gfmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,',');
// three items a day at 30% off
function shDeal(){const k=todayKey();if(shDeal.k!==k){shDeal.k=k;const L_=SHL.filter(a=>a.s!=='it'&&a.p>=400);shDeal.s=[];for(let i=0;shDeal.s.length<3;i++){const q=L_[hashNum(k+'deal'+i)%L_.length].id;if(!shDeal.s.includes(q))shDeal.s.push(q)}}return shDeal.s}
const shPr=a=>shDeal().includes(a.id)?Math.round(a.p*.07)*10:a.p;
// earning: stars pay once each, repeats pay a little, the daily problem pays best
const gStar=(n,g)=>n?Math.round([0,20,40,70][n]*(1+.1*g)/5)*5:0;
function goldAdd(n){if(!(n>0))return;SH().g+=n;shSave();goldUI()}
function goldUI(){const t=gfmt(SH().g);for(const i of['tGo','shG']){const e=$(i);if(e)e.textContent=t}}
function goldInit(){const s=SH();if(s.i)return;let n=0;for(const p of ALLP)if(CP[p.id])n+=gStar(starSum(CP[p.id].s),p.g);s.g+=n+200;s.i=1;s.nt=n;shSave()}
function goldSend(old,ns,st,g){const a=starSum(old),b=starSum(ns);return b>a?gStar(b,g)-gStar(a,g):[0,5,8,12][starSum(st)]}
const goldDay=()=>150+Math.min(7,DL.streak)*20;
// power items: a used item stays on until the next campaign or daily send; gear works for good
const boost=k=>!FREE()&&!!SH().on[k],gear=k=>!!SH().own['gr'+k]&&!(SH().off||{})[k],gearOn=k=>gear(k)||SHP.gp===k;
function boostIt(o){if(boost('gel'))o.gm*=.80;if(boost('drk'))o.rec*=1.40;if(boost('tap'))o.pw*=1.06;o.pw=Math.min(1.38,o.pw);return o}
function boostStats(o){if(gear('wr'))o.gm*=.95;if(gear('rg'))o.gm*=.93;if(gear('sl'))o.rec*=1.10;if(gear('bt'))o.bn*=.92;if(gear('kn'))o.pw*=1.03;if(boost('gel'))o.gm*=.80;if(boost('drk'))o.rec*=1.40;if(boost('tap'))o.pw*=1.06;o.pw=Math.min(1.38,o.pw);return o}
function boostEnd(){const s=SH();if(Object.keys(s.on).length){s.on={};shSave();applyStats()}}
// ---------- power items are used on the wall: campaign, daily problem and lead ----------
const ITL=()=>SHL.filter(a=>a.s==='it'),itCan=()=>!FREE()&&(isCamp()||isLead())&&['play','swing'].includes(state)&&!tut.on&&!EN.on;
const itN=()=>ITL().reduce((n,a)=>n+(SH().it[a.v]||0),0);
function itBtn(){const e=$('itB');if(!e)return;if(FREE()||!(isCamp()||isLead())){e.style.display='none';return}const on=(itN()>0||ITL().some(a=>SH().on[a.v]));e.style.display=on?'grid':'none';e.innerHTML=`<i class="gi">⚡</i>${itN()?`<em data-nt>${itN()}</em>`:''}`;e.classList.toggle('on',ITL().some(a=>SH().on[a.v]))}
let itPz=false;
function itOpen(){if(!itCan())return;itPz=!paused;paused=true;itDraw();$('itP').style.display='flex'}
function itClose(){$('itP').style.display='none';if(itPz)paused=false;itPz=false;itBtn()}
function itDraw(){const s=SH();$('itL').innerHTML=ITL().filter(a=>a.v!=='nte'||isCamp()).map(a=>{const n=s.it[a.v]||0,on=s.on[a.v];return`<button data-u="${a.v}" class="${on?'own':n?'on':''}"${on||!n?' disabled':''}><i class="gi">${SHIC[a.v]}</i><b>${a.n}</b><small>${a.v==='gel'?'손 힘 +35, 악력이 20% 천천히 닳아요':a.d}</small><em>${on?'사용 중':`<span data-nt>×${n}</span>`}</em></button>`}).join('');
 $('itL').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>itUse(b.dataset.u))}
function itUse(v){const s=SH();if(!(s.it[v]>0)||s.on[v])return;s.it[v]--;s.on[v]=1;shSave();applyStats();if(v==='gel')L.forEach(l=>{if(l.hand)l.st=Math.min(100,l.st+35)});SFX.send();vib([20,30,20]);toast('⚡ '+tr(SHM['it'+v].n));itClose()}
$('itB').onclick=itOpen;$('itX').onclick=itClose;$('itP').onclick=e=>{if(e.target===$('itP'))itClose()};

function boostSay(){const l=SHL.filter(a=>a.s==='it'&&SH().on[a.v]);if(l.length&&!FREE())setTimeout(()=>toast('⚡ '+l.map(a=>tr(a.n)).join(' · '),2400),900)}
// ---- screen
const SHTB=[['의상','\ue00e'],['머리 장식','\ue025'],['등 장식','\ue026'],['헤어·눈','\ue010'],['세레모니','\ue027'],['힘','⚡'],['장비','\ue003']],SHIC={gel:'\ue028',drk:'\ue029',tap:'\ue02a',nte:'📘',wr:'\ue003',sl:'\ue02b',bt:'\ue02c',kn:'\ue005',rg:'\ue02d'};
var SHP={t:0,sel:null,sv:null,pv:null};const shVis=()=>$('shp').style.display==='flex',ccVis=()=>$('cc').style.display==='flex'||shVis();
function wearSet(k,v){CH[k]=v;if(k==='hd'&&v)CH.hat=0;if(k==='hat'&&v)CH.hd=0}
const shWorn=a=>a.s==='gr'?gear(a.v):a.s!=='it'&&(SHP.sv||CH)[a.s]===a.v;
function shBack(){SHP.gp=null;if(SHP.sv){CH={...SHP.sv}}}
function shLook(){const k=CCR.g;ccChange();CCR.g=k}
function shTry(a){SHP.sel=a.id;shPrevEnd();shBack();if(a.s!=='it'&&a.s!=='gr'){wearSet(a.s,a.v);if(a.s==='hx'||a.s==='hs')CH.hat=0;shLook();if(a.s==='vc')shPrev(a.v);if(a.s==='fx')fxBurst($('shF'),a.v)}else if(a.s==='gr'){SHP.gp=a.v;shLook()}shDraw()}
function shPrev(v){WB.vic={md:3,vc:v,t:1,hit:.001,off:1,a:1,x:P.x,z0:P.z,z1:P.z,y0:P.y,vy:0,v1:0,pv:1};SHP.pv={t:.55}}
function shPrevEnd(){$('shF').innerHTML='';if(SHP.pv){SHP.pv=null;WB.vic=null;P.set(-2.3,standY(),1.75);F=ccF()}}
function shTick(dt){const q=SHP.pv;if(!q)return;q.t+=dt;if(q.t>5.2){shPrevEnd();return}const w=WB.vic;w.t=q.t+.001;w.hop=w.dip=w.sp=w.tir=w.pt=w.sx=0;vcBody(w,q.t);P.set(-2.3+w.sx,standY()-w.dip+w.hop,1.75);vcTurn(w,1)}
function shBtn(a){const s=SH(),o=s.own[a.id];if(a.s==='it'){const n=s.it[a.v]||0,on=s.on[a.v];return`<button data-b="buy" class="on">🪙 <span data-nt>${gfmt(shPr(a))}</span></button>`}
 if(a.s==='gr')return o?`<button data-b="gear" class="${gear(a.v)?'':'on'}">${gear(a.v)?'해제':'장착'}</button>`:`<button data-b="buy" class="on">🪙 <span data-nt>${gfmt(shPr(a))}</span></button>`;
 return o?`<button data-b="wear" class="${shWorn(a)?'':'on'}">${shWorn(a)?'벗기':'착용'}</button>`:`<button data-b="buy" class="on">🪙 <span data-nt>${gfmt(shPr(a))}</span></button>`}
function shDraw(){const s=SH(),L_=SHL.filter(a=>a.t===SHP.t);$('shT').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===SHP.t));goldUI();
 $('shL').innerHTML=L_.map(a=>{const o=s.own[a.id],dl=!o&&shDeal().includes(a.id),n=a.s==='it'?(s.it[a.v]||0):0;return`<button data-i="${a.id}" class="si${SHP.sel===a.id?' on':''}${o?' own':''}${shWorn(a)?' wr':''}">${a.t>=5?`<i class="gi">${SHIC[a.v]}</i>`:`<i class="th" style="background-position:${thPos(a.id)}"></i>`}<b>${a.n}</b><small data-nt>${a.s==='it'?`🪙${gfmt(shPr(a))}${n?` · ×${n}`:''}`:o?(a.s==='gr'?tr(gear(a.v)?'장착 중':'보관 중'):'✓'):`🪙${gfmt(shPr(a))}`}</small>${dl?'<em data-nt>-30%</em>':''}</button>`}).join('');
 $('shL').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{SFX.foot();const t=$('shL').scrollTop;shTry(SHM[b.dataset.i]);$('shL').scrollTop=t});
 const a=SHP.sel&&SHM[SHP.sel];$('shB').innerHTML=a?`<div><b>${a.n}</b><small>${a.d?a.d+(a.s==='it'?'<br>캠페인과 리드 등반 중 ⚡ 버튼으로 써요':'<br>장착해 두면 계속 적용돼요'):s.own[a.id]?'보유 중':a.s==='vc'?'별 2개 이상 완등하면 나와요':a.s==='fx'?'완등 화면에 나와요':'눌러서 미리 입어보는 중'}</small></div>${shBtn(a)}`:'<div><b>마음에 드는 걸 눌러보세요</b><small>사기 전에 입어볼 수 있어요</small></div>';
 $('shB').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>shDo(a,b.dataset.b,b))}
function shDo(a,w,b){const s=SH();
 if(w==='buy'){const p=shPr(a);if(s.g<p){SFX.warn();$('shB').classList.remove('no');void $('shB').offsetWidth;$('shB').classList.add('no');return toast('골드가 부족해요 · 🪙'+gfmt(p-s.g))}
  if(SHP.cf!==a.id){SHP.cf=a.id;b.innerHTML='한 번 더 눌러 구매';b.classList.add('on');clearTimeout(SHP.ct);SHP.ct=setTimeout(()=>{SHP.cf=null;if(shVis())shDraw()},4000);return}
  clearTimeout(SHP.ct);SHP.cf=null;s.g-=p;if(a.s==='it')s.it[a.v]=(s.it[a.v]||0)+1;else s.own[a.id]=1;shSave();SFX.send();vib(30);if(a.s==='gr'){SHP.gp=null;applyStats();shLook()}else if(a.s!=='it')shKeep(a,a.v);achCheck();shDraw();return}
 if(w==='use'){if(!(s.it[a.v]>0)||s.on[a.v])return;s.it[a.v]--;s.on[a.v]=1;shSave();applyStats();SFX.grab('jug');toast('⚡ '+tr(a.n));shDraw();return}
 if(w==='gear'){s.off=s.off||{};if(gear(a.v))s.off[a.v]=1;else delete s.off[a.v];SHP.gp=null;shSave();applyStats();shLook();SFX.grab('jug');shDraw();return}
 if(w==='wear'){shPrevEnd();shKeep(a,shWorn(a)?0:a.v);SFX.grab('jug');shDraw()}}
function shKeep(a,v){CH={...SHP.sv};wearSet(a.s,v);SHP.sv={...CH};shLook()}
const SHV=[[0,.42,.05,3.35,3],[0,.42,.10,1.02,2],[Math.PI-.45,.42,.08,3.35,3],[0,.36,.13,1.02,2],[0,.42,.05,3.6,3],[0,.42,.05,3.35,3],[0,.42,.05,3.0,3]];
function shTab(i){SHP.t=i;$('shp').dataset.t=i;SHP.sel=null;shPrevEnd();shBack();shLook();const v=SHV[i];ccTab=v[4];camS.dist=v[3];camS.th=v[1];camS.ph=v[2];CCR.g=v[0];$('shL').scrollTop=0;shDraw()}
function openShop(){if(SHP.pv)shPrevEnd();CCR.r=CCR.g=0;CCR.b=-1;$('title').style.display='none';closeCamp();closeTA();SHP.sv={...CH};$('shp').style.display='flex';$('shp').appendChild($('ccV'));PRV=false;ccChange();camS.tgt.copy(P);shTab(0);guide('shop')}
function shClose(){if(!shVis())return;shPrevEnd();shBack();SHP.sv=null;chSave();applyChar();$('shp').style.display='none';$('cc').appendChild($('ccV'))}
$('shX').onclick=()=>{shClose();openTitle()};$('shN').onclick=()=>{shPrevEnd();SHP.sel=null;CH={...SHP.sv,cos:0,hd:0,bk:0,hat:0,gl:0};SHP.sv={...CH};shLook();SFX.foot();toast('모두 벗었어요');shDraw()};$('tShop').onclick=openShop;$('tGold').onclick=openShop;$('shT').innerHTML=SHTB.map((t,i)=>`<button data-k="${i}"><i class="gi">${t[1]}</i><span>${t[0]}</span></button>`).join('');$('shT').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{SFX.foot();shTab(i)});
const THN=8,thPos=id=>{const i=SHL.filter(a=>a.t<5).findIndex(a=>a.id===id),r=Math.ceil(SHL.filter(a=>a.t<5).length/THN);return`${(i%THN)/(THN-1)*100}% ${Math.floor(i/THN)/(r-1)*100}%`};
// ---------- attendance, weekly missions, achievements ----------
const NEWH=['horn','rail','ball','undercling','tufa','mono'],HTY=['jug','edge','crimp','sloper','pinch','pocket','sidepull',...NEWH];
var ACH_LIST=[['first_send','루키','문제 완등하기',50,'sends',1],['sends10','단골 클라이머','문제 완등하기',100,'sends',10],['sends50','암장 지킴이','문제 완등하기',200,'sends',50],['sends200','강철 손끝','문제 완등하기',500,'sends',200],
['stars30','별 수집가','캠페인 별 모으기',150,'stars',30],['stars60','캠페인 정복자','캠페인 별 모으기',200,'stars',60],['stars120','월드컵 세터','캠페인 별 모으기',300,'stars',120],['stars200','레전드','캠페인 별 모으기',400,'stars',200],['stars300','그랜드 슬램','캠페인 별 모으기',600,'stars',300],['stars500','별의 주인','캠페인 별 모으기',1000,'stars',500],['s3st','완벽주의자','한 스테이지의 별 모두 모으기',300,'s3st',1],
['flawless','무결점','떨어지지 않고 완등하기',80,'clean',1],['clean30','흔들림 없는 손','떨어지지 않고 완등하기',300,'clean',30],['v8','고수의 손','V8 이상 완등하기',500,'v8',1],
['dyno_first','다이노 입문','다이노 성공하기',60,'dyno',1],['dyno3','도약의 달인','다이노 3연속 성공',120,'',1],['dyno50','하늘을 나는 자','다이노 성공하기',300,'dyno',50],['coord','코디네이터','양손 동시 캐치 성공하기',120,'co',1],['run','파쿠르','런앤점프 성공하기',120,'',1],['swing','스윙 컨트롤','스윙 버텨 내기',120,'',1],
['daily3','꾸준한 클라이머','오늘의 문제 연속으로 풀기',150,'streak',3],['daily7','일주일의 약속','오늘의 문제 연속으로 풀기',400,'streak',7],['day30','한 달의 기적','오늘의 문제 완등하기',1000,'day',30],
['train10','훈련생','훈련하기',120,'train',10],['train60','훈련광','훈련하기',400,'train',60],['lv10','성장하는 클라이머','전체 레벨 올리기',200,'lv',10],['lv30','베테랑','전체 레벨 올리기',500,'lv',30],['lv60','한계를 넘은 자','전체 레벨 올리기',1000,'lv',60],
['grab500','손에 익은 벽','홀드 잡기',150,'grab',500],['grab5k','오천 번의 손길','홀드 잡기',600,'grab',5000],['types','홀드 박사','모든 종류의 홀드 잡아 보기',500,'types',HTY.length],['sl100','슬로퍼 달인','슬로퍼 잡기',250,'sloper',100],['cr100','크림프 달인','크림프 잡기',250,'crimp',100],['pi100','핀치 달인','핀치 잡기',250,'pinch',100],
['ta20','시간 사냥꾼','타임어택 완주하기',300,'ta',20],['speed','스피드스터','스피드 벽 완주하기',200,'speed',1],['lead','끝까지 간다','리드 벽 완등하기',300,'lead',1],
['att7','일곱 번째 방문','출석하기',150,'att',7],['att30','암장의 주인','출석하기',600,'att',30],['shop1','첫 쇼핑','상점에서 물건 사기',50,'own',1],['shop15','패셔니스타','상점에서 물건 사기',500,'own',15],['wall1','루트 세터','나만의 벽 저장하기',100,'wall',1]];
// titles that were earned before foot moves left the list still show next to the name
const ACH_OLD={kbar:'니바 마스터',heel:'힐훅 장인',thook:'토훅 장인',drop:'드롭니 장인',bike:'바이시클 장인',flag:'플래그 댄서'};
function achVal(k){const n=ACH.n||{};return k==='stars'?starTotal():k==='lv'?carAll():k==='own'?Object.keys(SH().own).length:k==='types'?HTY.filter(t=>(n.ty||{})[t]).length:k==='streak'?Math.max(n.streak||0,DL.streak||0):k==='att'?ATT2().n:k==='s3st'?STGP.filter(q=>q.every(p=>CP[p.id]&&starSum(CP[p.id].s)===3)).length:k==='wall'?LIB.length:n[k]||0}
function achCheck(){if(FREE()&&!taMode)return;for(const a of ACH_LIST)if(a[4]&&!ACH.u[a[0]]&&achVal(a[4])>=a[5])unlock(a[0])}
const achLeft=()=>ACH_LIST.filter(a=>ACH.u[a[0]]&&!(ACH.g||{})[a[0]]);
// counters: lifetime for achievements, per week for missions
function bump(k,n=1){if(!(n>0)||route===7||FREE()&&!taMode)return;ACH.n=ACH.n||{};ACH.n[k]=(ACH.n[k]||0)+n;LS.set('crux.ach.v1',ACH);const w=WK();w.n[k]=(w.n[k]||0)+n;LS.set('crux.week.v1',w);const m=w.ids.map(i=>MPOOL[i]).find(q=>q[0]===k&&w.n[k]>=q[2]&&w.n[k]-n<q[2]);if(m)setTimeout(()=>{toast('🎯 '+tr('미션 완료!')+' '+tr(m[1])+' · 🪙'+m[3],2600);SFX.send()},1100);achCheck();misDot()}
function bumpGrab(h){if(route===7||EN.on||FREE()&&!taMode)return;ACH.n=ACH.n||{};(ACH.n.ty=ACH.n.ty||{})[h.type]=1;bump('grab');bump(h.type);if(NEWH.includes(h.type))bump('newh')}
// [counter, text, goal, gold, condition]
const MPOOL=[['sends','문제 완등하기',7,150],['s3','별 3개로 완등하기',3,180],['star','새로운 별 모으기',6,180,()=>starTotal()<ALLP.length*3-60],['day','오늘의 문제 완등하기',2,200],['dyno','다이노 성공하기',5,150],['train','훈련하기',5,150],['grab','홀드 잡기',120,150],['clean','떨어지지 않고 완등하기',4,180],['ta','타임어택 완주하기',3,160],['sloper','슬로퍼 잡기',10,160,()=>starTotal()>=22],['crimp','크림프 잡기',10,160,()=>starTotal()>=22],['pinch','핀치 잡기',10,160,()=>starTotal()>=9],['sidepull','사이드풀 잡기',10,160,()=>starTotal()>=6],['newh','새로운 종류의 홀드 잡기',10,170,()=>starTotal()>=6],['co','양손 동시 캐치 성공하기',2,200,()=>starTotal()>=50],['att','출석하기',4,150]];
var WKD=null;function weekKey(){const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return dKey(d)}
function WK(){const k=weekKey();if(!WKD)WKD=LS.get('crux.week.v1');if(!WKD||WKD.w!==k){const ids=[],ok=MPOOL.map((m,i)=>i).filter(i=>!MPOOL[i][4]||MPOOL[i][4]());for(let i=0;ids.length<5&&i<400;i++){const q=ok[hashNum(k+'wk'+i)%ok.length];if(!ids.includes(q))ids.push(q)}WKD={w:k,ids,n:{},c:{},all:0};LS.set('crux.week.v1',WKD)}return WKD}
const wkLeft=()=>{const w=WK();return w.ids.filter(i=>(w.n[MPOOL[i][0]]||0)>=MPOOL[i][2]&&!w.c[i])},wkAll=()=>{const w=WK();return w.ids.every(i=>w.c[i])};
// attendance: seven stamps, missing a day never resets them
const ATR=[[50],[60],[80,'gel'],[100],[120,'drk'],[150],[300,'nte']];var ATD=null;function ATT2(){return ATD||(ATD=Object.assign({d:'',n:0},LS.get('crux.attend.v1')||{}))}
const atCan=()=>ATT2().d!==todayKey();
function atClaim(){if(!atCan())return;const a=ATT2(),r=ATR[a.n%7];a.n++;a.d=todayKey();LS.set('crux.attend.v1',a);if(r[1]){const s=SH();s.it[r[1]]=(s.it[r[1]]||0)+1}goldAdd(r[0]);SFX.send();vib([20,40,30]);bump('att');misDot()}
function atGrid(){const a=ATT2(),can=atCan(),done=can?a.n%7:a.n%7||(a.n?7:0);return`<div class="atg">${ATR.map((r,i)=>`<div class="at${i<done?' ok':''}${can&&i===done?' now':''}${i===6?' big':''}"><small data-nt>${i+1}</small><i class="gi">${r[1]?SHIC[r[1]]:'🪙'}</i><b data-nt>🪙${r[0]}</b><span>${r[1]?SHM['it'+r[1]].n:''}</span>${i<done?'<em data-nt>✓</em>':''}</div>`).join('')}</div>`}
function atPop(n=0){setTimeout(()=>{if($('title').style.display!=='grid'||FREE()||!atCan()||!LS.get('crux.tut.done'))return;if(['crN','rwp','cfg','rwd','prf','lng','cc','shp','camp','ta','inv','mis','bas'].some(i=>['flex','block'].includes($(i).style.display))||$('load')||GDE.on||!GSEEN().home){if(n<240)atPop(n+1);return}$('atB').innerHTML=atGrid();$('atd').style.display='flex'},n?500:900)}
$('atGo').onclick=()=>{atClaim();$('atB').innerHTML=atGrid();$('atGo').disabled=true;setTimeout(()=>{$('atd').style.display='none';$('atGo').disabled=false},900)};
function misDot(){const on=!FREE()&&(atCan()||wkLeft().length||(!wkAll()?0:!WK().all)||achLeft().length);$('tMis').classList.toggle('rdt',!!on);$('tMis').style.display=FREE()?'none':''}
const MIC={sends:'🧗',s3:'★',stars:'★',star:'★',s3st:'🏆',day:'📅',streak:'🔥',dyno:'⚡',dyno3:'⚡',train:'\ue008',grab:'🤚',clean:'✔',v8:'🏔',ta:'⏱',att:'📅',co:'🤝',run:'🏃',swing:'〰',types:'📘',newh:'📘',sloper:'\ue004',crimp:'\ue004',pinch:'\ue004',sidepull:'\ue004',speed:'⏱',lead:'🪢',own:'\ue02e',wall:'\ue00a',lv:'🏅'};
const ACG=[['캠페인',['sends','stars','s3st','clean','v8']],['기술',['grab','types','dyno','dyno3','co','run','swing','sloper','crimp','pinch']],['꾸준함',['att','streak','day','train','lv']],['도전과 꾸미기',['ta','speed','lead','own','wall']]];
var MIT=0;const bar_=(v,m)=>`<u><s style="width:${Math.min(100,v/m*100).toFixed(0)}%"></s></u><em data-nt>${gfmt(Math.min(v,m))} / ${gfmt(m)}</em>`;
function misDraw(){const w=WK(),M=$('misB');document.querySelectorAll('#misT button').forEach((b,i)=>{b.classList.toggle('on',i===MIT);b.classList.toggle('rdt',[atCan(),wkLeft().length||wkAll()&&!w.all,achLeft().length][i]?true:false)});goldUI();
 if(MIT===0)M.innerHTML=atGrid()+`<div class="atf"><p class="sub">하루에 한 번 도장을 찍어요. 며칠 쉬어도 찍은 도장은 그대로예요.</p><button id="msA" class="on"${atCan()?'':' disabled'}>${atCan()?'출석하고 받기':'오늘은 받았어요'}</button></div>`;
 else if(MIT===1){const d=new Date(),left=7-(d.getDay()+6)%7,nc=w.ids.filter(i=>w.c[i]).length;M.innerHTML=`<div class="mih"><div><b>이번 주 미션</b><small><span>새 미션까지</span> <u data-nt>${left}</u><span>일</span></small></div><div class="mia${wkAll()&&!w.all?' rdy':''}"><span class="pips" data-nt>${w.ids.map(i=>`<i class="${w.c[i]?'ok':''}"></i>`).join('')}</span><small>모두 끝내면</small><button id="msW" class="${wkAll()&&!w.all?'on':''}" ${wkAll()&&!w.all?'':'disabled'} data-nt>${w.all?'✓':'🪙 300'}</button></div></div>
<div class="ml">${w.ids.map(i=>{const m=MPOOL[i],v=Math.min(w.n[m[0]]||0,m[2]),ok=v>=m[2],c=w.c[i];return`<div class="mi${c?' ok':ok?' rdy':''}"><i class="gi">${MIC[m[0]]||'🎯'}</i><b>${m[1]}</b><span class="cnt" data-nt><b>${v}</b> / ${m[2]}</span><div class="pb"><u><s style="width:${v/m[2]*100}%"></s></u></div><button data-w="${i}" class="${ok&&!c?'on':''}" ${ok&&!c?'':'disabled'} data-nt>${c?'✓':'🪙 '+m[3]}</button></div>`}).join('')}</div>`}
 else if(MIT===2){const L_=achLeft(),n=ACH_LIST.filter(a=>ACH.u[a[0]]).length,G=ACH.g||{};
  // one card per kind of goal: it shows the step you are on, the dots show all steps
  const ch=new Map();ACH_LIST.forEach(a=>{const k=a[4]||a[0];ch.has(k)?ch.get(k).push(a):ch.set(k,[a])});
  const card=k=>{const l=ch.get(k),a=l.find(q=>ACH.u[q[0]]&&!G[q[0]])||l.find(q=>!ACH.u[q[0]])||l[l.length-1],u=ACH.u[a[0]],g=G[a[0]],v=u?a[5]:a[4]?Math.min(achVal(a[4]),a[5]):0;return`<button data-a="${a[0]}" class="ac${g?' dn':u?' nw':''}" ${u&&!g?'':'tabindex="-1"'}><i class="gi">${MIC[k]||'🏅'}</i><div><b>${a[1]}</b><small>${a[2]}</small></div><span class="rw" data-nt>${g?'✓':'🪙 '+gfmt(a[3])}</span><div class="pb"><u><s style="width:${(v/a[5]*100).toFixed(0)}%"></s></u></div><span class="cnt" data-nt>${gfmt(v)} / ${gfmt(a[5])}</span>${l.length>1?`<em class="pips" data-nt>${l.map(q=>`<i class="${G[q[0]]?'ok':ACH.u[q[0]]?'hf':''}"></i>`).join('')}</em>`:''}</button>`};
  M.innerHTML=`<div class="acth"><div><b data-nt>${n} / ${ACH_LIST.length}</b><small>달성한 업적</small></div><div class="pb big"><u><s style="width:${n/ACH_LIST.length*100}%"></s></u></div><button id="msG" class="${L_.length?'on':''}" ${L_.length?'':'disabled'}>${L_.length?'모두 받기':'받을 보상 없음'}</button></div><div class="ags">${ACG.map(([t,ks])=>`<h3>${t}</h3><div class="ag">${ks.filter(k=>ch.has(k)).map(card).join('')}</div>`).join('')}</div>`}
 else{const T=ACH_LIST.filter(a=>ACH.u[a[0]]),O=Object.keys(ACH_OLD).filter(k=>ACH.u[k]);M.innerHTML=`<p class="sub tl">마음에 드는 칭호를 누르면 이름 옆에 붙어요. 한 번 더 누르면 떼어집니다.</p><div class="ttl">${[...T.map(a=>[a[0],a[1]]),...O.map(k=>[k,ACH_OLD[k]])].map(([k,n])=>`<button data-t="${k}" class="${ACH.eq===k?'on':''}">🏅 ${n}</button>`).join('')||'<p class="sub">아직 받은 칭호가 없어요. 업적을 달성하면 칭호가 생겨요.</p>'}</div>`}
 M.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;ACH.eq=ACH.eq===k?'':k;LS.set('crux.ach.v1',ACH);applyChar();SFX.foot();misDraw()});
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};on('msA',()=>{atClaim();misDraw()});on('msW',()=>{if(w.all||!wkAll())return;w.all=1;LS.set('crux.week.v1',w);goldAdd(300);SFX.send();misDraw()});on('msG',()=>{achLeft().forEach(achTake);SFX.send();misDraw()});
 M.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const i=+b.dataset.w;if(!wkLeft().includes(i))return;w.c[i]=1;LS.set('crux.week.v1',w);goldAdd(MPOOL[i][3]);SFX.grab('jug');vib(25);misDraw()});
 M.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const id=b.dataset.a,a=ACH_LIST.find(q=>q[0]===id);if(!ACH.u[id]||(ACH.g||{})[id])return;const y=M.querySelector('.ags').scrollTop;achTake(a);SFX.grab('jug');vib(25);LS.set('crux.ach.v1',ACH);misDraw();M.querySelector('.ags').scrollTop=y})}
function achTake(a){ACH.g=ACH.g||{};if(ACH.g[a[0]])return;ACH.g[a[0]]=1;LS.set('crux.ach.v1',ACH);goldAdd(a[3])}
function openMis(t){achCheck();MIT=t===undefined?(atCan()?0:wkLeft().length||!achLeft().length?1:2):t;$('mis').style.display='flex';misDraw();guide('mis')}
function misClose(){$('mis').style.display='none';modeUI();misDot()}
$('tMis').onclick=()=>openMis();$('misX').onclick=misClose;document.querySelectorAll('#misT button').forEach((b,i)=>b.onclick=()=>{MIT=i;SFX.foot();misDraw()});
// ---------- new game: the career starts over, everything the player made or set stays ----------
function ngOpen(){const e=$('ngP');$('ngA').innerHTML=[['★',starTotal(),'별'],['🏅','Lv.'+carAll(),'레벨'],['🪙',gfmt(SH().g),'골드'],['🎁',ACH_LIST.filter(a=>ACH.u[a[0]]).length,'업적']].map(q=>`<span><i data-nt>${q[0]}</i> <b data-nt>${q[1]}</b> <small>${q[2]}</small></span>`).join('');$('ng1').style.display='';$('ng2').style.display='none';e.style.display='flex'}
let ngT=0;function ngAsk(){$('ng1').style.display='none';$('ng2').style.display='';const b=$('ngY');b.disabled=true;let n=3;clearInterval(ngT);const f=()=>{b.innerHTML=n>0?`<span>네, 처음부터 시작할게요</span> <u data-nt>${n}</u>`:'네, 처음부터 시작할게요';b.disabled=n>0;if(n--<=0)clearInterval(ngT)};f();ngT=setInterval(f,1000);SFX.warn()}
function ngClose(){clearInterval(ngT);$('ngP').style.display='none'}
function ngGo(){const own=new Set(ALLP.map(p=>rkOf(2,problem(p.id))));for(const k in REC)if(own.has(k))delete REC[k];LS.set('crux.rec.v1',REC);
 for(const k of['camp','career','ach','att','attend','daily','week','shop','rwseen','train','open','char','guide'])try{localStorage.removeItem('crux.'+k+'.v1')}catch(e){}
 try{localStorage.removeItem('crux.open.v2');localStorage.removeItem('crux.tut.done');localStorage.setItem('crux.mode.v1',JSON.stringify('career'))}catch(e){}LS.set=()=>{};location.reload()}
$('cfNew').onclick=ngOpen;$('ngN').onclick=$('ngC').onclick=ngClose;$('ngB').onclick=()=>{ngClose();$('bkB').click()};$('ngD').onclick=ngAsk;$('ngY').onclick=ngGo;
// ---------- first steps: what climbing is, what each hold is for, the words people use ----------
const BASP=[['벽을 오르는 스포츠예요','벽에 붙은 색색의 손잡이를 홀드라고 해요. 손으로 잡고 발로 디디면서 위로 올라갑니다. 로프 없이 낮은 벽을 오르는 걸 볼더링이라고 해요.'],
['시작과 끝이 있어요','정해진 시작 홀드에서 출발해요. 하얀 고리가 있는 TOP 홀드를 두 손으로 잡으면 성공이고, 이걸 완등이라고 해요.',[['시작',0],['TOP',1]]],
['팔보다 다리예요','팔 힘은 금방 빠져요. 계단을 오르듯 발로 몸을 밀어 올리고, 팔은 벽에서 떨어지지 않게 거들기만 하세요.'],
['남은 힘을 보세요','손마다 남은 힘이 초록 고리로 보여요. 고리가 빨개지면 곧 떨어진다는 뜻이에요. 그 손을 놓고 잠깐 쉬면 다시 차오릅니다.'],
['떨어져도 괜찮아요','바닥에는 두꺼운 매트가 있어요. 실제 선수들도 한 문제를 수십 번 떨어지면서 풀어요. 바로 다시 해 보면 됩니다.'],
['V 숫자는 난이도예요','V0이 가장 쉽고 숫자가 클수록 어려워요. 벽이 앞으로 기울수록, 홀드가 작을수록 힘들어집니다. V0부터 천천히 시작하세요.']];
const BASH=[['jug',1,'손잡이처럼 깊어서 가장 편해요. 쉴 때도 여기서 쉬세요.'],['horn',1,'뿔처럼 튀어나왔어요. 손을 걸치듯 감아 잡아요.'],['rail',1,'옆으로 길어서 두 손을 나란히 놓기 좋아요.'],['foot',1,'작은 발판이에요. 발끝으로 콕 디뎌요.'],['edge',2,'얇은 턱이에요. 손가락을 가지런히 걸어요.'],['sidepull',2,'세로로 서 있어요. 옆으로 당기며 몸을 반대로 기울여요.'],['undercling',2,'아래로 열려 있어요. 손바닥을 위로 해서 당겨요.'],['pinch',2,'엄지와 손가락으로 꼬집듯 집어요.'],['volume',2,'벽에 붙은 큰 덩어리예요. 손도 발도 올릴 수 있어요.'],['tufa',2,'세로로 긴 기둥이에요. 양쪽에서 집어 잡아요.'],['pocket',3,'구멍이에요. 손가락 두세 개를 넣어 당겨요.'],['ball',3,'공처럼 둥글어요. 손바닥으로 감싸고 몸을 낮춰요.'],['sloper',3,'걸리는 곳이 없어요. 손바닥을 넓게 붙이고 매달려요.'],['crimp',3,'손가락 끝만 걸려요. 힘이 빨리 빠지니 바로 지나가요.'],['mono',3,'손가락 하나만 들어가요. 가장 어려운 홀드예요.']];
const BASW=[['문제','시작부터 TOP까지 정해진 길이에요. 퍼즐처럼 푼다고 해서 문제라고 불러요.'],['완등','TOP 홀드를 두 손으로 잡는 거예요.'],['매칭','한 홀드에 두 손을 모으는 거예요.'],['다이노','손이 안 닿는 홀드로 뛰어서 잡는 동작이에요.'],['플래그','한 발을 떼어 옆으로 뻗어서 균형을 잡는 동작이에요.'],['힐훅','뒤꿈치를 홀드에 걸어 버티는 동작이에요. 게임에서는 자동으로 해요.'],['오버행','앞으로 기운 벽이에요. 팔 힘이 더 필요해요.'],['슬랩','뒤로 누운 벽이에요. 힘보다 균형이 중요해요.'],['리드','로프를 걸면서 높은 벽을 오르는 종목이에요.'],['세터','홀드를 붙여 문제를 만드는 사람이에요. 이 게임에서는 직접 해 볼 수 있어요.']];
var BAS={t:0,i:0,first:0};const BPOS=[[50,60],[46,16]];
function basDraw(){const B_=$('basB');document.querySelectorAll('#basT button').forEach((b,i)=>b.classList.toggle('on',i===BAS.t));
 if(BAS.t===0){const p=BASP[BAS.i];B_.innerHTML=`<div class="bp"><div class="bi" style="background-position:0 ${BAS.i*20}%">${(p[2]||[]).map(([l,q])=>`<span class="bl" style="left:var(--x${q});top:var(--y${q})">${l}</span>`).join('')}${BAS.i===3?'<svg viewBox="0 0 100 100" class="bg0"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="42" class="a"/></svg>':''}</div><div class="bt"><small data-nt>${BAS.i+1} / ${BASP.length}</small><h3>${p[0]}</h3><p>${p[1]}</p></div></div>`}
 else if(BAS.t===1)B_.innerHTML=`<div class="bh">${BASH.map(([k,d,t],i)=>`<div class="bc"><i style="background-position:${i%5*25}% ${(i/5|0)*50}%"></i><b>${TYPES[k].nm}</b><em class="d${d}">${['','쉬움','보통','어려움'][d]}</em><p>${t}</p></div>`).join('')}</div>`;
 else B_.innerHTML=`<div class="bw">${BASW.map(([a,b])=>`<div><b>${a}</b><p>${b}</p></div>`).join('')}</div>`;
 B_.scrollTop=0;const last=BAS.t===0?BAS.i===BASP.length-1:true;$('basP').style.visibility=BAS.t===0&&BAS.i===0?'hidden':'';$('basN').textContent=BAS.t===0?(last?'홀드 알아보기':'다음'):BAS.first?'직접 해 보기':'튜토리얼 하기';$('basS').style.display=BAS.first?'':'none';$('basX').style.display=BAS.first?'none':''}
function openBas(first){BAS={t:0,i:0,first:first?1:0};$('bas').style.display='flex';basDraw()}
function basEnd(){$('bas').style.display='none'}
$('basN').onclick=()=>{SFX.foot();if(BAS.t===0){if(BAS.i<BASP.length-1)BAS.i++;else BAS.t=1;return basDraw()}basEnd();hideTitle();tutStart()};
$('basP').onclick=()=>{SFX.foot();if(BAS.t===0)BAS.i=Math.max(0,BAS.i-1);else{BAS.t=0;BAS.i=BASP.length-1}basDraw()};
$('basS').onclick=()=>{basEnd();hideTitle();tutStart()};$('basX').onclick=()=>{basEnd()};document.querySelectorAll('#basT button').forEach((b,i)=>b.onclick=()=>{BAS.t=i;SFX.foot();basDraw()});$('tTut').onclick=()=>openBas(0);
applyChar();buildDefault();reset(0);openTitle();if(!LS.get('crux.char.v1')&&!LS.get('crux.tut.done')){hideTitle();openBas(1)}readInvite();requestAnimationFrame(loop);
requestAnimationFrame(()=>requestAnimationFrame(()=>{const l=$('load');if(!l)return;clearInterval(window.__lt);clearTimeout(window.__ls);l.classList.add('done');setTimeout(()=>l.remove(),700)}));
}
