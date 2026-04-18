/**
 * ════════════════════════════════════════════════════════
 *  한국자아실현협회 — 환경 설정 파일 (config.js)
 *  ⚠️  이 파일은 .gitignore에 추가하고 공개 저장소에 올리지 마세요!
 *  ⚠️  실제 서비스 배포 시 아래 값들을 직접 수정해 주세요.
 * ════════════════════════════════════════════════════════
 */

const KSA_CONFIG = {

  /* ─── OAuth 클라이언트 ID ──────────────────────────────
   *  ※ Client SECRET 은 절대 여기에 넣지 마세요!
   *    (Secret 은 서버에서만 사용해야 합니다)
   * ──────────────────────────────────────────────────── */
  NAVER_CLIENT_ID:  '9CraMFKuloHkGoza8QdK',
  // ★ 웹 애플리케이션 타입으로 새로 생성된 Client ID (2026.04.15)
  // 기존 데스크톱 타입(798109971975-lj9a5bv1fmvfmr8rgqiojis79au4ikah)은 웹용 불가
  GOOGLE_CLIENT_ID: '798109971975-9e52g51rme38ut1s6ed1o92tk3micrh3.apps.googleusercontent.com',

  /* ─── 허용 도메인 (자동 감지) ─────────────────────────
   *  아래 목록에 실제 서비스 도메인을 추가하세요.
   *  예) 'https://itmaster.my'
   * ──────────────────────────────────────────────────── */
  ALLOWED_ORIGINS: [
    'https://www.claudeusercontent.com',   // Claude 미리보기
    'http://localhost:8080',               // 로컬 테스트 (localhost)
    'http://127.0.0.1:8080',              // 로컬 테스트 (IP)
    'http://localhost:3000',               // 로컬 개발
    'http://127.0.0.1:3000',              // 로컬 개발 (IP)
    'https://daumblog.netlify.app',        // ★ Netlify 배포 주소
    'https://itmaster.my',                 // ★ 실제 도메인 (가비아 배포 후 사용)
    'https://www.itmaster.my',
  ],

  /* ─── 카카오톡 오픈채팅 ───────────────────────────────*/
  KAKAO_CHAT_URL: 'https://open.kakao.com/o/gjHVquqi',

  /* ─── 관리자 알림 이메일 ──────────────────────────────*/
  ADMIN_EMAIL: 'phjcom3@gmail.com',

  /* ─── 협회 연락처 ─────────────────────────────────────*/
  TEL_MAIN:   '055-902-1356',
  TEL_MOBILE: '010-4554-9110',
  ADDR:       '경남 김해시 선지로85 센텀큐시티아파트상가 101호',
  CEO:        '박형종',

  /* ─────────────────────────────────────────────────────
   *  내부 유틸: 현재 접속 환경에 맞는 Redirect Base 반환
   * ──────────────────────────────────────────────────── */
  getRedirectBase() {
    const origin = window.location.origin;
    const path   = window.location.pathname;

    // claudeusercontent.com 미리보기
    if (window.location.hostname === 'www.claudeusercontent.com') {
      return 'https://www.claudeusercontent.com/';
    }
    // 등록된 도메인 목록과 일치하면 해당 origin 사용
    for (const o of this.ALLOWED_ORIGINS) {
      if (origin === o) {
        return origin + path.replace(/[^/]*$/, '');
      }
    }
    // 그 외(localhost 등) 자동 감지
    return origin + path.replace(/[^/]*$/, '');
  },

  /* OAuth 콜백 URI 반환 */
  getCallbackURI() {
    return this.getRedirectBase() + 'callback.html';
  }
};

/* 전역 노출 */
window.KSA_CONFIG = KSA_CONFIG;
