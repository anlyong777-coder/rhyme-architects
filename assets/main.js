/* ==========================================================
   라임 건축사사무소 (RHYME) 공통 스크립트
   ▶ 연락처/링크는 아래 SITE 값만 바꾸면 전 페이지에 반영됩니다.
   ========================================================== */
const SITE = {
  name: '라임 건축사사무소',
  en: 'RHYME Architecture & Engineering Design',
  ceo: '송현숙',
  tel: '031-846-0924',
  mobile: '010-8903-0924',
  fax: '031-847-0924',
  email: 'archi-rhyme@daum.net',
  address: '경기도 양주시 부흥로 1530(남방동) 2층 207호',
  bizNo: '000-00-00000',            // ★ 사업자등록번호 입력
  kakao: '#',                       // ★ 카카오톡 채널 링크 (예: https://pf.kakao.com/_xxxx)
  blog: '#',                        // ★ 네이버 블로그 링크
  youtube: '#',                     // ★ 유튜브 채널 링크
  instagram: '#',                   // ★ 인스타그램 링크
  naverPlace: 'https://map.naver.com/p/entry/place/2061911494',
  formEndpoint: '',                 // 상담폼 접수 주소 (Formspree 등). 비어 있으면 메일 앱으로 archi-rhyme@daum.net 에 보냄
  legalStart: '2026-12-17',         // 특정건축물 정리법 신고 시작일
  legalEnd: '2028-06-16'            // 신고 마감일
};

const NAV = [
  { t:'건축설계·감리', h:'services.html', sub:[['신축 건축설계','services.html#new'],['건축감리','services.html#supervision'],['증축·대수선','services.html#extension']] },
  { t:'인테리어설계', h:'services.html#interior' },
  { t:'용도변경', h:'services.html#change' },
  { t:'위반건축물 양성화', h:'legalization.html', sub:[['2026 양성화 특별법 안내','legalization.html#law'],['양성화 자가진단','legalization.html#selfcheck'],['이행강제금 계산기','legalization.html#calculator']] },
  { t:'포트폴리오', h:'portfolio.html' },
  { t:'건축 칼럼', h:'column.html' },
  { t:'사무소 소개', h:'about.html', sub:[['대표 건축사 인사말','about.html#ceo'],['라임의 약속','about.html#values'],['오시는 길','about.html#location']] },
  { t:'상담 신청', h:'contact.html' }
];

const LOGO = '<svg class="logo-ic" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M7 30 L43 5.5 L94 24.5 L93.5 26.8 L60.5 15.5 L25.6 37.5 L25.4 95.6 L7 85.6 Z M64 40 L87 48 L87 86 L68 78 L68 44 Z"/></svg><span class="logo-ko">라임</span><span class="logo-txt"><small>Architecture &amp; Engineering Design</small><b>건축사사무소</b></span>';

const here = location.pathname.split('/').pop() || 'index.html';

function header(){
  const items = NAV.map(n=>{
    const on = (n.h===here) ? ' class="on"' : '';
    const sub = n.sub ? `<div class="sub">${n.sub.map(s=>`<a href="${s[1]}">${s[0]}</a>`).join('')}</div>` : '';
    return `<li><a href="${n.h}"${on}>${n.t}</a>${sub}</li>`;
  }).join('');
  return `<header class="site"><div class="wrap hd">
    <a href="index.html" class="logo" aria-label="${SITE.name} 홈">${LOGO}</a>
    <nav class="gnb" id="gnb" aria-label="주 메뉴"><ul>${items}</ul></nav>
    <a class="hd-tel" href="tel:${SITE.tel}">☎ ${SITE.tel}</a>
    <button class="menu-btn" aria-label="메뉴 열기" onclick="document.getElementById('gnb').classList.toggle('open')">☰</button>
  </div></header>`;
}

function footer(){
  return `<footer class="site"><div class="wrap">
    <a href="index.html" class="ft-logo" aria-label="${SITE.name}">${LOGO}</a>
    <div class="ft-top">
      <div><b>${SITE.name}</b> (${SITE.en}) · ${SITE.address} · 대표 건축사 ${SITE.ceo} · 사업자등록번호 ${SITE.bizNo}<br>
      TEL ${SITE.tel} · FAX ${SITE.fax} · HP ${SITE.mobile} · <a href="mailto:${SITE.email}">${SITE.email}</a></div>
      <a href="tel:${SITE.tel}"><b>전화 상담 ${SITE.tel}</b></a>
    </div>
    <nav class="ft-nav" aria-label="사이트 메뉴">${NAV.map(n=>`<a href="${n.h}">${n.t}</a>`).join('')}<a href="index.html#faq">자주 묻는 질문</a></nav>
    <div class="ft-bot"><span><a href="#">개인정보처리방침</a> · <a href="about.html#location">오시는 길</a></span><span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span></div>
  </div></footer>
  <nav class="quick" aria-label="빠른 상담">
    <a href="${SITE.blog}" target="_blank" rel="noopener"><i style="background:#03c75a">N</i><span>블로그</span></a>
    <a href="${SITE.kakao}" target="_blank" rel="noopener"><i style="background:#fee500;color:#3a1d1d">K</i><span>카톡 상담</span></a>
    <a href="${SITE.youtube}" target="_blank" rel="noopener"><i style="background:#ff0000">▶</i><span>유튜브</span></a>
    <a href="tel:${SITE.tel}"><i style="background:var(--green)">☎</i><span>전화 상담</span></a>
    <a href="legalization.html#selfcheck"><i style="background:var(--lime);color:var(--green)">✓</i><span>양성화 진단</span></a>
  </nav>`;
}

document.getElementById('site-header')?.insertAdjacentHTML('afterend', header());
document.getElementById('site-header')?.remove();
document.getElementById('site-footer')?.insertAdjacentHTML('afterend', footer());
document.getElementById('site-footer')?.remove();

/* 전화/링크 자동 채우기: data-tel, data-link="kakao" 등 */
document.querySelectorAll('[data-tel]').forEach(a=>{a.href='tel:'+SITE.tel; if(!a.textContent.trim()) a.textContent=SITE.tel;});
document.querySelectorAll('[data-link]').forEach(a=>{a.href=SITE[a.dataset.link]||'#'; a.target='_blank'; a.rel='noopener';});

/* 한국시간 기준 운영시간 안내 */
function kstNow(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Seoul'}));}
document.querySelectorAll('.js-status').forEach(el=>{
  const n=kstNow(), d=n.getDay(), h=n.getHours();
  const open = d>=1 && d<=5 && h>=9 && h<18;
  el.innerHTML = open
    ? `지금은 상담 가능 시간입니다. <a href="tel:${SITE.tel}">${SITE.tel}</a>로 바로 전화 주세요.`
    : `지금은 운영시간(평일 09:00~18:00)이 아닙니다. 상담 신청을 남겨 두시거나, 급하신 분은 <a href="tel:${SITE.mobile}">${SITE.mobile}</a>로 연락 주세요.`;
});

/* 양성화 특별법 D-day */
document.querySelectorAll('.js-dday').forEach(el=>{
  const n=kstNow(); n.setHours(0,0,0,0);
  const s=new Date(SITE.legalStart+'T00:00:00'), e=new Date(SITE.legalEnd+'T00:00:00');
  const day=864e5;
  if(n<s){ el.textContent='접수 D-'+Math.round((s-n)/day); }
  else if(n<=e){ el.textContent='마감 D-'+Math.round((e-n)/day); }
  else { el.textContent='접수 종료'; }
});

/* 스크롤 등장 애니메이션 */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.12}) : null;
document.querySelectorAll('.rv-up').forEach(el=> io ? io.observe(el) : el.classList.add('in'));

/* 포트폴리오 필터 */
document.querySelectorAll('.filter').forEach(f=>{
  f.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    f.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
    const c=b.dataset.cat;
    document.querySelectorAll('.pf[data-cat]').forEach(p=>p.style.display=(c==='all'||p.dataset.cat===c)?'':'none');
  });
});

/* 상담 폼 */
document.querySelectorAll('form.js-form').forEach(form=>{
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const msg=form.querySelector('.form-msg');
    const data=Object.fromEntries(new FormData(form));
    if(SITE.formEndpoint){
      try{ await fetch(SITE.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}); }
      catch(err){ msg.textContent='전송 중 문제가 생겼습니다. 전화('+SITE.tel+')로 연락 주세요.'; return; }
    }
    if(!SITE.formEndpoint){
      const body=['성함: '+(data.name||''),'연락처: '+(data.phone||''),'주소: '+(data.address||''),'상담 분야: '+(data.type||''),'연락 희망 시간: '+(data.time||''),'','문의 내용:',data.message||''].join('\n');
      location.href='mailto:'+SITE.email+'?subject='+encodeURIComponent('[홈페이지 상담 신청] '+(data.type||'')+' - '+(data.name||''))+'&body='+encodeURIComponent(body);
      msg.textContent='메일 앱이 열리면 그대로 보내 주세요. 메일이 열리지 않으면 '+SITE.tel+' 또는 '+SITE.email+'로 연락 주세요.';
      return;
    }
    msg.textContent = '상담 신청이 접수되었습니다. 운영시간 내에 연락드리겠습니다.';
    form.reset();
  });
});

/* ===== 양성화 자가진단 ===== */
(function(){
  const box=document.getElementById('sc-form'); if(!box) return;
  const hint=document.getElementById('sc-size-hint');
  const sizeTxt={ '단독':'단독주택: 연면적 165㎡ 이하 (조례로 최대 330㎡까지 완화 가능)', '다가구':'다가구주택: 연면적 660㎡ 이하', '다세대':'다세대주택: 세대당 전용면적 85㎡ 이하', '근생':'근생주택: 위 주택 기준(단독 165㎡ / 다가구 660㎡ / 다세대 세대당 85㎡) 이하', '기타':'상가·공장 등 비주거 건물은 이번 특별법 대상이 아닙니다' };
  box.addEventListener('change',e=>{ if(e.target.name==='type') hint.textContent=sizeTxt[e.target.value]||''; });
  box.addEventListener('submit',e=>{
    e.preventDefault();
    const v=Object.fromEntries(new FormData(box));
    const out=document.getElementById('sc-result');
    const need=['type','done','size','resi','zone','arrears'].filter(k=>!v[k]);
    if(need.length){ out.className='result show warn'; out.innerHTML='<h4>모든 문항에 답해 주세요</h4><p>모르는 항목은 “잘 모르겠어요”를 선택하셔도 됩니다.</p>'; return; }
    let cls='ok', title='양성화 대상일 가능성이 높습니다', notes=[];
    const no=[], unk=[];
    if(v.type==='기타') no.push('비주거용(상가·공장 등) 건물은 이번 특별법 대상이 아닙니다. 대신 일반 추인허가·용도변경 절차를 검토해 볼 수 있습니다.');
    if(v.done==='after') no.push('2023년 12월 31일 이후 완공된 부분은 대상이 아닙니다.');
    if(v.size==='over') no.push('위반 부분을 포함한 규모가 기준을 넘으면 대상이 아닙니다.');
    if(v.resi==='no') no.push('연면적의 50% 이상이 주거용이어야 합니다.');
    if(v.zone==='yes') no.push('개발제한구역·군사시설보호구역·도시계획시설 부지·접도구역 등은 원칙적으로 제외됩니다. (구역 지정 전 건축 등 예외 있음)');
    ['done','size','resi','zone'].forEach(k=>{ if(v[k]==='unknown') unk.push(k); });
    if(v.type==='근생') notes.push('근생주택은 2023년 12월 31일 이전부터 주택으로 사용한 경우에 한해 대상이 됩니다.');
    if(v.kind==='split') notes.push('방 쪼개기(세대·가구 증가)는 주차·피난·방화 기준 충족 여부를 추가로 검토해야 합니다.');
    if(v.arrears==='yes') notes.push('사용승인을 받으려면 체납된 이행강제금·과태료부터 정리해야 합니다.');
    notes.push('사용승인 시 과태료(이행강제금 5회분 − 이미 납부한 이행강제금)를 납부해야 합니다. 5회 이상 부과받았다면 과태료가 없습니다.');
    if(no.length){ cls='no'; title='이번 특별법 대상이 아닐 가능성이 높습니다'; notes=no.concat(['다른 해결 방법(추인허가, 일부 철거 후 정리 등)이 있을 수 있으니 상담해 보세요.']); }
    else if(unk.length){ cls='warn'; title='확인이 더 필요합니다'; notes.unshift('건축물대장·토지이용계획(토지이음)을 확인하면 정확히 판단할 수 있습니다. 주소만 알려 주시면 사무소에서 대신 확인해 드립니다.'); }
    out.className='result show '+cls;
    out.innerHTML=`<h4>${title}</h4><ul class="bullets">${notes.map(n=>`<li>${n}</li>`).join('')}</ul>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:18px"><a class="btn btn-dark" href="tel:${SITE.tel}">☎ ${SITE.tel} 전화 상담</a><a class="btn btn-line" href="contact.html?type=양성화">사전검토 신청</a></div>`;
  });
})();

/* ===== 이행강제금 계산기 =====
   건축법 제80조 제1항 제1호: 1㎡ 시가표준액 × 50% × 위반면적 × 위반 유형 비율(시행령 제115조의3)
   ─ 연면적(공동주택은 세대면적) 60㎡ 이하 주거용: 1/2 범위 (조례) → 50% 적용
   ─ 위반행위 후 소유권 변경: 시행령 제115조의4 감경 100분의 75 → 25% 적용
   ─ 영리목적·상습 위반: 100% 범위 가중 (조례) → 최대치 2배로 표시
*/
(function(){
  const f=document.getElementById('calc-form'); if(!f) return;
  const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const price=+f.price.value||0, area=+f.area.value||0, rate=+f.rate.value, paid=+f.paid.value||0, times=+f.times.value||1;
    const out=document.getElementById('calc-result');
    if(!price||!area){ out.className='result show warn full'; out.innerHTML='<h4>시가표준액과 위반면적을 입력해 주세요</h4>'; return; }
    let once=price*0.5*area*rate;
    if(f.small.checked) once*=0.5;
    if(f.owner.checked) once*=0.25;
    if(f.profit.checked) once*=2;
    const year=once*times;
    const fine=paid>=5?0:Math.max(0,once*5-once*paid);
    out.className='result show ok full';
    out.innerHTML=`<h4>예상 금액 (참고용)</h4>
      <div class="calc-out"><div><small>1회 이행강제금</small><b>${won(once)}</b></div><div><small>연간 (연 ${times}회 부과 시)</small><b>${won(year)}</b></div><div><small>특별법 양성화 시 과태료</small><b>${won(fine)}</b></div></div>
      <p class="disclaimer">양성화 과태료 = 이행강제금 5회분 − 이미 납부한 이행강제금 (5회 이상 부과받은 경우 과태료 없음). 실제 금액은 시가표준액 산정, 양주시 건축 조례, 감경·가중 여부에 따라 달라집니다.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><a class="btn btn-dark" href="tel:${SITE.tel}">☎ 정확한 금액 전화 상담</a><a class="btn btn-line" href="contact.html?type=양성화">사전검토 신청</a></div>`;
  });
})();

/* 상담폼 유형 자동 선택 (?type=양성화) */
(function(){
  const t=new URLSearchParams(location.search).get('type'); if(!t) return;
  const s=document.querySelector('select[name="type"]'); if(!s) return;
  [...s.options].forEach(o=>{ if(o.text.includes(t)) s.value=o.value; });
})();
