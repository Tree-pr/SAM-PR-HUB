/* =====================================================================
 * SAM-PR-HUB v1.0 — 설정 및 데이터 파일 (config.js)
 * 유지보수 시 index.html을 건드리지 않고 이 파일만 수정하세요.
 * ===================================================================== */

window.HUB_CONFIG = {
  APP_VERSION: 'v1.0',
  MANUAL_VERSION: 'v1.0',
  PIN_ENABLED: true,          // 첫 페이지 접속 암호 사용 여부 (Cloudflare Access 병행 권장)
  PIN_CODE: '9735',           // 접속 암호
  OPENING_DATE: '2027-11-16', // 더샘병원 개원 목표일 (YYYY-MM-DD)
  CSV_URLS: {
    schedule: '',             // 01_Schedule 웹 게시 CSV URL
    review: '',               // 02_Review_Alert 웹 게시 CSV URL
    ai: '',                   // 03_AI_News 웹 게시 CSV URL
    compliance: '',           // 04_Compliance_Log 웹 게시 CSV URL
    agency: '',               // 05_Agency_Gate 웹 게시 CSV URL (선택)
    gear: ''                  // 06_Gear_Log 웹 게시 CSV URL (선택)
  }
};

// 초기 샘플 데이터 (시트 연동 전 화면 확인용)
window.HUB_SAMPLE_SHEETS = {
  schedule: [
    { date:'2027-01-08 (금)', title:'닥터샘톡톡 LIVE 방송', series:'LIVE', owner:'홍보팀', status:'LIVE' },
    { date:'2027-01-22 (금)', title:'닥터샘톡톡 LIVE 방송', series:'LIVE', owner:'홍보팀', status:'LIVE' },
    { date:'매주 월 08:30', title:'안양샘병원 부정 리뷰 모니터링', series:'자동 리포트', owner:'Make/Sheets', status:'LIVE' },
    { date:'매주 수 08:30', title:'Premiere Pro · AI 미디어 인사이트', series:'자동 리포트', owner:'Make/Sheets', status:'LIVE' },
    { date:'매주 금 08:30', title:'의료법 · AI · 저작권 규제 브리핑', series:'자동 리포트', owner:'Make/Sheets', status:'LIVE' }
  ],
  review: [
    { date:'2026-11-27', title:'안양샘병원 주간 평판 모니터링 정상', summary:'수집된 언론 보도 점검 결과 민원·의료 안전·서비스 불만 등 특이 부정 이슈는 없으며 모니터링 상태는 정상입니다. 지역 소방서 협력, 나눔 활동 등 긍정 소식이 보도되었습니다.', action_point:'긍정 보도 아카이빙 및 내부 공유|지역사회 협력·사회공헌 홍보 지속|대기·친절도 관련 온라인 리뷰 상시 점검', tags:'#안양샘병원 #평판모니터링 #특이이슈없음', status:'DRAFT' }
  ],
  ai: [
    { date:'2026-11-12', title:'프리미어 AI 생성형 미디어·외부 모델 연동', summary:'프리미어 프로 26.5에서 입으로 낸 소리로 효과음을 구현하는 AI 생성형 미디어 도구가 소개되었으며 파이어플라이 보드 연동으로 외부 모델이 지원됩니다.', action_point:'Premiere Pro 26.5 효과음 효율화 테스트 적용|외부 모델 생성 결과물 저작권·라이선스 사전 확인|AI 음향·영상 소스의 의료광고 심의 기준 점검', tags:'#PremierePro #AI영상 #생성형미디어', status:'DRAFT' }
  ],
  extraCompliance: []
};

const ICONS = [
  { id:'stethoscope', name:'청진기', cat:'기초의료',
    g3d:`<defs><linearGradient id="st_t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="60%" stop-color="#0284C7"/><stop offset="100%" stop-color="#0369A1"/></linearGradient><linearGradient id="st_m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F8FAFC"/><stop offset="50%" stop-color="#CBD5E1"/><stop offset="100%" stop-color="#64748B"/></linearGradient><radialGradient id="st_h" cx="35%" cy="30%"><stop offset="0%" stop-color="#fff"/><stop offset="100%" stop-color="#94A3B8"/></radialGradient></defs>
    <ellipse cx="40" cy="70" rx="22" ry="4" fill="rgba(15,23,42,0.12)"/>
    <path d="M22 14 C16 30,18 42,32 42 C46 42,48 30,42 14" fill="none" stroke="url(#st_m)" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="22" cy="13" r="4.5" fill="#1E293B"/><circle cx="42" cy="13" r="4.5" fill="#1E293B"/>
    <path d="M32 42 C32 56,22 58,28 65 C34 71,52 67,56 54 C58 46,56 42,56 40" fill="none" stroke="url(#st_t)" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M32 42 C32 56,22 58,28 65" fill="none" stroke="#BAE6FD" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
    <circle cx="56" cy="36" r="10.5" fill="url(#st_m)" stroke="#475569" stroke-width="1.2"/>
    <circle cx="56" cy="36" r="6.8" fill="url(#st_h)"/><circle cx="56" cy="36" r="2.8" fill="#0284C7"/>`,
    flat:`<path d="M22 14 C16 30,18 42,32 42 C46 42,48 30,42 14" fill="none" stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="22" cy="13" r="4" fill="#334155"/><circle cx="42" cy="13" r="4" fill="#334155"/>
    <path d="M32 42 C32 56,22 58,28 65 C34 71,52 67,56 54 L56 40" fill="none" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round"/>
    <circle cx="56" cy="36" r="10" fill="#CBD5E1"/><circle cx="56" cy="36" r="5.5" fill="#0EA5E9"/>` },

  { id:'syringe', name:'주사기', cat:'기초의료',
    g3d:`<defs><linearGradient id="sy_b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E0F2FE"/><stop offset="50%" stop-color="#BAE6FD"/><stop offset="100%" stop-color="#7DD3FC"/></linearGradient><linearGradient id="sy_r" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#DC2626"/></linearGradient></defs>
    <ellipse cx="40" cy="70" rx="20" ry="4" fill="rgba(15,23,42,0.12)"/>
    <g transform="rotate(-45 40 40)">
      <rect x="37" y="4" width="6" height="16" rx="2" fill="#94A3B8"/><rect x="30" y="18" width="20" height="4.5" rx="2" fill="#CBD5E1"/>
      <rect x="31" y="22" width="18" height="32" rx="3" fill="url(#sy_b)" stroke="#64748B" stroke-width="1"/>
      <rect x="32.5" y="37" width="15" height="16" rx="2" fill="url(#sy_r)"/>
      <rect x="33.5" y="24" width="3.5" height="27" rx="1.5" fill="#fff" opacity="0.7"/>
      <line x1="31" y1="29" x2="36" y2="29" stroke="#475569" stroke-width="1.2"/><line x1="31" y1="35" x2="38" y2="35" stroke="#475569" stroke-width="1.2"/><line x1="31" y1="41" x2="36" y2="41" stroke="#475569" stroke-width="1.2"/>
      <rect x="35" y="54" width="10" height="6" rx="1.5" fill="#0D9488"/>
      <line x1="40" y1="60" x2="40" y2="75" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/>
    </g>`,
    flat:`<g transform="rotate(-45 40 40)">
      <rect x="37" y="6" width="6" height="14" rx="2" fill="#94A3B8"/><rect x="29" y="18" width="22" height="5" rx="2.5" fill="#64748B"/>
      <rect x="31" y="23" width="18" height="31" rx="3" fill="#E0F2FE"/><rect x="31" y="38" width="18" height="16" rx="2" fill="#F43F5E"/>
      <rect x="35" y="54" width="10" height="6" rx="1.5" fill="#14B8A6"/><rect x="38.5" y="60" width="3" height="14" rx="1.5" fill="#94A3B8"/>
    </g>` },

  { id:'thermometer', name:'체온계', cat:'기초의료',
    g3d:`<defs><linearGradient id="th_w" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="70%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient><linearGradient id="th_b" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs>
    <ellipse cx="40" cy="70" rx="18" ry="3.5" fill="rgba(15,23,42,0.12)"/>
    <g transform="rotate(42 40 40)">
      <path d="M31 16 C31 9,49 9,49 16 L46 58 C45 64,35 64,34 58 Z" fill="url(#th_w)" stroke="#CBD5E1" stroke-width="1"/>
      <path d="M31 16 C31 9,49 9,49 16 L49 20 L31 20 Z" fill="url(#th_b)"/>
      <rect x="34.5" y="25" width="11" height="19" rx="2.5" fill="#CBD5E1" stroke="#64748B" stroke-width="1"/>
      <rect x="36" y="27" width="8" height="15" rx="1.5" fill="#BBF7D0"/>
      <circle cx="40" cy="49" r="2.8" fill="#64748B"/>
      <path d="M35.5 58 L44.5 58 L43 66 C42 69,38 69,37 66 Z" fill="url(#th_b)"/>
      <ellipse cx="40" cy="68.5" rx="2.6" ry="3.2" fill="#94A3B8"/>
    </g>`,
    flat:`<g transform="rotate(42 40 40)">
      <rect x="31" y="10" width="18" height="48" rx="9" fill="#0EA5E9"/>
      <rect x="34" y="16" width="12" height="32" rx="6" fill="#FFFFFF"/>
      <rect x="36.5" y="22" width="7" height="15" rx="2" fill="#2DD4BF"/>
      <circle cx="40" cy="42" r="2.5" fill="#334155"/>
      <rect x="37" y="57" width="6" height="11" rx="3" fill="#38BDF8"/>
    </g>` },

  { id:'bandage', name:'롤 붕대', cat:'기초의료',
    g3d:`<defs><linearGradient id="bn_1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEF3C7"/><stop offset="60%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#D6C4A5"/></linearGradient><linearGradient id="bn_2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FFFBEB"/><stop offset="100%" stop-color="#E7D7BC"/></linearGradient></defs>
    <ellipse cx="40" cy="67" rx="26" ry="5" fill="rgba(15,23,42,0.12)"/>
    <path d="M10 56 L38 42 L68 55 L34 69 Z" fill="url(#bn_2)" stroke="#D6C4A5" stroke-width="1"/>
    <ellipse cx="48" cy="36" rx="18" ry="20" fill="url(#bn_1)" stroke="#CBB692" stroke-width="1"/>
    <path d="M22 25 L48 16 C59 16,66 25,66 36 C66 47,58 55,48 56 L22 46 Z" fill="url(#bn_2)" stroke="#CBB692" stroke-width="1"/>
    <ellipse cx="26" cy="35" rx="14" ry="18" fill="#F5EBD6" stroke="#CBB692" stroke-width="1"/>
    <ellipse cx="26" cy="35" rx="6" ry="8" fill="#A68A64"/>`,
    flat:`<rect x="12" y="49" width="42" height="14" rx="5" fill="#FDE68A"/>
    <rect x="24" y="18" width="40" height="36" rx="12" fill="#FEF3C7"/>
    <ellipse cx="32" cy="36" rx="14" ry="18" fill="#F5E1A4"/>
    <ellipse cx="32" cy="36" rx="6" ry="8" fill="#D97706" opacity="0.45"/>` },

  { id:'pills', name:'알약 (2색)', cat:'기초의료',
    g3d:`<defs><linearGradient id="pl_r" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FF6B6B"/><stop offset="55%" stop-color="#DC2626"/><stop offset="100%" stop-color="#991B1B"/></linearGradient><linearGradient id="pl_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="70%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient></defs>
    <ellipse cx="39" cy="64" rx="28" ry="6" fill="rgba(15,23,42,0.14)"/>
    <ellipse cx="50" cy="48" rx="18" ry="13" fill="#CBD5E1"/>
    <ellipse cx="50" cy="42" rx="18" ry="13" fill="url(#pl_w)" stroke="#CBD5E1" stroke-width="0.8"/>
    <line x1="34" y1="36" x2="66" y2="48" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="29" cy="43" rx="18" ry="13" fill="#991B1B"/>
    <ellipse cx="29" cy="37" rx="18" ry="13" fill="url(#pl_r)"/>
    <ellipse cx="24" cy="31" rx="8" ry="3" fill="#fff" opacity="0.42"/>
    <line x1="14" y1="43" x2="44" y2="31" stroke="#7F1D1D" stroke-width="2.4" stroke-linecap="round"/>`,
    flat:`<circle cx="51" cy="44" r="17" fill="#E2E8F0"/><line x1="39" y1="33" x2="63" y2="55" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="30" cy="36" r="18" fill="#EF4444"/><line x1="18" y1="47" x2="42" y2="25" stroke="#FECACA" stroke-width="3.5" stroke-linecap="round"/>` },

  { id:'glasses', name:'메디컬 안경', cat:'기초의료',
    g3d:`<defs><linearGradient id="gl_b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0369A1"/></linearGradient></defs>
    <ellipse cx="40" cy="64" rx="28" ry="5" fill="rgba(15,23,42,0.12)"/>
    <path d="M12 34 L24 19 C26 17,29 18,30 20" fill="none" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M68 34 L56 19 C54 17,51 18,50 20" fill="none" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
    <rect x="9" y="31" width="25" height="22" rx="9" fill="#E0F2FE" fill-opacity="0.7" stroke="url(#gl_b)" stroke-width="5.2"/>
    <rect x="46" y="31" width="25" height="22" rx="9" fill="#E0F2FE" fill-opacity="0.7" stroke="url(#gl_b)" stroke-width="5.2"/>
    <path d="M34 40 Q40 34 46 40" fill="none" stroke="url(#gl_b)" stroke-width="5" stroke-linecap="round"/>
    <line x1="15" y1="36" x2="21" y2="43" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    <line x1="52" y1="36" x2="58" y2="43" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>`,
    flat:`<rect x="9" y="30" width="25" height="23" rx="10" fill="#BAE6FD" stroke="#0284C7" stroke-width="5"/>
    <rect x="46" y="30" width="25" height="23" rx="10" fill="#BAE6FD" stroke="#0284C7" stroke-width="5"/>
    <path d="M34 40 Q40 35 46 40" fill="none" stroke="#0284C7" stroke-width="5" stroke-linecap="round"/>
    <path d="M12 32 L22 18 M68 32 L58 18" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>` },

  { id:'scissors', name:'수술 가위', cat:'기초의료',
    g3d:`<defs><linearGradient id="sc_m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F8FAFC"/><stop offset="45%" stop-color="#CBD5E1"/><stop offset="100%" stop-color="#475569"/></linearGradient></defs>
    <ellipse cx="40" cy="69" rx="22" ry="4" fill="rgba(15,23,42,0.12)"/>
    <g transform="rotate(35 40 40)">
      <path d="M36 10 L42 42 L36 42 Z" fill="url(#sc_m)" stroke="#475569" stroke-width="0.9"/>
      <path d="M44 10 L38 42 L44 42 Z" fill="url(#sc_m)" stroke="#475569" stroke-width="0.9"/>
      <circle cx="40" cy="40" r="3" fill="#334155"/><circle cx="40" cy="40" r="1.2" fill="#E2E8F0"/>
      <circle cx="29" cy="56" r="9.5" fill="none" stroke="url(#sc_m)" stroke-width="4.8"/>
      <circle cx="51" cy="56" r="9.5" fill="none" stroke="url(#sc_m)" stroke-width="4.8"/>
      <line x1="38" y1="42" x2="32" y2="49" stroke="#64748B" stroke-width="4.5"/>
      <line x1="42" y1="42" x2="48" y2="49" stroke="#64748B" stroke-width="4.5"/>
    </g>`,
    flat:`<g transform="rotate(35 40 40)">
      <path d="M35 12 L42 42 L36 42 Z" fill="#94A3B8"/><path d="M45 12 L38 42 L44 42 Z" fill="#CBD5E1"/>
      <circle cx="40" cy="40" r="3.5" fill="#475569"/>
      <circle cx="29" cy="56" r="9" fill="none" stroke="#64748B" stroke-width="4.5"/>
      <circle cx="51" cy="56" r="9" fill="none" stroke="#0EA5E9" stroke-width="4.5"/>
    </g>` },

  { id:'ampoule', name:'유리 앰플', cat:'기초의료',
    g3d:`<defs><linearGradient id="am_g" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#D97706"/><stop offset="32%" stop-color="#FBBF24"/><stop offset="68%" stop-color="#B45309"/><stop offset="100%" stop-color="#78350F"/></linearGradient></defs>
    <ellipse cx="40" cy="69" rx="14" ry="4" fill="rgba(15,23,42,0.16)"/>
    <path d="M34 14 C34 9,46 9,46 14 L44 27 L52 34 L52 63 C52 67,47 69,40 69 C33 69,28 67,28 63 L28 34 L36 27 Z" fill="url(#am_g)" stroke="#92400E" stroke-width="0.8"/>
    <ellipse cx="40" cy="44" rx="11.5" ry="2.5" fill="#FDE68A" opacity="0.65"/>
    <rect x="36" y="25.5" width="8" height="2.4" rx="1" fill="#FEF3C7"/>
    <rect x="32.5" y="34" width="3.5" height="27" rx="1.7" fill="#fff" opacity="0.55"/>
    <rect x="37" y="13" width="2.2" height="10" rx="1" fill="#fff" opacity="0.6"/>`,
    flat:`<path d="M35 13 C35 9,45 9,45 13 L43 26 L52 34 L52 63 C52 66,47 68,40 68 C33 68,28 66,28 63 L28 34 L37 26 Z" fill="#F59E0B"/>
    <rect x="30" y="45" width="20" height="19" rx="4" fill="#D97706"/>
    <rect x="35" y="24" width="10" height="3" rx="1.5" fill="#FEF3C7"/>` },

  { id:'mask', name:'덴탈 마스크', cat:'기초의료',
    g3d:`<defs><linearGradient id="mk_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BAE6FD"/><stop offset="50%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs>
    <ellipse cx="40" cy="64" rx="28" ry="4.5" fill="rgba(15,23,42,0.12)"/>
    <path d="M16 25 C4 20,4 50,16 51" fill="none" stroke="#CBD5E1" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M64 25 C76 20,76 50,64 51" fill="none" stroke="#CBD5E1" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M15 24 Q40 16 65 24 L62 54 Q40 63 18 54 Z" fill="url(#mk_b)" stroke="#0284C7" stroke-width="0.9"/>
    <path d="M18 33 Q40 27 62 33" fill="none" stroke="#E0F2FE" stroke-width="2" opacity="0.8"/>
    <path d="M17 42 Q40 36 63 42" fill="none" stroke="#0369A1" stroke-width="1.8" opacity="0.45"/>
    <path d="M19 50 Q40 44 61 50" fill="none" stroke="#0369A1" stroke-width="1.8" opacity="0.45"/>`,
    flat:`<path d="M16 27 C6 23,6 50,16 50 M64 27 C74 23,74 50,64 50" fill="none" stroke="#CBD5E1" stroke-width="3.8"/>
    <path d="M15 24 Q40 17 65 24 L62 54 Q40 62 18 54 Z" fill="#38BDF8"/>
    <path d="M21 34 Q40 29 59 34 M20 43 Q40 38 60 43" fill="none" stroke="#BAE6FD" stroke-width="2.5" stroke-linecap="round"/>` },

  { id:'heart', name:'심장·심전도', cat:'진료과',
    g3d:`<defs><radialGradient id="ht_r" cx="35%" cy="30%"><stop offset="0%" stop-color="#FDA4AF"/><stop offset="45%" stop-color="#F43F5E"/><stop offset="100%" stop-color="#9F1239"/></radialGradient></defs>
    <ellipse cx="40" cy="68" rx="20" ry="4" fill="rgba(159,18,57,0.18)"/>
    <path d="M40 64 C14 47,11 26,24 19 C32 15,38 20,40 25 C42 20,48 15,56 19 C69 26,66 47,40 64 Z" fill="url(#ht_r)"/>
    <ellipse cx="26" cy="27" rx="5.5" ry="3.2" fill="#fff" opacity="0.45" transform="rotate(-25 26 27)"/>
    <polyline points="14,41 28,41 33,30 40,51 47,33 52,41 66,41" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    flat:`<path d="M40 64 C14 47,11 26,24 19 C32 15,38 20,40 25 C42 20,48 15,56 19 C69 26,66 47,40 64 Z" fill="#FB7185"/>
    <polyline points="14,41 28,41 33,30 40,50 47,33 52,41 66,41" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },

  { id:'lungs', name:'폐·호흡기', cat:'진료과',
    g3d:`<defs><linearGradient id="lg_p" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FECDD3"/><stop offset="55%" stop-color="#F472B6"/><stop offset="100%" stop-color="#BE185D"/></linearGradient></defs>
    <path d="M40 12 L40 34 M40 34 L28 42 M40 34 L52 42" fill="none" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
    <path d="M35 28 C21 26,11 40,12 56 C13 65,24 66,31 59 C35 55,36 42,35 28 Z" fill="url(#lg_p)"/>
    <path d="M45 28 C59 26,69 40,68 56 C67 65,56 66,49 59 C45 55,44 42,45 28 Z" fill="url(#lg_p)"/>`,
    flat:`<path d="M40 13 L40 35 M40 34 L27 42 M40 34 L53 42" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
    <path d="M35 29 C20 26,11 40,13 57 C14 66,26 65,33 57 Z" fill="#F472B6"/>
    <path d="M45 29 C60 26,69 40,67 57 C66 66,54 65,47 57 Z" fill="#FB7185"/>` },

  { id:'brain', name:'뇌·신경', cat:'진료과',
    g3d:`<defs><radialGradient id="br_p" cx="35%" cy="30%"><stop offset="0%" stop-color="#DDD6FE"/><stop offset="60%" stop-color="#A78BFA"/><stop offset="100%" stop-color="#6D28D9"/></radialGradient></defs>
    <path d="M28 57 C16 57,12 43,19 36 C16 26,25 18,34 21 C38 14,50 15,52 24 C63 23,67 34,62 43 C66 53,55 61,44 58 Z" fill="url(#br_p)"/>
    <path d="M40 20 L40 58 M26 36 Q33 32 37 40 M54 34 Q47 38 44 46" fill="none" stroke="#EDE9FE" stroke-width="2.6" stroke-linecap="round"/>`,
    flat:`<path d="M27 57 C15 57,11 43,19 36 C16 25,26 17,35 21 C39 14,51 15,53 24 C64 23,67 35,62 43 C66 54,54 61,44 58 Z" fill="#A78BFA"/>
    <path d="M40 20 L40 58 M27 38 Q33 33 37 40 M53 34 Q46 39 44 46" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>` },

  { id:'stomach', name:'위·소화기', cat:'진료과',
    g3d:`<defs><linearGradient id="sm_o" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDE68A"/><stop offset="45%" stop-color="#FB923C"/><stop offset="100%" stop-color="#C2410C"/></linearGradient></defs>
    <path d="M35 12 L35 24 C56 22,64 38,56 54 C48 67,25 65,20 53 C17 44,24 38,31 40 C37 41,40 36,36 28" fill="none" stroke="url(#sm_o)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 26 C53 30,55 43,49 52" fill="none" stroke="#FFEDD5" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
    flat:`<path d="M34 12 L34 25 C55 22,63 38,55 54 C47 66,24 64,20 53 C17 44,25 38,32 40" fill="none" stroke="#FB923C" stroke-width="15" stroke-linecap="round"/>
    <circle cx="48" cy="36" r="3" fill="#FFEDD5"/>` },

  { id:'bone', name:'뼈·정형외과', cat:'진료과',
    g3d:`<defs><linearGradient id="bo_w" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="65%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient></defs>
    <g transform="rotate(-40 40 40)">
      <path d="M33 22 L47 22 L47 58 L33 58 Z" fill="url(#bo_w)"/>
      <circle cx="32" cy="19" r="9" fill="url(#bo_w)"/><circle cx="48" cy="19" r="9" fill="url(#bo_w)"/>
      <circle cx="32" cy="61" r="9" fill="url(#bo_w)"/><circle cx="48" cy="61" r="9" fill="url(#bo_w)"/>
    </g>`,
    flat:`<g transform="rotate(-40 40 40)">
      <rect x="33" y="20" width="14" height="40" fill="#CBD5E1"/>
      <circle cx="32" cy="19" r="9" fill="#E2E8F0"/><circle cx="48" cy="19" r="9" fill="#E2E8F0"/>
      <circle cx="32" cy="61" r="9" fill="#E2E8F0"/><circle cx="48" cy="61" r="9" fill="#E2E8F0"/>
    </g>` },

  { id:'tooth', name:'치아·치과', cat:'진료과',
    g3d:`<defs><linearGradient id="tt_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="65%" stop-color="#E0F2FE"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient></defs>
    <ellipse cx="40" cy="68" rx="18" ry="4" fill="rgba(15,23,42,0.1)"/>
    <path d="M22 24 C22 14,34 14,40 19 C46 14,58 14,58 24 C58 38,53 50,49 62 C47 67,43 65,42 54 L40 44 L38 54 C37 65,33 67,31 62 C27 50,22 38,22 24 Z" fill="url(#tt_w)" stroke="#CBD5E1" stroke-width="1"/>
    <ellipse cx="30" cy="24" rx="4" ry="7" fill="#fff" opacity="0.8"/>`,
    flat:`<path d="M22 24 C22 14,34 14,40 19 C46 14,58 14,58 24 C58 38,53 50,49 62 C47 67,43 65,42 54 L40 44 L38 54 C37 65,33 67,31 62 C27 50,22 38,22 24 Z" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2.5"/>` },

  { id:'eye', name:'눈·안과', cat:'진료과',
    g3d:`<defs><radialGradient id="ey_i" cx="38%" cy="35%"><stop offset="0%" stop-color="#7DD3FC"/><stop offset="60%" stop-color="#0284C7"/><stop offset="100%" stop-color="#0C4A6E"/></radialGradient></defs>
    <path d="M10 40 Q40 12 70 40 Q40 68 10 40 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
    <circle cx="40" cy="40" r="14" fill="url(#ey_i)"/>
    <circle cx="40" cy="40" r="6.5" fill="#0F172A"/>
    <circle cx="35" cy="34" r="3.4" fill="#fff"/>`,
    flat:`<path d="M10 40 Q40 14 70 40 Q40 66 10 40 Z" fill="#E0F2FE"/>
    <circle cx="40" cy="40" r="13" fill="#0EA5E9"/><circle cx="40" cy="40" r="6" fill="#0F172A"/><circle cx="35" cy="35" r="3" fill="#fff"/>` },

  { id:'ear', name:'귀·이비인후과', cat:'진료과',
    g3d:`<defs><linearGradient id="ea_s" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDE68A"/><stop offset="60%" stop-color="#FDBA74"/><stop offset="100%" stop-color="#EA580C"/></linearGradient></defs>
    <path d="M27 32 C27 12,56 12,57 32 C58 46,47 50,45 59 C43 68,31 68,29 58" fill="none" stroke="url(#ea_s)" stroke-width="9" stroke-linecap="round"/>
    <path d="M35 31 C35 23,49 23,49 32 C49 40,39 42,39 50" fill="none" stroke="#FFF7ED" stroke-width="3.5" stroke-linecap="round"/>`,
    flat:`<path d="M27 32 C27 12,56 12,57 32 C58 46,47 50,45 59 C43 68,31 68,29 58" fill="none" stroke="#FB923C" stroke-width="9" stroke-linecap="round"/>
    <path d="M35 31 C35 23,49 23,49 32 C49 40,39 42,39 50" fill="none" stroke="#FFEDD5" stroke-width="3.5" stroke-linecap="round"/>` },

  { id:'kidney', name:'신장·비뇨기', cat:'진료과',
    g3d:`<defs><linearGradient id="kd_r" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCA5A5"/><stop offset="60%" stop-color="#B91C1C"/><stop offset="100%" stop-color="#7F1D1D"/></linearGradient></defs>
    <path d="M34 39 C34 34,26 16,16 22 C7 28,9 54,22 57 C30 59,34 46,34 39 Z" fill="url(#kd_r)"/>
    <path d="M46 39 C46 34,54 16,64 22 C73 28,71 54,58 57 C50 59,46 46,46 39 Z" fill="url(#kd_r)"/>
    <path d="M33 43 L38 66 M47 43 L42 66" stroke="#F59E0B" stroke-width="3.2" stroke-linecap="round"/>`,
    flat:`<path d="M34 39 C34 34,26 16,16 22 C7 28,9 54,22 57 C30 59,34 46,34 39 Z" fill="#DC2626"/>
    <path d="M46 39 C46 34,54 16,64 22 C73 28,71 54,58 57 C50 59,46 46,46 39 Z" fill="#EF4444"/>
    <path d="M33 43 L38 65 M47 43 L42 65" stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"/>` },

  { id:'stroller', name:'유모차·소아', cat:'소아모성',
    g3d:`<defs><linearGradient id="sl_p" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDA4AF"/><stop offset="100%" stop-color="#E11D48"/></linearGradient></defs>
    <ellipse cx="42" cy="68" rx="22" ry="4" fill="rgba(15,23,42,0.12)"/>
    <path d="M12 22 L21 22 L30 48" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
    <path d="M26 36 L60 36 C60 51,49 56,43 56 C33 56,26 48,26 36 Z" fill="#A78BFA"/>
    <path d="M42 36 L42 18 C54 18,61 26,61 36 Z" fill="url(#sl_p)"/>
    <circle cx="31" cy="60" r="7" fill="#334155"/><circle cx="31" cy="60" r="3" fill="#FDE047"/>
    <circle cx="53" cy="60" r="7" fill="#334155"/><circle cx="53" cy="60" r="3" fill="#FDE047"/>`,
    flat:`<path d="M12 23 L21 23 L30 47" fill="none" stroke="#F43F5E" stroke-width="4" stroke-linecap="round"/>
    <path d="M26 36 L60 36 C60 51,50 56,43 56 C33 56,26 48,26 36 Z" fill="#A78BFA"/>
    <path d="M42 36 L42 18 C54 18,61 26,61 36 Z" fill="#FB7185"/>
    <circle cx="31" cy="60" r="6.5" fill="#475569"/><circle cx="53" cy="60" r="6.5" fill="#475569"/>` },

  { id:'bottle', name:'젖병·영유아', cat:'소아모성',
    g3d:`<defs><linearGradient id="bt_y" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEF3C7"/><stop offset="60%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#D97706"/></linearGradient></defs>
    <g transform="rotate(28 40 40)">
      <path d="M35 12 C35 8,45 8,45 12 L47 21 L33 21 Z" fill="#FDE68A"/>
      <rect x="28" y="21" width="24" height="7" rx="3" fill="#0EA5E9"/>
      <rect x="26" y="28" width="28" height="39" rx="7" fill="url(#bt_y)" stroke="#D97706" stroke-width="0.9"/>
      <rect x="29" y="31" width="5" height="32" rx="2.5" fill="#fff" opacity="0.6"/>
      <line x1="44" y1="38" x2="52" y2="38" stroke="#92400E" stroke-width="2"/><line x1="44" y1="47" x2="52" y2="47" stroke="#92400E" stroke-width="2"/>
    </g>`,
    flat:`<g transform="rotate(28 40 40)">
      <path d="M35 12 C35 8,45 8,45 12 L47 21 L33 21 Z" fill="#FDE68A"/>
      <rect x="28" y="21" width="24" height="7" rx="3" fill="#38BDF8"/>
      <rect x="26" y="28" width="28" height="39" rx="7" fill="#FBBF24"/>
      <rect x="26" y="45" width="28" height="22" rx="6" fill="#F59E0B"/>
    </g>` },

  { id:'baby', name:'소아·어린이', cat:'소아모성',
    g3d:`<defs><radialGradient id="bb_f" cx="40%" cy="35%"><stop offset="0%" stop-color="#FFE4C4"/><stop offset="100%" stop-color="#FDBA74"/></radialGradient></defs>
    <circle cx="17" cy="42" r="6" fill="#FDBA74"/><circle cx="63" cy="42" r="6" fill="#FDBA74"/>
    <circle cx="40" cy="41" r="22" fill="url(#bb_f)"/>
    <path d="M18 35 C20 15,58 14,62 35 C54 27,43 24,38 30 C31 24,23 28,18 35 Z" fill="#B91C1C"/>
    <circle cx="32" cy="42" r="2.8" fill="#1E293B"/><circle cx="48" cy="42" r="2.8" fill="#1E293B"/>
    <ellipse cx="27" cy="47" rx="4" ry="2.2" fill="#FB7185" opacity="0.5"/><ellipse cx="53" cy="47" rx="4" ry="2.2" fill="#FB7185" opacity="0.5"/>
    <path d="M33 50 Q40 57 47 50" fill="none" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/>`,
    flat:`<circle cx="17" cy="42" r="6" fill="#FDE2E4"/><circle cx="63" cy="42" r="6" fill="#FDE2E4"/>
    <circle cx="40" cy="41" r="22" fill="#FEE2E2"/>
    <path d="M18 35 C20 15,58 14,62 35 C52 25,32 23,18 35 Z" fill="#EF4444"/>
    <circle cx="32" cy="42" r="2.8" fill="#334155"/><circle cx="48" cy="42" r="2.8" fill="#334155"/>
    <path d="M33 50 Q40 57 47 50" fill="#FB7185"/>` },

  { id:'bandaid', name:'반창고·케어', cat:'소아모성',
    g3d:`<defs><linearGradient id="ba_s" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient></defs>
    <g transform="rotate(-40 40 40)">
      <rect x="11" y="29" width="58" height="22" rx="11" fill="url(#ba_s)" stroke="#D97706" stroke-width="0.8"/>
      <rect x="29" y="29" width="22" height="22" fill="#FFFBEB"/>
      <circle cx="20" cy="36" r="1.8" fill="#B45309"/><circle cx="20" cy="44" r="1.8" fill="#B45309"/>
      <circle cx="60" cy="36" r="1.8" fill="#B45309"/><circle cx="60" cy="44" r="1.8" fill="#B45309"/>
    </g>`,
    flat:`<g transform="rotate(-40 40 40)">
      <rect x="11" y="29" width="58" height="22" rx="11" fill="#FDBA74"/>
      <rect x="29" y="29" width="22" height="22" fill="#FFEDD5"/>
      <circle cx="20" cy="40" r="2" fill="#EA580C"/><circle cx="60" cy="40" r="2" fill="#EA580C"/>
    </g>` },

  { id:'hospital', name:'병원 건물', cat:'병원장비',
    g3d:`<defs><linearGradient id="hp_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient></defs>
    <rect x="10" y="30" width="16" height="36" rx="2" fill="#94A3B8"/><rect x="54" y="30" width="16" height="36" rx="2" fill="#94A3B8"/>
    <rect x="22" y="14" width="36" height="52" rx="3" fill="url(#hp_w)" stroke="#94A3B8" stroke-width="1"/>
    <rect x="20" y="11" width="40" height="6" rx="2" fill="#0F766E"/>
    <rect x="37" y="21" width="6" height="16" rx="1.5" fill="#EF4444"/><rect x="32" y="26" width="16" height="6" rx="1.5" fill="#EF4444"/>
    <rect x="28" y="43" width="8" height="6" rx="1" fill="#38BDF8"/><rect x="44" y="43" width="8" height="6" rx="1" fill="#38BDF8"/>
    <rect x="34" y="53" width="12" height="13" rx="2" fill="#0284C7"/>`,
    flat:`<rect x="10" y="31" width="16" height="35" rx="3" fill="#99F6E4"/><rect x="54" y="31" width="16" height="35" rx="3" fill="#99F6E4"/>
    <rect x="22" y="15" width="36" height="51" rx="3" fill="#E0F2FE"/><rect x="20" y="11" width="40" height="7" rx="3" fill="#14B8A6"/>
    <rect x="37" y="22" width="6" height="14" rx="1.5" fill="#F43F5E"/><rect x="33" y="26" width="14" height="6" rx="1.5" fill="#F43F5E"/>
    <rect x="33" y="51" width="14" height="15" rx="2" fill="#0EA5E9"/>` },

  { id:'ambulance', name:'구급차', cat:'병원장비',
    g3d:`<rect x="9" y="28" width="42" height="27" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
    <path d="M51 34 L64 34 L71 45 L71 55 L51 55 Z" fill="#BAE6FD" stroke="#64748B" stroke-width="1"/>
    <rect x="9" y="45" width="62" height="6" fill="#EF4444"/>
    <rect x="27" y="31" width="5" height="12" rx="1" fill="#EF4444"/><rect x="23.5" y="34.5" width="12" height="5" rx="1" fill="#EF4444"/>
    <rect x="38" y="21" width="9" height="7" rx="3" fill="#F43F5E"/>
    <circle cx="24" cy="57" r="7.5" fill="#1E293B"/><circle cx="24" cy="57" r="3" fill="#E2E8F0"/>
    <circle cx="58" cy="57" r="7.5" fill="#1E293B"/><circle cx="58" cy="57" r="3" fill="#E2E8F0"/>`,
    flat:`<rect x="9" y="28" width="42" height="27" rx="5" fill="#E0F2FE"/>
    <path d="M51 34 L64 34 L71 45 L71 55 L51 55 Z" fill="#7DD3FC"/>
    <rect x="9" y="44" width="62" height="6" fill="#FB7185"/>
    <rect x="27" y="31" width="5" height="11" rx="1" fill="#F43F5E"/><rect x="24" y="34" width="11" height="5" rx="1" fill="#F43F5E"/>
    <rect x="39" y="22" width="8" height="6" rx="3" fill="#F43F5E"/>
    <circle cx="24" cy="57" r="7" fill="#334155"/><circle cx="58" cy="57" r="7" fill="#334155"/>` },

  { id:'medkit', name:'구급상자', cat:'병원장비',
    g3d:`<defs><linearGradient id="md_r" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#BE123C"/></linearGradient></defs>
    <path d="M29 25 L29 19 C29 16,32 14,35 14 L45 14 C48 14,51 16,51 19 L51 25" fill="none" stroke="#64748B" stroke-width="5"/>
    <rect x="11" y="24" width="58" height="42" rx="9" fill="url(#md_r)"/>
    <rect x="35" y="33" width="10" height="24" rx="2" fill="#fff"/><rect x="28" y="40" width="24" height="10" rx="2" fill="#fff"/>`,
    flat:`<path d="M29 25 L29 18 C29 16,32 14,35 14 L45 14 C48 14,51 16,51 18 L51 25" fill="none" stroke="#94A3B8" stroke-width="5"/>
    <rect x="11" y="24" width="58" height="42" rx="10" fill="#F43F5E"/>
    <rect x="35" y="33" width="10" height="24" rx="2" fill="#fff"/><rect x="28" y="40" width="24" height="10" rx="2" fill="#fff"/>` },

  { id:'blood', name:'혈액팩·헌혈', cat:'병원장비',
    g3d:`<defs><linearGradient id="bl_d" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCA5A5"/><stop offset="45%" stop-color="#DC2626"/><stop offset="100%" stop-color="#7F1D1D"/></linearGradient></defs>
    <path d="M40 12 C40 12,18 36,18 50 C18 62,28 70,40 70 C52 70,62 62,62 50 C62 36,40 12,40 12 Z" fill="url(#bl_d)"/>
    <ellipse cx="30" cy="45" rx="4" ry="9" fill="#fff" opacity="0.38" transform="rotate(14 30 45)"/>
    <rect x="36" y="43" width="8" height="16" rx="1.5" fill="#fff"/><rect x="32" y="47" width="16" height="8" rx="1.5" fill="#fff"/>`,
    flat:`<path d="M40 12 C40 12,18 36,18 50 C18 62,28 70,40 70 C52 70,62 62,62 50 C62 36,40 12,40 12 Z" fill="#EF4444"/>
    <rect x="36" y="43" width="8" height="16" rx="1.5" fill="#fff"/><rect x="32" y="47" width="16" height="8" rx="1.5" fill="#fff"/>` },

  { id:'microscope', name:'현미경·검사', cat:'병원장비',
    g3d:`<rect x="18" y="61" width="44" height="8" rx="4" fill="#334155"/>
    <path d="M51 61 C62 54,61 31,45 27" fill="none" stroke="#0284C7" stroke-width="6.5" stroke-linecap="round"/>
    <g transform="rotate(24 38 30)"><rect x="31" y="10" width="12" height="31" rx="3" fill="#CBD5E1" stroke="#475569" stroke-width="1"/><rect x="30" y="38" width="14" height="6" rx="2" fill="#0F766E"/></g>
    <rect x="20" y="48" width="26" height="4.5" rx="2" fill="#0284C7"/>`,
    flat:`<rect x="18" y="61" width="44" height="7" rx="3.5" fill="#475569"/>
    <path d="M51 61 C62 54,61 31,45 27" fill="none" stroke="#0EA5E9" stroke-width="6.5" stroke-linecap="round"/>
    <g transform="rotate(24 38 30)"><rect x="31" y="11" width="12" height="30" rx="3" fill="#94A3B8"/><rect x="30" y="38" width="14" height="6" rx="2" fill="#14B8A6"/></g>
    <rect x="20" y="48" width="26" height="4.5" rx="2" fill="#38BDF8"/>` },

  { id:'camera', name:'촬영 카메라', cat:'홍보심의',
    g3d:`<defs><linearGradient id="cm_t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2DD4BF"/><stop offset="100%" stop-color="#0F766E"/></linearGradient></defs>
    <rect x="12" y="25" width="42" height="32" rx="8" fill="url(#cm_t)"/>
    <path d="M54 34 L69 26 L69 56 L54 48 Z" fill="#6366F1"/>
    <rect x="20" y="16" width="25" height="6" rx="3" fill="#F43F5E"/>
    <rect x="21" y="33" width="21" height="15" rx="3" fill="#E0F2FE"/>
    <circle cx="48" cy="31" r="2.8" fill="#FDE047"/>`,
    flat:`<rect x="12" y="25" width="42" height="32" rx="8" fill="#14B8A6"/>
    <path d="M54 34 L69 26 L69 56 L54 48 Z" fill="#818CF8"/>
    <rect x="20" y="16" width="25" height="6" rx="3" fill="#FB7185"/>
    <rect x="20" y="33" width="20" height="15" rx="3" fill="#CCFBF1"/>` },

  { id:'mic', name:'LIVE 마이크', cat:'홍보심의',
    g3d:`<defs><linearGradient id="mc_y" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDE047"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient></defs>
    <rect x="29" y="12" width="22" height="34" rx="11" fill="url(#mc_y)"/>
    <path d="M29 31 L51 31 M29 22 L38 22 M42 22 L51 22" stroke="#92400E" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M21 33 C21 48,59 48,59 33" fill="none" stroke="#6366F1" stroke-width="5" stroke-linecap="round"/>
    <line x1="40" y1="48" x2="40" y2="62" stroke="#6366F1" stroke-width="5"/>
    <line x1="27" y1="64" x2="53" y2="64" stroke="#4F46E5" stroke-width="5" stroke-linecap="round"/>`,
    flat:`<rect x="29" y="12" width="22" height="34" rx="11" fill="#FBBF24"/>
    <path d="M21 33 C21 48,59 48,59 33" fill="none" stroke="#818CF8" stroke-width="5" stroke-linecap="round"/>
    <line x1="40" y1="48" x2="40" y2="63" stroke="#818CF8" stroke-width="5"/>
    <rect x="27" y="61" width="26" height="6" rx="3" fill="#6366F1"/>` },

  { id:'ai', name:'AI 생성 배지', cat:'홍보심의',
    g3d:`<defs><linearGradient id="ai_p" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F472B6"/><stop offset="50%" stop-color="#A855F7"/><stop offset="100%" stop-color="#4F46E5"/></linearGradient></defs>
    <circle cx="40" cy="40" r="29" fill="url(#ai_p)"/>
    <path d="M40 16 L45 35 L64 40 L45 45 L40 64 L35 45 L16 40 L35 35 Z" fill="#FDE047"/>
    <path d="M58 18 L60 24 L66 26 L60 28 L58 34 L56 28 L50 26 L56 24 Z" fill="#fff"/>`,
    flat:`<circle cx="40" cy="40" r="29" fill="#A78BFA"/>
    <path d="M40 17 L45 35 L63 40 L45 45 L40 63 L35 45 L17 40 L35 35 Z" fill="#FDE047"/>
    <circle cx="58" cy="24" r="4" fill="#67E8F9"/>` },

  { id:'shield', name:'심의필 방패', cat:'홍보심의',
    g3d:`<defs><linearGradient id="sh_t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34D399"/><stop offset="55%" stop-color="#0EA5A4"/><stop offset="100%" stop-color="#0F4C5C"/></linearGradient></defs>
    <path d="M40 9 L66 19 L66 39 C66 56,54 66,40 71 C26 66,14 56,14 39 L14 19 Z" fill="url(#sh_t)" stroke="#0F4C5C" stroke-width="1"/>
    <polyline points="27,40 36,50 54,30" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    flat:`<path d="M40 9 L66 19 L66 39 C66 56,54 66,40 71 C26 66,14 56,14 39 L14 19 Z" fill="#14B8A6"/>
    <polyline points="27,40 36,50 54,30" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>` },

  { id:'checklist', name:'동의서·점검표', cat:'홍보심의',
    g3d:`<rect x="17" y="16" width="46" height="54" rx="7" fill="#0EA5A4"/>
    <rect x="22" y="21" width="36" height="44" rx="4" fill="#FFFFFF"/>
    <rect x="30" y="11" width="20" height="10" rx="4" fill="#CBD5E1"/>
    <circle cx="29" cy="32" r="3.5" fill="#10B981"/><line x1="36" y1="32" x2="53" y2="32" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="29" cy="43" r="3.5" fill="#F43F5E"/><line x1="36" y1="43" x2="53" y2="43" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="29" cy="54" r="3.5" fill="#F59E0B"/><line x1="36" y1="54" x2="49" y2="54" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>`,
    flat:`<rect x="17" y="16" width="46" height="54" rx="8" fill="#5EEAD4"/>
    <rect x="22" y="22" width="36" height="42" rx="4" fill="#fff"/>
    <rect x="30" y="11" width="20" height="9" rx="4" fill="#0F766E"/>
    <circle cx="29" cy="33" r="3.5" fill="#22C55E"/><rect x="36" y="31" width="17" height="4" rx="2" fill="#CBD5E1"/>
    <circle cx="29" cy="44" r="3.5" fill="#FB7185"/><rect x="36" y="42" width="17" height="4" rx="2" fill="#CBD5E1"/>
    <circle cx="29" cy="55" r="3.5" fill="#FBBF24"/><rect x="36" y="53" width="14" height="4" rx="2" fill="#CBD5E1"/>` }
];

const FONTS = [
  // Video workhorse 15
  { name:'Pretendard', ko:'프리텐다드', family:"'Pretendard Variable','Pretendard',sans-serif", weight:700, cat:'video', role:'자막·UI·카드뉴스 표준 1순위', license:'OFL (상업·영상 무료)' },
  { name:'Noto Sans KR', ko:'본고딕', family:"'Noto Sans KR',sans-serif", weight:700, cat:'video', role:'방송 자막·뉴스형 정석 가독성', license:'OFL (Google Fonts)' },
  { name:'Gmarket Sans', ko:'G마켓 산스', family:"'GmarketSans',sans-serif", weight:700, cat:'video', role:'유튜브 썸네일·핵심 키워드 강조', license:'상업 무료 (CI/BI 재확인)' },
  { name:'S-Core Dream', ko:'에스코어 드림', family:"'S-CoreDream',sans-serif", weight:700, cat:'video', role:'9단계 굵기 · 인쇄/영상 올라운더', license:'상업 무료 (재판매 제외)' },
  { name:'Paperlogy', ko:'페이퍼로지', family:"'Paperlogy',sans-serif", weight:800, cat:'video', role:'최신 유튜브·PPT·썸네일 모던 타이틀', license:'상업 무료 (배포처 확인)' },
  { name:'NanumSquare Neo', ko:'나눔스퀘어 네오', family:"'NanumSquareNeo',sans-serif", weight:700, cat:'video', role:'깔끔하고 신뢰감 있는 병원 브랜드체', license:'OFL (네이버 공식)' },
  { name:'SUIT', ko:'수트', family:"'SUIT Variable',sans-serif", weight:700, cat:'video', role:'모던 모션그래픽·모바일 자막', license:'OFL (상업·임베드 무료)' },
  { name:'Spoqa Han Sans Neo', ko:'스포카 한 산스 네오', family:"'Spoqa Han Sans Neo',sans-serif", weight:700, cat:'video', role:'숫자·통계·금액 인포그래픽 특화', license:'OFL (상업 무료)' },
  { name:'IBM Plex Sans KR', ko:'IBM 플렉스 산스 KR', family:"'IBM Plex Sans KR',sans-serif", weight:700, cat:'video', role:'의학·검사 안내·논문 수치 전문체', license:'OFL (Google Fonts)' },
  { name:'Gothic A1', ko:'고딕 A1', family:"'Gothic A1',sans-serif", weight:800, cat:'video', role:'굵기 스펙트럼 넓은 영상 기본 고딕', license:'OFL (Google Fonts)' },
  { name:'Gowun Dodum', ko:'고운돋움', family:"'Gowun Dodum',sans-serif", weight:400, cat:'video', role:'친근·부드러운 건강 꿀팁·소아과 자막', license:'OFL (Google Fonts)' },
  { name:'Gowun Batang', ko:'고운바탕', family:"'Gowun Batang',serif", weight:700, cat:'video', role:'따뜻한 공감 내레이션·엔딩 자막', license:'OFL (Google Fonts)' },
  { name:'MaruBuri', ko:'마루부리', family:"'MaruBuri',serif", weight:700, cat:'video', role:'명의 인터뷰·감성 인용구 명조', license:'OFL (네이버 공식)' },
  { name:'Nanum Gothic', ko:'나눔고딕', family:"'Nanum Gothic',sans-serif", weight:800, cat:'video', role:'기기 호환성 최강 안전 자막체', license:'OFL (Google Fonts)' },
  { name:'Nanum Myeongjo', ko:'나눔명조', family:"'Nanum Myeongjo',serif", weight:800, cat:'video', role:'격식 있는 개원·공식 안내 타이틀', license:'OFL (Google Fonts)' },
  // Unique hook fonts 5
  { name:'Black Han Sans', ko:'검은고딕', family:"'Black Han Sans',sans-serif", weight:400, cat:'unique', role:'압도적 볼드 유튜브 썸네일 헤드라인', license:'OFL (Google Fonts)' },
  { name:'Gasoek One', ko:'가석원', family:"'Gasoek One',sans-serif", weight:400, cat:'unique', role:'레트로 포스터급 극단 무게감 훅', license:'OFL (Google Fonts)' },
  { name:'Bagel Fat One', ko:'베이글 팻 원', family:"'Bagel Fat One',sans-serif", weight:400, cat:'unique', role:'통통하고 독보적인 이벤트·쇼츠 훅', license:'OFL (Google Fonts)' },
  { name:'Gugi', ko:'구기', family:"'Gugi',sans-serif", weight:400, cat:'unique', role:'각진 AI·테크·건강강좌 미래지향 포인트', license:'OFL (Google Fonts)' },
  { name:'Jua', ko:'배달의민족 주아체', family:"'Jua',sans-serif", weight:400, cat:'unique', role:'둥글고 발랄한 릴스·워크토크 포인트', license:'OFL (Google Fonts)' }
];

const BASE_COMPLIANCE = [
  { term:'환자 치료경험담 · 후기', en:'Patient Testimonial', cat:'의료법·심의', level:'위험', ng:'"수술 후 거뜬히 완치됐어요!" 환자 자필 후기, 대행사 체험단 포스팅', ok:'객관적 질환 설명·치료 과정·주의사항 중심 정보 콘텐츠로 전환', law:'의료법 제56조 / 판례 2023가단224765', tip:'대가성 무관 형사처벌 대상. 실제 사례: 리뷰업체 체험단 업무정지 15일 갈음 과징금 9,190만 5천 원.' },
  { term:'극상급 · 보장성 · 완치 표현', en:'Superlative Claims', cat:'의료법·심의', level:'위험', ng:'"최초", "전국 최고", "100% 완치", "부작용 없음/제로", "무조건 낫는다"', ok:'"개인에 따라 경과가 다를 수 있습니다", "최선을 다해 케어합니다"', law:'의료법 제56조 제2항', tip:'본문·자막뿐 아니라 유튜브 썸네일·카드뉴스 큰 글씨·해시태그까지 동일하게 차단.' },
  { term:'비급여 할인 · 무료 이벤트 유인', en:'Discount Inducement', cat:'의료법·심의', level:'위험', ng:'"연말 50% 파격 할인", "선착순 무료 정밀검진", "이벤트 쿠폰 증정"', ok:'비급여 고지 기준에 따른 객관적 항목·비용·진료 일정 안내', law:'의료법 제27조·제56조', tip:'환자 유인·알선 소지가 큰 가격 할인율(%)·미끼성 무료 검진은 집중 단속 대상.' },
  { term:'타 의료기관 비교 · 비방', en:'Comparative Ad', cat:'의료법·심의', level:'위험', ng:'"타 병원과 차원이 다른", 특정 지역·대학병원 유추 가능한 우위 비교', ok:'자체 보유 장비 스펙(식약처 공식 명칭)·객관적 임상 절차만 설명', law:'의료법 제56조', tip:'직접 병원명을 쓰지 않아도 특정 병원이 유추되면 비방·비교 위반 소지.' },
  { term:'치료 전후 사진 · 영상 (B&A)', en:'Before & After', cat:'의료법·심의', level:'주의', ng:'조명·각도·보정이 다른 비교 컷, 부작용 안내 누락 또는 깨알 자막', ok:'동일 조도·각도·자세 촬영본 + 부작용·주의사항 동일 크기·시간 노출', law:'의료법 제56조 / 시행령', tip:'보정·필터 금지, 치료 전·후 일자 정확 명시, 사전심의 승인본만 게시.' },
  { term:'학회 정회원 · 경력 허위기재', en:'Credential Fraud', cat:'의료법·심의', level:'위험', ng:'비공인 학회·미등록 이력을 "정회원·명의·권위자"로 과장 표기', ok:'전문의 자격·보건복지부 등록 진료과·확인된 공식 약력만 기재', law:'의료법 제56조 / 부산지법 2021구합20352', tip:'실제 사례: 학회 정회원 거짓 표기 업무정지 40일 갈음 과징금 8,168만 원 확정 판결.' },
  { term:'사전심의 누락 (형사처벌)', en:'Missing Pre-Review', cat:'의료법·심의', level:'위험', ng:'심의필 없이 블로그·SNS·옥외·유료 광고에 시술 광고·전후사진 게시', ok:'심의 대상 여부 사전 분류 → 심의필 번호 발급·고정 표기 후 송출', law:'의료법 제57조·제89조 (2026.11 보도)', tip:'실제 사례: 사전심의 없는 블로그 성형광고 대표·마케팅 직원 각 벌금 70만 원.' },
  { term:'의료법 위반 법정 제재 수준', en:'Legal Penalties', cat:'의료법·심의', level:'관리', ng:'"외주 대행사가 올린 건데 병원은 괜찮겠지"', ok:'대행사 제작물도 최종 법적 책임 주체는 의료기관(개설자)', law:'의료법 제63·64·67·89조', tip:'시정명령(63조), 1년 범위 업무정지(64조), 10억 원 이하 과징금(67조), 1년 징역/1천만 원 벌금(89조).' },
  { term:'의료기기 명칭 · 신의료기술 표기', en:'Device Naming', cat:'2026 최신규제', level:'주의', ng:'식약처 허가 범위 외 비승인 명칭, 미입증 효능 홍보', ok:'식약처 공식 허가 명칭 및 신의료기술평가 고시 원문 그대로 표기', law:'의료기기법 제24조', tip:'장비 소개 영상 기획 시 원내 의공학/구매팀과 공식 허가증 명칭 대조 필수.' },
  { term:'비대면진료 중개앱 전수 사전심의', en:'Telemedicine App Review', cat:'2026 최신규제', level:'위험', ng:'이용자 수 10만 미만이라며 비대면 앱 내 병원 홍보·배너 무심의 집행', ok:'2026.12.24 시행: 이용자 수 무관 모든 비대면 중개매체 광고 사전심의 필수', law:'개정 의료법 제57조·제34조의8·9 (2026.12.24)', tip:'복지부 공고 제2026-857호 기준. 앱 내 병원 소개·프로모션 등록 전 심의필 확보.' },
  { term:'AI 가짜 의사·약사 추천 전면 금지', en:'Fake AI Expert Ban', cat:'2026 최신규제', level:'위험', ng:'AI 가상 의사·간호사·약사가 시술·기기를 추천·보증하는 컷 ("AI 생성" 표기해도 불법)', ok:'실제 소속 면허 의료진만 출연. AI는 비인물 배경·스토리보드·B-roll 보조만 활용', law:'의료기기법 시행규칙 (2026.12.10 시행)', tip:'11.27 식품·약사법 선시행 연계. 1차 판매정지 15일 ~ 4차 6개월 행정처분.' },
  { term:'AI 생성물 표시 의무 (워터마크)', en:'AI Labeling Duty', cat:'2026 최신규제', level:'주의', ng:'실사형 AI 이미지·영상·음성 사용 후 고지·메타 라벨 누락', ok:'화면 우측 상단 "본 영상 일부는 생성형 AI로 제작되었습니다" + 플랫폼 변형/합성 라벨 체크', law:'AI 기본법 (2026.01.22 시행) · 공정위 지침', tip:'기본법 과태료는 최소 1년 유예 중이나 의료법·공정위 지침은 즉시 적용 대상.' },
  { term:'AI 단독 생성물 저작권 미인정', en:'AI Copyright Limit', cat:'2026 최신규제', level:'주의', ng:'프롬프트 결과물을 무편집 그대로 브랜드 공식 자산으로 등록·배포', ok:'색보정·컷편집·타이포그래피 등 실질적 인간 창작 기여 + 프롬프트 이력 3년 보관', law:'저작권법 제2조 · 매뉴얼 v1.0 2.3장', tip:'SAM-PR-FORM-04 관리대장에 사용 툴·학습제외 여부·수정 내역 기록.' },
  { term:'배경음악 · KOMCA · Content ID', en:'Music Licensing', cat:'저작권·라이선스', level:'위험', ng:'가요·팝송·클래식 음반 무단 삽입, 유튜브 영상 차단·수익 제한', ok:'KOMCA 정식 계약 음원 / Artlist·Envato 상업·병원 광고 허용 음원 / YouTube 오디오 라이브러리', law:'저작권법 · 매뉴얼 v1.0 2.4장', tip:'프로젝트별 License Key/Clearance Code 폴더 보관 필수. 클레임 발생 시 즉시 소명·교체.' },
  { term:'Envato 등 구독제 해지 주의', en:'Stock Sub Expiry', cat:'저작권·라이선스', level:'주의', ng:'구독 해지 후 기존에 받아 둔 BGM·영상을 신규 영상에 재사용', ok:'구독 유효 기간 내 프로젝트별 라이선스 발급분만 사용 (해지 후 신규 사용 불가)', law:'Envato Elements 약관', tip:'영상 납품 시마다 라이선스 인증서 PDF와 프로젝트명을 1:1 매핑 보관.' },
  { term:'폰트 라이선스 범위 점검', en:'Font Licensing', cat:'저작권·라이선스', level:'주의', ng:'개인용 무료 폰트를 병원 인쇄물·유튜브 광고·CI/BI에 무단 사용', ok:'OFL 무료 20종 우선, Adobe Fonts / 산돌구름 기업 정품 라이선스 사용', law:'저작권법 · 매뉴얼 v1.0 2.4장', tip:'무료라도 유료광고·임베드·CI/BI 제한이 있을 수 있어 배포처 라이선스 원문 보관 필수.' },
  { term:'스톡 이미지·영상 의료 제한 약관', en:'Stock Medical Clause', cat:'저작권·라이선스', level:'주의', ng:'스톡 인물 사진에 특정 질환·시술 부정적 묘사 합성 (모델 명예훼손)', ok:'다운로드 전 "상업적 사용" 및 "의료·병원 광고 민감 주제 허용" 약관 건별 점검', law:'스톡 플랫폼 민감주제 약관', tip:'실제 환자로 오인될 수 있는 모델 이미지를 질병·후기 문구 옆에 배치하지 않기.' },
  { term:'방송 · 뉴스 · 타 채널 무단 인용', en:'Broadcast Fair Use', cat:'저작권·라이선스', level:'위험', ng:'지상파·종편 보도 클립, 뉴스 화면 캡처, 타 병원 유튜브 자의적 "공정 이용" 재사용', ok:'방송사 저작권 구매 또는 원작자 서면 승인 후 공식 출처 명시', law:'저작권법 제123·136조', tip:'홍보 목적 영상은 공정 이용 인정 범위가 극히 좁음. 자의적 판단 절대 금지.' },
  { term:'사전 서면 초상권 동의서 (4요소)', en:'Portrait Consent', cat:'초상권·개인정보', level:'위험', ng:'촬영 후 "나중에 사인 받을게요" 소급 작성, 구두 동의만 진행', ok:'촬영 시작 전 자필 서명 필수 (①목적 ②범위 ③기간 ④철회권 명시) · 미성년자는 법정대리인', law:'개인정보보호법 제15조 · 매뉴얼 2.5장', tip:'파일명 규격 [YYMMDD_이름_초상권동의서]. 미동의 촬영본 발견 시 업로드 즉시 중단.' },
  { term:'배경 개인정보 비식별화 (모자이크)', en:'Background PII Blur', cat:'초상권·개인정보', level:'위험', ng:'진료실 EMR 모니터, 환자 차트, 병록번호, 명찰, 대기화면, 처방전, 차량 번호판 노출', ok:'촬영 화각 선차단 + Premiere/Photoshop 블러 처리 + 업로드 전 2인 교차 검수', law:'개인정보보호법 제15·39조', tip:'유니폼 명찰 이름·진료 모니터 대기 환자명·입원팔찌가 가장 잦은 누락 구간.' },
  { term:'의료진·임직원 퇴직 시 초상권 처리', en:'Staff Exit Lifecycle', cat:'초상권·개인정보', level:'관리', ng:'퇴직 의료진 프로필을 홈페이지·신규 썸네일에 방치', ok:'홈페이지 프로필 즉시 삭제 / 기인쇄물 소진 시까지 사용 / 온라인 썸네일 단계적 대체', law:'매뉴얼 v1.0 · 회의자료 18p', tip:'입사·개원 촬영 시 홍보 목적 초상권 활용 서약서 사전 징구 권장.' },
  { term:'외주 작가 저작재산권 양도 특약', en:'Freelancer IP Transfer', cat:'초상권·개인정보', level:'주의', ng:'계약서 없이 외주 촬영 진행 후 원본 RAW 파일·2차 활용권 분쟁 발생', ok:'저작재산권(2차적 저작물 포함) 병원 귀속, 매체 범위, RAW/Pr/Ae 원본 인도 조항 명시', law:'저작권법 창작자 귀속 원칙 특약', tip:'원본 파일 인도 여부 및 추가 비용 발생 유무를 견적·계약 단계에 선확정.' },
  { term:'심의필 번호 표기 & 유효기간 3년', en:'Review Seal Expiry', cat:'채널·실무점검', level:'관리', ng:'심의 만료 후 옥외·온라인 광고 그대로 방치, 번호 깨알 표기', ok:'화면 첫 화면/하단 가독성 폰트 고정 표기 · 만료 6개월 전 재신청 알림', law:'의료광고 심의 가이드라인', tip:'옥외·교통(버스/지하철/택시/현수막)은 불특정 다수 노출로 예외 없이 사전심의.' },
  { term:'숏폼 · 스폰서드 유료 광고 별도 심의', en:'Shorts & Paid Ads', cat:'채널·실무점검', level:'주의', ng:'본편 심의만 받고 재가공 숏폼(쇼츠/릴스)·유료 광고 배너 무심의 송출', ok:'일평균 10만 명 이상 SNS·포털 1분 미만 숏폼·스폰서드 링크도 별도 심의번호 발급', law:'의료법 제57조', tip:'로고·전화번호 과다 노출 시 순수 의학 정보 영상도 광고물로 간주될 수 있음.' },
  { term:'외부 퍼블릭 AI 민감정보 입력 금지', en:'Zero PII in AI', cat:'채널·실무점검', level:'위험', ng:'환자 성명, 병록번호, 진료기록, 내부 미공개 계약서를 무료 AI 프롬프트에 붙여넣기', ok:'비식별 요약 데이터만 사용 · 팀/비즈니스 플랜(학습 제외 옵션) 우선 도입', law:'의료법 제19조 · 개인정보보호법', tip:'보도자료·리뷰 요약 자동화(Make.com) 시에도 개인 식별정보 제거 규칙 고정.' },
  { term:'닥터샘톡톡 LIVE 방송 전 리마인드', en:'Live Compliance Brief', cat:'채널·실무점검', level:'관리', ng:'생방송 중 출연진 즉흥 발언으로 과장·비교·특정 환자 사례 노출', ok:'D-1 멀티캠·오디오 테스트 + 방송 30분 전 의료심의 구두 리마인드 필수', law:'매뉴얼 v1.0 5.1장', tip:'SAM-PR-FORM-03의 "방송 30분 전 심의 리마인드" 문구를 출력·발송해 활용.' },
  { term:'외부 대행사 게이트키핑 4단계', en:'Agency Gatekeeping', cat:'채널·실무점검', level:'관리', ng:'대행사가 임의 작성한 시안·영상 직접 업로드, 라이선스 증빙 누락', ok:'①기획 승인 ②내부 심의 접수 ③라이선스 납품 검수 ④홍보팀장 Sign-off 후 업로드', law:'매뉴얼 v1.0 5.2장', tip:'외주사에는 반드시 심의 통과 완료 리소스만 전달해 재작업·법적 리스크 차단.' },
  { term:'온라인 리뷰 답글 보안 원칙', en:'Review Reply Security', cat:'채널·실무점검', level:'위험', ng:'부정 리뷰에 "그날 OO 진료 받으셨던 환자분" 등 진료내역·개인정보 공개 언급', ok:'사실 확인 전 24시간 내 "사과+확인 중" 1차 답글, 세부 사항은 대표번호/CS 연결', law:'개인정보보호법 · 매뉴얼 6장', tip:'악의적 허위 비방은 임의 삭제 금지, PDF/타임스탬프 채증 후 임시조치·법무 협의.' },
  { term:'유튜브 트래커 · UTM 성과 연동', en:'UTM & Analytics', cat:'채널·실무점검', level:'관리', ng:'단순 조회수만 기록하거나 월별 조회수 트래커 공란 방치', ok:'매월 초 1회 조회수·시청유지율·CTR·UTM 예약/상담 유입 업데이트', law:'매뉴얼 v1.0 7장 · 회의자료 13p', tip:'더보기란·고정 댓글 링크에 채널별 고유 UTM을 넣어 신환 유입 기여도 측정.' },
  { term:'GEO (AI 검색 엔진 최적화) 구조화', en:'GEO Structuring', cat:'채널·실무점검', level:'관리', ng:'모호한 홍보 문구 위주 블로그 글로 AI 검색 인용 누락', ok:'"원인 → 진단 → 치료 → 주의사항" Q&A 구조 + 공식 의료진 약력·장비 스펙 명확 기재', law:'2026.12 홍보 트렌드 가이드', tip:'과장 표현 없이 객관적 사실 위주로 써야 의료법 안전 + AI 인용률 동시 상승.' },
  { term:'원본 백업 · 장비 점검 · 네이밍 룰', en:'NAS & Gear SOP', cat:'채널·실무점검', level:'관리', ng:'PC 단일 저장으로 원본 유실, 촬영 전 오디오/렌즈 상태 미점검', ok:'[프로젝트_진료과_날짜_V1] NAS 이중 백업 · 센서/렌즈 월 1회 정기 점검', law:'매뉴얼 v1.0 8장', tip:'촬영 현장 투입 전 DJI Mic Mini 수음 레벨과 A7M4 배터리·메모리(128GB) 체크.' },
  { term:'증빙 자료 3년 아카이빙 원칙', en:'3-Year Retention', cat:'채널·실무점검', level:'관리', ng:'심의필증·동의서·음원 인증서·AI 프롬프트 로그가 개인 PC에 흩어짐', ok:'공유 폴더·NAS에 프로젝트별로 3년 보관 (만료·분쟁 시 즉시 소명 가능)', law:'매뉴얼 v1.0 통합 기준', tip:'초상권 동의서·라이선스 PDF·심의필증·AI 생성 로그 4종 세트 묶음 보관.' }
];

const CHECKLIST_ITEMS = [
  '치료경험담·환자 후기·체험단 형태 요소가 없다',
  '최초·최고·100% 완치·부작용 없음 등 극상급·보장성 표현이 없다',
  '타 병원 비교·비방 및 비급여 할인(%)·무료 검진 유인 문구가 없다',
  '의료기기·시술 명칭 및 의료진 학회·약력이 공식 자료와 일치한다',
  '사전심의 대상(옥외·10만 채널·숏폼·비대면앱) 여부 확인·번호 표기를 마쳤다',
  '치료 전후(B&A) 포함 시 동일 조건 촬영 및 부작용 동일 크기·시간 노출을 확인했다',
  'AI 가짜 의사·약사 추천/보증 연출이 전면 배제되었다',
  '실사형 AI 생성물 사용 시 화면 고지·플랫폼 라벨·제작 로그 기록을 마쳤다',
  '출연 환자·보호자·임직원 사전 서면 초상권 동의서를 촬영 전 징구했다',
  '배경 EMR 모니터·차트·병록번호·명찰·번호판 블러 2인 교차 검수를 마쳤다',
  '음원·폰트·스톡 소스가 상업·병원 광고 허용 라이선스이며 증빙을 보관했다',
  '홍보팀장 최종 승인(Sign-off) 및 NAS [프로젝트_진료과_날짜_V1] 백업을 마쳤다'
];

const DOCX_FILES = [
  { key:'consent', code:'SAM-PR-FORM-01', title:'초상권 및 개인정보 동의서', file:'샘병원_홍보팀_초상권_및_개인정보_동의서_v1.0.docx', desc:'환자·보호자·임직원 사전 자필 서명용 (필수 4요소·미성년자란 포함)' },
  { key:'request', code:'SAM-PR-FORM-02', title:'제작 요청서 · 심의 체크리스트', file:'샘병원_홍보팀_제작요청서_및_심의체크리스트_v1.0.docx', desc:'그룹웨어 협조문 첨부용 (리드타임·수정규정·12항목 1차 심의표)' },
  { key:'cs', code:'SAM-PR-FORM-03', title:'CS 대응 · 안내 템플릿집', file:'샘병원_홍보팀_CS대응_및_실무안내_템플릿집_v1.0.docx', desc:'리뷰 답글 5종·LIVE 30분 전 리마인드·타 부서 회신·채증 기록표' },
  { key:'ai', code:'SAM-PR-FORM-04', title:'AI · 저작권 라이선스 관리대장', file:'샘병원_홍보팀_AI활용_및_저작권_라이선스_관리대장_v1.0.docx', desc:'AI 프롬프트 로그 3년 보관·음원/폰트/스톡 증빙·외주 검수표' }
];

const TEXT_TEMPLATES = [
  { cat:'포털 리뷰', title:'경미 불만 (대기·주차·접수 안내)', text:'안녕하세요, 안양샘병원입니다. 방문 시 대기시간(주차·접수 안내)으로 불편을 드려 죄송합니다. 말씀해 주신 내용은 관련 부서에 전달하여 현장 안내와 대기 동선을 재점검하겠습니다. 추가 확인이 필요하신 경우 병원 대표번호로 연락 주시면 고객지원(CS) 부서에서 성실히 안내드리겠습니다.' },
  { cat:'포털 리뷰', title:'중대 이슈 (진료·오진 의혹 1차 답변)', text:'안녕하세요, 안양샘병원입니다. 소중한 의견을 남겨 주셔서 감사합니다. 말씀하신 진료 관련 사항은 개인정보 보호 및 정확한 사실 확인이 필요한 사안으로, 공개 댓글을 통해 세부 내용을 안내드리기 어렵습니다. 번거로우시겠지만 병원 대표번호를 통해 고객지원실로 연락 주시면 확인 후 성실히 안내드리겠습니다.' },
  { cat:'포털 리뷰', title:'긍정 리뷰 감사 답글', text:'안녕하세요, 안양샘병원(지샘병원)입니다. 바쁘신 중에도 따뜻한 칭찬 말씀을 남겨 주셔서 진심으로 감사드립니다. 전해주신 격려는 해당 부서와 의료진에게 소중히 전달하겠습니다. 앞으로도 편안하고 신뢰할 수 있는 진료로 보답하겠습니다.' },
  { cat:'의료진 안내', title:'닥터샘톡톡 LIVE 방송 30분 전 심의 리마인드', text:'[의료심의 구두·문자 리마인드]\n1. "최초·최고·100% 완치·부작용 없음" 등 단정적·과장 표현 지양\n2. 타 병원 직접·간접 비교 및 비방 표현 금지\n3. 특정 환자 사례 언급 시 신원 특정 정보 제외, 객관적 의학 정보 설명 유지\n4. 치료법 안내 시 "개인에 따라 경과·부작용이 다를 수 있음" 구두 보충' },
  { cat:'타 부서 회신', title:'구두·메신저 요청 반려 및 공식 접수 안내', text:'안녕하세요, 홍보팀입니다. 제작 요청이 누락 없이 대기열에 반영되도록 사내 그룹웨어 공식 협조문(홍보·촬영 요청서 첨부)으로 접수 부탁드립니다. 접수 확인 후 리드타임(D-14 영상 / D-7 디자인·행사 / D-3 단순 수정) 기준으로 일정 회신드리겠습니다.' },
  { cat:'타 부서 회신', title:'무상 수정 2회 초과 안내', text:'안녕하세요, 홍보팀입니다. 내부 제작 표준 기준에 따라 시안 확정 후 무상 수정은 최대 2회까지 지원됩니다. 추가 수정 또는 최초 기획 방향 변경이 필요한 경우 전체 제작 일정이 재조정될 수 있으니 최종 확정안으로 정리하여 그룹웨어로 회신 부탁드립니다.' }
];

const SWATCHES = [
  { name:'Sam Deep Teal', hex:'#0F4C5C' },
  { name:'Sam Teal Mid', hex:'#1B6B7E' },
  { name:'Medical Aqua', hex:'#0EA5A4' },
  { name:'Soft Mint Tint', hex:'#E6F4F7' },
  { name:'Trust Cobalt', hex:'#0284C7' },
  { name:'Sky Soft', hex:'#BAE6FD' },
  { name:'Alert Coral', hex:'#EF4444' },
  { name:'Caution Amber', hex:'#F59E0B' },
  { name:'Safe Emerald', hex:'#10B981' },
  { name:'Slate Ink', hex:'#0F172A' },
  { name:'Muted Slate', hex:'#64748B' },
  { name:'Clean Canvas', hex:'#F1F5F9' }
];

const DESIGN_SPECS = [
  { cat:'영상·SNS', name:'유튜브 쇼츠 · 인스타 릴스', size:'1080 × 1920 px', mode:'9:16 · RGB · 30/60fps', tip:'상단 250px·하단 400px·우측 140px UI 버튼 가림 주의. 중앙 1080×1270 핵심 배치.', copy:'1080x1920px (9:16, 쇼츠/릴스)' },
  { cat:'영상·SNS', name:'유튜브 썸네일', size:'1280 × 720 px', mode:'16:9 · RGB · 2MB 이하', tip:'우측 하단 재생시간 배지(약 180×68px) 비움. 굵은 타이틀 2줄 이내 권장.', copy:'1280x720px (16:9, 유튜브 썸네일)' },
  { cat:'영상·SNS', name:'유튜브 롱폼 · 닥터샘톡톡 LIVE', size:'1920 × 1080 px', mode:'16:9 · RGB · 60fps', tip:'타이틀 세이프존 90% / 액션 93%. 우측 상단 AI 배지 · 하단 자막/로워서드 영역 분리.', copy:'1920x1080px (16:9, 60fps)' },
  { cat:'영상·SNS', name:'유튜브 4K 마스터', size:'3840 × 2160 px', mode:'16:9 · RGB · 60fps', tip:'A7M4 멀티캠 10-bit 원본 마스터용. 크롭 확대 여유 확보 가능.', copy:'3840x2160px (16:9, 4K 마스터)' },
  { cat:'영상·SNS', name:'인스타그램 스토리', size:'1080 × 1920 px', mode:'9:16 · RGB', tip:'상단 프로필 바(250px) 및 하단 답장창(250px) 안전 여백 확보.', copy:'1080x1920px (9:16, 인스타 스토리)' },
  { cat:'카드뉴스·웹', name:'유튜브 커뮤니티 · 인스타 카드(세로)', size:'1080 × 1350 px', mode:'4:5 · RGB (가장 권장)', tip:'피드 점유율 우수. 사방 64px 여백. 4장 구성 시 고정댓글 영상 유도·번호 선택 문구 제외.', copy:'1080x1350px (4:5, 카드뉴스)' },
  { cat:'카드뉴스·웹', name:'인스타 · 커뮤니티 정방형 카드', size:'1080 × 1080 px', mode:'1:1 · RGB', tip:'모바일 목록 중앙 크롭 기준 안전. 사방 60px 여백 확보.', copy:'1080x1080px (1:1, 정방형 카드)' },
  { cat:'카드뉴스·웹', name:'네이버 블로그 대표 썸네일', size:'1080 × 1080 px', mode:'1:1 · RGB (JPG/PNG)', tip:'검색 결과 목록 정방형 크롭 대응. 좌우 60px 텍스트 침범 금지.', copy:'1080x1080px (1:1, 블로그 대표)' },
  { cat:'카드뉴스·웹', name:'네이버 플레이스 대표 · 소식', size:'1200 × 900 px', mode:'4:3 · RGB', tip:'모바일 정방형 썸네일과 PC 가로 노출을 함께 고려해 피사체 중앙 배치.', copy:'1200x900px (4:3, 네이버 플레이스)' },
  { cat:'원내·인쇄', name:'원내 사이니지 · 대기실 모니터(가로)', size:'1920 × 1080 px', mode:'16:9 · RGB · 150dpi', tip:'멀리서도 읽히도록 핵심 안내 32pt 이상, 밝은 배경 대비 유지.', copy:'1920x1080px (원내 가로 사이니지)' },
  { cat:'원내·인쇄', name:'원내 키오스크 · 세로 모니터', size:'1080 × 1920 px', mode:'9:16 · RGB', tip:'하단 터치 메뉴 가림 여백(약 250px)을 사전 확인 후 배치.', copy:'1080x1920px (원내 세로 사이니지)' },
  { cat:'원내·인쇄', name:'A4 포스터 · 원내 안내문', size:'210 × 297 mm', mode:'CMYK · 300dpi (도련 3mm)', tip:'작업 파일 216×303mm. 서체 윤곽선 변환 후 PDF/X 인쇄 넘김.', copy:'210x297mm (도련 3mm, CMYK 300dpi)' },
  { cat:'원내·인쇄', name:'A3 포스터 · 리플렛 3단(A4)', size:'297 × 420 / 297 × 210 mm', mode:'CMYK · 300dpi (도련 3mm)', tip:'3단 접지 폭 예시: 97 / 100 / 100 mm. 접지선 ±5mm 주요 문구 피하기.', copy:'A3 297x420mm / 3단리플렛 297x210mm (CMYK 300dpi)' },
  { cat:'원내·인쇄', name:'실내용 X배너 · 표준 명함', size:'600 × 1800 / 90 × 50 mm', mode:'CMYK · 150 / 300dpi', tip:'X배너 상하 100mm 아일렛(타공) 여백 필수. 명함 사방 도련 2mm(94×54mm).', copy:'X배너 600x1800mm (CMYK 150dpi)' },
  { cat:'옥외·교통', name:'옥외 현수막 · 버스/택시 광고', size:'5000 × 900 mm 등(매체별)', mode:'CMYK · 100~150dpi', tip:'사방 50mm 이상 여백. 불특정 다수 노출로 예외 없이 사전심의필 번호 표기 필수.', copy:'현수막 5000x900mm 기준 (매체 도면 수령·사전심의 필수)' }
];

const SZ_PROFILES = {
  shorts:   { title:'유튜브 쇼츠 · 인스타 릴스', ratio:'9:16 · 1080×1920 px · RGB', w:1080, h:1920,
              zones:[{x:0,y:0,w:1080,h:250,lbl:'상단 상태·제목 UI'},{x:0,y:1520,w:1080,h:400,lbl:'하단 캡션·채널·제목 UI'},{x:940,y:860,w:140,h:660,lbl:'우측 버튼'}],
              safe:{x:60,y:270,w:860,h:1220},
              tips:'• <b>상단 250px / 하단 400px / 우측 140px</b>은 플랫폼 버튼과 자막에 가려집니다.<br>• 인물 얼굴·핵심 자막은 <b>중앙 녹색 안전영역</b> 안에 배치하세요.<br>• 내려받은 투명 가이드 PNG를 Premiere Pro 상단 트랙에 얹고 편집하면 실수가 줄어듭니다.' },
  yt_thumb: { title:'유튜브 썸네일', ratio:'16:9 · 1280×720 px · RGB · 2MB 이하', w:1280, h:720,
              zones:[{x:1080,y:632,w:180,h:68,lbl:'재생시간 배지'}],
              safe:{x:56,y:56,w:1168,h:608},
              tips:'• <b>우측 하단 재생시간 배지</b>가 핵심 숫자·글자를 가리지 않도록 비워 두세요.<br>• 모바일 목록 축소 시에도 읽히도록 헤드라인 2줄·단어 수 최소화 권장.' },
  yt_16x9:  { title:'유튜브 롱폼 · 닥터샘톡톡 LIVE', ratio:'16:9 · 1920×1080 px · RGB · 60fps', w:1920, h:1080,
              zones:[{x:1350,y:40,w:520,h:84,lbl:'AI 배지 권장'},{x:60,y:890,w:720,h:130,lbl:'로워서드 권장'}],
              safe:{x:96,y:54,w:1728,h:972},
              tips:'• 방송·영상 <b>타이틀 세이프존(90%)</b> 안쪽에 모든 자막을 배치하세요.<br>• 실사형 AI 컷이 들어간 경우 우측 상단 배지 영역에 고지를 유지합니다.' },
  card_4x5: { title:'유튜브 커뮤니티 · 인스타 카드뉴스', ratio:'4:5 · 1080×1350 px · RGB', w:1080, h:1350,
              zones:[{x:0,y:0,w:1080,h:64,lbl:'상단 여백'},{x:0,y:1286,w:1080,h:64,lbl:'하단 여백'}],
              safe:{x:64,y:64,w:952,h:1222},
              tips:'• 모바일 피드 세로 점유율이 가장 높은 권장 비율입니다.<br>• 사방 <b>64px</b> 안전 여백을 두면 원형·카드 크롭에도 깔끔합니다.<br>• 4장 구성 마지막 장의 고정댓글 유도·댓글 번호 선택 문구는 생략합니다.' },
  card_1x1: { title:'정방형 카드 · 블로그 대표', ratio:'1:1 · 1080×1080 px · RGB', w:1080, h:1080,
              zones:[],
              safe:{x:64,y:64,w:952,h:952},
              tips:'• 네이버 블로그·인스타·카카오 소식 어디서나 크롭 손실이 가장 적습니다.<br>• 주요 텍스트는 중앙 <b>952×952px</b> 내부에 배치하세요.' },
  xbanner:  { title:'실내용 X배너 (참조 비율)', ratio:'1:3 · 600×1800 mm · CMYK 150dpi', w:600, h:1800,
              zones:[{x:0,y:0,w:600,h:100,lbl:'상단 아일렛 타공'},{x:0,y:1700,w:600,h:100,lbl:'하단 아일렛 타공'}],
              safe:{x:40,y:130,w:520,h:1540},
              tips:'• 상·하단 <b>100mm</b>는 거치대 타공·고리에 가려지므로 텍스트를 넣지 마세요.<br>• 인쇄 발주 시 <b>CMYK · 150dpi · 윤곽선(Outline) 변환 PDF</b>로 전달하세요.' },
  a4_print: { title:'A4 포스터 (+3mm 도련)', ratio:'210×297 mm (도련포함 216×303) · CMYK 300dpi', w:1080, h:1515,
              zones:[{x:0,y:0,w:1080,h:15,lbl:''},{x:0,y:1500,w:1080,h:15,lbl:''},{x:0,y:0,w:15,h:1515,lbl:''},{x:1065,y:0,w:15,h:1515,lbl:''}],
              safe:{x:60,y:60,w:960,h:1395},
              tips:'• 바깥 붉은 테두리는 <b>재단 여백(도련 3mm)</b>으로 잘려 나가는 구간입니다.<br>• 배경색·사진은 도련 끝까지 채우고, 글자는 안쪽 녹색 선(<b>12mm 내측</b>) 안에 두세요.' }
};

const DEFAULT_MIRI = [
  { name:'닥터샘톡톡 LIVE 썸네일', size:'1280×720 px', font:'Paperlogy + Gmarket Sans', url:'', note:'우측 하단 재생시간 배지 영역 비움, 인물 강조' },
  { name:'물어보샘 쇼츠 상하단 프레임', size:'1080×1920 px', font:'Black Han Sans + Pretendard', url:'', note:'중앙 영상영역 비움, 상단 250px/하단 400px UI 회피' },
  { name:'워크토크 인트로 타이틀', size:'1080×1920 px', font:'Jua + Pretendard', url:'', note:'직원 인터뷰 쇼츠 밝은 톤 통일' },
  { name:'건강정보 카드뉴스 (4장)', size:'1080×1350 px', font:'Pretendard + NanumSquare Neo', url:'', note:'4장 마무리 고정댓글 유도/번호선택 문구 제외' },
  { name:'원내 행사 A4 포스터', size:'210×297 mm (+3mm)', font:'S-Core Dream + Pretendard', url:'', note:'CMYK 출력 전 서체 윤곽선·심의번호 확인' },
  { name:'진료·휴진 안내 사이니지', size:'1920×1080 px', font:'Pretendard Bold', url:'', note:'대기실 모니터 원거리 가독성 32pt 이상' }
];

const DEFAULT_AGENCY = [
  { name:'[예시] 더샘병원 개원 티저 영상', hosp:'더샘병원', vendor:'외부 영상대행사', media:'유튜브 롱폼·쇼츠', due:'2027-07-15', g1:true, g2:false, g3:false, g4:false, note:'가상 의사 연출 금지 · AI B-roll 고지 필수' },
  { name:'[예시] 안양샘병원 버스 외부광고', hosp:'안양샘병원', vendor:'옥외 광고대행사', media:'시내버스 외부', due:'2027-02-20', g1:true, g2:true, g3:false, g4:false, note:'사전심의필 번호 표기·PDF 검수 대기' },
  { name:'[예시] 지샘병원 건강강좌 리플렛·X배너', hosp:'지샘병원', vendor:'인쇄/디자인 외주사', media:'인쇄·X배너', due:'2027-03-10', g1:true, g2:false, g3:false, g4:false, note:'CMYK 300dpi · 아일렛 100mm 여백 확인' },
  { name:'[예시] 심리스미디어웍스 온라인 전환 검토', hosp:'더샘병원', vendor:'심리스미디어웍스', media:'온라인·채널 통합', due:'2027-04-30', g1:false, g2:false, g3:false, g4:false, note:'계약 시 저작재산권 양도·RAW 인도 조항 확인' }
];

const DEFAULT_SEALS = [
  { no:'예시) 제 2024-0001 호', hosp:'안양샘병원', title:'[예시] 안양샘병원 시내버스 외부 광고', date:'2024-05-01' },
  { no:'예시) 제 2025-0042 호', hosp:'지샘병원', title:'[예시] 지샘병원 택시 표시 광고', date:'2025-11-10' }
];

const DEFAULT_GEAR = [
  { id:'a7m4_a', name:'Sony A7M4 (메인 A캠)', cat:'바디·캠코더', presets:['profile','live'],
    spec:'사진: 1/160s·f/5~5.6·ISO 200~250·4300K·PP2 / 영상: 4200K·60fps·PP11',
    checks:['외관·마운트·핫슈 유격 확인','이미지 센서 먼지 확인(에어블로워)','기본 프리셋(PP2/PP11·WB) 점검','배터리 충전 상태(여유 2개+)·펌웨어'] },
  { id:'a7m4_b', name:'Sony A7M4 (서브 B캠)', cat:'바디·캠코더', presets:['live'],
    spec:'A캠과 색온도(4200K)·PP11 S-Cinetone·60fps 싱크 일치',
    checks:['외관·마운트·셔터 버튼 점검','이미지 센서 먼지 확인','A캠과 4200K·PP11 컬러 일치 확인','배터리 충전 상태 확인'] },
  { id:'gh50', name:'Canon GH50 (캠코더)', cat:'바디·캠코더', presets:['live'],
    spec:'장시간 기록 · HDMI 송출 · 서브 멀티캠 백업용',
    checks:['렌즈 전면 지문·먼지 제거','배터리팩 충전 및 어댑터 확인','줌 록커·HDMI/오디오 단자 테스트'] },
  { id:'pocket4', name:'DJI Osmo Pocket 4', cat:'바디·캠코더', presets:['shorts'],
    spec:'워크토크 · 현장 스케치 기동 쇼츠 촬영 전용',
    checks:['짐벌 캘리브레이션·초기화 동작','렌즈 클리닝(스크래치 점검)','무선 마이크 페어링·microSD 여유 공간','배터리 잔량 확인'] },
  { id:'gm2470', name:'Sony FE 24-70mm F2.8 GM II', cat:'렌즈', presets:['profile','live'],
    spec:'표준 줌 주력 렌즈 · 전자 제습함 분리 보관(40~50%)',
    checks:['전·후면 알렌즈 먼지·지문(NiSi 클리너)','줌링·포커스링 회전 및 마운트 접점','후드 체결 상태 및 캡 보관 확인'] },
  { id:'gm70200', name:'Sony FE 70-200mm F2.8 GM II', cat:'렌즈', presets:['profile','live'],
    spec:'의료진 프로필·행사 망원 · 전자 제습함 분리 보관',
    checks:['전·후면 렌즈 클리닝(NiSi 클리너)','OSS 스위치·삼각대 링 고정 유격','AF 초점 구동 소음·접점 확인'] },
  { id:'g24105', name:'Sony FE 24-105mm F4 G OSS', cat:'렌즈', presets:['profile'],
    spec:'보유 여부 확인용 서브 표준줌 · 제습함 보관',
    checks:['전·후면 렌즈 클리닝','OSS 동작·마운트 접점 점검'] },
  { id:'micmini', name:'DJI Mic Mini (무선 마이크)', cat:'오디오', presets:['live','shorts'],
    spec:'사전 수음 레벨·하울링/화이트노이즈 테스트 필수',
    checks:['송신기(TX)·수신기(RX) 페어링 테스트','충전 케이스 배터리 잔량 확인','윈드스크린·클립 분실 여부 확인','실내 수음 녹음 재생(클리핑 체크)'] },
  { id:'f60rm2', name:'Sony HVL-F60RM2 (스트로브)', cat:'조명·스트로브', presets:['profile'],
    spec:'의료진 프로필·행사 촬영용 외장 플래시',
    checks:['핫슈 금속 접점 오염·유격 확인','시험 발광 및 무선 동조 테스트','배터리 잔량·예비 배터리 확인'] },
  { id:'e400', name:'Fomex E400 (포맥스 스튜디오 조명)', cat:'조명·스트로브', presets:['profile'],
    spec:'스튜디오 프로필 메인 순간광 조명',
    checks:['모델링 램프·발광 정상 테스트','소프트박스·스탠드 체결 안전 확인','전원 케이블 피복 손상 점검'] },
  { id:'forza150b', name:'Forza 150B (포르자 바이컬러 조명)', cat:'조명·스트로브', presets:['live','profile'],
    spec:'스튜디오 영상 지속광 · 4200K 매칭 표준',
    checks:['색온도(4200K~5600K)·광량 다이얼 점검','냉각팬 소음(수음 방해 여부) 확인','어댑터·전원선·스탠드 볼트 확인'] },
  { id:'storage_cab', name:'Lexar Silver Pro 128GB · NiSi 클리너 · 제습함', cat:'저장·보관', presets:['profile','live','shorts'],
    spec:'카드 라벨링(A/B)·백업 후 포맷 · 제습함 습도 40~50%',
    checks:['SD카드 쓰기 오류·NAS 백업 완료 후 포맷','NiSi 클리닝 융·에어블로워 잔량 점검','전자 제습함 습도계 40~50% 확인','바디·렌즈 분리 보관 상태 확인'] }
];

window.HUB_DATA = {
  ICONS,
  FONTS,
  BASE_COMPLIANCE,
  CHECKLIST_ITEMS,
  DOCX_FILES,
  TEXT_TEMPLATES,
  SWATCHES,
  DESIGN_SPECS,
  SZ_PROFILES,
  DEFAULT_MIRI,
  DEFAULT_AGENCY,
  DEFAULT_SEALS,
  DEFAULT_GEAR
};
