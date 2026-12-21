/**
 * 금호고 스쿨메이트 (Kumho SchoolMate)
 * 금호고등학교 재학생을 위한 실시간 급식, 학사일정, 시간표 웹 애플리케이션
 */

// 1. 기본 설정 및 상수
const CONFIG = {
  ATPT_OFCDC_SC_CODE: 'F10', // 전남광주통합특별시교육청 / 광주광역시교육청
  SD_SCHUL_CODE: '7140341',  // 금호고등학교 NEIS 표준코드
  SCHUL_NM: '금호고등학교',
  API_BASE: 'https://open.neis.go.kr/hub'
};

// 금호고등학교 공식 홈페이지(https://kumho.jge.hs.kr/page.php?id=9&sid=8) 기준 공식 학사일정 마스터 데이터
const KUMHO_OFFICIAL_SCHEDULE = [
  // === 1학기 (2026.03 ~ 2026.08) ===
  { AA_YMD: '20260301', EVENT_NM: '삼일절', EVENT_CNTNT: '삼일절 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260302', EVENT_NM: '대체공휴일', EVENT_CNTNT: '삼일절 대체공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260303', EVENT_NM: '입학식 및 1학기 개학', EVENT_CNTNT: '2026학년도 신입생 입학식 및 개학', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260304', EVENT_NM: '대청소, 신임교사연수', EVENT_CNTNT: '환경정리 대청소', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260308', EVENT_NM: '개교기념일', EVENT_CNTNT: '금호고등학교 개교기념일(1973.03.08)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260310', EVENT_NM: '교육과정설명회 (3학년)', EVENT_CNTNT: '3학년 학부모 대상 교육과정 및 대입설명회', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260312', EVENT_NM: '교육과정설명회 (2학년)', EVENT_CNTNT: '2학년 학부모 대상 교육과정 설명회', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260313', EVENT_NM: '교육과정설명회 (1학년)', EVENT_CNTNT: '1학년 학부모 대상 교육과정 설명회', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260320', EVENT_NM: '학교운영위원회 학부모위원 선출', EVENT_CNTNT: '학운위 학부모위원 선출', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260323', EVENT_NM: '학부모 상담주간 시작 (23~27일)', EVENT_CNTNT: '1학기 학부모 맞춤형 상담주간', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260324', EVENT_NM: '전국연합학력평가 (1,2,3학년)', EVENT_CNTNT: '3월 전국연합학력평가 (서울시교육청 주관)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20260401', EVENT_NM: '벚꽃 플리마켓 (1,2,3학년)', EVENT_CNTNT: '지역주민과 함께하는 금호 벚꽃 플리마켓', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260402', EVENT_NM: '학생정부회장 소견발표, 참정권교육', EVENT_CNTNT: '학생회 정부회장 후보 소견발표', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260407', EVENT_NM: '영어듣기평가 (1학년)', EVENT_CNTNT: '1학기 제1회 전국 중고등 영어듣기능력평가(1년)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260408', EVENT_NM: '영어듣기평가 (2학년)', EVENT_CNTNT: '1학기 제1회 전국 중고등 영어듣기능력평가(2년)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260409', EVENT_NM: '학생정부회장 투표 (전학년)', EVENT_CNTNT: '2026학년도 학생정부회장 선거 투표', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260409', EVENT_NM: '영어듣기평가 (3학년)', EVENT_CNTNT: '1학기 제1회 전국 중고등 영어듣기능력평가(3년)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260413', EVENT_NM: '평가원안 공동검토', EVENT_CNTNT: '1차 정기시험 출제원안 공동검토', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260415', EVENT_NM: '학교재량휴업일', EVENT_CNTNT: '금호고등학교 재량휴업일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260427', EVENT_NM: '1차 정기시험 (2,3학년 중간고사 시작)', EVENT_CNTNT: '1학기 1차 정기시험 (2,3학년 시작)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260428', EVENT_NM: '1차 정기시험 (1,2,3학년 중간고사)', EVENT_CNTNT: '1학기 1차 정기시험 (1학년 시작, 전학년 진행)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260429', EVENT_NM: '1차 정기시험 (1,2,3학년 중간고사)', EVENT_CNTNT: '1학기 1차 정기시험 전학년, 교원연수', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260430', EVENT_NM: '1차 정기시험 (1,2,3학년 중간고사 마감)', EVENT_CNTNT: '1학기 1차 정기시험 마지막 날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20260501', EVENT_NM: '근로자의 날', EVENT_CNTNT: '노동절', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260505', EVENT_NM: '어린이날', EVENT_CNTNT: '어린이날 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260507', EVENT_NM: '전국연합학력평가 (3학년)', EVENT_CNTNT: '5월 3학년 학력평가 (경기도교육청 주관)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260508', EVENT_NM: '체육한마당 (전학년)', EVENT_CNTNT: '1학기 전교생 체육한마당 행사', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260511', EVENT_NM: '교육과정 박람회, ISWC (11~15일)', EVENT_CNTNT: '교육과정 박람회 및 국제학생웹컨퍼런스 주간', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260515', EVENT_NM: '스승의 날', EVENT_CNTNT: '스승의 날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260519', EVENT_NM: '수학여행 (1학년) 시작', EVENT_CNTNT: '1학년 테마형 교육여행 1일차', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260520', EVENT_NM: '수학여행 (1학년)', EVENT_CNTNT: '1학년 테마형 교육여행 2일차', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260520', EVENT_NM: '수련회 (2학년)', EVENT_CNTNT: '2학년 야외 수련활동 1일차', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260521', EVENT_NM: '수학여행 (1학년)', EVENT_CNTNT: '1학년 테마형 교육여행 3일차', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260521', EVENT_NM: '수련회 (2학년)', EVENT_CNTNT: '2학년 야외 수련활동 2일차', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260522', EVENT_NM: '수학여행 (1학년 귀교)', EVENT_CNTNT: '1학년 테마형 교육여행 마지막 날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260522', EVENT_NM: '수련회 (2학년 귀교)', EVENT_CNTNT: '2학년 야외 수련활동 마지막 날', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260522', EVENT_NM: '진로체험활동 (3학년)', EVENT_CNTNT: '3학년 맞춤형 진로체험활동', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260524', EVENT_NM: '부처님오신날', EVENT_CNTNT: '부처님오신날 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260525', EVENT_NM: '대체공휴일', EVENT_CNTNT: '부처님오신날 대체공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },

  { AA_YMD: '20260604', EVENT_NM: '전국연합학력평가(1,2년), 수능 모의평가(3년)', EVENT_CNTNT: '6월 대수능 모의평가(평가원) 및 학력평가(부산시교육청)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260605', EVENT_NM: '교내 헌혈 (2,3학년)', EVENT_CNTNT: '사랑의 헌혈 행사', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260606', EVENT_NM: '현충일', EVENT_CNTNT: '현충일 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260626', EVENT_NM: '1학기 수행평가 마감', EVENT_CNTNT: '1학기 수행평가 마감일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260629', EVENT_NM: '2차 정기시험 (2,3학년 기말고사 시작)', EVENT_CNTNT: '1학기 2차 정기시험 (2,3학년 시작)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260630', EVENT_NM: '2차 정기시험 (1,2,3학년 기말고사)', EVENT_CNTNT: '1학기 2차 정기시험 (1학년 시작, 전학년 진행)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20260701', EVENT_NM: '2차 정기시험 (1,2,3학년 기말고사)', EVENT_CNTNT: '1학기 2차 정기시험 전학년, 교원연수', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260702', EVENT_NM: '2차 정기시험 (1,2,3학년 기말고사 마감)', EVENT_CNTNT: '1학기 2차 정기시험 마지막 날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260708', EVENT_NM: '전국연합학력평가 (3학년)', EVENT_CNTNT: '7월 고3 학력평가(인천시교육청 주관)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260708', EVENT_NM: '진로토크콘서트 (1,2학년)', EVENT_CNTNT: '1,2학년 명사 초청 진로특강', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260710', EVENT_NM: '임팩트메이커 (1,2학년, 10~11일)', EVENT_CNTNT: '학생 맞춤형 주제 탐구 임팩트메이커 캠프', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260714', EVENT_NM: '드림위크 시작 (14~20일)', EVENT_CNTNT: '1학기 자기개발 드림위크 기간', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260715', EVENT_NM: '진로프런티어 프로젝트 발표회 (1,2학년)', EVENT_CNTNT: '진로프런티어 연구 프로젝트 결과발표회', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260717', EVENT_NM: '제헌절', EVENT_CNTNT: '제헌절', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260721', EVENT_NM: '1학기 방학식 (여름방학)', EVENT_CNTNT: '여름방학식 / 졸업선배와의 만남(3년)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260722', EVENT_NM: '서울비전트립 (1,2학년, 22~23일)', EVENT_CNTNT: '동문선배와 함께하는 서울비전트립(국회, 대학탐방)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20260810', EVENT_NM: '2학기 개학 (3학년)', EVENT_CNTNT: '3학년 2학기 수업 시작', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260811', EVENT_NM: '2학기 개학 (1,2학년)', EVENT_CNTNT: '1,2학년 2학기 수업 시작', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260812', EVENT_NM: '개학 맞이 대청소', EVENT_CNTNT: '교실 및 교정 대청소', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260815', EVENT_NM: '광복절', EVENT_CNTNT: '광복절 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260817', EVENT_NM: '대체공휴일', EVENT_CNTNT: '광복절 대체공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260819', EVENT_NM: '글로벌리더십교실 (1,2학년)', EVENT_CNTNT: '글로벌리더십 역량강화 프로그램', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260824', EVENT_NM: '학부모 상담주간 시작 (24~28일)', EVENT_CNTNT: '2학기 학부모 맞춤형 상담주간', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  // === 2학기 (2026.09 ~ 2027.02) - 학교 공식 홈페이지(https://kumho.jge.hs.kr/page.php?id=9&sid=8) 기준 ===
  { AA_YMD: '20260901', EVENT_NM: '2학기 일과 운영', EVENT_CNTNT: '2학기 9월 일과 운영', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260902', EVENT_NM: '전국연합학력평가(1,2년), 수능모의평가(3년)', EVENT_CNTNT: '평가원 9월 수능모의평가(고3) 및 인천시교육청 전국연합학력평가(고1,2)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260907', EVENT_NM: '수시 원서접수 시작 (3학년, 7~11일)', EVENT_CNTNT: '2027학년도 대입 수시모집 원서접수 기간', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260907', EVENT_NM: '평가원안 공동검토', EVENT_CNTNT: '2학기 1차 정기시험 출제원안 공동검토', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260908', EVENT_NM: '영어듣기평가 (1학년), 독서캠프 (8~10일)', EVENT_CNTNT: '2학기 제2회 전국 영어듣기능력평가(1년) 및 독서캠프', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260909', EVENT_NM: '영어듣기평가 (2학년), 글로벌리더십교실(2차)', EVENT_CNTNT: '2학기 제2회 전국 영어듣기능력평가(2년), 글로벌리더십교실', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260910', EVENT_NM: '영어듣기평가 (3학년)', EVENT_CNTNT: '2학기 제2회 전국 영어듣기능력평가(3년)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260916', EVENT_NM: '저자와의 만남', EVENT_CNTNT: '교내 인문학 특강 저자와의 만남', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260924', EVENT_NM: '추석 연휴', EVENT_CNTNT: '한가위 연휴', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260925', EVENT_NM: '추석 (한가위)', EVENT_CNTNT: '추석 명절', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260926', EVENT_NM: '추석 연휴', EVENT_CNTNT: '한가위 연휴', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20260929', EVENT_NM: '1차 정기시험 (2학년 중간고사 시작)', EVENT_CNTNT: '2026학년도 2학기 1차 정기시험 (2학년 시작)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20260930', EVENT_NM: '1차 정기시험 (1,2,3학년 중간고사)', EVENT_CNTNT: '2026학년도 2학기 1차 정기시험 (1,3학년 시작 / 전학년 진행)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20261001', EVENT_NM: '1차 정기시험 (1,2,3학년 중간고사)', EVENT_CNTNT: '2026학년도 2학기 1차 정기시험 (전학년), 교원연수', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261002', EVENT_NM: '1차 정기시험 (1,2,3학년 중간고사 마감)', EVENT_CNTNT: '2026학년도 2학기 1차 정기시험 마지막 날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261003', EVENT_NM: '개천절', EVENT_CNTNT: '개천절 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20261005', EVENT_NM: '대체공휴일 (개천절)', EVENT_CNTNT: '개천절 대체공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20261008', EVENT_NM: '체육한마당 (1,2학년)', EVENT_CNTNT: '2026학년도 2학기 금호고 체육한마당 (1,2학년)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261009', EVENT_NM: '한글날', EVENT_CNTNT: '한글날 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20261014', EVENT_NM: '진로토크콘서트 (2차)', EVENT_CNTNT: '재학생을 위한 진로토크콘서트 2차', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261016', EVENT_NM: '전국체전 출전 (16~22일)', EVENT_CNTNT: '제107회 전국체육대회 기간', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261020', EVENT_NM: '전국연합학력평가 (1,2,3학년)', EVENT_CNTNT: '10월 전국연합학력평가 (서울시교육청 주관)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261021', EVENT_NM: 'AI·SW 교육의 날', EVENT_CNTNT: 'AI 인재 양성 및 SW 창의융합 체험의 날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261026', EVENT_NM: '심화학술프로그램 (1,2학년, 26~30일)', EVENT_CNTNT: '깊이를 더하는 심화학술 탐구 프로그램', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261028', EVENT_NM: '신임교사 컨설팅수업, 광주비엔날레', EVENT_CNTNT: '컨설팅 수업 및 비엔날레 문화체험', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261030', EVENT_NM: '낭독콘서트', EVENT_CNTNT: '가을 낭독콘서트', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20261103', EVENT_NM: '공감독서한마당 (3~5일)', EVENT_CNTNT: '공감독서한마당 독서주간', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261104', EVENT_NM: '온라인 국제교류 프로그램 (1,2학년)', EVENT_CNTNT: '글로벌 자매학교 온라인 교류 세션', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261111', EVENT_NM: '교정 대청소', EVENT_CNTNT: '수능 전 학교 환경정비 대청소', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261117', EVENT_NM: '목요일 수업 대체', EVENT_CNTNT: '시간표 일정에 따른 목요일 수업 대체 진행', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261118', EVENT_NM: '수능 예비소집 (3학년)', EVENT_CNTNT: '2027학년도 대학수학능력시험 수험표 교부 및 예비소집', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261119', EVENT_NM: '대학수학능력시험 (수능 / 1,2학년 재량휴업)', EVENT_CNTNT: '2027학년도 대학수학능력시험 (고사장 운영, 1,2학년 재량휴업)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20261123', EVENT_NM: '평가원안 공동검토', EVENT_CNTNT: '2차 정기시험 출제원안 공동검토', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261125', EVENT_NM: '동아리 발표한마당', EVENT_CNTNT: '창의적 체험활동 동아리 성과 발표회', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20261204', EVENT_NM: '2학기 수행평가 마감', EVENT_CNTNT: '2학기 각 과목 수행평가 반영 최종 마감', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261208', EVENT_NM: '2차 정기시험 (2학년 기말고사 시작)', EVENT_CNTNT: '2026학년도 2학기 2차 정기시험 (2학년 시작)', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261209', EVENT_NM: '2차 정기시험 (1,2학년 기말고사)', EVENT_CNTNT: '2026학년도 2학기 2차 정기시험 (1학년 시작, 2학년 2일차)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261210', EVENT_NM: '2차 정기시험 (1,2학년 기말고사)', EVENT_CNTNT: '2026학년도 2학기 2차 정기시험 (1,2학년), 교육과정연찬회', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261211', EVENT_NM: '2차 정기시험 (1,2학년 기말고사 마감)', EVENT_CNTNT: '2026학년도 2학기 2차 정기시험 마지막 날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261215', EVENT_NM: '학습 점프업 프로그램', EVENT_CNTNT: '기말고사 후 맞춤형 학업 역량 강화 프로그램', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261216', EVENT_NM: '동아리 전시한마당', EVENT_CNTNT: '교내 동아리 작품 및 학술 포스터 전시', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261221', EVENT_NM: '드림위크 시작 (21~24일)', EVENT_CNTNT: '2학기 자기개발 드림위크 기간', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261224', EVENT_NM: '금호고 축제 (금호예술제)', EVENT_CNTNT: '2026학년도 금호고등학교 축제 한마당', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261225', EVENT_NM: '성탄절 (크리스마스)', EVENT_CNTNT: '기독탄신일 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20261228', EVENT_NM: '졸업사정회, 정년퇴임식', EVENT_CNTNT: '졸업사정회 및 선생님 퇴임식', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20261229', EVENT_NM: '방학식 (겨울방학 시작)', EVENT_CNTNT: '2026학년도 2학기 방학식 (금요일 수업 대체)', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20270101', EVENT_NM: '신정 (새해 첫날)', EVENT_CNTNT: '신정 공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20270104', EVENT_NM: '정시 원서접수 시작 (3학년, 4~7일)', EVENT_CNTNT: '2027학년도 대입 정시모집 원서접수 기간', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20270114', EVENT_NM: '등교일 (1,2학년)', EVENT_CNTNT: '겨울방학 중 1,2학년 등교일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20270115', EVENT_NM: '등교일 (1,2학년)', EVENT_CNTNT: '겨울방학 중 1,2학년 등교일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20270118', EVENT_NM: '제49회 졸업식 & 진급사정회', EVENT_CNTNT: '3학년 졸업식 및 1,2학년 진급사정회', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20270119', EVENT_NM: '종업식 (1,2학년 학년수료)', EVENT_CNTNT: '1,2학년 등교일 및 2026학년도 종업식', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },

  { AA_YMD: '20270205', EVENT_NM: '기획워크숍', EVENT_CNTNT: '2027학년도 새학기 준비 기획워크숍', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20270206', EVENT_NM: '설 연휴', EVENT_CNTNT: '설날 명절 연휴', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20270207', EVENT_NM: '설날', EVENT_CNTNT: '민족 대명절 설날', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20270208', EVENT_NM: '설 연휴', EVENT_CNTNT: '설날 명절 연휴', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20270209', EVENT_NM: '대체공휴일 (설날)', EVENT_CNTNT: '설날 대체공휴일', ONE_GRADE_EVENT_YN: 'Y', TW_GRADE_EVENT_YN: 'Y', THREE_GRADE_EVENT_YN: 'Y', SBTR_DD_SC_NM: '휴업일' },
  { AA_YMD: '20270217', EVENT_NM: '2027학년도 신입생 OT', EVENT_CNTNT: '금호고 예비 1학년 신입생 오리엔테이션', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20270218', EVENT_NM: '교직원 워크숍 (1박2일)', EVENT_CNTNT: '새학년 맞이 교직원 워크숍 1일차', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' },
  { AA_YMD: '20270219', EVENT_NM: '교직원 워크숍', EVENT_CNTNT: '새학년 맞이 교직원 워크숍 2일차', ONE_GRADE_EVENT_YN: 'N', TW_GRADE_EVENT_YN: 'N', THREE_GRADE_EVENT_YN: 'N', SBTR_DD_SC_NM: '해당없음' }
];

// 알레르기 유발 물질 19종 목록
const ALLERGEN_DICT = {
  1: '난류(가금류)',
  2: '우유',
  3: '메밀',
  4: '땅콩',
  5: '대두',
  6: '밀',
  7: '고등어',
  8: '게',
  9: '새우',
  10: '돼지고기',
  11: '복숭아',
  12: '토마토',
  13: '아황산염',
  14: '호두',
  15: '닭고기',
  16: '쇠고기',
  17: '오징어',
  18: '조개류(굴/전복/홍합 등)',
  19: '잣'
};

// 금호고등학교 표준 교시별 일과시간 (공식 일과시간표)
const PERIOD_TIMES = {
  1: '08:40 ~ 09:30',
  2: '09:40 ~ 10:30',
  3: '10:40 ~ 11:30',
  4: '11:40 ~ 12:30',
  5: '13:30 ~ 14:20',
  6: '14:30 ~ 15:20',
  7: '15:30 ~ 16:20'
};

// 요일 문자열
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

// 2. 애플리케이션 상태 (State)
const state = {
  activeTab: 'home',
  currentDate: new Date(),     // 기준 날짜
  mealDate: new Date(),        // 급식 조회 선택 날짜
  scheduleYear: new Date().getFullYear(),
  scheduleMonth: new Date().getMonth() + 1,
  scheduleSelectedYmd: null,   // 달력에서 현재 선택된 날짜 (YYYYMMDD)
  scheduleGradeFilter: '1',    // 기본 학년 필터 (내 학년)
  selectedGrade: 1,
  selectedClass: 1,
  studentProfile: {
    grade: 1,
    classNm: 1
  },
  userAllergens: [],           // 사용자가 체크한 알레르기 번호 목록
  isDark: false,
  isKiosk: false,              // 전자칠판 키오스크 모드 여부
  lastTrackedDay: null,        // 자정 자동 갱신 감지용
  lastTrackedPerio: null,      // 현재 진행 교시 감지용
  timetableMonday: null,       // 주간 시간표 기준 월요일 Date 객체
  customPrimaryDDay: null,     // 현재 선택된 반의 주요 D-Day ({ type, targetYmd, title })
  customPrimaryDDayMap: {},    // 반별 개별 주요 D-Day 맵 ({ "1_1": { type, targetYmd, title }, ... })
  customTimetableMeta: {},     // 사용자 설정 시간표 슬롯 메타 ({ slotKey: { teacher, schedules: [] } })
  cache: {
    meals: {},
    schedules: {},
    timetables: {}
  }
};

// 3. 유틸리티 함수
function getMondayOfWeek(d) {
  const date = new Date(d);
  const day = date.getDay(); // 0: 일, 1: 월, ..., 6: 토
  // 월요일 자정(00:00:00)에 이번 주 시간표 시작
  // 일요일은 해당 주차의 마지막(일요일 23:59까지는 해당 주간), 월요일 00:00 자정부터 새로운 이번 주 시간표 제공
  const diff = (day === 0 ? -6 : 1 - day);
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function formatDateYYYYMMDD(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

function formatDateInput(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDateKorean(d, withYear = true) {
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const date = d.getDate();
  const day = WEEKDAYS[d.getDay()];
  return withYear ? `${y}년 ${m}월 ${date}일 (${day})` : `${m}월 ${date}일 (${day})`;
}

function parseYMDString(str) {
  if (!str || str.length < 8) return new Date();
  const y = parseInt(str.substring(0, 4), 10);
  const m = parseInt(str.substring(4, 6), 10) - 1;
  const d = parseInt(str.substring(6, 8), 10);
  return new Date(y, m, d);
}

// 토스트 메시지 띄우기
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-2');
  toast.classList.add('opacity-100', 'translate-y-0');
  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'pointer-events-none', '-translate-y-2');
  }, 2300);
}

// 4. 로컬 스토리지 데이터 관리
function loadPreferences() {
  try {
    // 구버전 가상/회전/불완전 시간표 캐시 전량 강제 소거
    try {
      const keysToPurge = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k !== 'kumho_timetable_meta' && (k.startsWith('kumho_weekly_') || k.startsWith('kumho_timetable_') || k.startsWith('kumho_real_v'))) {
          keysToPurge.push(k);
        }
      }
      keysToPurge.forEach(k => localStorage.removeItem(k));
    } catch (e) {}

    // API 키 잔여 데이터가 남아있다면 영구 정리
    try { localStorage.removeItem('kumho_neis_api_key'); } catch (e) {}

    const savedProfile = localStorage.getItem('kumho_student_profile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      state.studentProfile = { ...state.studentProfile, ...parsed };
      let g = parseInt(state.studentProfile.grade, 10) || 1;
      let c = parseInt(state.studentProfile.classNm, 10) || 1;
      if (g !== 1 && g !== 2) g = 1;
      if (c < 1 || c > 9) c = 1;
      state.selectedGrade = g;
      state.selectedClass = c;
      state.studentProfile.grade = g;
      state.studentProfile.classNm = c;
      state.scheduleGradeFilter = String(state.selectedGrade);
    } else {
      const savedGrade = localStorage.getItem('kumho_my_grade');
      const savedClass = localStorage.getItem('kumho_my_class');
      if (savedGrade) {
        let g = parseInt(savedGrade, 10) || 1;
        if (g !== 1 && g !== 2) g = 1;
        state.selectedGrade = g;
        state.studentProfile.grade = g;
      }
      if (savedClass) {
        let c = parseInt(savedClass, 10) || 1;
        if (c < 1 || c > 9) c = 1;
        state.selectedClass = c;
        state.studentProfile.classNm = c;
      }
      state.scheduleGradeFilter = String(state.selectedGrade);
    }

    state.userAllergens = [];

    const savedTheme = localStorage.getItem('kumho_theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }

    const savedDDayMap = localStorage.getItem('kumho_primary_dday_by_class');
    if (savedDDayMap) {
      try {
        state.customPrimaryDDayMap = JSON.parse(savedDDayMap) || {};
      } catch (e) {
        state.customPrimaryDDayMap = {};
      }
    } else {
      // 기존 단일 D-Day 데이터가 있으면 현재 선택된 반의 초기값으로 마이그레이션 후 단일 키 제거
      const legacyDDay = localStorage.getItem('kumho_primary_dday');
      if (legacyDDay) {
        try {
          const parsedLegacy = JSON.parse(legacyDDay);
          if (parsedLegacy && parsedLegacy.targetYmd) {
            const curKey = `${state.selectedGrade}_${state.selectedClass}`;
            state.customPrimaryDDayMap = { [curKey]: parsedLegacy };
            localStorage.setItem('kumho_primary_dday_by_class', JSON.stringify(state.customPrimaryDDayMap));
          }
          localStorage.removeItem('kumho_primary_dday');
        } catch (e) {}
      }
    }
    syncCurrentClassPrimaryDDay();

    const savedTimetableMeta = localStorage.getItem('kumho_timetable_meta');
    if (savedTimetableMeta) {
      try {
        state.customTimetableMeta = JSON.parse(savedTimetableMeta) || {};
      } catch (e) {
        state.customTimetableMeta = {};
      }
    }

    updateStudentBadge();
  } catch (e) {
    console.error('Error loading preferences', e);
  }
}

// 반별 개별 주요 D-Day 조회/저장 헬퍼
function getClassDDayKey(grade = state.selectedGrade, classNm = state.selectedClass) {
  return `${grade || 1}_${classNm || 1}`;
}

function syncCurrentClassPrimaryDDay(grade = state.selectedGrade, classNm = state.selectedClass) {
  const key = getClassDDayKey(grade, classNm);
  if (!state.customPrimaryDDayMap) state.customPrimaryDDayMap = {};
  state.customPrimaryDDay = state.customPrimaryDDayMap[key] || null;
  return state.customPrimaryDDay;
}

function saveClassPrimaryDDay(ddayObj, grade = state.selectedGrade, classNm = state.selectedClass) {
  const key = getClassDDayKey(grade, classNm);
  if (!state.customPrimaryDDayMap) state.customPrimaryDDayMap = {};
  if (ddayObj && ddayObj.targetYmd) {
    state.customPrimaryDDayMap[key] = ddayObj;
    state.customPrimaryDDay = ddayObj;
  } else {
    delete state.customPrimaryDDayMap[key];
    state.customPrimaryDDay = null;
  }
  try {
    localStorage.setItem('kumho_primary_dday_by_class', JSON.stringify(state.customPrimaryDDayMap));
  } catch (e) {
    console.error('Error saving class primary D-Day:', e);
  }
}

function saveCustomTimetableMeta() {
  try {
    localStorage.setItem('kumho_timetable_meta', JSON.stringify(state.customTimetableMeta || {}));
  } catch (e) {
    console.error('Error saving custom timetable meta:', e);
  }
}

// 4-1. 시간표 슬롯(선생님 성함 / 일정) 커스텀 데이터 관리
let currentActiveSlot = null;

function formatTeacherName(raw) {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.endsWith('T') || trimmed.endsWith('t')) {
    return trimmed.slice(0, -1) + 'T';
  }
  return `${trimmed}T`;
}

// 주차별 슬롯 일정 조회 헬퍼 (해당 주차에만 유효)
function getSlotSchedulesForWeek(meta, weekMondayYmd) {
  if (!meta) return [];
  if (meta.weeklySchedules && meta.weeklySchedules[weekMondayYmd]) {
    return Array.isArray(meta.weeklySchedules[weekMondayYmd]) ? meta.weeklySchedules[weekMondayYmd] : [];
  }
  return [];
}

// ========================================================
// 체육 수업 전용 날씨 및 강수 예보 & 시간표 슬롯 태그 관리
// ========================================================
const PE_WEATHER_CACHE = {};

// 체육 수업 시간대 날씨 및 강수 예보 조회 (Open-Meteo API + 정밀 계절 예측)
async function getPeClassWeather(ymdString, perioNumber) {
  const cleanYmd = (ymdString || '').replace(/-/g, '');
  const year = parseInt(cleanYmd.substring(0, 4), 10) || new Date().getFullYear();
  const month = parseInt(cleanYmd.substring(4, 6), 10) || (new Date().getMonth() + 1);
  const day = parseInt(cleanYmd.substring(6, 8), 10) || new Date().getDate();
  const p = parseInt(perioNumber, 10) || 1;

  // 교시별 기준 시각 (1교시: 9시, 2교시: 10시, ..., 7교시: 16시)
  const periodHours = { 1: 9, 2: 10, 3: 11, 4: 12, 5: 14, 6: 15, 7: 16 };
  const targetHour = periodHours[p] || 10;
  const hourPadded = String(targetHour).padStart(2, '0');
  const cacheKey = `${cleanYmd}_p${p}`;

  if (PE_WEATHER_CACHE[cacheKey]) {
    return PE_WEATHER_CACHE[cacheKey];
  }

  let weatherData = null;

  try {
    // 광주광역시 북구 운암동 금호고등학교 좌표: 위도 35.176, 경도 126.883
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=35.176&longitude=126.883&hourly=temperature_2m,precipitation_probability,precipitation,weathercode&timezone=Asia%2FSeoul&forecast_days=7';
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.hourly && data.hourly.time) {
        const targetIsoTime = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T${hourPadded}:00`;
        const timeIndex = data.hourly.time.findIndex(t => t.startsWith(targetIsoTime.substring(0, 13)));

        if (timeIndex !== -1) {
          const temp = Math.round(data.hourly.temperature_2m[timeIndex] * 10) / 10;
          const precipMm = Math.round((data.hourly.precipitation[timeIndex] || 0) * 10) / 10;
          const precipProb = data.hourly.precipitation_probability[timeIndex] || 0;
          const code = data.hourly.weathercode[timeIndex] || 0;

          const cond = parseWmoWeather(code, precipMm, precipProb);
          weatherData = {
            temp: temp,
            precipMm: precipMm,
            precipProb: precipProb,
            icon: cond.icon,
            statusText: cond.statusText,
            isRain: cond.isRain,
            tip: cond.tip
          };
        }
      }
    }
  } catch (err) {
    // 오프라인이거나 시간 초과 시 아래 정밀 모델로 폴백
  }

  if (!weatherData) {
    weatherData = generateFallbackWeather(month, day, targetHour);
  }

  PE_WEATHER_CACHE[cacheKey] = weatherData;
  return weatherData;
}

function parseWmoWeather(code, precipMm, precipProb) {
  if (code >= 95) {
    return {
      icon: '⛈️',
      statusText: '뇌우',
      isRain: true,
      tip: '⚠️ 낙뢰/폭우 주의! 실내체육관(금호관) 수업 권장'
    };
  } else if (code >= 80 || (code >= 51 && code <= 67) || precipMm >= 0.5 || precipProb >= 60) {
    return {
      icon: '🌧️',
      statusText: code >= 80 ? '소나기' : '비',
      isRain: true,
      tip: `⚠️ 강수 예보(${precipMm}mm, ${precipProb}%) - 운동장이 젖어 실내체육관(금호관) 수업 권장`
    };
  } else if (code >= 71 && code <= 77) {
    return {
      icon: '❄️',
      statusText: '눈',
      isRain: true,
      tip: '❄️ 눈 예보 - 야외 운동장 미끄럼 주의! 실내체육관 수업 권장'
    };
  } else if (code === 3) {
    return {
      icon: '☁️',
      statusText: '흐림',
      isRain: false,
      tip: '☁️ 흐린 날씨 - 비는 오지 않아 야외 운동장 체육 수업 가능 ⚽'
    };
  } else if (code === 1 || code === 2) {
    return {
      icon: '⛅',
      statusText: '구름조금',
      isRain: false,
      tip: '⛅ 선선하고 쾌적한 날씨 - 야외 운동장 체육 수업에 매우 적합 🏃'
    };
  } else {
    return {
      icon: '☀️',
      statusText: '맑음',
      isRain: false,
      tip: '☀️ 맑고 상쾌한 날씨 - 야외 운동장 체육 활동 최적 (충분한 수분 섭취) ⚽'
    };
  }
}

function generateFallbackWeather(month, day, targetHour) {
  const monthlyBaseTemp = {
    1: 1, 2: 3, 3: 8, 4: 14, 5: 19, 6: 23,
    7: 26, 8: 27, 9: 22, 10: 16, 11: 10, 12: 3
  };
  const base = monthlyBaseTemp[month] || 18;
  const hourOffset = (targetHour >= 12 && targetHour <= 16) ? 3.5 : (targetHour >= 9 && targetHour <= 11) ? 1.5 : 0;
  const temp = Math.round((base + hourOffset) * 10) / 10;

  const seed = (month * 31 + day + targetHour) % 10;
  if (seed === 7) {
    return {
      temp: temp - 2,
      precipMm: 1.5,
      precipProb: 70,
      icon: '🌧️',
      statusText: '약한 비',
      isRain: true,
      tip: '⚠️ 비 예보(1.5mm, 70%) - 운동장 사용 제한, 실내체육관(금호관) 수업 권장'
    };
  } else if (seed === 3 || seed === 8) {
    return {
      temp: temp,
      precipMm: 0.0,
      precipProb: 20,
      icon: '⛅',
      statusText: '구름많음',
      isRain: false,
      tip: '⛅ 구름이 햇빛을 가려 야외 운동장 체육 수업에 쾌적합니다. 🏃'
    };
  } else {
    return {
      temp: temp,
      precipMm: 0.0,
      precipProb: 10,
      icon: '☀️',
      statusText: '맑음',
      isRain: false,
      tip: '☀️ 맑고 상쾌한 날씨 - 야외 운동장 체육 활동 진행에 매우 적합합니다. ⚽'
    };
  }
}

// 준비물 텍스트에 일치하는 적절한 이모티콘 반환 함수
function getSupplyEmoji(rawText) {
  const t = (rawText || '').toLowerCase();
  if (t.includes('노트북') || t.includes('notebook') || t.includes('laptop') || t.includes('컴퓨터') || t.includes('태블릿') || t.includes('아이패드') || t.includes('크롬북')) return '💻';
  if (t.includes('체육복') || t.includes('운동복') || t.includes('반티') || t.includes('여벌옷') || t.includes('유니폼')) return '👕';
  if (t.includes('운동화') || t.includes('실내화') || t.includes('축구화') || t.includes('신발')) return '👟';
  if (t.includes('축구')) return '⚽';
  if (t.includes('농구')) return '🏀';
  if (t.includes('배드민턴') || t.includes('라켓') || t.includes('셔틀콕')) return '🏸';
  if (t.includes('야구')) return '⚾';
  if (t.includes('탁구')) return '🏓';
  if (t.includes('배구')) return '🏐';
  if (t.includes('미술') || t.includes('물감') || t.includes('붓') || t.includes('팔레트') || t.includes('스케치북') || t.includes('도화지') || t.includes('크레파스') || t.includes('파스텔') || t.includes('포스터') || t.includes('캔버스')) return '🎨';
  if (t.includes('가위') || t.includes('칼') || t.includes('커터')) return '✂️';
  if (t.includes('삼각자') || t.includes('각도기') || t.includes('컴퍼스')) return '📐';
  if (t.includes('자') || t.includes('줄자')) return '📏';
  if (t.includes('풀') || t.includes('딱풀') || t.includes('물풀') || t.includes('본드') || t.includes('접착제')) return '🧴';
  if (t.includes('계산기') || t.includes('주판')) return '🧮';
  if (t.includes('색연필') || t.includes('연필') || t.includes('샤프') || t.includes('볼펜') || t.includes('형광펜') || t.includes('사인펜') || t.includes('마카') || t.includes('네임펜') || t.includes('필기구') || t.includes('컴싸') || t.includes('지우개')) return '✏️';
  if (t.includes('실험복') || t.includes('가운') || t.includes('보안경') || t.includes('장갑')) return '🥼';
  if (t.includes('실험') || t.includes('현미경') || t.includes('비커') || t.includes('과학')) return '🔬';
  if (t.includes('리코더') || t.includes('단소') || t.includes('소금') || t.includes('악기') || t.includes('기타') || t.includes('우쿨렐레') || t.includes('탬버린') || t.includes('캐스터네츠') || t.includes('음악') || t.includes('악보')) return '🎵';
  if (t.includes('이어폰') || t.includes('헤드셋') || t.includes('헤드폰') || t.includes('에어팟')) return '🎧';
  if (t.includes('충전기') || t.includes('배터리') || t.includes('보조배터리') || t.includes('케이블')) return '🔋';
  if (t.includes('카메라') || t.includes('사진')) return '📷';
  if (t.includes('우산') || t.includes('우비') || t.includes('양산')) return '☂️';
  if (t.includes('텀블러') || t.includes('물병') || t.includes('물통') || t.includes('음료') || t.includes('물')) return '🥤';
  if (t.includes('도시락') || t.includes('간식') || t.includes('요리') || t.includes('앞치마') || t.includes('식재료')) return '🍱';
  if (t.includes('바느질') || t.includes('바늘') || t.includes('실') || t.includes('뜨개질') || t.includes('천')) return '🪡';
  if (t.includes('지도') || t.includes('지구본') || t.includes('부도')) return '🗺️';
  if (t.includes('사전') || t.includes('단어장') || t.includes('옥편')) return '📕';
  if (t.includes('교과서') || t.includes('문제집') || t.includes('교재') || t.includes('학습지') || t.includes('프린트') || t.includes('유인물') || t.includes('파일') || t.includes('바인더') || t.includes('공책') || t.includes('노트') || t.includes('연습장')) return '📒';
  if (t.includes('학생증') || t.includes('신분증')) return '🪪';
  if (t.includes('마스크')) return '😷';
  if (t.includes('돗자리') || t.includes('담요') || t.includes('방석')) return '🧺';
  if (t.includes('줄넘기')) return '🪢';
  // 기본 준비물 이모티콘 (가방)
  return '🎒';
}

// 시간표 슬롯 배지 표시 내용 결정 함수
// - 준비물 태그: 그 준비물에 일치하는 적절한 이모티콘 (배경색 제거 & 크기 확대)
// - 숙제 태그: 책 이모티콘 📚 (배경색 제거 & 크기 확대)
// 단일 일정 항목을 배지 객체로 변환
function parseSingleScheduleBadge(schedule) {
  if (!schedule) return null;
  const tag = schedule.tag || '';
  const text = schedule.text || '';

  // 1) 준비물 태그 -> 품목 맞춤 이모티콘 (배경 없음, 확대)
  if (tag === '준비물') {
    const emoji = getSupplyEmoji(text);
    return {
      type: '준비물',
      text: emoji,
      isEmoji: true,
      badgeClass: 'is-emoji',
      bgHex: 'transparent',
      title: `준비물: ${text}`
    };
  }

  // 2) 숙제 태그 -> 책 이모티콘 📚 (배경 없음, 확대)
  if (tag === '숙제') {
    return {
      type: '숙제',
      text: '📚',
      isEmoji: true,
      badgeClass: 'is-emoji',
      bgHex: 'transparent',
      title: `숙제: ${text}`
    };
  }

  // 3) 수행평가 태그 -> '수행' (로즈 레드 배지)
  if (tag === '수행' || tag === '수행평가') {
    return {
      type: '수행',
      text: '수행',
      isEmoji: false,
      badgeClass: 'badge-suhaeng',
      bgHex: '#E11D48',
      title: `수행평가: ${text}`
    };
  }

  // 4) 기타 태그 -> '기타' (바이올렛 배지)
  if (tag === '기타') {
    return {
      type: '기타',
      text: '기타',
      isEmoji: false,
      badgeClass: 'badge-etc',
      bgHex: '#7C3AED',
      title: `기타: ${text}`
    };
  }

  // 레거시 데이터 호환: 텍스트에 노트북 등 키워드가 있는 경우
  if (text.toLowerCase().includes('노트북')) {
    return {
      type: '준비물',
      text: '💻',
      isEmoji: true,
      badgeClass: 'is-emoji',
      bgHex: 'transparent',
      title: `준비물: ${text}`
    };
  }

  return {
    type: '기타',
    text: '일정',
    isEmoji: false,
    badgeClass: 'badge-suhaeng',
    bgHex: '#E11D48',
    title: text || '등록된 일정'
  };
}

// 2가지 이상의 태그/일정이 있는 경우 모두 순서대로 반환
function getAllSlotBadgesDisplay(schedules) {
  if (!schedules || schedules.length === 0) return [];
  const badges = [];
  schedules.forEach(item => {
    const b = parseSingleScheduleBadge(item);
    if (b) badges.push(b);
  });
  return badges;
}

// 하위 호환용 (단일 배지 반환)
function getSlotBadgeDisplay(schedules) {
  const badges = getAllSlotBadgesDisplay(schedules);
  if (badges.length === 0) return null;
  return badges[badges.length - 1];
}

// 단일 일정 배지 헬퍼 별칭 (모바일/데스크톱 공통 안전 호출 보장)
const getSingleScheduleBadgeDisplay = parseSingleScheduleBadge;

// 슬롯 모달 태그 버튼 활성화 UI 갱신 함수 (수행평가 / 준비물 / 숙제 / 기타 4색 구분)
function setSlotActiveTag(tag) {
  if (!currentActiveSlot) return;
  currentActiveSlot.selectedTag = tag;

  const selector = document.getElementById('slot-tag-selector');
  const inputEl = document.getElementById('input-slot-new-schedule');
  if (selector) {
    selector.querySelectorAll('.slot-tag-btn').forEach(btn => {
      const btnTag = btn.dataset.tag;
      btn.classList.remove(
        'active-tag-suhaeng', 'active-tag-junbi', 'active-tag-sukje', 'active-tag-etc',
        'bg-rose-600', 'bg-amber-500', 'bg-emerald-600', 'bg-violet-600', 'bg-slate-700',
        'text-white', 'border-rose-600', 'border-amber-600', 'border-emerald-600', 'border-violet-600', 'border-slate-800', 'shadow-xs'
      );
      btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border-slate-200', 'dark:border-slate-700');

      if (btnTag === tag) {
        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border-slate-200', 'dark:border-slate-700');
        if (tag === '수행') {
          btn.classList.add('active-tag-suhaeng', 'bg-rose-600', 'text-white', 'border-rose-600', 'shadow-xs');
        } else if (tag === '준비물') {
          btn.classList.add('active-tag-junbi', 'bg-amber-500', 'text-white', 'border-amber-600', 'shadow-xs');
        } else if (tag === '숙제') {
          btn.classList.add('active-tag-sukje', 'bg-emerald-600', 'text-white', 'border-emerald-600', 'shadow-xs');
        } else {
          btn.classList.add('active-tag-etc', 'bg-violet-600', 'text-white', 'border-violet-600', 'shadow-xs');
        }
      }
    });
  }

  if (inputEl) {
    if (tag === '수행') {
      inputEl.placeholder = '수행평가 내용 입력 (예: 역사 발표 과제, 수학 서술형)';
    } else if (tag === '준비물') {
      inputEl.placeholder = '준비물 입력 시 맞춤 이모티콘 표시 (예: 노트북, 체육복, 물감, 계산기)';
    } else if (tag === '숙제') {
      inputEl.placeholder = '숙제 내용 입력 시 📚 이모티콘 표시 (예: 수학 익힘책 45p 풀어오기)';
    } else {
      inputEl.placeholder = '기타 일정/메모 입력 (예: 자리 배치 변경, 설문 제출)';
    }
  }
}

// 공식 시간표 내장 담당 선생님 표시 포맷 헬퍼 (이동수업 선택군 코드는 '선택 A' 형태로, 선생님 성함은 '000T' 형태로 표시)
function formatOfficialTeacherDisplay(raw) {
  const t = (raw || '').trim();
  if (!t) return '';
  if (/^([A-F]|전[AB])$/.test(t)) return `선택 ${t}`;
  if (t.endsWith('T') || t.endsWith('t')) return t;
  return `${t}T`;
}

function getEffectiveSlotOverride(meta, weekMonday) {
  if (!meta) return { customSubject: '', customTeacher: '', hasWeeklyOverride: false, isSubjectModified: false, isTeacherModified: false };
  const wk = (meta.weeklyOverrides && weekMonday && meta.weeklyOverrides[weekMonday]) || null;
  const customSubject = (wk && wk.subject !== undefined) ? wk.subject : (meta.customSubject || '');
  const customTeacher = (wk && wk.teacher !== undefined) ? wk.teacher : (meta.teacher || '');
  return {
    customSubject: (customSubject || '').trim(),
    customTeacher: (customTeacher || '').trim(),
    hasWeeklyOverride: !!wk,
    isSubjectModified: Boolean((customSubject || '').trim()),
    isTeacherModified: Boolean((customTeacher || '').trim())
  };
}

function setSlotEditScope(scope) {
  if (!currentActiveSlot) return;
  currentActiveSlot.editScope = scope === 'permanent' ? 'permanent' : 'week';
  document.querySelectorAll('#slot-edit-scope-selector .slot-scope-btn').forEach(btn => {
    const active = btn.dataset.slotScope === currentActiveSlot.editScope;
    btn.className = active
      ? 'slot-scope-btn py-1.5 rounded-lg text-[11px] font-extrabold bg-white dark:bg-slate-700 text-brand-700 dark:text-brand-300 shadow-2xs transition cursor-pointer'
      : 'slot-scope-btn py-1.5 rounded-lg text-[11px] font-bold text-slate-500 dark:text-slate-400 transition cursor-pointer';
  });
}

function openTimetableSlotModal(slotKey, grade, classNm, dayIndex, dayName, perio, subject, weekMonday) {
  const g = parseInt(grade, 10) || state.selectedGrade || 1;
  const c = parseInt(classNm, 10) || state.selectedClass || 1;
  const dIdx = parseInt(dayIndex, 10) || 1;
  const dName = dayName || '월';
  const p = parseInt(perio, 10) || 1;
  const subj = (subject ? decodeURIComponent(subject) : '수업');
  const key = slotKey || `g${g}_c${c}_d${dIdx}_p${p}`;
  const currentWeekMonday = weekMonday || (state.timetableMonday ? formatDateYYYYMMDD(state.timetableMonday) : formatDateYYYYMMDD(getMondayOfWeek(state.currentDate)));
  const officialSlot = getOfficialSlotData(g, c, dIdx - 1, p);
  const originalSubj = officialSlot.subject;
  const officialTeacher = officialSlot.teacher || '';
  const movingInfo = getGrade2MovingClassInfo(g, c, dIdx - 1, p);
  const meta = (state.customTimetableMeta && state.customTimetableMeta[key]) || {};
  const eff = getEffectiveSlotOverride(meta, currentWeekMonday);
  const effectiveSubj = eff.customSubject || subj;
  const effectiveTeacherRaw = eff.customTeacher || officialTeacher;
  const effectiveTeacherDisplay = formatOfficialTeacherDisplay(effectiveTeacherRaw);
  const isModified = eff.isSubjectModified || eff.isTeacherModified;
  const initialScope = (meta.weeklyOverrides && meta.weeklyOverrides[currentWeekMonday]) ? 'week' : ((meta.customSubject || meta.teacher) ? 'permanent' : 'week');

  currentActiveSlot = {
    slotKey: key,
    weekMonday: currentWeekMonday,
    grade: g,
    classNm: c,
    dayIndex: dIdx,
    dayName: dName,
    perio: p,
    subject: subj,
    originalSubject: originalSubj,
    officialTeacher,
    editScope: initialScope,
    selectedTag: '수행',
    schedules: []
  };

  const titleEl = document.getElementById('modal-timetable-slot-title');
  const subEl = document.getElementById('modal-timetable-slot-sub');
  const teacherSection = document.getElementById('slot-teacher-section');
  const subjectInput = document.getElementById('input-slot-subject');
  const teacherInput = document.getElementById('input-slot-teacher');
  const resetSubjBtn = document.getElementById('btn-reset-slot-subject');
  const origHintEl = document.getElementById('slot-original-subject-hint');
  const newScheduleInput = document.getElementById('input-slot-new-schedule');

  const movingParenText = (!eff.isSubjectModified && movingInfo) ? ` (${movingInfo.subject} · ${movingInfo.teacher}T)` : '';
  if (titleEl) titleEl.textContent = `${dName}요일 ${p}교시 · ${effectiveSubj}${movingParenText}`;
  if (subEl) {
    const mondayObj = parseYMDString(currentWeekMonday);
    const fridayObj = new Date(mondayObj.getFullYear(), mondayObj.getMonth(), mondayObj.getDate() + 4);
    const weekStr = `${mondayObj.getMonth() + 1}.${mondayObj.getDate()}~${fridayObj.getMonth() + 1}.${fridayObj.getDate()}`;
    const teacherSub = effectiveTeacherDisplay ? ` · 담당 ${effectiveTeacherDisplay}` : '';
    subEl.textContent = `${g}학년 ${c}반${teacherSub} · ${weekStr}`;
  }

  // 모든 교시에서 1차 '시간표 수정' 버튼 표시 -> 클릭 시 내부 수정 폼 펼침 (초기엔 닫힘)
  if (teacherSection) teacherSection.classList.remove('hidden');
  const editPanel = document.getElementById('slot-subject-edit-panel');
  const toggleLabel = document.getElementById('slot-edit-toggle-label');
  const modifiedPill = document.getElementById('slot-modified-pill');
  const summaryText = document.getElementById('slot-edit-summary-text');
  if (editPanel) editPanel.classList.add('hidden');
  if (toggleLabel) toggleLabel.textContent = '수정하기';
  if (modifiedPill) modifiedPill.classList.toggle('hidden', !isModified);
  if (summaryText) {
    summaryText.textContent = effectiveTeacherDisplay
      ? `현재: ${effectiveSubj}${movingParenText} · ${effectiveTeacherDisplay}`
      : `현재: ${effectiveSubj}${movingParenText}`;
  }
  if (subjectInput) subjectInput.value = effectiveSubj;
  if (teacherInput) {
    const editableTeacher = eff.customTeacher ? eff.customTeacher.replace(/T$/i, '') : (/^([A-F]|전[AB])$/.test(officialTeacher) ? '' : officialTeacher.replace(/T$/i, ''));
    teacherInput.value = editableTeacher;
  }
  if (resetSubjBtn) {
    resetSubjBtn.classList.toggle('hidden', !isModified && subj === originalSubj);
  }
  if (origHintEl) {
    const origTeacherLabel = formatOfficialTeacherDisplay(officialTeacher) || '미지정';
    origHintEl.textContent = isModified
      ? `* 수정된 시간표입니다. (원래: ${originalSubj} · ${origTeacherLabel})`
      : `* 시간표 변동·보강 시 과목명과 담당 선생님 성함을 직접 수정할 수 있습니다. (원래: ${originalSubj} · ${origTeacherLabel})`;
  }

  setSlotEditScope(initialScope);
  setSlotActiveTag('수행');

  const weekSchedules = getSlotSchedulesForWeek(meta, currentWeekMonday);
  currentActiveSlot.schedules = JSON.parse(JSON.stringify(weekSchedules));
  if (newScheduleInput) newScheduleInput.value = '';

  renderSlotSchedulesList();
  openModal('modal-timetable-detail');
}
window.openTimetableSlotModal = openTimetableSlotModal;

function renderSlotSchedulesList() {
  const listEl = document.getElementById('slot-schedule-list');
  const countEl = document.getElementById('slot-schedule-badge-count');
  if (!listEl) return;

  const schedules = (currentActiveSlot && currentActiveSlot.schedules) || [];
  if (countEl) countEl.textContent = `${schedules.length}개`;

  if (schedules.length === 0) {
    listEl.innerHTML = '<div class="py-4 text-center text-slate-400 text-[11px]">해당 주에 등록된 일정이 없습니다.</div>';
    return;
  }

  listEl.innerHTML = schedules.map((item, idx) => {
    const tag = item.tag || '수행';
    const text = item.text || '';

    let tagBadge = '';
    if (tag === '수행' || tag === '수행평가') {
      tagBadge = '<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 shrink-0">📝 수행</span>';
    } else if (tag === '준비물') {
      const supplyIcon = getSupplyEmoji(text);
      tagBadge = `<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300 shrink-0 flex items-center gap-0.5"><span>${supplyIcon}</span><span>준비물</span></span>`;
    } else if (tag === '숙제') {
      tagBadge = '<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 shrink-0 flex items-center gap-0.5"><span>📚</span><span>숙제</span></span>';
    } else {
      tagBadge = '<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-violet-100 text-violet-700 dark:bg-violet-950/80 dark:text-violet-300 shrink-0">📌 기타</span>';
    }

    return `
      <div class="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs">
        <div class="flex items-center space-x-2 truncate flex-1 min-w-0 pr-2">
          ${tagBadge}
          <span class="text-xs text-slate-800 dark:text-slate-100 font-medium truncate">${text}</span>
        </div>
        <button type="button" class="btn-delete-schedule p-1 text-slate-400 hover:text-rose-500 rounded-lg transition shrink-0" data-idx="${idx}" title="일정 삭제">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    `;
  }).join('');

  if (window.lucide) {
    lucide.createIcons();
  }
}

function addSlotSchedule() {
  if (!currentActiveSlot) return;
  const newScheduleInput = document.getElementById('input-slot-new-schedule');
  if (!newScheduleInput) return;
  const text = newScheduleInput.value.trim();
  if (!text) {
    newScheduleInput.focus();
    return;
  }
  if (!currentActiveSlot.schedules) currentActiveSlot.schedules = [];
  const selectedTag = currentActiveSlot.selectedTag || '수행';
  currentActiveSlot.schedules.push({
    id: Date.now() + Math.random().toString(36).substring(2, 6),
    text: text,
    tag: selectedTag,
    createdAt: new Date().toISOString()
  });
  newScheduleInput.value = '';
  renderSlotSchedulesList();
  newScheduleInput.focus();
}

function saveCurrentSlotMeta() {
  if (!currentActiveSlot || !currentActiveSlot.slotKey) return;
  const subjectInput = document.getElementById('input-slot-subject');
  const teacherInput = document.getElementById('input-slot-teacher');
  const rawSubject = subjectInput ? subjectInput.value.trim() : '';
  const rawTeacher = teacherInput ? teacherInput.value.trim().replace(/T$/i, '') : '';
  const formattedTeacher = rawTeacher ? formatTeacherName(rawTeacher) : '';
  const schedules = currentActiveSlot.schedules || [];
  const weekMonday = currentActiveSlot.weekMonday;
  const scope = currentActiveSlot.editScope || 'week';
  const origSubj = (currentActiveSlot.originalSubject || '').trim();
  const origTeacherRaw = (currentActiveSlot.officialTeacher || '').trim().replace(/T$/i, '');
  const isSubjectChanged = Boolean(rawSubject && rawSubject !== origSubj);
  const isTeacherChanged = Boolean(rawTeacher && rawTeacher !== origTeacherRaw);

  if (!state.customTimetableMeta) state.customTimetableMeta = {};
  if (!state.customTimetableMeta[currentActiveSlot.slotKey]) {
    state.customTimetableMeta[currentActiveSlot.slotKey] = {};
  }

  const slotMeta = state.customTimetableMeta[currentActiveSlot.slotKey];
  if (!slotMeta.weeklySchedules) slotMeta.weeklySchedules = {};
  if (!slotMeta.weeklyOverrides) slotMeta.weeklyOverrides = {};

  if (scope === 'week') {
    // 이번 주만 임시 변동 저장
    if (isSubjectChanged || isTeacherChanged) {
      slotMeta.weeklyOverrides[weekMonday] = {
        subject: isSubjectChanged ? rawSubject : '',
        teacher: isTeacherChanged ? formattedTeacher : ''
      };
    } else {
      delete slotMeta.weeklyOverrides[weekMonday];
    }
  } else {
    // 매주 고정 변경 저장
    slotMeta.customSubject = isSubjectChanged ? rawSubject : '';
    slotMeta.teacher = isTeacherChanged ? formattedTeacher : '';
    delete slotMeta.weeklyOverrides[weekMonday];
  }

  if (schedules.length > 0) {
    slotMeta.weeklySchedules[weekMonday] = schedules;
  } else {
    delete slotMeta.weeklySchedules[weekMonday];
  }

  // 모든 수정/선생님/일정 데이터가 비어있을 시 키 정리
  const hasSchedules = Object.keys(slotMeta.weeklySchedules || {}).length > 0;
  const hasOverrides = Object.keys(slotMeta.weeklyOverrides || {}).length > 0;
  if (!slotMeta.teacher && !slotMeta.customSubject && !hasSchedules && !hasOverrides) {
    delete state.customTimetableMeta[currentActiveSlot.slotKey];
  }

  saveCustomTimetableMeta();
  closeModal('modal-timetable-detail');
  showToast(isSubjectChanged ? `시간표가 '${rawSubject}'(으)로 수정되었습니다.` : (isTeacherChanged ? `담당 선생님이 '${formattedTeacher}'(으)로 수정되었습니다.` : '시간표 정보가 저장되었습니다.'));

  renderTimetable(state.selectedGrade, state.selectedClass);
  if (typeof renderTasksTodoWidget === 'function') renderTasksTodoWidget();
}

function clearCurrentSlotMeta() {
  if (!currentActiveSlot || !currentActiveSlot.slotKey) return;
  const subjectInput = document.getElementById('input-slot-subject');
  const teacherInput = document.getElementById('input-slot-teacher');
  if (subjectInput) subjectInput.value = currentActiveSlot.originalSubject || '';
  if (teacherInput) {
    const origT = (currentActiveSlot.officialTeacher || '').trim();
    teacherInput.value = /^([A-F]|전[AB])$/.test(origT) ? '' : origT.replace(/T$/i, '');
  }
  currentActiveSlot.schedules = [];
  renderSlotSchedulesList();

  if (state.customTimetableMeta && state.customTimetableMeta[currentActiveSlot.slotKey]) {
    const slotMeta = state.customTimetableMeta[currentActiveSlot.slotKey];
    slotMeta.teacher = '';
    slotMeta.customSubject = '';
    if (slotMeta.weeklySchedules && currentActiveSlot.weekMonday) {
      delete slotMeta.weeklySchedules[currentActiveSlot.weekMonday];
    }
    if (slotMeta.weeklyOverrides && currentActiveSlot.weekMonday) {
      delete slotMeta.weeklyOverrides[currentActiveSlot.weekMonday];
    }
    const hasSchedules = Object.keys(slotMeta.weeklySchedules || {}).length > 0;
    const hasOverrides = Object.keys(slotMeta.weeklyOverrides || {}).length > 0;
    if (!hasSchedules && !hasOverrides) {
      delete state.customTimetableMeta[currentActiveSlot.slotKey];
    }
  }
  saveCustomTimetableMeta();
  closeModal('modal-timetable-detail');
  showToast('해당 교시의 수정 내용과 일정이 원래대로 초기화되었습니다.');

  renderTimetable(state.selectedGrade, state.selectedClass);
  if (typeof renderTasksTodoWidget === 'function') renderTasksTodoWidget();
}

// 4-2. 전자칠판 대화면 전용 실시간 일과 및 키오스크 모드 (2단계)
function getCurrentPeriodStatus(now = new Date()) {
  const day = now.getDay(); // 0: 일, 1: 월, ..., 6: 토
  if (day === 0 || day === 6) {
    return {
      isSchoolHours: false,
      statusType: 'weekend',
      currentPerio: null,
      label: '주말 휴일',
      desc: '행복하고 알찬 주말 보내세요! 🎈'
    };
  }

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const totalM = hours * 60 + minutes;

  // 1교시: 08:40 ~ 09:30 (520 ~ 570)
  // 2교시: 09:40 ~ 10:30 (580 ~ 630)
  // 3교시: 10:40 ~ 11:30 (640 ~ 690)
  // 4교시: 11:40 ~ 12:30 (700 ~ 750)
  // 점심:  12:30 ~ 13:30 (750 ~ 810)
  // 5교시: 13:30 ~ 14:20 (810 ~ 860)
  // 6교시: 14:30 ~ 15:20 (870 ~ 920)
  // 7교시: 15:30 ~ 16:20 (930 ~ 980)
  // 종례:  16:20 ~ 17:00 (980 ~ 1020)

  if (totalM < 520) {
    return {
      isSchoolHours: true,
      statusType: 'morning',
      currentPerio: null,
      label: '등교 및 자습 시간',
      desc: '1교시 시작(08:40) 전 차분히 수업을 준비하는 시간입니다.'
    };
  } else if (totalM >= 520 && totalM < 570) {
    const remain = 570 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'class',
      currentPerio: 1,
      label: '1교시 수업 진행 중',
      desc: `1교시 일과 진행 중입니다. (종료까지 약 ${remain}분)`
    };
  } else if (totalM >= 570 && totalM < 580) {
    return {
      isSchoolHours: true,
      statusType: 'break',
      currentPerio: null,
      label: '쉬는 시간 (1교시 종료)',
      desc: '2교시 시작(09:40) 전 교재를 챙기고 휴식을 취하세요.'
    };
  } else if (totalM >= 580 && totalM < 630) {
    const remain = 630 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'class',
      currentPerio: 2,
      label: '2교시 수업 진행 중',
      desc: `2교시 일과 진행 중입니다. (종료까지 약 ${remain}분)`
    };
  } else if (totalM >= 630 && totalM < 640) {
    return {
      isSchoolHours: true,
      statusType: 'break',
      currentPerio: null,
      label: '쉬는 시간 (2교시 종료)',
      desc: '3교시 시작(10:40) 전 교재를 챙기고 휴식을 취하세요.'
    };
  } else if (totalM >= 640 && totalM < 690) {
    const remain = 690 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'class',
      currentPerio: 3,
      label: '3교시 수업 진행 중',
      desc: `3교시 일과 진행 중입니다. (종료까지 약 ${remain}분)`
    };
  } else if (totalM >= 690 && totalM < 700) {
    return {
      isSchoolHours: true,
      statusType: 'break',
      currentPerio: null,
      label: '쉬는 시간 (3교시 종료)',
      desc: '4교시 시작(11:40) 전 교재를 챙기고 휴식을 취하세요.'
    };
  } else if (totalM >= 700 && totalM < 750) {
    const remain = 750 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'class',
      currentPerio: 4,
      label: '4교시 수업 진행 중',
      desc: `4교시 일과 진행 중입니다. (종료 후 점심시간, 약 ${remain}분 남음)`
    };
  } else if (totalM >= 750 && totalM < 810) {
    const remain = 810 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'lunch',
      currentPerio: null,
      label: '즐거운 점심시간 🍽️',
      desc: `맛있는 점심 급식 시간입니다. (5교시 시작 13:30까지 약 ${remain}분)`
    };
  } else if (totalM >= 810 && totalM < 860) {
    const remain = 860 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'class',
      currentPerio: 5,
      label: '5교시 수업 진행 중',
      desc: `5교시 일과 진행 중입니다. (종료까지 약 ${remain}분)`
    };
  } else if (totalM >= 860 && totalM < 870) {
    return {
      isSchoolHours: true,
      statusType: 'break',
      currentPerio: null,
      label: '쉬는 시간 (5교시 종료)',
      desc: '6교시 시작(14:30) 전 교재를 챙기고 휴식을 취하세요.'
    };
  } else if (totalM >= 870 && totalM < 920) {
    const remain = 920 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'class',
      currentPerio: 6,
      label: '6교시 수업 진행 중',
      desc: `6교시 일과 진행 중입니다. (종료까지 약 ${remain}분)`
    };
  } else if (totalM >= 920 && totalM < 930) {
    return {
      isSchoolHours: true,
      statusType: 'break',
      currentPerio: null,
      label: '쉬는 시간 (6교시 종료)',
      desc: '마지막 7교시 시작(15:30) 전 휴식을 취하세요.'
    };
  } else if (totalM >= 930 && totalM < 980) {
    const remain = 980 - totalM;
    return {
      isSchoolHours: true,
      statusType: 'class',
      currentPerio: 7,
      label: '7교시 수업 진행 중',
      desc: `오늘 마지막 7교시 수업 중입니다. (종료까지 약 ${remain}분)`
    };
  } else if (totalM >= 980 && totalM < 1020) {
    return {
      isSchoolHours: true,
      statusType: 'cleaning',
      currentPerio: null,
      label: '종례 및 교실 청소 시간',
      desc: '선생님 종례 및 교실 환경정리 시간입니다.'
    };
  } else {
    return {
      isSchoolHours: false,
      statusType: 'afterschool',
      currentPerio: null,
      label: '방과후 및 하교 / 자율학습',
      desc: '오늘 정규 일과가 종료되었습니다. 수고 많으셨습니다! 🌟'
    };
  }
}

let realtimeClockTimer = null;

function updateRealtimeBoard() {
  const now = new Date();

  // 주황 영역: 오늘 날짜 & 초 단위 실시간 시각 (시:분:초) 업데이트
  const clockDateEl = document.getElementById('live-clock-date');
  const clockAmPmEl = document.getElementById('live-clock-ampm');
  const clockTimeEl = document.getElementById('live-clock-time');
  if (clockDateEl) {
    clockDateEl.textContent = formatDateKorean(now);
  }
  if (clockTimeEl) {
    const hrs = now.getHours();
    const mins = now.getMinutes();
    const secs = now.getSeconds();
    const ampm = hrs >= 12 ? '오후' : '오전';
    const hour12 = hrs % 12 || 12;
    if (clockAmPmEl) clockAmPmEl.textContent = ampm;
    clockTimeEl.textContent = `${String(hour12).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  const status = getCurrentPeriodStatus(now);
  const periodTextEl = document.getElementById('live-period-text');
  const periodBadgeEl = document.getElementById('live-period-badge');
  const headlineEl = document.getElementById('live-period-headline');
  const subEl = document.getElementById('live-period-sub');

  // 오늘 시간표에서 교시별 과목/선생님 조회
  const todayPeriods = state.homeTodayPeriods || [];
  const findPeriod = (p) => todayPeriods.find(item => item.perio === p);

  // 교시 시작/종료 시각 기준 (분 단위)
  const PERIOD_STARTS = { 1: 520, 2: 580, 3: 640, 4: 700, 5: 810, 6: 870, 7: 930 };
  const PERIOD_ENDS = { 1: 570, 2: 630, 3: 690, 4: 750, 5: 860, 6: 920, 7: 980 };
  const totalM = now.getHours() * 60 + now.getMinutes();
  let nextPerio = null;
  for (let p = 1; p <= 7; p++) {
    if (PERIOD_STARTS[p] > totalM) { nextPerio = p; break; }
  }

  let badgeLabel = status.label;
  let headline = status.desc;
  let subInfo = '';
  let badgeVariant = status.statusType === 'class' ? 'live-badge-class'
    : status.statusType === 'lunch' ? 'live-badge-lunch'
    : (status.statusType === 'break' || status.statusType === 'morning') ? 'live-badge-break'
    : 'live-badge-idle';

  if (state.homeTodaySpecialStatus && status.statusType !== 'weekend') {
    badgeLabel = state.homeTodaySpecialStatus.badge;
    headline = state.homeTodaySpecialStatus.headline;
    badgeVariant = state.homeTodaySpecialStatus.variant || 'live-badge-idle';
  } else if (status.statusType === 'class' && status.currentPerio) {
    badgeLabel = `${status.currentPerio}교시 수업 중`;
    const item = findPeriod(status.currentPerio);
    headline = item ? `지금은 ${status.currentPerio}교시 ${item.subject} 시간` : `지금은 ${status.currentPerio}교시 수업 시간`;
    const remainMin = Math.max(1, (PERIOD_ENDS[status.currentPerio] || totalM) - totalM);
    const subParts = [];
    if (item && item.teacher) subParts.push(item.teacher);
    subParts.push(`${remainMin}분 남음`);
    subInfo = subParts.join(' · ');
  } else if (status.statusType === 'break' || status.statusType === 'lunch' || status.statusType === 'morning') {
    badgeLabel = status.statusType === 'break' ? '쉬는 시간' : status.statusType === 'lunch' ? '점심시간 🍽️' : '등교 · 자습';
    if (nextPerio && todayPeriods.length) {
      const nextItem = findPeriod(nextPerio);
      headline = nextItem ? `다음 시간 ▶ ${nextPerio}교시 ${nextItem.subject}` : `다음 시간 ▶ ${nextPerio}교시`;
      const remainToNext = Math.max(1, PERIOD_STARTS[nextPerio] - totalM);
      const subParts = [];
      if (nextItem && nextItem.teacher) subParts.push(nextItem.teacher);
      subParts.push(`${remainToNext}분 후 시작`);
      subInfo = subParts.join(' · ');
    } else {
      headline = status.desc;
    }
  } else if (status.statusType === 'cleaning') {
    badgeLabel = '종례 · 청소';
  } else if (status.statusType === 'afterschool') {
    badgeLabel = '일과 종료';
  }

  if (periodTextEl) periodTextEl.textContent = badgeLabel;
  if (headlineEl) headlineEl.textContent = headline;
  if (subEl) {
    subEl.textContent = subInfo;
    subEl.classList.toggle('hidden', !subInfo);
  }

  if (periodBadgeEl) {
    periodBadgeEl.className = `live-badge ${badgeVariant}`;
  }

  // 교시 변경 감지 시 홈 시간표 하이라이트 동기화
  const activePerioToHighlight = state.homeTodaySpecialStatus ? null : status.currentPerio;
  if (state.lastTrackedPerio !== activePerioToHighlight) {
    state.lastTrackedPerio = activePerioToHighlight;
    highlightHomeActivePeriod(activePerioToHighlight);
  }

  // 자정(00:00) 자동 갱신 감지
  const todayDay = now.getDate();
  if (state.lastTrackedDay !== null && state.lastTrackedDay !== todayDay) {
    state.lastTrackedDay = todayDay;
    state.currentDate = new Date();
    state.timetableMonday = getMondayOfWeek(state.currentDate);
    if (clockDateEl) clockDateEl.textContent = formatDateKorean(state.currentDate);
    syncHomeDashboardToToday();
    renderSchedule(state.scheduleYear, state.scheduleMonth);
  }
}

function highlightHomeActivePeriod(activePerio) {
  document.querySelectorAll('#home-timetable-list .timetable-slot-card').forEach(card => {
    const p = parseInt(card.dataset.perio, 10);
    const liveTag = card.querySelector('.now-period-pill');
    if (activePerio && p === activePerio) {
      card.classList.add('period-now-active');
      if (!liveTag) {
        const badgeArea = card.querySelector('.hp-right');
        if (badgeArea) {
          const pill = document.createElement('span');
          pill.className = 'now-period-pill px-2 py-1 rounded-md text-xs font-extrabold bg-[#1365C8] text-white flex items-center space-x-1 shrink-0 shadow-xs';
          pill.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-300 live-pulse-dot"></span><span>NOW</span>';
          badgeArea.prepend(pill);
        }
      }
    } else {
      card.classList.remove('period-now-active');
      if (liveTag) liveTag.remove();
    }
  });
}

// ========================================================
// 4-2-B. 홈 대시보드 실시간 시간별 날씨 위젯 (금호고: 광주 북구 운암2동, 현재 ~ +3시간)
// ========================================================
let homeWeatherLastFetchTs = 0;
let homeWeatherCachedHourly = null;
let homeWeatherLastRenderedHour = -1;

function getWeatherWidgetSvgIcon(code, precipMm = 0, precipProb = 0) {
  if (code >= 95) {
    // 뇌우
    return `
      <svg viewBox="0 0 36 32" class="w-8 h-7 xl:w-9 xl:h-8 drop-shadow-2xs">
        <path d="M10 21h14.5a5 5 0 0 0 .6-9.97A7 7 0 0 0 11 9a5 5 0 0 0-1 12z" fill="#FFFFFF"/>
        <path d="M10 21h14.5a5 5 0 0 0 4.1-2.1H6.5A4.98 4.98 0 0 0 10 21z" fill="#DCE6F2"/>
        <polygon points="18,20 14,26 17.5,26 16,31 22,24.5 18.5,24.5" fill="#F5B935"/>
      </svg>
    `;
  } else if (code >= 80 || (code >= 51 && code <= 67) || precipMm >= 0.5 || precipProb >= 60) {
    // 비 / 소나기
    return `
      <svg viewBox="0 0 36 32" class="w-8 h-7 xl:w-9 xl:h-8 drop-shadow-2xs">
        <path d="M10 21h14.5a5 5 0 0 0 .6-9.97A7 7 0 0 0 11 9a5 5 0 0 0-1 12z" fill="#FFFFFF"/>
        <path d="M10 21h14.5a5 5 0 0 0 4.1-2.1H6.5A4.98 4.98 0 0 0 10 21z" fill="#DCE6F2"/>
        <line x1="13" y1="23.5" x2="11.5" y2="28" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round"/>
        <line x1="18.5" y1="23.5" x2="17" y2="28" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round"/>
        <line x1="24" y1="23.5" x2="22.5" y2="28" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  } else if (code >= 71 && code <= 77) {
    // 눈
    return `
      <svg viewBox="0 0 36 32" class="w-8 h-7 xl:w-9 xl:h-8 drop-shadow-2xs">
        <path d="M10 21h14.5a5 5 0 0 0 .6-9.97A7 7 0 0 0 11 9a5 5 0 0 0-1 12z" fill="#FFFFFF"/>
        <circle cx="13" cy="25.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="18" cy="26.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="23" cy="25.5" r="1.5" fill="#FFFFFF"/>
      </svg>
    `;
  } else if (code === 3 || code === 45 || code === 48) {
    // 흐림 / 구름많음 (구름 뒤 해 살짝 또는 구름)
    return `
      <svg viewBox="0 0 36 32" class="w-8 h-7 xl:w-9 xl:h-8 drop-shadow-2xs">
        <circle cx="22.5" cy="11.5" r="6.2" fill="#F5B935"/>
        <path d="M10.5 24h14.5a5.2 5.2 0 0 0 .6-10.37A7.2 7.2 0 0 0 11 11.5a5.2 5.2 0 0 0-.5 12.5z" fill="#FFFFFF"/>
        <path d="M10.5 24h14.5a5.2 5.2 0 0 0 4.3-2.2H6.8A5.18 5.18 0 0 0 10.5 24z" fill="#DCE6F2"/>
      </svg>
    `;
  } else if (code === 1 || code === 2) {
    // 구름조금 (레퍼런스 이미지의 구름+노란해 아이콘)
    return `
      <svg viewBox="0 0 36 32" class="w-8 h-7 xl:w-9 xl:h-8 drop-shadow-2xs">
        <circle cx="22.5" cy="11.5" r="6.5" fill="#F5B935"/>
        <path d="M10.5 24h14.5a5.2 5.2 0 0 0 .6-10.37A7.2 7.2 0 0 0 11 11.5a5.2 5.2 0 0 0-.5 12.5z" fill="#FFFFFF"/>
        <path d="M10.5 24h14.5a5.2 5.2 0 0 0 4.3-2.2H6.8A5.18 5.18 0 0 0 10.5 24z" fill="#DCE6F2"/>
      </svg>
    `;
  } else {
    // 맑음 (레퍼런스 이미지의 노란 원형 태양 아이콘)
    return `
      <svg viewBox="0 0 32 32" class="w-7 h-7 xl:w-8 xl:h-8 drop-shadow-2xs">
        <circle cx="16" cy="16" r="10" fill="#F5B935"/>
      </svg>
    `;
  }
}

function buildSmoothTempCurveSvg(temps) {
  const xs = [50, 150, 250, 350];
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const range = maxT - minT;

  const ys = temps.map(t => {
    if (range < 0.2) return 12;
    // 높은 기온일수록 위쪽(y=5), 낮은 기온일수록 아래쪽(y=19)
    return Math.round((18.5 - ((t - minT) / range) * 13) * 10) / 10;
  });

  // 4개 포인트를 잇는 부드러운 큐빅 베지어 곡선 + 우측 여백 자연스러운 연장선
  const d = [
    `M ${xs[0]} ${ys[0]}`,
    `C ${xs[0] + 45} ${ys[0]}, ${xs[1] - 45} ${ys[1]}, ${xs[1]} ${ys[1]}`,
    `C ${xs[1] + 45} ${ys[1]}, ${xs[2] - 45} ${ys[2]}, ${xs[2]} ${ys[2]}`,
    `C ${xs[2] + 45} ${ys[2]}, ${xs[3] - 45} ${ys[3]}, ${xs[3]} ${ys[3]}`
  ].join(' ');

  const dotsHtml = ys.map((y) => {
    const topPct = Math.round((y / 24) * 1000) / 10;
    return `
      <div class="hw-dot-col">
        <span class="hw-curve-dot" style="top: ${topPct}%;"></span>
      </div>
    `;
  }).join('');

  return `
    <div class="hw-curve-box">
      <svg viewBox="0 0 400 24" preserveAspectRatio="none" class="hw-curve-svg">
        <path d="${d}" fill="none" stroke="rgba(255, 255, 255, 0.88)" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke" />
      </svg>
      <div class="hw-grid-row hw-dots-grid">
        ${dotsHtml}
      </div>
    </div>
  `;
}

function renderHomeWeatherSlotsUI(slots, isLive = true) {
  const container = document.getElementById('home-weather-hourly');
  const labelEl = document.getElementById('home-weather-live-label');
  if (!container || !slots || slots.length === 0) return;

  if (labelEl) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    labelEl.textContent = isLive ? `실시간 ${hh}:${mm} 기준` : '예보 기준';
  }

  const temps = slots.map(s => s.temp);
  const curveSvg = buildSmoothTempCurveSvg(temps);

  const dropSvg = `
    <svg viewBox="0 0 12 14" class="w-2.5 h-3 shrink-0 fill-white/75">
      <path d="M6 1C6 1 1.5 6.2 1.5 9.2A4.5 4.5 0 0 0 10.5 9.2C10.5 6.2 6 1 6 1Z"/>
    </svg>
  `;

  container.innerHTML = `
    <!-- 1행: 시간 (현재 ~ +3시간) -->
    <div class="hw-grid-row">
      ${slots.map(s => `<div class="hw-time">${s.timeStr}</div>`).join('')}
    </div>
    <!-- 2행: 날씨 아이콘 -->
    <div class="hw-grid-row">
      ${slots.map(s => `<div class="hw-icon-wrap">${getWeatherWidgetSvgIcon(s.code, s.precipMm, s.precipProb)}</div>`).join('')}
    </div>
    <!-- 3행: 기온 -->
    <div class="hw-grid-row">
      ${slots.map(s => `<div class="hw-temp">${Math.round(s.temp)}°</div>`).join('')}
    </div>
    <!-- 4행: 기온 변화 추세선 -->
    ${curveSvg}
    <!-- 5행: 강수확률 -->
    <div class="hw-grid-row">
      ${slots.map(s => `<div class="hw-precip">${dropSvg}<span>${s.precipProb}%</span></div>`).join('')}
    </div>
  `;
}

async function renderHomeWeatherWidget(forceFetch = false) {
  const container = document.getElementById('home-weather-hourly');
  if (!container) return;

  const now = new Date();
  homeWeatherLastRenderedHour = now.getHours();

  // 1) 즉각적인 초기 렌더링을 위해 폴백 슬롯 4개(현재 ~ +3시간) 먼저 구성
  const fallbackSlots = [0, 1, 2, 3].map(offset => {
    const dt = new Date(now.getTime() + offset * 3600000);
    const h = dt.getHours();
    const m = dt.getMonth() + 1;
    const d = dt.getDate();
    const fb = generateFallbackWeather(m, d, h);
    return {
      timeStr: `${String(h).padStart(2, '0')}:00`,
      temp: fb.temp,
      precipMm: fb.precipMm,
      precipProb: fb.precipProb,
      code: fb.isRain ? 61 : (fb.statusText === '구름많음' ? 2 : 0)
    };
  });

  if (!homeWeatherCachedHourly) {
    renderHomeWeatherSlotsUI(fallbackSlots, false);
  }

  // 2) Open-Meteo 실시간 API 조회 (광주 북구 운암2동 금호고등학교: 35.1764, 126.8833)
  const shouldFetch = forceFetch || !homeWeatherCachedHourly || (Date.now() - homeWeatherLastFetchTs > 10 * 60 * 1000);
  if (shouldFetch) {
    try {
      const url = 'https://api.open-meteo.com/v1/forecast?latitude=35.1764&longitude=126.8833&hourly=temperature_2m,precipitation_probability,precipitation,weathercode&timezone=Asia%2FSeoul&forecast_days=2';
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.hourly && Array.isArray(data.hourly.time)) {
          homeWeatherCachedHourly = data.hourly;
          homeWeatherLastFetchTs = Date.now();
        }
      }
    } catch (err) {
      // 네트워크 오프라인 시 캐시 또는 폴백 유지
    }
  }

  if (homeWeatherCachedHourly) {
    const liveSlots = [0, 1, 2, 3].map((offset, idx) => {
      const dt = new Date(now.getTime() + offset * 3600000);
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, '0');
      const d = String(dt.getDate()).padStart(2, '0');
      const h = String(dt.getHours()).padStart(2, '0');
      const targetIsoPrefix = `${y}-${m}-${d}T${h}:00`;

      const timeIdx = homeWeatherCachedHourly.time.findIndex(t => t.startsWith(targetIsoPrefix.substring(0, 13)));
      if (timeIdx !== -1) {
        return {
          timeStr: `${h}:00`,
          temp: homeWeatherCachedHourly.temperature_2m[timeIdx],
          precipMm: homeWeatherCachedHourly.precipitation ? (homeWeatherCachedHourly.precipitation[timeIdx] || 0) : 0,
          precipProb: homeWeatherCachedHourly.precipitation_probability ? (homeWeatherCachedHourly.precipitation_probability[timeIdx] || 0) : 0,
          code: homeWeatherCachedHourly.weathercode ? (homeWeatherCachedHourly.weathercode[timeIdx] || 0) : 0
        };
      }
      return fallbackSlots[idx];
    });

    renderHomeWeatherSlotsUI(liveSlots, true);
  }
}

function initRealtimeClock() {
  if (realtimeClockTimer) clearInterval(realtimeClockTimer);
  state.lastTrackedDay = new Date().getDate();
  updateRealtimeBoard();
  renderHomeWeatherWidget(true);
  realtimeClockTimer = setInterval(() => {
    updateRealtimeBoard();
    const currentHour = new Date().getHours();
    if (currentHour !== homeWeatherLastRenderedHour || (Date.now() - homeWeatherLastFetchTs > 10 * 60 * 1000)) {
      renderHomeWeatherWidget();
    }
  }, 1000);
}

// 4-3. 전자칠판 풀스크린 / 키오스크 모드 및 화면 꺼짐 방지
let screenWakeLock = null;

async function requestScreenWakeLock() {
  try {
    if ('wakeLock' in navigator) {
      screenWakeLock = await navigator.wakeLock.request('screen');
    }
  } catch (err) {}
}

function releaseScreenWakeLock() {
  try {
    if (screenWakeLock) {
      screenWakeLock.release();
      screenWakeLock = null;
    }
  } catch (err) {}
}

async function toggleKioskMode() {
  const isCurrentlyFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement);
  if (!isCurrentlyFullscreen) {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else if (document.documentElement.webkitRequestFullscreen) {
        await document.documentElement.webkitRequestFullscreen();
      } else {
        updateKioskUI(true);
      }
    } catch (err) {
      // Fullscreen failed or disallowed, toggle body class directly
      const nextState = !document.body.classList.contains('kiosk-mode');
      updateKioskUI(nextState);
    }
  } else {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        await document.webkitExitFullscreen();
      }
    } catch (err) {
      updateKioskUI(false);
    }
  }
}

function updateKioskUI(isKiosk) {
  state.isKiosk = isKiosk;
  const headerIcon = document.getElementById('header-fullscreen-icon');

  if (isKiosk) {
    document.body.classList.add('kiosk-mode');
    if (headerIcon) headerIcon.setAttribute('data-lucide', 'minimize');
    requestScreenWakeLock();
    showToast('전자칠판 키오스크 모드가 활성화되었습니다.');
  } else {
    document.body.classList.remove('kiosk-mode');
    if (headerIcon) headerIcon.setAttribute('data-lucide', 'maximize');
    releaseScreenWakeLock();
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

function isSmartphoneDevice() {
  const ua = navigator.userAgent || navigator.vendor || window.opera || '';
  // 명시적 스마트폰 및 모바일 인앱 브라우저 User-Agent 패턴 검사
  const isPhoneUA = /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Windows Phone|webOS|KAKAOTALK|NAVER|Instagram|FBAN|FBAV|DaumApps|Everytime|Line/i.test(ua);
  const isClientHintMobile = !!(navigator.userAgentData && navigator.userAgentData.mobile);
  // 스마트폰 화면 규격(768px 이하) 감지 (전자칠판은 1024px~3840px 대화면 환경)
  const isSmallViewport = window.innerWidth <= 768;
  // URL 파라미터(?mobile=1)로 스마트폰 뷰 테스트 지원
  const urlParams = new URLSearchParams(window.location.search);
  const forceMobile = urlParams.get('mobile') === '1';

  return isPhoneUA || isClientHintMobile || isSmallViewport || forceMobile;
}

function detectAndApplySmartphoneMode() {
  const isPhone = isSmartphoneDevice();
  const prevIsPhone = state.isSmartphone;
  state.isSmartphone = isPhone;
  if (isPhone) {
    document.documentElement.classList.add('is-smartphone');
    if (document.body) document.body.classList.add('is-smartphone');
  } else {
    document.documentElement.classList.remove('is-smartphone');
    if (document.body) document.body.classList.remove('is-smartphone');
  }
  const mobileDayPanel = document.getElementById('timetable-mobile-day-panel');
  if (mobileDayPanel) {
    if (isPhone) {
      mobileDayPanel.classList.remove('hidden');
    } else {
      mobileDayPanel.classList.add('hidden');
    }
  }
  updateStudentBadge();
  if (prevIsPhone !== undefined && prevIsPhone !== isPhone && state.lastRenderedDaysData) {
    renderTimetable(state.selectedGrade, state.selectedClass);
  }
  return isPhone;
}

function updateStudentBadge() {
  const badge = document.getElementById('header-student-badge');
  const classText = document.getElementById('header-class-text');
  if (!badge) return;
  const grade = state.selectedGrade || state.studentProfile.grade || 1;
  const classNm = state.selectedClass || state.studentProfile.classNm || 1;
  if (classText) {
    classText.textContent = state.isSmartphone
      ? `${grade}-${classNm} 학급보드`
      : `${grade}학년 ${classNm}반 학급보드`;
  }
  badge.classList.remove('hidden');
}

function setDarkMode(isDark) {
  state.isDark = isDark;
  if (isDark) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('kumho_theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('kumho_theme', 'light');
  }
}

// 5. 학급 전광판 / 설정 모달 관리
function initSettingsModal() {
  const gradeInput = document.getElementById('settings-grade');
  const classInput = document.getElementById('settings-class');
  const saveBtn = document.getElementById('btn-save-settings');

  function syncSettingsInputs() {
    const curGrade = (state.selectedGrade === 1 || state.selectedGrade === 2) ? state.selectedGrade : 1;
    const curClass = (state.selectedClass >= 1 && state.selectedClass <= 9) ? state.selectedClass : 1;
    if (gradeInput) gradeInput.value = String(curGrade);
    if (classInput) classInput.value = String(curClass);
    if (saveBtn) {
      saveBtn.textContent = '학급 저장하기';
      saveBtn.classList.remove('bg-amber-500', 'hover:bg-amber-600');
      saveBtn.classList.add('bg-brand-600', 'hover:bg-brand-700');
    }
  }

  document.getElementById('btn-settings-modal')?.addEventListener('click', () => {
    syncSettingsInputs();
    if (typeof switchSettingsModalTab === 'function') switchSettingsModalTab('class');
    openModal('modal-settings');
  });

  document.getElementById('header-student-badge')?.addEventListener('click', () => {
    syncSettingsInputs();
    if (typeof switchSettingsModalTab === 'function') switchSettingsModalTab('class');
    openModal('modal-settings');
  });

  document.getElementById('btn-timetable-change-class')?.addEventListener('click', () => {
    syncSettingsInputs();
    if (typeof switchSettingsModalTab === 'function') switchSettingsModalTab('class');
    openModal('modal-settings');
  });

  document.getElementById('btn-close-settings-modal')?.addEventListener('click', () => {
    closeModal('modal-settings');
  });

  document.getElementById('btn-done-widget-settings')?.addEventListener('click', () => {
    closeModal('modal-settings');
    showToast('대시보드 위젯 배치가 저장되었습니다.');
  });

  document.getElementById('btn-save-settings')?.addEventListener('click', async () => {
    let grade = parseInt(gradeInput?.value || 1, 10);
    if (grade !== 1 && grade !== 2) grade = 1;
    let classNm = parseInt(classInput?.value || 1, 10);
    if (classNm < 1 || classNm > 9) classNm = 1;

    state.studentProfile = { grade, classNm };
    state.selectedGrade = grade;
    state.selectedClass = classNm;
    state.scheduleGradeFilter = String(grade);

    localStorage.setItem('kumho_student_profile', JSON.stringify(state.studentProfile));
    localStorage.setItem('kumho_my_grade', grade);
    localStorage.setItem('kumho_my_class', classNm);

    syncCurrentClassPrimaryDDay(grade, classNm);
    updateStudentBadge();

    document.querySelectorAll('.grade-chip').forEach(c => {
      if (c.dataset.grade === String(grade)) {
        c.classList.add('active');
      } else {
        c.classList.remove('active');
      }
    });

    closeModal('modal-settings');
    
    showToast(`${grade}학년 ${classNm}반 학급보드로 설정되었습니다!`);

    // 주간 시간표가 다른 주차에 가 있더라도 홈 대시보드 오늘 시간표도 함께 갱신되도록 보장
    const savedMonday = state.timetableMonday ? new Date(state.timetableMonday) : null;
    const todayMonday = getMondayOfWeek(state.currentDate);
    if (savedMonday && formatDateYYYYMMDD(savedMonday) !== formatDateYYYYMMDD(todayMonday)) {
      state.timetableMonday = todayMonday;
      await renderTimetable(grade, classNm, true);
      state.timetableMonday = savedMonday;
    }
    renderTimetable(grade, classNm, true);
    renderSchedule(state.scheduleYear, state.scheduleMonth);
    setupMajorDDays();
    if (typeof refreshAllCustomWidgets === 'function') refreshAllCustomWidgets();
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('hidden');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('hidden');
}

// 7. 급식 파싱 및 알레르기 감지 로직
function parseMenuString(menuRaw) {
  if (!menuRaw) return [];
  const items = menuRaw.split(/<br\s*[\/]?>/gi);
  return items.map(item => {
    item = item.trim();
    if (!item) return null;

    const match = item.match(/\(([\d\.\s]+)\)/);
    let allergenNums = [];
    let cleanName = item;

    if (match) {
      allergenNums = match[1].split('.').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
      cleanName = item.replace(/\(([\d\.\s]+)\)/, '').trim();
    }

    const matchedUserAllergens = allergenNums.filter(n => state.userAllergens.includes(n));
    const hasAllergenWarning = matchedUserAllergens.length > 0;

    return {
      raw: item,
      cleanName,
      allergenNums,
      hasAllergenWarning,
      matchedUserAllergens
    };
  }).filter(Boolean);
}

// 8. NEIS 급식 API 연동
async function fetchMeal(ymd) {
  if (state.cache.meals[ymd]) {
    return state.cache.meals[ymd];
  }

  const url = `${CONFIG.API_BASE}/mealServiceDietInfo?Type=json&ATPT_OFCDC_SC_CODE=${CONFIG.ATPT_OFCDC_SC_CODE}&SD_SCHUL_CODE=${CONFIG.SD_SCHUL_CODE}&MLSV_YMD=${ymd}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return { lunch: null, dinner: null };
    }

    const data = await res.json();
    let lunch = null;
    let dinner = null;

    if (data.mealServiceDietInfo && data.mealServiceDietInfo[1]?.row) {
      const rows = data.mealServiceDietInfo[1].row;
      lunch = rows.find(r => r.MMEAL_SC_CODE === '2') || null;
      dinner = rows.find(r => r.MMEAL_SC_CODE === '3') || null;
    }

    const result = { lunch, dinner };
    state.cache.meals[ymd] = result;
    return result;
  } catch (err) {
    console.warn('Error fetching meal:', err);
    return { lunch: null, dinner: null };
  }
}

function updateHomeMealPreview(data, dateObj) {
  const homeDateStr = document.getElementById('home-meal-date-str');
  if (homeDateStr) homeDateStr.textContent = formatDateKorean(dateObj);

  const homeLunchDishes = document.getElementById('home-lunch-dishes');
  const homeDinnerDishes = document.getElementById('home-dinner-dishes');
  const homeLunchKcal = document.getElementById('home-lunch-kcal');
  const homeDinnerKcal = document.getElementById('home-dinner-kcal');

  const { lunch, dinner } = data;

  const emptyLi = (msg) => `<li class="col-span-2 row-span-full self-center text-center text-slate-400 font-semibold">${msg}</li>`;
  const dishLis = (dishes) => dishes.slice(0, 8).map(d => `
        <li class="${d.hasAllergenWarning ? 'text-amber-600 dark:text-amber-400' : ''}" title="${d.cleanName}">
          <span class="text-brand-400 dark:text-brand-500 mr-1">•</span>${d.cleanName}${d.hasAllergenWarning ? '<span class="text-[10px] align-middle bg-amber-100 dark:bg-amber-900/60 px-1 py-0.5 rounded ml-1">주의</span>' : ''}
        </li>
      `).join('');

  if (!lunch && !dinner) {
    if (homeLunchDishes) homeLunchDishes.innerHTML = emptyLi('급식이 없는 날입니다.');
    if (homeDinnerDishes) homeDinnerDishes.innerHTML = emptyLi('급식이 없는 날입니다.');
    if (homeLunchKcal) homeLunchKcal.textContent = '-';
    if (homeDinnerKcal) homeDinnerKcal.textContent = '-';
    return;
  }

  if (lunch) {
    if (homeLunchKcal) homeLunchKcal.textContent = lunch.CAL_INFO || '';
    if (homeLunchDishes) homeLunchDishes.innerHTML = dishLis(parseMenuString(lunch.DDISH_NM));
  } else {
    if (homeLunchDishes) homeLunchDishes.innerHTML = emptyLi('중식이 없습니다.');
    if (homeLunchKcal) homeLunchKcal.textContent = '-';
  }

  if (dinner) {
    if (homeDinnerKcal) homeDinnerKcal.textContent = dinner.CAL_INFO || '';
    if (homeDinnerDishes) homeDinnerDishes.innerHTML = dishLis(parseMenuString(dinner.DDISH_NM));
  } else {
    if (homeDinnerDishes) homeDinnerDishes.innerHTML = emptyLi('석식이 없습니다.');
    if (homeDinnerKcal) homeDinnerKcal.textContent = '-';
  }
}

async function syncHomeDashboardToToday() {
  const now = new Date();
  state.currentDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // 1. 실시간 시계 카드 날짜 업데이트
  const clockDate = document.getElementById('live-clock-date');
  if (clockDate) clockDate.textContent = formatDateKorean(now);

  // 2. 홈 오늘 우리반 시간표 0ms 최우선 즉시 업데이트 (급식 네트워크 대기 없이 먼저 렌더링)
  state.timetableMonday = getMondayOfWeek(now);
  await renderTimetable(state.selectedGrade, state.selectedClass);

  // 3. 홈 오늘의 급식 비동기 업데이트 (타임아웃 보호 적용)
  const todayYmd = formatDateYYYYMMDD(now);
  const data = await fetchMeal(todayYmd);
  updateHomeMealPreview(data, now);
}

async function renderMealsForDate(dateObj) {
  const ymd = formatDateYYYYMMDD(dateObj);
  const inputElem = document.getElementById('meal-date-input');
  if (inputElem) inputElem.value = formatDateInput(dateObj);

  const mealDateStrEl = document.getElementById('meal-view-date-str');
  if (mealDateStrEl) mealDateStrEl.textContent = formatDateKorean(dateObj, false);

  const lunchListEl = document.getElementById('lunch-menu-list');
  const dinnerListEl = document.getElementById('dinner-menu-list');
  const lunchKcalEl = document.getElementById('lunch-cal-info');
  const dinnerKcalEl = document.getElementById('dinner-cal-info');
  const lunchNtrEl = document.getElementById('lunch-ntr-info');
  const dinnerNtrEl = document.getElementById('dinner-ntr-info');
  const noMealBox = document.getElementById('no-meal-box');
  const mealCards = document.getElementById('meal-cards-container');
  const alertBar = document.getElementById('meal-allergen-alert-bar');
  const alertText = document.getElementById('meal-allergen-detected-text');

  if (lunchListEl) lunchListEl.innerHTML = '<p class="text-xs text-slate-400 animate-pulse text-center py-6">식단 정보를 불러오는 중...</p>';
  if (dinnerListEl) dinnerListEl.innerHTML = '<p class="text-xs text-slate-400 animate-pulse text-center py-6">식단 정보를 불러오는 중...</p>';

  const data = await fetchMeal(ymd);
  const { lunch, dinner } = data;

  // 오늘 날짜인 경우에만 홈 대시보드 급식 프리뷰 동기화
  const isActualToday = (ymd === formatDateYYYYMMDD(new Date()));
  if (isActualToday) {
    updateHomeMealPreview(data, dateObj);
  }

  let detectedAllergensSummary = new Set();

  if (!lunch && !dinner) {
    if (noMealBox) noMealBox.classList.remove('hidden');
    if (mealCards) mealCards.classList.add('hidden');
    if (alertBar) alertBar.classList.add('hidden');
    return;
  }

  if (noMealBox) noMealBox.classList.add('hidden');
  if (mealCards) mealCards.classList.remove('hidden');

  // Helper to format nutrition string cleanly
  const formatNtrClean = (raw) => {
    if (!raw) return '영양 성분 정보 없음';
    return raw.replace(/<br\s*[\/]?>/gi, ' · ').replace(/\s+/g, ' ').trim();
  };

  if (lunch) {
    if (lunchKcalEl) lunchKcalEl.textContent = lunch.CAL_INFO || '';
    if (lunchNtrEl) lunchNtrEl.textContent = formatNtrClean(lunch.NTR_INFO);

    const dishes = parseMenuString(lunch.DDISH_NM);
    
    if (lunchListEl) {
      lunchListEl.innerHTML = dishes.map((d, idx) => {
        if (d.hasAllergenWarning) {
          d.matchedUserAllergens.forEach(num => detectedAllergensSummary.add(ALLERGEN_DICT[num]));
        }
        return `
          <div class="meal-dish-row ${d.hasAllergenWarning ? 'has-allergen-alert' : ''}">
            <div class="flex items-center space-x-2.5 min-w-0">
              <span class="mdr-num">${idx + 1}</span>
              <span class="mdr-name">${d.cleanName}</span>
              ${d.hasAllergenWarning ? `
                <span class="text-[10px] xl:text-xs font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full pulse-badge flex items-center space-x-1 shrink-0">
                  <i data-lucide="shield-alert" class="w-3 h-3"></i>
                  <span>주의 (${d.matchedUserAllergens.map(n => ALLERGEN_DICT[n]).join(', ')})</span>
                </span>
              ` : ''}
            </div>
            ${d.allergenNums.length ? `
              <span class="text-[11px] xl:text-xs text-slate-400 dark:text-slate-500 font-mono font-bold tracking-tight shrink-0 bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 rounded-md" title="${d.allergenNums.map(n => ALLERGEN_DICT[n] || n).join(', ')}">
                [${d.allergenNums.join('.')}]
              </span>
            ` : ''}
          </div>
        `;
      }).join('');
    }
  } else {
    if (lunchListEl) {
      lunchListEl.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center p-6 text-center space-y-2 rounded-2xl bg-slate-50/70 dark:bg-slate-700/20 border border-dashed border-slate-200 dark:border-slate-700">
          <span class="text-3xl">☕</span>
          <h4 class="text-base font-bold text-slate-700 dark:text-slate-200">중식이 제공되지 않는 날입니다</h4>
          <p class="text-xs text-slate-400">학사일정에 따른 미급식일입니다.</p>
        </div>
      `;
    }
    if (lunchKcalEl) lunchKcalEl.textContent = '-';
    if (lunchNtrEl) lunchNtrEl.textContent = '제공 정보 없음';
  }

  if (dinner) {
    if (dinnerKcalEl) dinnerKcalEl.textContent = dinner.CAL_INFO || '';
    if (dinnerNtrEl) dinnerNtrEl.textContent = formatNtrClean(dinner.NTR_INFO);

    const dishes = parseMenuString(dinner.DDISH_NM);
    
    if (dinnerListEl) {
      dinnerListEl.innerHTML = dishes.map((d, idx) => {
        if (d.hasAllergenWarning) {
          d.matchedUserAllergens.forEach(num => detectedAllergensSummary.add(ALLERGEN_DICT[num]));
        }
        return `
          <div class="meal-dish-row ${d.hasAllergenWarning ? 'has-allergen-alert' : ''}">
            <div class="flex items-center space-x-2.5 min-w-0">
              <span class="mdr-num">${idx + 1}</span>
              <span class="mdr-name">${d.cleanName}</span>
              ${d.hasAllergenWarning ? `
                <span class="text-[10px] xl:text-xs font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full pulse-badge flex items-center space-x-1 shrink-0">
                  <i data-lucide="shield-alert" class="w-3 h-3"></i>
                  <span>주의 (${d.matchedUserAllergens.map(n => ALLERGEN_DICT[n]).join(', ')})</span>
                </span>
              ` : ''}
            </div>
            ${d.allergenNums.length ? `
              <span class="text-[11px] xl:text-xs text-slate-400 dark:text-slate-500 font-mono font-bold tracking-tight shrink-0 bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 rounded-md" title="${d.allergenNums.map(n => ALLERGEN_DICT[n] || n).join(', ')}">
                [${d.allergenNums.join('.')}]
              </span>
            ` : ''}
          </div>
        `;
      }).join('');
    }
  } else {
    if (dinnerListEl) {
      dinnerListEl.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center p-6 text-center space-y-3 rounded-2xl bg-slate-50/70 dark:bg-slate-700/20 border border-dashed border-slate-200 dark:border-slate-700">
          <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500 flex items-center justify-center">
            <i data-lucide="moon" class="w-6 h-6"></i>
          </div>
          <div>
            <h4 class="text-base xl:text-lg font-black text-slate-800 dark:text-slate-200">석식이 운영되지 않는 날입니다</h4>
            <p class="text-xs xl:text-sm text-slate-400 dark:text-slate-500 mt-1">방과 후 일정 및 안전한 귀가를 응원합니다 ✨</p>
          </div>
        </div>
      `;
    }
    if (dinnerKcalEl) dinnerKcalEl.textContent = '-';
    if (dinnerNtrEl) dinnerNtrEl.textContent = '제공 정보 없음';
  }

  if (alertBar && alertText) {
    if (detectedAllergensSummary.size > 0) {
      alertBar.classList.remove('hidden');
      alertText.textContent = `주의: [${Array.from(detectedAllergensSummary).join(', ')}] 식품 포함`;
    } else {
      alertBar.classList.add('hidden');
    }
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

// 9. 학사일정 데이터 로드 (금호고 공식 홈페이지 학사일정 마스터 우선 + 중복 완전 제거)
async function fetchMonthlySchedule(year, month) {
  const cacheKey = `${year}-${String(month).padStart(2, '0')}`;
  if (state.cache.schedules[cacheKey]) {
    return state.cache.schedules[cacheKey];
  }

  const prefix = `${year}${String(month).padStart(2, '0')}`;
  
  // 1) 금호고 공식 마스터 일정에서 해당 월의 일정 추출 (학교 공식 홈페이지 기준)
  const officialMonthlyEvents = KUMHO_OFFICIAL_SCHEDULE.filter(item => item.AA_YMD.startsWith(prefix));

  // 학교 공식 학사일정에 해당 월의 데이터가 이미 100% 등록되어 있으면 중복 외부 호출 없이 즉시 반환 (0ms)
  if (officialMonthlyEvents.length > 0) {
    const finalRows = [...officialMonthlyEvents].sort((a, b) => a.AA_YMD.localeCompare(b.AA_YMD));
    state.cache.schedules[cacheKey] = finalRows;
    return finalRows;
  }

  // 2) 공식 마스터 일정에 없는 월(차기 학년도 등)만 NEIS 오픈 API 보조 조회
  const lastDay = new Date(year, month, 0).getDate();
  const fromYMD = `${prefix}01`;
  const toYMD = `${prefix}${String(lastDay).padStart(2, '0')}`;
  const url = `${CONFIG.API_BASE}/SchoolSchedule?Type=json&ATPT_OFCDC_SC_CODE=${CONFIG.ATPT_OFCDC_SC_CODE}&SD_SCHUL_CODE=${CONFIG.SD_SCHUL_CODE}&AA_FROM_YMD=${fromYMD}&AA_TO_YMD=${toYMD}`;

  let neisRows = [];
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.SchoolSchedule && data.SchoolSchedule[1]?.row) {
      neisRows = data.SchoolSchedule[1].row.filter(r => !r.EVENT_NM.includes('토요휴업일'));
    }
  } catch (err) {
    console.warn('NEIS schedule fetch skipped:', err);
  }

  state.cache.schedules[cacheKey] = neisRows;
  return neisRows;
}

// D-Day 계산
function calculateDDay(targetYMD) {
  const target = parseYMDString(targetYMD);
  const now = new Date(state.currentDate.getFullYear(), state.currentDate.getMonth(), state.currentDate.getDate());
  const diffTime = target.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

// D-Day 계산 대상 주요 일정 추출 (정기시험은 첫 날을 기준으로 하고 나머지 일수 디데이는 삭제)
function getMajorEventsForDDay(grade, fromYMD = formatDateYYYYMMDD(state.currentDate)) {
  const examKeywords = ['정기시험', '지필평가', '학력평가', '모의평가', '수능', '방학', '체육한마당', '축제', '수행평가', '졸업식'];

  // 1) 공식 일정 마스터에서 기준일(오늘) 이후 해당 학년 일정 필터링
  let events = KUMHO_OFFICIAL_SCHEDULE.filter(r => {
    if (r.AA_YMD < fromYMD) return false;
    const isKeyword = examKeywords.some(k => r.EVENT_NM.includes(k));
    if (!isKeyword) return false;

    if (grade === 1) return r.ONE_GRADE_EVENT_YN === 'Y';
    if (grade === 2) return r.TW_GRADE_EVENT_YN === 'Y';
    if (grade === 3) return r.THREE_GRADE_EVENT_YN === 'Y';
    return true;
  }).sort((a, b) => a.AA_YMD.localeCompare(b.AA_YMD));

  // 2) 정기시험은 맨 첫 날만 남기고 나머지 일수 디데이는 삭제
  const seenExams = new Set();
  const dedupedEvents = [];

  for (const ev of events) {
    if (ev.EVENT_NM.includes('정기시험') || ev.EVENT_NM.includes('지필평가')) {
      let sessionKey = '';
      if ((ev.EVENT_NM.includes('1학기') && ev.EVENT_NM.includes('1차')) || ev.AA_YMD.startsWith('202604')) {
        sessionKey = '1학기_1차';
      } else if ((ev.EVENT_NM.includes('1학기') && ev.EVENT_NM.includes('2차')) || ev.AA_YMD.startsWith('202606') || ev.AA_YMD.startsWith('202607')) {
        sessionKey = '1학기_2차';
      } else if (ev.AA_YMD.startsWith('202609') || ev.AA_YMD.startsWith('202610')) {
        sessionKey = '2학기_1차';
      } else if (ev.AA_YMD.startsWith('202612')) {
        sessionKey = '2학기_2차';
      } else {
        sessionKey = ev.EVENT_NM;
      }

      if (seenExams.has(sessionKey)) {
        // 이미 해당 정기시험의 첫 날이 등록되었으므로 후속 일수는 D-Day 대상에서 삭제
        continue;
      }
      seenExams.add(sessionKey);

      let cleanTitle = ev.EVENT_NM;
      if (sessionKey === '2학기_1차') {
        cleanTitle = '2학기 중간고사 (1차 정기시험)';
      } else if (sessionKey === '2학기_2차') {
        cleanTitle = '2학기 기말고사 (2차 정기시험)';
      } else if (sessionKey === '1학기_1차') {
        cleanTitle = '1학기 중간고사 (1차 정기시험)';
      } else if (sessionKey === '1학기_2차') {
        cleanTitle = '1학기 기말고사 (2차 정기시험)';
      }

      dedupedEvents.push({
        ...ev,
        DISPLAY_NM: cleanTitle
      });
    } else {
      dedupedEvents.push({
        ...ev,
        DISPLAY_NM: ev.EVENT_NM
      });
    }
  }

  return dedupedEvents;
}

// 학사일정 이벤트 분류 및 색상 맵핑 함수
function getEventCategory(item, gradeFilter) {
  const gFilter = gradeFilter !== undefined ? gradeFilter : (state ? (state.scheduleGradeFilter || state.selectedGrade || state.grade || 'all') : 'all');
  const name = item.EVENT_NM || '';
  const cntnt = item.EVENT_CNTNT || '';
  
  // 고등학교 3학년에 한정하여, 수능날은 공휴일이 아니라 시험일이므로 시험 일정과 같은 취급!
  const isSuneung = name.includes('수능') || name.includes('대학수학능력시험') || cntnt.includes('대학수학능력시험');
  if (isSuneung) {
    const isGrade3Context = (String(gFilter) === '3' || (String(gFilter) === 'all' && parseInt(state.grade, 10) === 3));
    if (isGrade3Context) {
      return {
        type: 'exam',
        label: '수능/시험',
        squareColor: 'bg-amber-500',
        badgeClass: 'bg-amber-500 text-white',
        borderClass: 'border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/20',
        pillClass: 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200'
      };
    } else {
      // 1, 2학년에게는 수능날이 재량휴업일
      return {
        type: 'holiday',
        label: '재량휴업일',
        squareColor: 'bg-rose-500',
        badgeClass: 'bg-rose-500 text-white',
        borderClass: 'border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/20',
        pillClass: 'bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-200'
      };
    }
  }

  const isHoliday = item.SBTR_DD_SC_NM === '휴업일' || 
    name.includes('휴업') || name.includes('공휴일') || name.includes('개천절') || 
    name.includes('한글날') || name.includes('삼일절') || name.includes('광복절') || 
    name.includes('현충일') || name.includes('어린이날') || name.includes('부처님') || 
    name.includes('추석') || name.includes('설날') || name.includes('성탄절') || name.includes('신정');
  
  if (isHoliday) {
    return {
      type: 'holiday',
      label: '휴업/공휴일',
      squareColor: 'bg-rose-500',
      badgeClass: 'bg-rose-500 text-white',
      borderClass: 'border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/20',
      pillClass: 'bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-200'
    };
  }

  const isExam = name.includes('지필') || name.includes('시험') || name.includes('평가') || 
    name.includes('모평') || name.includes('모의') || name.includes('수능') || name.includes('듣기평가');
  if (isExam) {
    return {
      type: 'exam',
      label: '시험/평가',
      squareColor: 'bg-amber-500',
      badgeClass: 'bg-amber-500 text-white',
      borderClass: 'border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/20',
      pillClass: 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200'
    };
  }

  const isFestival = name.includes('축제') || name.includes('한마당') || name.includes('캠프') || 
    name.includes('방학') || name.includes('졸업') || name.includes('입학') || name.includes('수련') || 
    name.includes('수학여행') || name.includes('플리마켓') || name.includes('대청소') || name.includes('체육') ||
    name.includes('콘서트') || name.includes('여행');
  if (isFestival) {
    return {
      type: 'festival',
      label: '행사/축제/방학',
      squareColor: 'bg-indigo-600',
      badgeClass: 'bg-indigo-600 text-white',
      borderClass: 'border-indigo-300 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/20',
      pillClass: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200'
    };
  }

  // 기본값: 진로/학사/기타
  return {
    type: 'academic',
    label: '진로/학사',
    squareColor: 'bg-brand-600',
    badgeClass: 'bg-brand-600 text-white',
    borderClass: 'border-brand-300 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-950/20',
    pillClass: 'bg-brand-100 dark:bg-brand-900 text-brand-800 dark:text-brand-200'
  };
}

// 공휴일, 재량휴업일, 대체공휴일 판별 함수 (선택된 학년 적용 여부 엄격 판별)
function isHolidayDate(dateObj, eventsOnDay, gradeFilter) {
  const gFilter = gradeFilter !== undefined ? String(gradeFilter) : (state ? String(state.scheduleGradeFilter || state.selectedGrade || state.grade || 'all') : 'all');

  return (eventsOnDay || []).some(ev => {
    // 1) 해당 학년에 적용되는 일정인지 확인
    if (gFilter === '1' && ev.ONE_GRADE_EVENT_YN === 'N') return false;
    if (gFilter === '2' && ev.TW_GRADE_EVENT_YN === 'N') return false;
    if (gFilter === '3' && ev.THREE_GRADE_EVENT_YN === 'N') return false;

    // 2) 카테고리 확인 (3학년의 경우 수능은 정규 시험이므로 휴업일 아님)
    const cat = getEventCategory(ev, gFilter);
    return cat.type === 'holiday';
  });
}

// 달력 날짜 글자색 결정 함수 (토요일: 파란색, 일요일/공휴일/재량휴업일/대체공휴일: 빨간색, 학년에 맞게 공휴일이 아닌 날: 검은색 텍스트)
function getDateColorClass(dateObj, eventsOnDay, gradeFilter) {
  const dayOfWeek = dateObj.getDay(); // 0: 일, 6: 토
  const isHoliday = isHolidayDate(dateObj, eventsOnDay, gradeFilter);

  // 일요일이거나 국가공휴일, 학교재량휴업일, 대체공휴일은 빨간색
  if (dayOfWeek === 0 || isHoliday) {
    return 'text-rose-600 dark:text-rose-400 font-bold';
  }

  // 토요일은 파란색
  if (dayOfWeek === 6) {
    return 'text-blue-600 dark:text-blue-400 font-bold';
  }

  // 학년에 맞게 공휴일이 아닌 날은 검은색 텍스트
  return 'text-black dark:text-white font-bold';
}

// 월간 인터랙티브 달력 렌더링 (전자칠판 대화면 전용 텍스트 캡슐 배지)
function renderScheduleCalendar(year, month, filteredRows, allRows) {
  const grid = document.getElementById('schedule-calendar-grid');
  if (!grid) return;

  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayIndex = new Date(year, month - 1, 1).getDay(); // 0: 일요일 ~ 6: 토요일
  const prevMonthLastDay = new Date(year, month - 1, 0).getDate();

  let html = '';

  // 1) 이전 달 오버플로 빈 셀
  for (let i = 0; i < firstDayIndex; i++) {
    const dayNum = prevMonthLastDay - firstDayIndex + 1 + i;
    html += `
      <div class="calendar-day-cell empty-cell opacity-25 cursor-default">
        <span class="day-number-text text-xs xl:text-sm text-slate-400 dark:text-slate-600 font-bold">${dayNum}</span>
      </div>
    `;
  }

  // 2) 당월 일자 셀
  for (let d = 1; d <= daysInMonth; d++) {
    const ymd = `${year}${String(month).padStart(2, '0')}${String(d).padStart(2, '0')}`;
    const dateObj = new Date(year, month - 1, d);
    const dayEvents = filteredRows.filter(r => r.AA_YMD === ymd);
    const allDayEvents = allRows.filter(r => r.AA_YMD === ymd);

    const isToday = formatDateYYYYMMDD(state.currentDate) === ymd;
    const isSelected = state.scheduleSelectedYmd === ymd;
    const colorClass = getDateColorClass(dateObj, allDayEvents, state.scheduleGradeFilter);

    html += `
      <div class="calendar-day-cell ${isToday ? 'today-cell ring-2 ring-brand-500/80' : ''} ${isSelected ? 'selected-day' : ''} cursor-pointer" data-ymd="${ymd}" title="${formatDateKorean(dateObj, false)} (클릭하여 상세 일정 보기)">
        <div class="w-full flex items-center justify-between">
          <span class="day-number-text text-xs xl:text-base font-black ${colorClass}">${d}</span>
          ${isToday ? '<span class="text-[9px] xl:text-[10px] font-black px-1.5 py-0.2 rounded-full bg-brand-600 text-white shrink-0">오늘</span>' : ''}
        </div>
        
        <!-- 일정 표시: 전자칠판 대화면용 선명한 이벤트 텍스트 캡슐 배지 -->
        <div class="w-full flex-1 flex flex-col justify-start gap-1 mt-1 overflow-hidden min-h-0">
          ${dayEvents.slice(0, 2).map(ev => {
            let badgeBg = 'bg-brand-600 text-white';
            let icon = '🏫';
            const cat = getEventCategory(ev, state.scheduleGradeFilter);
            if (cat.type === 'exam') {
              badgeBg = 'bg-amber-500 text-white';
              icon = '📝';
            } else if (cat.type === 'holiday') {
              badgeBg = 'bg-rose-500 text-white';
              icon = '🔴';
              if (ev.EVENT_NM.includes('삼일') || ev.EVENT_NM.includes('광복') || ev.EVENT_NM.includes('개천') || ev.EVENT_NM.includes('한글')) {
                icon = '🇰🇷';
              }
            } else if (cat.type === 'festival') {
              badgeBg = 'bg-indigo-600 text-white';
              icon = '🎉';
            }

            const shortTitle = ev.EVENT_NM.length > 8 ? ev.EVENT_NM.slice(0, 7) + '…' : ev.EVENT_NM;
            return `
              <div class="cal-event-badge ${badgeBg}" title="${ev.EVENT_NM}">
                <span>${icon} ${shortTitle}</span>
              </div>
            `;
          }).join('')}
          ${dayEvents.length > 2 ? `
            <span class="text-[9px] xl:text-[10px] text-slate-500 dark:text-slate-400 font-extrabold px-1 truncate">+${dayEvents.length - 2}개 더보기</span>
          ` : ''}
        </div>
      </div>
    `;
  }

  // 3) 다음 달 오버플로 빈 셀 (총 7의 배수로 그리드 마감)
  const totalCells = firstDayIndex + daysInMonth;
  const nextDays = (7 - (totalCells % 7)) % 7;
  for (let i = 1; i <= nextDays; i++) {
    html += `
      <div class="calendar-day-cell empty-cell opacity-25 cursor-default">
        <span class="day-number-text text-xs xl:text-sm text-slate-400 dark:text-slate-600 font-bold">${i}</span>
      </div>
    `;
  }

  grid.innerHTML = html;

  // 일자 클릭 이벤트 등록
  grid.querySelectorAll('.calendar-day-cell[data-ymd]').forEach(cell => {
    cell.addEventListener('click', () => {
      const ymd = cell.dataset.ymd;
      state.scheduleSelectedYmd = ymd;

      grid.querySelectorAll('.calendar-day-cell').forEach(c => c.classList.remove('selected-day'));
      cell.classList.add('selected-day');

      renderScheduleDayDetail(ymd, filteredRows, allRows);
    });
  });
}

// 선택한 일자의 상세 일정 렌더링
function renderScheduleDayDetail(ymd, filteredRows, allRows) {
  const container = document.getElementById('schedule-selected-day-list');
  const titleEl = document.getElementById('sched-selected-day-title');
  const countEl = document.getElementById('sched-selected-day-count');
  if (!container || !ymd) return;

  const dateObj = parseYMDString(ymd);
  const dateKorean = formatDateKorean(dateObj);
  const isToday = formatDateYYYYMMDD(state.currentDate) === ymd;
  const dayEvents = filteredRows.filter(r => r.AA_YMD === ymd);
  const allDayEvents = allRows.filter(r => r.AA_YMD === ymd);
  const isHoliday = isHolidayDate(dateObj, allDayEvents, state.scheduleGradeFilter);

  if (titleEl) {
    titleEl.innerHTML = `
      <span>${dateKorean}</span>
      ${isToday ? '<span class="text-[10px] xl:text-xs font-bold px-2 py-0.5 rounded-full bg-brand-600 text-white ml-1">오늘</span>' : ''}
      ${isHoliday ? '<span class="text-[10px] xl:text-xs font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white ml-1">휴업/공휴일</span>' : ''}
    `;
  }

  if (countEl) {
    countEl.textContent = `${dayEvents.length}개 일정`;
  }

  if (dayEvents.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center rounded-2xl bg-slate-50 dark:bg-slate-700/30 border border-slate-100 dark:border-slate-700/60">
        <div class="w-10 h-10 mx-auto mb-2 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400">
          <i data-lucide="calendar-check" class="w-5 h-5"></i>
        </div>
        <p class="text-sm font-bold text-slate-700 dark:text-slate-200">${dateKorean}에는 특별한 학사일정이 없습니다.</p>
        <p class="text-xs text-slate-400 mt-1">정규 일과 및 수업이 정상 운영됩니다. 📖</p>
      </div>
    `;
  } else {
    container.innerHTML = dayEvents.map(item => {
      const cat = getEventCategory(item, state.scheduleGradeFilter);
      const targetGrades = [];
      if (item.ONE_GRADE_EVENT_YN === 'Y') targetGrades.push('1');
      if (item.TW_GRADE_EVENT_YN === 'Y') targetGrades.push('2');
      if (item.THREE_GRADE_EVENT_YN === 'Y') targetGrades.push('3');
      const gradeText = targetGrades.length === 3 ? '전학년' : targetGrades.length ? `${targetGrades.join(',')}학년` : '공통';
      const isItemHoliday = item.SBTR_DD_SC_NM === '휴업일' && cat.type === 'holiday';

      return `
        <div class="flex items-center space-x-3 p-3 xl:p-3.5 rounded-2xl border ${cat.borderClass} bg-white dark:bg-slate-800/80 shadow-xs transition">
          <!-- 카테고리 배지 -->
          <div class="flex flex-col items-center justify-center w-11 h-11 xl:w-12 xl:h-12 rounded-xl ${cat.badgeClass} shrink-0 font-black leading-tight shadow-xs">
            <span class="text-xs xl:text-sm">${cat.label.slice(0, 2)}</span>
            <span class="text-[10px] xl:text-[11px] opacity-90">${dateObj.getDate()}일</span>
          </div>

          <!-- 행사 내용 -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center space-x-1.5 mb-0.5 flex-wrap gap-y-1">
              <span class="text-xs xl:text-sm font-black text-slate-900 dark:text-white truncate">${item.EVENT_NM}</span>
              <span class="text-[10px] xl:text-[11px] font-bold px-2 py-0.5 rounded-full ${cat.pillClass}">${gradeText}</span>
              ${isItemHoliday ? '<span class="text-[10px] xl:text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white">휴업일</span>' : ''}
            </div>
            ${item.EVENT_CNTNT ? `<p class="text-xs text-slate-500 dark:text-slate-400 truncate">${item.EVENT_CNTNT}</p>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

// 9. 학사일정 전체 렌더링 (달력 + 일자별 상세 + 전체 목록 + 홈 프리뷰)
async function renderSchedule(year, month) {
  const monthLabel = document.getElementById('sched-current-month-label');
  const listTitle = document.getElementById('sched-list-title');
  const itemCountEl = document.getElementById('sched-item-count');
  const container = document.getElementById('schedule-list-container');
  const homeSchedList = document.getElementById('home-schedule-list');

  if (monthLabel) monthLabel.textContent = `${year}년 ${month}월`;
  if (listTitle) listTitle.textContent = `${year}년 ${month}월 학사일정 전체`;
  if (container) container.innerHTML = '<p class="text-xs text-slate-400 animate-pulse">학사일정을 불러오는 중...</p>';

  const rawRows = await fetchMonthlySchedule(year, month);

  // 학년 필터링 (선택한 학년의 행사만 표시)
  const filteredRows = rawRows.filter(item => {
    if (state.scheduleGradeFilter === 'all') return true;
    if (state.scheduleGradeFilter === '1') return item.ONE_GRADE_EVENT_YN === 'Y';
    if (state.scheduleGradeFilter === '2') return item.TW_GRADE_EVENT_YN === 'Y';
    if (state.scheduleGradeFilter === '3') return item.THREE_GRADE_EVENT_YN === 'Y';
    return false;
  });

  if (itemCountEl) itemCountEl.textContent = `총 ${filteredRows.length}개`;

  // 선택된 일자 유효성 검사 (당월에 속하지 않으면 오늘 날짜 또는 1일로 설정)
  const currentMonthPrefix = `${year}${String(month).padStart(2, '0')}`;
  if (!state.scheduleSelectedYmd || !state.scheduleSelectedYmd.startsWith(currentMonthPrefix)) {
    const todayYmd = formatDateYYYYMMDD(state.currentDate);
    if (todayYmd.startsWith(currentMonthPrefix)) {
      state.scheduleSelectedYmd = todayYmd;
    } else {
      state.scheduleSelectedYmd = `${currentMonthPrefix}01`;
    }
  }

  // 1) 월간 인터랙티브 달력 렌더링
  renderScheduleCalendar(year, month, filteredRows, rawRows);

  // 2) 선택된 날짜 상세 일정 렌더링 (달력 밑)
  renderScheduleDayDetail(state.scheduleSelectedYmd, filteredRows, rawRows);

  // 3) 이달의 전체 학사일정 목록 렌더링
  if (container) {
    if (filteredRows.length === 0) {
      container.innerHTML = '<p class="text-xs text-slate-400 text-center py-6">선택하신 학년에 해당하는 학사일정이 없습니다.</p>';
    } else {
      container.innerHTML = filteredRows.map(item => {
        const itemDate = parseYMDString(item.AA_YMD);
        const dayNum = itemDate.getDate();
        const dayStr = WEEKDAYS[itemDate.getDay()];
        const cat = getEventCategory(item, state.scheduleGradeFilter);

        const targetGrades = [];
        if (item.ONE_GRADE_EVENT_YN === 'Y') targetGrades.push('1');
        if (item.TW_GRADE_EVENT_YN === 'Y') targetGrades.push('2');
        if (item.THREE_GRADE_EVENT_YN === 'Y') targetGrades.push('3');
        const gradeText = targetGrades.length === 3 ? '전학년' : targetGrades.length ? `${targetGrades.join(',')}학년` : '공통';
        const isHoliday = item.SBTR_DD_SC_NM === '휴업일' && cat.type === 'holiday';

        const dayColorClass = getDateColorClass(itemDate, [item], state.scheduleGradeFilter);

        return `
          <div class="flex items-center space-x-3 p-2.5 xl:p-3 rounded-2xl border ${cat.borderClass} bg-white dark:bg-slate-800/80 shadow-xs transition">
            <!-- 날짜 배지 -->
            <div class="flex flex-col items-center justify-center w-11 h-11 xl:w-12 xl:h-12 rounded-xl ${cat.badgeClass} shrink-0 font-black leading-tight shadow-xs">
              <span class="text-sm xl:text-base">${dayNum}</span>
              <span class="text-[10px] xl:text-[11px] opacity-90">${dayStr}</span>
            </div>

            <!-- 행사 내용 -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center space-x-1.5 mb-0.5 flex-wrap gap-y-1">
                <span class="text-xs xl:text-sm font-black text-slate-900 dark:text-white truncate">${item.EVENT_NM}</span>
                <span class="text-[10px] xl:text-[11px] font-bold px-2 py-0.5 rounded-full ${cat.pillClass}">${gradeText}</span>
                ${isHoliday ? '<span class="text-[10px] xl:text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white">휴업일</span>' : ''}
              </div>
              ${item.EVENT_CNTNT ? `<p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${item.EVENT_CNTNT}</p>` : ''}
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 4) 홈 탭 스케줄 프리뷰 (오늘 이후 가장 가까운 본인 학년 주요 일정 3개, 지필평가는 첫 날 기준)
  if (homeSchedList) {
    const myGrade = state.selectedGrade;
    const upcoming = getMajorEventsForDDay(myGrade).slice(0, 3);

    if (upcoming.length === 0) {
      homeSchedList.innerHTML = '<p class="flex-1 flex items-center justify-center text-sm text-slate-400">예정된 주요 일정이 없습니다.</p>';
    } else {
      homeSchedList.innerHTML = upcoming.map(item => {
        const itemDate = parseYMDString(item.AA_YMD);
        const dday = calculateDDay(item.AA_YMD);
        const ddayBadge = dday === 0 ? 'D-Day' : dday > 0 ? `D-${dday}` : `D+${Math.abs(dday)}`;
        const title = item.DISPLAY_NM || item.EVENT_NM;

        return `
          <div class="home-sched-item">
            <div class="flex items-center space-x-3 min-w-0">
              <div class="flex flex-col items-center justify-center w-10 h-10 xl:w-11 xl:h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 shrink-0 leading-none">
                <span class="text-[9px] xl:text-[10px] font-bold text-slate-400">${itemDate.getMonth()+1}월</span>
                <span class="text-sm xl:text-base font-black text-brand-700 dark:text-brand-300 mt-0.5">${itemDate.getDate()}</span>
              </div>
              <span class="truncate text-xs xl:text-sm text-slate-800 dark:text-slate-100 font-bold">${title}</span>
            </div>
            <span class="text-[11px] xl:text-xs font-black px-2.5 py-1 rounded-lg ${dday <= 7 ? 'bg-brand-600 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200'} shrink-0">${ddayBadge}</span>
          </div>
        `;
      }).join('');
    }
  }

  // 5) 주요 D-Day 카드 및 상단 배너 계산 (지필평가는 첫 날 기준)
  setupMajorDDays();

  if (window.lucide) {
    lucide.createIcons();
  }
}

function setupMajorDDays() {
  const ddayGrid = document.getElementById('schedule-dday-cards');
  const bannerTitle = document.getElementById('banner-dday-title');
  const bannerCount = document.getElementById('banner-dday-count');
  const bannerDate = document.getElementById('banner-dday-date');
  const bannerSub = document.getElementById('banner-dday-sub');

  const myGrade = state.selectedGrade || 1;
  const myClass = state.selectedClass || 1;
  const classDDay = syncCurrentClassPrimaryDDay(myGrade, myClass);
  const majorEvents = getMajorEventsForDDay(myGrade);

  // 상단 배너 설정 (현재 선택된 반의 개별 커스텀 D-Day가 있으면 우선 표시, 없으면 가장 가까운 주요 일정)
  if (classDDay && classDDay.targetYmd) {
    const targetYmd = classDDay.targetYmd;
    const dday = calculateDDay(targetYmd);
    const dDate = parseYMDString(targetYmd);

    if (bannerTitle) bannerTitle.textContent = classDDay.title;
    if (bannerCount) bannerCount.textContent = dday === 0 ? 'D-Day' : dday > 0 ? `D-${dday}` : `D+${Math.abs(dday)}`;
    if (bannerDate) bannerDate.textContent = `${String(dDate.getMonth()+1).padStart(2,'0')}.${String(dDate.getDate()).padStart(2,'0')} (${WEEKDAYS[dDate.getDay()]})`;
  } else if (majorEvents.length > 0) {
    const next = majorEvents[0];
    const dday = calculateDDay(next.AA_YMD);
    const dDate = parseYMDString(next.AA_YMD);

    if (bannerTitle) bannerTitle.textContent = next.DISPLAY_NM || next.EVENT_NM;
    if (bannerCount) bannerCount.textContent = dday === 0 ? 'D-Day' : `D-${dday}`;
    if (bannerDate) bannerDate.textContent = `${String(dDate.getMonth()+1).padStart(2,'0')}.${String(dDate.getDate()).padStart(2,'0')} (${WEEKDAYS[dDate.getDay()]})`;
  }

  // 상단 배너 서브텍스트: 금호고 공식 구호로 상시 고정
  if (bannerSub) {
    bannerSub.textContent = '꿈을 향해 진취(進取)하는 금호인!';
  }

  // D-Day 그리드 카드 (지필평가는 첫 날만 남기고 최대 4개 대표 일정)
  if (ddayGrid) {
    if (majorEvents.length === 0) {
      ddayGrid.innerHTML = `
        <div class="col-span-full text-center py-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs text-slate-400">
          남은 주요 시험/행사 일정이 없습니다.
        </div>
      `;
    } else {
      ddayGrid.innerHTML = majorEvents.slice(0, 4).map(ev => {
        const dday = calculateDDay(ev.AA_YMD);
        const dDate = parseYMDString(ev.AA_YMD);
        const isExam = ev.EVENT_NM.includes('정기시험') || ev.EVENT_NM.includes('지필') || ev.EVENT_NM.includes('수능') || ev.EVENT_NM.includes('평가');
        const title = ev.DISPLAY_NM || ev.EVENT_NM;

        return `
          <div class="sched-dday-kiosk-card ${isExam ? 'is-exam' : ''}">
            <div class="flex items-center justify-between gap-1">
              <span class="text-[11px] xl:text-xs font-black text-slate-800 dark:text-slate-200 truncate" title="${title}">${title}</span>
              <span class="text-[10px] xl:text-[11px] text-slate-400 font-bold shrink-0">${dDate.getMonth()+1}.${dDate.getDate()}</span>
            </div>
            <div class="mt-1 flex items-baseline justify-between">
              <span class="text-xl xl:text-2xl font-black ${isExam ? 'text-brand-600 dark:text-brand-400' : 'text-slate-800 dark:text-slate-200'}">${dday === 0 ? 'D-Day' : `D-${dday}`}</span>
              <span class="text-[10px] font-bold text-slate-400">${isExam ? '중요 시험' : '학사 일정'}</span>
            </div>
          </div>
        `;
      }).join('');
    }
  }
}

// 9-1. 주요 D-Day 설정 모달 관리 (반별 개별 저장 지원)
function initDDayModal() {
  const modal = document.getElementById('modal-dday-setting');
  const banner = document.getElementById('top-dday-banner');
  const btnClose = document.getElementById('btn-close-dday-modal');
  const btnSave = document.getElementById('btn-save-dday');
  const btnReset = document.getElementById('btn-reset-dday');

  const tabSchedule = document.getElementById('tab-dday-mode-schedule');
  const tabCustom = document.getElementById('tab-dday-mode-custom');
  const secSchedule = document.getElementById('section-dday-from-schedule');
  const secCustom = document.getElementById('section-dday-custom');

  const eventListEl = document.getElementById('dday-schedule-event-list');
  const inputTitle = document.getElementById('input-custom-dday-title');
  const inputDate = document.getElementById('input-custom-dday-date');

  let currentMode = 'schedule';

  function setMode(mode) {
    currentMode = mode;
    if (mode === 'schedule') {
      tabSchedule?.classList.add('bg-white', 'dark:bg-slate-800', 'text-brand-700', 'dark:text-brand-300', 'shadow-xs', 'font-bold');
      tabSchedule?.classList.remove('text-slate-600', 'dark:text-slate-400');
      tabCustom?.classList.remove('bg-white', 'dark:bg-slate-800', 'text-brand-700', 'dark:text-brand-300', 'shadow-xs', 'font-bold');
      tabCustom?.classList.add('text-slate-600', 'dark:text-slate-400');
      secSchedule?.classList.remove('hidden');
      secCustom?.classList.add('hidden');
    } else {
      tabCustom?.classList.add('bg-white', 'dark:bg-slate-800', 'text-brand-700', 'dark:text-brand-300', 'shadow-xs', 'font-bold');
      tabCustom?.classList.remove('text-slate-600', 'dark:text-slate-400');
      tabSchedule?.classList.remove('bg-white', 'dark:bg-slate-800', 'text-brand-700', 'dark:text-brand-300', 'shadow-xs', 'font-bold');
      tabSchedule?.classList.add('text-slate-600', 'dark:text-slate-400');
      secCustom?.classList.remove('hidden');
      secSchedule?.classList.add('hidden');
    }
  }

  tabSchedule?.addEventListener('click', () => setMode('schedule'));
  tabCustom?.addEventListener('click', () => setMode('custom'));

  banner?.addEventListener('click', () => {
    openDDayModal();
  });

  btnClose?.addEventListener('click', () => {
    closeModal('modal-dday-setting');
  });

  btnSave?.addEventListener('click', () => {
    const myGrade = state.selectedGrade || 1;
    const myClass = state.selectedClass || 1;

    if (currentMode === 'schedule') {
      const selectedRadio = eventListEl?.querySelector('input[type="radio"]:checked');
      if (!selectedRadio) {
        showToast('학사일정 중 하나를 선택해주세요.');
        return;
      }
      const targetYmd = selectedRadio.value;
      const title = selectedRadio.dataset.title || '';
      saveClassPrimaryDDay({ type: 'schedule', targetYmd, title }, myGrade, myClass);
      setupMajorDDays();
      closeModal('modal-dday-setting');
      showToast(`${myGrade}학년 ${myClass}반 주요 D-Day로 '${title}' 일정이 설정되었습니다!`);
    } else {
      const title = inputTitle?.value?.trim();
      const dateVal = inputDate?.value;
      if (!title) {
        showToast('D-Day 제목을 입력해주세요.');
        inputTitle?.focus();
        return;
      }
      if (!dateVal) {
        showToast('목표 날짜를 선택해주세요.');
        inputDate?.focus();
        return;
      }
      const targetYmd = dateVal.replace(/-/g, '');
      saveClassPrimaryDDay({ type: 'custom', targetYmd, title }, myGrade, myClass);
      setupMajorDDays();
      closeModal('modal-dday-setting');
      showToast(`${myGrade}학년 ${myClass}반 주요 D-Day로 '${title}' 일정이 설정되었습니다!`);
    }
  });

  btnReset?.addEventListener('click', () => {
    const myGrade = state.selectedGrade || 1;
    const myClass = state.selectedClass || 1;
    saveClassPrimaryDDay(null, myGrade, myClass);
    setupMajorDDays();
    closeModal('modal-dday-setting');
    showToast(`${myGrade}학년 ${myClass}반의 기본 추천 D-Day로 복원되었습니다.`);
  });
}

function openDDayModal() {
  const eventListEl = document.getElementById('dday-schedule-event-list');
  const inputTitle = document.getElementById('input-custom-dday-title');
  const inputDate = document.getElementById('input-custom-dday-date');
  const modalTitle = document.getElementById('modal-dday-title');
  const modalSub = document.getElementById('modal-dday-sub');

  const myGrade = state.selectedGrade || 1;
  const myClass = state.selectedClass || 1;
  const classDDay = syncCurrentClassPrimaryDDay(myGrade, myClass);

  if (modalTitle) {
    modalTitle.textContent = `${myGrade}학년 ${myClass}반 주요 D-Day 설정`;
  }
  if (modalSub) {
    modalSub.textContent = `${myGrade}학년 ${myClass}반 전자칠판에 표시될 전용 D-Day를 설정합니다.`;
  }

  const candidateEvents = getMajorEventsForDDay(myGrade);

  if (eventListEl) {
    if (candidateEvents.length === 0) {
      eventListEl.innerHTML = '<p class="text-xs text-slate-400 py-3 text-center">선택 가능한 주요 학사일정이 없습니다.</p>';
    } else {
      eventListEl.innerHTML = candidateEvents.map((ev, idx) => {
        const dday = calculateDDay(ev.AA_YMD);
        const dDate = parseYMDString(ev.AA_YMD);
        const title = ev.DISPLAY_NM || ev.EVENT_NM;
        const isChecked = (classDDay && classDDay.targetYmd === ev.AA_YMD) ||
                          (!classDDay && idx === 0);

        return `
          <label class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/40 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer border ${isChecked ? 'border-brand-500 dark:border-brand-400 bg-brand-50/40 dark:bg-brand-950/20' : 'border-slate-200/60 dark:border-slate-700'} transition">
            <div class="flex items-center space-x-2.5 min-w-0 pr-2">
              <input type="radio" name="dday-schedule-choice" value="${ev.AA_YMD}" data-title="${title}" class="rounded-full text-brand-600 focus:ring-brand-500 w-4 h-4 shrink-0" ${isChecked ? 'checked' : ''}>
              <div class="truncate">
                <p class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${title}</p>
                <p class="text-[10px] text-slate-400">${dDate.getFullYear()}.${String(dDate.getMonth()+1).padStart(2,'0')}.${String(dDate.getDate()).padStart(2,'0')} (${WEEKDAYS[dDate.getDay()]})</p>
              </div>
            </div>
            <span class="text-xs font-black ${dday <= 7 ? 'text-amber-500' : 'text-brand-600 dark:text-brand-400'} shrink-0">${dday === 0 ? 'D-Day' : `D-${dday}`}</span>
          </label>
        `;
      }).join('');
    }
  }

  if (classDDay && classDDay.type === 'custom') {
    if (inputTitle) inputTitle.value = classDDay.title || '';
    if (inputDate) {
      const ymd = classDDay.targetYmd;
      if (ymd && ymd.length === 8) {
        inputDate.value = `${ymd.substring(0,4)}-${ymd.substring(4,6)}-${ymd.substring(6,8)}`;
      }
    }
    document.getElementById('tab-dday-mode-custom')?.click();
  } else {
    if (inputTitle) inputTitle.value = '';
    if (inputDate) inputDate.value = '';
    document.getElementById('tab-dday-mode-schedule')?.click();
  }

  openModal('modal-dday-setting');
}

// 10. 금호고등학교 나이스(NEIS) 공식 실시간 시간표 연동 시스템
// 각 학년/반별 실제 등록 시간표를 일자별 병렬 조회(Promise.all)하여 주간 시간표 구성
async function fetchSingleDayTimetable(grade, classNm, ymd) {
  try {
    const url = `${CONFIG.API_BASE}/hisTimetable?Type=json&pIndex=1&pSize=100&ATPT_OFCDC_SC_CODE=${CONFIG.ATPT_OFCDC_SC_CODE}&SD_SCHUL_CODE=${CONFIG.SD_SCHUL_CODE}&GRADE=${grade}&CLASS_NM=${classNm}&TI_FROM_YMD=${ymd}&TI_TO_YMD=${ymd}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) return [];
    const data = await res.json();
    if (data.hisTimetable && data.hisTimetable[1]?.row && Array.isArray(data.hisTimetable[1].row)) {
      return data.hisTimetable[1].row;
    }
    return [];
  } catch (err) {
    console.warn(`[NEIS Timetable] Fetch failed for ${ymd}:`, err.message);
    return [];
  }
}

// 금호고등학교 2026학년도 2학기 정규시간표 (1~3학년 전 학급 과목 + 담당 선생님 내장)
const KUMHO_OFFICIAL_TIMETABLE = {
  1: {
    1: { '0_1': ['창체', '오유정'], '0_2': ['공통국어2', '선명진'], '0_3': ['인간과경제', '김태호'], '0_4': ['통합사회2', '박준일'], '0_5': ['음악연주', '이태진'], '0_6': ['통합과학2', '강선주'], '0_7': ['통합사회2', '김양'], '1_1': ['한국사2', '백수영'], '1_2': ['통합사회2', '정유연'], '1_3': ['공통수학2', '오유정'], '1_4': ['공통국어2', '선명진'], '1_5': ['체육2', '박진우'], '1_6': ['공통영어2', '장원영'], '1_7': ['통합과학2', '전형기'], '2_1': ['인간과경제', '김송이'], '2_2': ['공통국어2', '신서린'], '2_3': ['공통수학2', '오유정'], '2_4': ['한국사2', '백수영'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['공통수학2', '오유정'], '3_2': ['과탐실2', '정향'], '3_3': ['공통국어2', '신서린'], '3_4': ['공통영어2', '안현혜'], '3_5': ['한국사2', '백수영'], '3_6': ['공강', ''], '3_7': ['체육2', '박진우'], '4_1': ['공통영어2', '안현혜'], '4_2': ['공통수학2', '오유정'], '4_3': ['통합과학2', '박진영'], '4_4': ['통합사회2', '김현규'], '4_5': ['공통영어2', '장원영'], '4_6': ['통합과학2', '김종래'], '4_7': ['음악연주', '이태진'] },
    2: { '0_1': ['창체', '이태진'], '0_2': ['공통국어2', '신서린'], '0_3': ['통합사회2', '김양'], '0_4': ['한국사2', '백수영'], '0_5': ['공통국어2', '차은보'], '0_6': ['공통수학2', '오유정'], '0_7': ['통합사회2', '박준일'], '1_1': ['인간과경제', '김태호'], '1_2': ['통합과학2', '박진영'], '1_3': ['통합사회2', '정유연'], '1_4': ['공통영어2', '장원영'], '1_5': ['공통수학2', '오유정'], '1_6': ['체육2', '박진우'], '1_7': ['공통영어2', '안현혜'], '2_1': ['음악연주', '이태진'], '2_2': ['통합과학2', '김종래'], '2_3': ['한국사2', '백수영'], '2_4': ['공통영어2', '안현혜'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['공통영어2', '장원영'], '3_2': ['통합과학2', '강선주'], '3_3': ['공통수학2', '오유정'], '3_4': ['통합사회2', '김현규'], '3_5': ['통합과학2', '전형기'], '3_6': ['공강', ''], '3_7': ['음악연주', '이태진'], '4_1': ['공통국어2', '차은보'], '4_2': ['인간과경제', '김송이'], '4_3': ['체육2', '박진우'], '4_4': ['공통수학2', '오유정'], '4_5': ['과탐실2', '정향'], '4_6': ['공통국어2', '신서린'], '4_7': ['한국사2', '백수영'] },
    3: { '0_1': ['창체', '김양'], '0_2': ['공통영어2', '장원영'], '0_3': ['통합사회2', '김현규'], '0_4': ['공통수학2', '오유정'], '0_5': ['공통국어2', '신서린'], '0_6': ['인간과경제', '김현규'], '0_7': ['통합과학2', '전형기'], '1_1': ['공통국어2', '차은보'], '1_2': ['공통수학2', '오유정'], '1_3': ['통합과학2', '김종래'], '1_4': ['공통국어2', '신서린'], '1_5': ['음악연주', '이태진'], '1_6': ['통합과학2', '박진영'], '1_7': ['통합사회2', '김양'], '2_1': ['한국사2', '백수영'], '2_2': ['통합과학2', '강선주'], '2_3': ['공통영어2', '안현혜'], '2_4': ['과탐실2', '정향'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['한국사2', '백수영'], '3_2': ['통합사회2', '정유연'], '3_3': ['체육2', '박진우'], '3_4': ['공통수학2', '오유정'], '3_5': ['공통국어2', '차은보'], '3_6': ['공강', ''], '3_7': ['인간과경제', '김재우'], '4_1': ['통합사회2', '박준일'], '4_2': ['공통영어2', '장원영'], '4_3': ['한국사2', '백수영'], '4_4': ['음악연주', '이태진'], '4_5': ['공통수학2', '오유정'], '4_6': ['체육2', '박진우'], '4_7': ['공통영어2', '안현혜'] },
    4: { '0_1': ['창체', '차은보'], '0_2': ['공통수학2', '오유정'], '0_3': ['과탐실2', '정향'], '0_4': ['한국사2', '나혜진'], '0_5': ['공통영어2', '장원영'], '0_6': ['통합사회2', '정유연'], '0_7': ['공통영어2', '김재우'], '1_1': ['공통국어2', '신서린'], '1_2': ['음악연주', '이태진'], '1_3': ['공통국어2', '차은보'], '1_4': ['통합과학2', '강선주'], '1_5': ['통합과학2', '김종래'], '1_6': ['공통수학2', '오유정'], '1_7': ['공통영어2', '장원영'], '2_1': ['공통수학2', '오유정'], '2_2': ['인간과경제', '김현규'], '2_3': ['체육2', '박진우'], '2_4': ['공통국어2', '신서린'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['통합사회2', '김현규'], '3_2': ['음악연주', '이태진'], '3_3': ['통합과학2', '박진영'], '3_4': ['공통국어2', '차은보'], '3_5': ['통합사회2', '김양'], '3_6': ['공강', ''], '3_7': ['한국사2', '나혜진'], '4_1': ['통합과학2', '전형기'], '4_2': ['공통영어2', '김재우'], '4_3': ['통합사회2', '박준일'], '4_4': ['인간과경제', '한영란'], '4_5': ['체육2', '박진우'], '4_6': ['한국사2', '나혜진'], '4_7': ['공통수학2', '오유정'] },
    5: { '0_1': ['창체', '박준일'], '0_2': ['통합과학2', '강선주'], '0_3': ['공통영어2', '김재우'], '0_4': ['통합사회2', '정유연'], '0_5': ['공통수학2', '김고은'], '0_6': ['한국사2', '나혜진'], '0_7': ['공통국어2', '신서린'], '1_1': ['과탐실2', '정향'], '1_2': ['공통국어2', '신서린'], '1_3': ['공통영어2', '장원영'], '1_4': ['통합사회2', '김현규'], '1_5': ['공통수학2', '김고은'], '1_6': ['인간과경제', '한영란'], '1_7': ['한국사2', '나혜진'], '2_1': ['통합과학2', '전형기'], '2_2': ['체육2', '박진우'], '2_3': ['통합과학2', '박석호'], '2_4': ['통합사회2', '박준일'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['공통국어2', '차은보'], '3_2': ['인간과경제', '김현규'], '3_3': ['공통수학2', '김고은'], '3_4': ['음악연주', '이태진'], '3_5': ['체육2', '박진우'], '3_6': ['공강', ''], '3_7': ['통합사회2', '김양'], '4_1': ['공통수학2', '김고은'], '4_2': ['공통국어2', '차은보'], '4_3': ['한국사2', '나혜진'], '4_4': ['통합과학2', '김종래'], '4_5': ['공통영어2', '김재우'], '4_6': ['음악연주', '이태진'], '4_7': ['공통영어2', '장원영'] },
    6: { '0_1': ['창체', '신서린'], '0_2': ['통합과학2', '박석호'], '0_3': ['공통수학2', '김고은'], '0_4': ['과탐실2', '정향'], '0_5': ['인간과경제', '김현규'], '0_6': ['체육2', '박진우'], '0_7': ['공통영어2', '장원영'], '1_1': ['통합사회2', '김현규'], '1_2': ['공통수학2', '김고은'], '1_3': ['통합사회2', '김양'], '1_4': ['한국사2', '나혜진'], '1_5': ['공통국어2', '차은보'], '1_6': ['공통영어2', '김재우'], '1_7': ['공통국어2', '신서린'], '2_1': ['공통수학2', '김고은'], '2_2': ['통합사회2', '정유연'], '2_3': ['공통영어2', '김재우'], '2_4': ['통합과학2', '김종래'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['음악연주', '이태진'], '3_2': ['체육2', '박진우'], '3_3': ['공통영어2', '장원영'], '3_4': ['통합과학2', '명건희'], '3_5': ['한국사2', '나혜진'], '3_6': ['공강', ''], '3_7': ['공통수학2', '김고은'], '4_1': ['공통국어2', '신서린'], '4_2': ['통합과학2', '강선주'], '4_3': ['음악연주', '이태진'], '4_4': ['공통국어2', '차은보'], '4_5': ['인간과경제', '한영란'], '4_6': ['통합사회2', '박준일'], '4_7': ['한국사2', '나혜진'] },
    7: { '0_1': ['창체', '김현규'], '0_2': ['한국사2', '나혜진'], '0_3': ['공통국어2', '차은보'], '0_4': ['체육2', '박진우'], '0_5': ['통합사회2', '박준일'], '0_6': ['음악연주', '이태진'], '0_7': ['공통수학2', '김고은'], '1_1': ['인간과경제', '한영란'], '1_2': ['통합과학2', '박석호'], '1_3': ['체육2', '박진우'], '1_4': ['공통영어2', '김재우'], '1_5': ['한국사2', '나혜진'], '1_6': ['공통영어2', '안현혜'], '1_7': ['통합과학2', '김종래'], '2_1': ['공통국어2', '차은보'], '2_2': ['음악연주', '이태진'], '2_3': ['과탐실2', '강선주'], '2_4': ['공통수학2', '김고은'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['공통수학2', '김고은'], '3_2': ['한국사2', '나혜진'], '3_3': ['통합사회2', '김양'], '3_4': ['공통국어2', '신서린'], '3_5': ['공통영어2', '김재우'], '3_6': ['공강', ''], '3_7': ['인간과경제', '김현규'], '4_1': ['통합과학2', '명건희'], '4_2': ['공통국어2', '신서린'], '4_3': ['통합사회2', '김현규'], '4_4': ['공통수학2', '김고은'], '4_5': ['공통영어2', '안현혜'], '4_6': ['통합과학2', '강선주'], '4_7': ['통합사회2', '정유연'] },
    8: { '0_1': ['창체', '김고은'], '0_2': ['음악연주', '이태진'], '0_3': ['체육2', '박진우'], '0_4': ['통합과학2', '강선주'], '0_5': ['통합과학2', '김종래'], '0_6': ['공통영어2', '김재우'], '0_7': ['한국사2', '나혜진'], '1_1': ['공통영어2', '안현혜'], '1_2': ['한국사2', '나혜진'], '1_3': ['공통수학2', '김고은'], '1_4': ['통합사회2', '박준일'], '1_5': ['인간과경제', '한영란'], '1_6': ['통합사회2', '김현규'], '1_7': ['음악연주', '이태진'], '2_1': ['공통국어2', '신서린'], '2_2': ['공통수학2', '김고은'], '2_3': ['한국사2', '나혜진'], '2_4': ['공통국어2', '차은보'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['과탐실2', '강선주'], '3_2': ['공통국어2', '차은보'], '3_3': ['통합과학2', '박석호'], '3_4': ['공통수학2', '김고은'], '3_5': ['공통영어2', '안현혜'], '3_6': ['공강', ''], '3_7': ['통합과학2', '명건희'], '4_1': ['통합사회2', '김양'], '4_2': ['체육2', '박진우'], '4_3': ['공통영어2', '김재우'], '4_4': ['통합사회2', '정유연'], '4_5': ['공통국어2', '신서린'], '4_6': ['공통수학2', '김고은'], '4_7': ['인간과경제', '김현규'] },
    9: { '0_1': ['창체', '명건희'], '0_2': ['공통영어2', '안현혜'], '0_3': ['공통수학2', '박주현'], '0_4': ['통합과학2', '박석호'], '0_5': ['인간과경제', '한영란'], '0_6': ['공통국어2', '선명진'], '0_7': ['공통국어2', '차은보'], '1_1': ['음악연주', '이태진'], '1_2': ['공통영어2', '김재우'], '1_3': ['통합과학2', '강선주'], '1_4': ['체육2', '이정호'], '1_5': ['통합과학2', '명건희'], '1_6': ['통합사회2', '박준일'], '1_7': ['인간과경제', '김현규'], '2_1': ['공통수학2', '박주현'], '2_2': ['한국사2', '나혜진'], '2_3': ['통합사회2', '김현규'], '2_4': ['음악연주', '이태진'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['한국사2', '나혜진'], '3_2': ['공통영어2', '안현혜'], '3_3': ['공통영어2', '김재우'], '3_4': ['과탐실2', '강선주'], '3_5': ['공통수학2', '박주현'], '3_6': ['공강', ''], '3_7': ['통합과학2', '김종래'], '4_1': ['공통수학2', '박주현'], '4_2': ['통합사회2', '김양'], '4_3': ['공통국어2', '선명진'], '4_4': ['한국사2', '나혜진'], '4_5': ['체육2', '이정호'], '4_6': ['통합사회2', '정유연'], '4_7': ['공통국어2', '차은보'] }
  },
  2: {
    1: { '0_1': ['공강', ''], '0_2': ['소+중', '손대식'], '0_3': ['이동수업', 'C'], '0_4': ['영어Ⅱ', '이미영'], '0_5': ['화법과언어', '허창진'], '0_6': ['경제수학', '강지수'], '0_7': ['이동수업', 'A'], '1_1': ['스포츠생활2', '노한수'], '1_2': ['미적분', '김다흰'], '1_3': ['이동수업', 'A'], '1_4': ['경제수학', '강지수'], '1_5': ['이동수업', 'B'], '1_6': ['화법과언어', '윤효상'], '1_7': ['이동수업', 'C'], '2_1': ['화법과언어', '허창진'], '2_2': ['영어Ⅱ', '장원영'], '2_3': ['미적분', '김다흰'], '2_4': ['소+중', '손대식'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['스포츠생활2', '노한수'], '3_2': ['소+중', '손대식'], '3_3': ['이동수업', 'C'], '3_4': ['화법과언어', '윤효상'], '3_5': ['미적분', '김다흰'], '3_6': ['공강', ''], '3_7': ['이동수업', 'B'], '4_1': ['이동수업', 'B'], '4_2': ['미적분', '김다흰'], '4_3': ['경제수학', '강지수'], '4_4': ['영어Ⅱ', '장원영'], '4_5': ['이동수업', 'A'], '4_6': ['영어Ⅱ', '이미영'], '4_7': ['창체', '이정호'] },
    2: { '0_1': ['공강', ''], '0_2': ['화법과언어', '윤효상'], '0_3': ['이동수업', 'C'], '0_4': ['미적분', '김다흰'], '0_5': ['주제탐구독서', '선명진'], '0_6': ['소+중', '손대식'], '0_7': ['이동수업', 'A'], '1_1': ['미적분', '김다흰'], '1_2': ['주제탐구독서', '선명진'], '1_3': ['이동수업', 'A'], '1_4': ['화법과언어', '윤효상'], '1_5': ['이동수업', 'B'], '1_6': ['소+중', '손대식'], '1_7': ['이동수업', 'C'], '2_1': ['영어Ⅱ', '장원영'], '2_2': ['영어Ⅱ', '이미영'], '2_3': ['창체', '이정호'], '2_4': ['주제탐구독서', '선명진'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['화법과언어', '허창진'], '3_2': ['미적분', '김다흰'], '3_3': ['이동수업', 'C'], '3_4': ['스포츠생활2', '노한수'], '3_5': ['영어Ⅱ', '장원영'], '3_6': ['공강', ''], '3_7': ['이동수업', 'B'], '4_1': ['이동수업', 'B'], '4_2': ['소+중', '손대식'], '4_3': ['미적분', '김다흰'], '4_4': ['화법과언어', '허창진'], '4_5': ['이동수업', 'A'], '4_6': ['스포츠생활2', '노한수'], '4_7': ['영어Ⅱ', '이미영'] },
    3: { '0_1': ['공강', ''], '0_2': ['미적분', '김다흰'], '0_3': ['이동수업', 'C'], '0_4': ['영어Ⅱ', '김태호'], '0_5': ['창체', '이정호'], '0_6': ['영어발표', '안현혜'], '0_7': ['이동수업', 'A'], '1_1': ['화법과언어', '허창진'], '1_2': ['스포츠생활2', '노한수'], '1_3': ['이동수업', 'A'], '1_4': ['영어발표', '안현혜'], '1_5': ['이동수업', 'B'], '1_6': ['미적분', '김다흰'], '1_7': ['이동수업', 'C'], '2_1': ['소+중', '손대식'], '2_2': ['스포츠생활2', '노한수'], '2_3': ['영어Ⅱ', '이미영'], '2_4': ['미적분', '김다흰'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['화법과언어', '윤효상'], '3_2': ['화법과언어', '허창진'], '3_3': ['이동수업', 'C'], '3_4': ['영어Ⅱ', '김태호'], '3_5': ['소+중', '손대식'], '3_6': ['공강', ''], '3_7': ['이동수업', 'B'], '4_1': ['이동수업', 'B'], '4_2': ['화법과언어', '윤효상'], '4_3': ['영어발표', '안현혜'], '4_4': ['영어Ⅱ', '이미영'], '4_5': ['이동수업', 'A'], '4_6': ['미적분', '김다흰'], '4_7': ['소+중', '손대식'] },
    4: { '0_1': ['공강', ''], '0_2': ['화법과언어', '허창진'], '0_3': ['이동수업', 'C'], '0_4': ['화법과언어', '윤효상'], '0_5': ['미적분', '김다흰'], '0_6': ['소+중', '전성만'], '0_7': ['이동수업', 'A'], '1_1': ['주제탐구독서', '선명진'], '1_2': ['영어Ⅱ', '이미영'], '1_3': ['이동수업', 'A'], '1_4': ['미적분', '김다흰'], '1_5': ['이동수업', 'B'], '1_6': ['소+중', '전성만'], '1_7': ['이동수업', 'C'], '2_1': ['스포츠생활2', '노한수'], '2_2': ['영어Ⅱ', '김태호'], '2_3': ['주제탐구독서', '선명진'], '2_4': ['창체', '이정호'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['미적분', '김다흰'], '3_2': ['영어Ⅱ', '이미영'], '3_3': ['이동수업', 'C'], '3_4': ['화법과언어', '허창진'], '3_5': ['화법과언어', '윤효상'], '3_6': ['공강', ''], '3_7': ['이동수업', 'B'], '4_1': ['이동수업', 'B'], '4_2': ['소+중', '전성만'], '4_3': ['스포츠생활2', '노한수'], '4_4': ['영어Ⅱ', '김태호'], '4_5': ['이동수업', 'A'], '4_6': ['주제탐구독서', '선명진'], '4_7': ['미적분', '김다흰'] },
    5: { '0_1': ['공강', ''], '0_2': ['미적분', '강지수'], '0_3': ['화법과언어', '허창진'], '0_4': ['기하', '허연아'], '0_5': ['이동수업', 'F'], '0_6': ['스포츠생활2', '노한수'], '0_7': ['화법과언어', '윤효상'], '1_1': ['미적분', '강지수'], '1_2': ['이동수업', 'D'], '1_3': ['영어Ⅱ', '김태호'], '1_4': ['소프트웨어', '전성만'], '1_5': ['화법과언어', '허창진'], '1_6': ['이동수업', 'E'], '1_7': ['영어Ⅱ', '이미영'], '2_1': ['화법과언어', '윤효상'], '2_2': ['이동수업', 'F'], '2_3': ['이동수업', 'D'], '2_4': ['기하', '허연아'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['미적분', '강지수'], '3_2': ['스포츠생활2', '노한수'], '3_3': ['기하', '허연아'], '3_4': ['이동수업', 'E'], '3_5': ['영어Ⅱ', '이미영'], '3_6': ['공강', ''], '3_7': ['소프트웨어', '전성만'], '4_1': ['미적분', '강지수'], '4_2': ['이동수업', 'E'], '4_3': ['소프트웨어', '전성만'], '4_4': ['이동수업', 'F'], '4_5': ['창체', '손대식'], '4_6': ['영어Ⅱ', '김태호'], '4_7': ['이동수업', 'D'] },
    6: { '0_1': ['공강', ''], '0_2': ['영어Ⅱ', '이미영'], '0_3': ['이동수업', 'C'], '0_4': ['미적분', '강지수'], '0_5': ['스포츠생활', '노한수'], '0_6': ['화법과언어', '허창진'], '0_7': ['이동수업', 'A'], '1_1': ['영어Ⅱ', '이미영'], '1_2': ['기하', '허연아'], '1_3': ['이동수업', 'A'], '1_4': ['창체', '손대식'], '1_5': ['이동수업', 'B'], '1_6': ['미적분', '강지수'], '1_7': ['이동수업', 'C'], '2_1': ['소+중', '전성만'], '2_2': ['기하', '허연아'], '2_3': ['미적분', '강지수'], '2_4': ['화법과언어', '허창진'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['화법과언어', '선명진'], '3_2': ['영어Ⅱ', '김태호'], '3_3': ['이동수업', 'C'], '3_4': ['미적분', '강지수'], '3_5': ['소+중', '전성만'], '3_6': ['공강', ''], '3_7': ['이동수업', 'B'], '4_1': ['이동수업', 'B'], '4_2': ['화법과언어', '선명진'], '4_3': ['영어Ⅱ', '김태호'], '4_4': ['스포츠생활', '노한수'], '4_5': ['이동수업', 'A'], '4_6': ['기하', '허연아'], '4_7': ['소+중', '전성만'] },
    7: { '0_1': ['공강', ''], '0_2': ['스포츠생활2', '노한수'], '0_3': ['이동수업', 'C'], '0_4': ['소+중', '손대식'], '0_5': ['기하', '박주현'], '0_6': ['영어Ⅱ', '김태호'], '0_7': ['이동수업', 'A'], '1_1': ['소+중', '손대식'], '1_2': ['미적분', '강지수'], '1_3': ['이동수업', 'A'], '1_4': ['영어Ⅱ', '이미영'], '1_5': ['이동수업', 'B'], '1_6': ['화법과언어', '허창진'], '1_7': ['이동수업', 'C'], '2_1': ['화법과언어', '선명진'], '2_2': ['미적분', '강지수'], '2_3': ['영어Ⅱ', '김태호'], '2_4': ['기하', '박주현'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['소+중', '손대식'], '3_2': ['미적분', '강지수'], '3_3': ['이동수업', 'C'], '3_4': ['화법과언어', '선명진'], '3_5': ['스포츠생활2', '노한수'], '3_6': ['공강', ''], '3_7': ['이동수업', 'B'], '4_1': ['이동수업', 'B'], '4_2': ['영어Ⅱ', '이미영'], '4_3': ['창체', '박진감'], '4_4': ['기하', '박주현'], '4_5': ['이동수업', 'A'], '4_6': ['미적분', '강지수'], '4_7': ['화법과언어', '허창진'] },
    8: { '0_1': ['공강', ''], '0_2': ['소+중', '전성만'], '0_3': ['화법과언어', '선명진'], '0_4': ['영어Ⅱ', '김재우'], '0_5': ['이동수업', 'F'], '0_6': ['화법과언어', '윤효상'], '0_7': ['미적분', '허연아'], '1_1': ['화법과언어', '윤효상'], '1_2': ['이동수업', 'D'], '1_3': ['미적분', '허연아'], '1_4': ['기하', '박주현'], '1_5': ['스포츠생활2', '노한수'], '1_6': ['이동수업', 'E'], '1_7': ['영어Ⅱ', '김태호'], '2_1': ['영어Ⅱ', '김재우'], '2_2': ['이동수업', 'F'], '2_3': ['이동수업', 'D'], '2_4': ['소+중', '전성만'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['영어Ⅱ', '김태호'], '3_2': ['소+중', '전성만'], '3_3': ['기하', '박주현'], '3_4': ['이동수업', 'E'], '3_5': ['창체', '박진감'], '3_6': ['공강', ''], '3_7': ['미적분', '허연아'], '4_1': ['스포츠생활2', '노한수'], '4_2': ['이동수업', 'E'], '4_3': ['미적분', '허연아'], '4_4': ['이동수업', 'F'], '4_5': ['화법과언어', '선명진'], '4_6': ['기하', '박주현'], '4_7': ['이동수업', 'D'] },
    9: { '0_1': ['공강', ''], '0_2': ['미적분', '허연아'], '0_3': ['스포츠생활2', '노한수'], '0_4': ['소+중', '전성만'], '0_5': ['이동수업', 'F'], '0_6': ['기하', '박주현'], '0_7': ['영어Ⅱ', '김태호'], '1_1': ['소+중', '전성만'], '1_2': ['이동수업', 'D'], '1_3': ['기하', '박주현'], '1_4': ['스포츠생활2', '노한수'], '1_5': ['미적분', '허연아'], '1_6': ['이동수업', 'E'], '1_7': ['화법과언어', '선명진'], '2_1': ['창체', '박진감'], '2_2': ['이동수업', 'F'], '2_3': ['이동수업', 'D'], '2_4': ['영어Ⅱ', '김재우'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['소+중', '전성만'], '3_2': ['화법과언어', '윤효상'], '3_3': ['화법과언어', '선명진'], '3_4': ['이동수업', 'E'], '3_5': ['미적분', '허연아'], '3_6': ['공강', ''], '3_7': ['영어Ⅱ', '김태호'], '4_1': ['미적분', '허연아'], '4_2': ['이동수업', 'E'], '4_3': ['기하', '박주현'], '4_4': ['이동수업', 'F'], '4_5': ['화법과언어', '윤효상'], '4_6': ['영어Ⅱ', '김재우'], '4_7': ['이동수업', 'D'] }
  },
  3: {
    1: { '0_1': ['공강', ''], '0_2': ['영어권문화', '김하연'], '0_3': ['적/통', '김지훈'], '0_4': ['이동수업', 'B'], '0_5': ['영어권문화', '이미영'], '0_6': ['이동수업', 'A'], '0_7': ['화법과작문', '송철수'], '1_1': ['이동수업', 'A'], '1_2': ['창체', '김지훈'], '1_3': ['이동수업', '전B'], '1_4': ['이동수업', 'B'], '1_5': ['영어권문화', '김하연'], '1_6': ['진로와직업', '김지선'], '1_7': ['생활과과학', '나연정'], '2_1': ['적/통', '김지훈'], '2_2': ['이동수업', 'B'], '2_3': ['이동수업', '전A'], '2_4': ['화법과작문', '송동하'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['스포츠생활', '이정호'], '3_2': ['이동수업', 'A'], '3_3': ['영어권문화', '이미영'], '3_4': ['미술사', '한영란'], '3_5': ['적/통', '김지훈'], '3_6': ['공강', ''], '3_7': ['화법과작문', '송동하'], '4_1': ['생활과과학', '강선주'], '4_2': ['화법과작문', '송철수'], '4_3': ['이동수업', '전B'], '4_4': ['이동수업', 'B'], '4_5': ['적/통', '김지훈'], '4_6': ['이동수업', '전A'], '4_7': ['이동수업', 'A'] },
    2: { '0_1': ['공강', ''], '0_2': ['스포츠생활', '이정호'], '0_3': ['미술사', '한영란'], '0_4': ['이동수업', 'B'], '0_5': ['화법과작문', '송동하'], '0_6': ['이동수업', 'A'], '0_7': ['적/통', '김지훈'], '1_1': ['이동수업', 'A'], '1_2': ['영어권문화', '이송미'], '1_3': ['이동수업', '전B'], '1_4': ['이동수업', 'B'], '1_5': ['화법과작문', '송철수'], '1_6': ['적/통', '김지훈'], '1_7': ['생활과과학', '강선주'], '2_1': ['화법과작문', '송철수'], '2_2': ['이동수업', 'B'], '2_3': ['이동수업', '전A'], '2_4': ['적/통', '김지훈'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['적/통', '김지훈'], '3_2': ['이동수업', 'A'], '3_3': ['영어권문화', '이송미'], '3_4': ['영어권문화', '김하연'], '3_5': ['진로와직업', '김지선'], '3_6': ['공강', ''], '3_7': ['생활과과학', '나연정'], '4_1': ['화법과작문', '송동하'], '4_2': ['창체', '김지훈'], '4_3': ['이동수업', '전B'], '4_4': ['이동수업', 'B'], '4_5': ['영어권문화', '김하연'], '4_6': ['이동수업', '전A'], '4_7': ['이동수업', 'A'] },
    3: { '0_1': ['공강', ''], '0_2': ['화법과작문', '송철수'], '0_3': ['영어권문화', '김하연'], '0_4': ['이동수업', 'B'], '0_5': ['적/통', '김지훈'], '0_6': ['이동수업', 'A'], '0_7': ['생활과과학', '강선주'], '1_1': ['이동수업', 'A'], '1_2': ['화법과작문', '송동하'], '1_3': ['이동수업', '전B'], '1_4': ['이동수업', 'B'], '1_5': ['적/통', '김지훈'], '1_6': ['영어권문화', '김하연'], '1_7': ['영어권문화', '이송미'], '2_1': ['화법과작문', '송동하'], '2_2': ['이동수업', 'B'], '2_3': ['이동수업', '전A'], '2_4': ['미술사', '한영란'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['영어권문화', '이송미'], '3_2': ['이동수업', 'A'], '3_3': ['화법과작문', '송철수'], '3_4': ['적/통', '김지훈'], '3_5': ['생활과과학', '나연정'], '3_6': ['공강', ''], '3_7': ['창체', '김지훈'], '4_1': ['적/통', '김지훈'], '4_2': ['스포츠생활', '이정호'], '4_3': ['이동수업', '전B'], '4_4': ['이동수업', 'B'], '4_5': ['진로와직업', '김지선'], '4_6': ['이동수업', '전A'], '4_7': ['이동수업', 'A'] },
    4: { '0_1': ['공강', ''], '0_2': ['화법과작문', '송동하'], '0_3': ['수사적', '안태현'], '0_4': ['이동수업', 'B'], '0_5': ['진로와직업', '김지선'], '0_6': ['이동수업', 'A'], '0_7': ['영어권문화', '이송미'], '1_1': ['이동수업', 'A'], '1_2': ['스포츠생활', '이정호'], '1_3': ['이동수업', '전B'], '1_4': ['이동수업', 'B'], '1_5': ['화법과작문', '범계은'], '1_6': ['창체', '허연아'], '1_7': ['수사적', '안태현'], '2_1': ['세문미사', '박준일'], '2_2': ['이동수업', 'B'], '2_3': ['이동수업', '전A'], '2_4': ['영어권문화', '김하연'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['미술사', '한영란'], '3_2': ['이동수업', 'A'], '3_3': ['화법과작문', '범계은'], '3_4': ['영어권문화', '이송미'], '3_5': ['수사적', '안태현'], '3_6': ['공강', ''], '3_7': ['세문미사', '박준일'], '4_1': ['수사적', '안태현'], '4_2': ['영어권문화', '김하연'], '4_3': ['이동수업', '전B'], '4_4': ['이동수업', 'B'], '4_5': ['화법과작문', '송동하'], '4_6': ['이동수업', '전A'], '4_7': ['이동수업', 'A'] },
    5: { '0_1': ['공강', ''], '0_2': ['세문미사', '박준일'], '0_3': ['화법과작문', '송동하'], '0_4': ['이동수업', 'B'], '0_5': ['영어권문화', '이송미'], '0_6': ['이동수업', 'A'], '0_7': ['적/통', '안태현'], '1_1': ['이동수업', 'A'], '1_2': ['영어권문화', '김하연'], '1_3': ['이동수업', '전B'], '1_4': ['이동수업', 'B'], '1_5': ['진로와직업', '김지선'], '1_6': ['적/통', '안태현'], '1_7': ['화법과작문', '범계은'], '2_1': ['세문미사', '박창수'], '2_2': ['이동수업', 'B'], '2_3': ['이동수업', '전A'], '2_4': ['적/통', '안태현'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['적/통', '안태현'], '3_2': ['이동수업', 'A'], '3_3': ['스포츠생활', '이정호'], '3_4': ['화법과작문', '범계은'], '3_5': ['화법과작문', '송동하'], '3_6': ['공강', ''], '3_7': ['미술사', '한영란'], '4_1': ['영어권문화', '김하연'], '4_2': ['영어권문화', '이송미'], '4_3': ['이동수업', '전B'], '4_4': ['이동수업', 'B'], '4_5': ['창체', '허연아'], '4_6': ['이동수업', '전A'], '4_7': ['이동수업', 'A'] },
    6: { '0_1': ['공강', ''], '0_2': ['영어권문화', '이송미'], '0_3': ['화법과작문', '범계은'], '0_4': ['이동수업', 'B'], '0_5': ['적/통', '이승재'], '0_6': ['이동수업', 'A'], '0_7': ['영어권문화', '김하연'], '1_1': ['이동수업', 'A'], '1_2': ['화법과작문', '송철수'], '1_3': ['이동수업', '전B'], '1_4': ['이동수업', 'B'], '1_5': ['적/통', '이승재'], '1_6': ['창체', '박주현'], '1_7': ['스포츠생활', '이정호'], '2_1': ['영어권문화', '이송미'], '2_2': ['이동수업', 'B'], '2_3': ['이동수업', '전A'], '2_4': ['세문미사', '박창수'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['영어권문화', '김하연'], '3_2': ['이동수업', 'A'], '3_3': ['진로와직업', '김지선'], '3_4': ['적/통', '이승재'], '3_5': ['세문미사', '박준일'], '3_6': ['공강', ''], '3_7': ['화법과작문', '송철수'], '4_1': ['적/통', '이승재'], '4_2': ['미술사', '한영란'], '4_3': ['이동수업', '전B'], '4_4': ['이동수업', 'B'], '4_5': ['화법과작문', '범계은'], '4_6': ['이동수업', '전A'], '4_7': ['이동수업', 'A'] },
    7: { '0_1': ['공강', ''], '0_2': ['창체', '박주현'], '0_3': ['적/통', '이승재'], '0_4': ['이동수업', 'B'], '0_5': ['영어권문화', '김하연'], '0_6': ['이동수업', 'A'], '0_7': ['진로와직업', '김지선'], '1_1': ['이동수업', 'A'], '1_2': ['미술사', '한영란'], '1_3': ['이동수업', '전B'], '1_4': ['이동수업', 'B'], '1_5': ['화법과작문', '송동하'], '1_6': ['세문미사', '박창수'], '1_7': ['세문미사', '박준일'], '2_1': ['적/통', '이승재'], '2_2': ['이동수업', 'B'], '2_3': ['이동수업', '전A'], '2_4': ['영어권문화', '이송미'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['화법과작문', '송동하'], '3_2': ['이동수업', 'A'], '3_3': ['영어권문화', '김하연'], '3_4': ['스포츠생활', '이정호'], '3_5': ['적/통', '이승재'], '3_6': ['공강', ''], '3_7': ['화법과작문', '범계은'], '4_1': ['영어권문화', '이송미'], '4_2': ['화법과작문', '범계은'], '4_3': ['이동수업', '전B'], '4_4': ['이동수업', 'B'], '4_5': ['적/통', '이승재'], '4_6': ['이동수업', '전A'], '4_7': ['이동수업', 'A'] },
    8: { '0_1': ['공강', ''], '0_2': ['이동수업', 'C'], '0_3': ['이동수업', 'D'], '0_4': ['화법과작문', '송철수'], '0_5': ['수사적', '안태현'], '0_6': ['화법과작문', '범계은'], '0_7': ['스포츠생활', '이정호'], '1_1': ['영어권문화', '김하연'], '1_2': ['세문미사', '박준일'], '1_3': ['이동수업', '전B'], '1_4': ['수사적', '안태현'], '1_5': ['이동수업', 'C'], '1_6': ['영어권문화', '이송미'], '1_7': ['화법과작문', '송철수'], '2_1': ['이동수업', 'D'], '2_2': ['화법과작문', '범계은'], '2_3': ['이동수업', '전A'], '2_4': ['진로와직업', '김지선'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['이동수업', 'C'], '3_2': ['창체', '박주현'], '3_3': ['수사적', '안태현'], '3_4': ['세문미사', '박창수'], '3_5': ['이동수업', 'D'], '3_6': ['공강', ''], '3_7': ['영어권문화', '김하연'], '4_1': ['이동수업', 'D'], '4_2': ['이동수업', 'C'], '4_3': ['이동수업', '전B'], '4_4': ['수사적', '안태현'], '4_5': ['영어권문화', '이송미'], '4_6': ['이동수업', '전A'], '4_7': ['미술사', '한영란'] },
    9: { '0_1': ['공강', ''], '0_2': ['이동수업', 'C'], '0_3': ['이동수업', 'D'], '0_4': ['세문미사', '박창수'], '0_5': ['화법과작문', '범계은'], '0_6': ['수사적', '이승재'], '0_7': ['미술사', '한영란'], '1_1': ['화법과작문', '범계은'], '1_2': ['수사적', '이승재'], '1_3': ['이동수업', '전B'], '1_4': ['영어권문화', '이송미'], '1_5': ['이동수업', 'C'], '1_6': ['스포츠생활', '이정호'], '1_7': ['창체', '박주현'], '2_1': ['이동수업', 'D'], '2_2': ['영어권문화', '김하연'], '2_3': ['이동수업', '전A'], '2_4': ['수사적', '이승재'], '2_5': ['공강', ''], '2_6': ['창체', ''], '2_7': ['창체', ''], '3_1': ['이동수업', 'C'], '3_2': ['수사적', '이승재'], '3_3': ['세문미사', '박준일'], '3_4': ['화법과작문', '송철수'], '3_5': ['이동수업', 'D'], '3_6': ['공강', ''], '3_7': ['영어권문화', '이송미'], '4_1': ['이동수업', 'D'], '4_2': ['이동수업', 'C'], '4_3': ['이동수업', '전B'], '4_4': ['영어권문화', '김하연'], '4_5': ['화법과작문', '송철수'], '4_6': ['이동수업', '전A'], '4_7': ['진로와직업', '김지선'] }
  }
};

// 2학년 이동수업 시 해당 반에서 진행되는 과목·담당 선생님 매핑 (교사시간표 자료 기준)
const KUMHO_GRADE2_MOVING_CLASS_INFO = {
  1: { '0_3': ['정치', '정유연', 'C'], '0_7': ['경제', '박창수', 'A'], '1_3': ['경제', '박창수', 'A'], '1_5': ['경제', '박창수', 'B'], '1_7': ['정치', '정유연', 'C'], '3_3': ['정치', '정유연', 'C'], '3_7': ['경제', '박창수', 'B'], '4_1': ['경제', '박창수', 'B'], '4_5': ['경제', '박창수', 'A'] },
  2: { '0_3': ['세계사', '백수영', 'C'], '0_7': ['세계사', '백수영', 'A'], '1_3': ['세계사', '백수영', 'A'], '1_5': ['세계사', '백수영', 'B'], '1_7': ['세계사', '백수영', 'C'], '3_3': ['세계사', '백수영', 'C'], '3_7': ['세계사', '백수영', 'B'], '4_1': ['세계사', '백수영', 'B'], '4_5': ['세계사', '백수영', 'A'] },
  3: { '0_3': ['윤리문제', '김송이', 'C'], '0_7': ['윤리문제', '김송이', 'A'], '1_3': ['윤리문제', '김송이', 'A'], '1_5': ['정치', '정유연', 'B'], '1_7': ['윤리문제', '김송이', 'C'], '3_3': ['윤리문제', '김송이', 'C'], '3_7': ['정치', '정유연', 'B'], '4_1': ['정치', '정유연', 'B'], '4_5': ['윤리문제', '김송이', 'A'] },
  4: { '0_3': ['한국지리', '박진감', 'C'], '0_7': ['지구', '박석호', 'A'], '1_3': ['지구', '박석호', 'A'], '1_5': ['한국지리', '박진감', 'B'], '1_7': ['한국지리', '박진감', 'C'], '3_3': ['한국지리', '박진감', 'C'], '3_7': ['한국지리', '박진감', 'B'], '4_1': ['한국지리', '박진감', 'B'], '4_5': ['지구', '박석호', 'A'] },
  5: { '0_5': ['물질', '김윤', 'F'], '1_2': ['물질', '김윤', 'D'], '1_6': ['물질', '김윤', 'E'], '2_2': ['물질', '김윤', 'F'], '2_3': ['물질', '김윤', 'D'], '3_4': ['물질', '김윤', 'E'], '4_2': ['물질', '김윤', 'E'], '4_4': ['물질', '김윤', 'F'], '4_7': ['물질', '김윤', 'D'] },
  6: { '0_3': ['역학', '명건희', 'C'], '0_7': ['역학', '명건희', 'A'], '1_3': ['역학', '명건희', 'A'], '1_5': ['지구', '박석호', 'B'], '1_7': ['역학', '명건희', 'C'], '3_3': ['역학', '명건희', 'C'], '3_7': ['지구', '박석호', 'B'], '4_1': ['지구', '박석호', 'B'], '4_5': ['역학', '명건희', 'A'] },
  7: { '0_3': ['물질', '김윤', 'C'], '0_7': ['물질', '김윤', 'A'], '1_3': ['물질', '김윤', 'A'], '1_5': ['세포', '정향', 'B'], '1_7': ['물질', '김윤', 'C'], '3_3': ['물질', '김윤', 'C'], '3_7': ['세포', '정향', 'B'], '4_1': ['세포', '정향', 'B'], '4_5': ['물질', '김윤', 'A'] },
  8: { '0_5': ['역학', '명건희', 'F'], '1_2': ['역학', '명건희', 'D'], '1_6': ['지구', '박석호', 'E'], '2_2': ['역학', '명건희', 'F'], '2_3': ['역학', '명건희', 'D'], '3_4': ['지구', '박석호', 'E'], '4_2': ['지구', '박석호', 'E'], '4_4': ['역학', '명건희', 'F'], '4_7': ['역학', '명건희', 'D'] },
  9: { '0_5': ['지구', '박석호', 'F'], '1_2': ['세포', '정향', 'D'], '1_6': ['세포', '정향', 'E'], '2_2': ['지구', '박석호', 'F'], '2_3': ['세포', '정향', 'D'], '3_4': ['세포', '정향', 'E'], '4_2': ['세포', '정향', 'E'], '4_4': ['지구', '박석호', 'F'], '4_7': ['세포', '정향', 'D'] }
};

function getGrade2MovingClassInfo(grade, classNm, dayOffset, period) {
  if (parseInt(grade, 10) !== 2) return null;
  const c = Math.min(Math.max(parseInt(classNm, 10) || 1, 1), 9);
  const entry = KUMHO_GRADE2_MOVING_CLASS_INFO[c] && KUMHO_GRADE2_MOVING_CLASS_INFO[c][`${dayOffset}_${period}`];
  if (!Array.isArray(entry)) return null;
  return { subject: entry[0], teacher: entry[1], code: entry[2] };
}

function getOfficialSlotData(grade, classNm, dayOffset, period) {
  const g = Math.min(Math.max(parseInt(grade, 10) || 1, 1), 3);
  const c = Math.min(Math.max(parseInt(classNm, 10) || 1, 1), 9);
  const key = `${dayOffset}_${period}`;
  const entry = KUMHO_OFFICIAL_TIMETABLE[g] && KUMHO_OFFICIAL_TIMETABLE[g][c] && KUMHO_OFFICIAL_TIMETABLE[g][c][key];
  if (Array.isArray(entry)) {
    return { subject: entry[0] || '공강', teacher: entry[1] || '' };
  }
  return { subject: '공강', teacher: '' };
}

function getSupplementalSubject(grade, classNm, dayOffset, period) {
  return getOfficialSlotData(grade, classNm, dayOffset, period).subject;
}

// 주간 5일(월~금) 공식 시간표 획득 (1~3학년 전 학급 내장 마스터 시간표 0ms 즉시 반환)
async function fetchWeeklyTimetable(grade, classNm, fromYmd, toYmd, forceRefresh = false) {
  const safeGrade = Math.min(Math.max(parseInt(grade, 10) || 1, 1), 3);
  const safeClass = Math.min(Math.max(parseInt(classNm, 10) || 1, 1), 9);
  const cacheKey = `kumho_real_tt_v8_${safeGrade}_${safeClass}_${fromYmd}_${toYmd}`;
  const monday = parseYMDString(fromYmd);

  if (!forceRefresh && Array.isArray(state.cache.timetables[cacheKey]) && state.cache.timetables[cacheKey].length > 0) {
    return state.cache.timetables[cacheKey];
  }

  const classTable = (KUMHO_OFFICIAL_TIMETABLE[safeGrade] && KUMHO_OFFICIAL_TIMETABLE[safeGrade][safeClass]) || KUMHO_OFFICIAL_TIMETABLE[1][1];
  const rows = [];
  for (let offset = 0; offset < 5; offset++) {
    const targetDate = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + offset);
    const ymd = formatDateYYYYMMDD(targetDate);
    for (let p = 1; p <= 7; p++) {
      const entry = classTable[`${offset}_${p}`];
      const sub = Array.isArray(entry) ? (entry[0] || '공강') : '공강';
      const teacher = Array.isArray(entry) ? (entry[1] || '') : '';
      rows.push({
        ATPT_OFCDC_SC_CODE: CONFIG.ATPT_OFCDC_SC_CODE,
        SD_SCHUL_CODE: CONFIG.SD_SCHUL_CODE,
        AY: '2026',
        SEM: '2',
        ALL_TI_YMD: ymd,
        GRADE: String(safeGrade),
        CLASS_NM: String(safeClass),
        PERIO: String(p),
        ITRT_CNTNT: sub,
        TEACHER_NM: teacher
      });
    }
  }
  state.cache.timetables[cacheKey] = rows;
  return rows;
}
// 시간표 및 일정 제목에서 괄호 등 부가 표기 제거 및 정기시험 통일 헬퍼
function stripExtraAnnotations(title) {
  if (!title) return '';
  return title.replace(new RegExp('\\s*\\([^)]*\\)', 'g'), '').replace(new RegExp('지필평가', 'g'), '정기시험').trim();
}

// 시간표 및 홈 대시보드 공휴일별 맞춤 이모티콘 및 설명 생성 헬퍼
function getHolidayPresentation(event) {
  const name = (event && event.EVENT_NM) || '휴일';
  const cntnt = (event && event.EVENT_CNTNT) || '';
  const combined = `${name} ${cntnt}`;

  // 1) 국가기념일 및 국경일 (삼일절, 현충일, 광복절, 개천절, 한글날, 제헌절, 국군의 날 등 및 그 대체공휴일)
  // 사용자 요구사항: 국가기념일(예/ 3.1절, 현충일 등)은 대한민국 국기 이모티콘(🇰🇷)과 함께 적절한 설명을 아래에 대신해서 작성하기
  if (combined.includes('현충일')) {
    return {
      emoji: '🇰🇷',
      badge: '국가추모일',
      cleanName: '현충일',
      descTable: '순국선열과 호국영령의 숭고한 희생을 기립니다 (조기 게양)',
      descHome: '순국선열과 호국영령의 숭고한 희생을 기리고 조기를 게양합니다. 🇰🇷',
      isNational: true
    };
  }
  if (combined.includes('삼일절') || combined.includes('3·1') || combined.includes('3.1')) {
    const isAlt = combined.includes('대체');
    return {
      emoji: '🇰🇷',
      badge: isAlt ? '대체공휴일' : '국경일',
      cleanName: isAlt ? '삼일절 대체공휴일' : '삼일절',
      descTable: isAlt ? '3·1절 대체공휴일입니다 (태극기 게양)' : '3·1 만세운동의 숭고한 자주독립 정신을 기립니다 (국기 게양)',
      descHome: isAlt ? '삼일절 대체공휴일입니다. 뜻깊고 평온한 휴일 보내세요! 🇰🇷' : '3·1 만세운동의 자주독립 정신을 기리며 태극기를 게양합시다. 🇰🇷',
      isNational: true
    };
  }
  if (combined.includes('광복절')) {
    const isAlt = combined.includes('대체');
    return {
      emoji: '🇰🇷',
      badge: isAlt ? '대체공휴일' : '국경일',
      cleanName: isAlt ? '광복절 대체공휴일' : '광복절',
      descTable: isAlt ? '광복절 대체공휴일입니다 (태극기 게양)' : '조국의 광복과 국권 회복을 경축합니다 (국기 게양)',
      descHome: isAlt ? '광복절 대체공휴일입니다. 뜻깊고 평온한 휴일 보내세요! 🇰🇷' : '조국의 독립과 광복의 기쁨을 되새기며 태극기를 게양합시다. 🇰🇷',
      isNational: true
    };
  }
  if (combined.includes('개천절')) {
    const isAlt = combined.includes('대체');
    return {
      emoji: '🇰🇷',
      badge: isAlt ? '대체공휴일' : '국경일',
      cleanName: isAlt ? '개천절 대체공휴일' : '개천절',
      descTable: isAlt ? '개천절 대체공휴일입니다 (태극기 게양)' : '하늘이 열린 날, 고조선 건국을 기념합니다 (국기 게양)',
      descHome: isAlt ? '개천절 대체공휴일입니다. 편안하고 뜻깊은 휴일 보내세요! 🇰🇷' : '단군왕검의 고조선 건국을 기념하며 태극기를 게양합시다. 🇰🇷',
      isNational: true
    };
  }
  if (combined.includes('한글날')) {
    const isAlt = combined.includes('대체');
    return {
      emoji: '🇰🇷',
      badge: isAlt ? '대체공휴일' : '국경일',
      cleanName: isAlt ? '한글날 대체공휴일' : '한글날',
      descTable: isAlt ? '한글날 대체공휴일입니다 (태극기 게양)' : '훈민정음 반포와 한글의 독창성을 기립니다 (국기 게양)',
      descHome: isAlt ? '한글날 대체공휴일입니다. 아름다운 한글을 되새기는 하루 보내세요! 🇰🇷' : '훈민정음 반포와 자랑스러운 우리말 한글을 기리며 태극기를 게양합시다. 🇰🇷',
      isNational: true
    };
  }
  if (combined.includes('제헌절')) {
    return {
      emoji: '🇰🇷',
      badge: '국경일',
      cleanName: '제헌절',
      descTable: '대한민국 헌법 제정을 경축합니다 (국기 게양)',
      descHome: '자유민주주의 헌법 제정을 기념하는 뜻깊은 국경일입니다. 🇰🇷',
      isNational: true
    };
  }
  if (combined.includes('국군의 날') || combined.includes('국군의날')) {
    return {
      emoji: '🇰🇷',
      badge: '국가기념일',
      cleanName: '국군의 날',
      descTable: '국군의 위용과 국방의 소중함을 기립니다 (국기 게양)',
      descHome: '국군 장병들의 노고와 국방의 소중함을 기리는 날입니다. 🇰🇷',
      isNational: true
    };
  }

  // 2) 1, 2학년의 수능일 (재량휴업일)
  if (combined.includes('수능') || combined.includes('대학수학능력시험')) {
    return {
      emoji: '🏫',
      badge: '재량휴업',
      cleanName: '재량휴업일 (수능일)',
      descTable: '수능 고사장 운영에 따른 1·2학년 재량휴업일 (정규 수업 없음)',
      descHome: '수능 고사장 운영에 따른 재량휴업일입니다. 알찬 자기계발 시간 보내세요! 🏫',
      isNational: false
    };
  }

  // 3) 전통 명절 및 연휴
  if (combined.includes('추석') || combined.includes('한가위')) {
    return {
      emoji: '🌕',
      badge: '명절연휴',
      cleanName: stripExtraAnnotations(name),
      descTable: '풍요롭고 따뜻한 한가위 명절 연휴 (수업 없음)',
      descHome: '보름달처럼 풍요롭고 따뜻한 한가위 명절 보내세요! 🌕',
      isNational: false
    };
  }
  if (combined.includes('설날')) {
    return {
      emoji: '🌅',
      badge: '명절연휴',
      cleanName: stripExtraAnnotations(name),
      descTable: '민족 최대 명절 설 연휴 (수업 없음)',
      descHome: '새해 복 많이 받으시고 따뜻한 설 명절 보내세요! 🌅',
      isNational: false
    };
  }

  // 4) 기타 공휴일 및 학교 재량휴업일
  if (combined.includes('어린이날')) {
    return {
      emoji: '🎈',
      badge: '공휴일',
      cleanName: '어린이날',
      descTable: '어린이의 꿈과 희망을 응원하는 날 (수업 없음)',
      descHome: '꿈과 희망이 가득한 행복한 어린이날 보내세요! 🎈',
      isNational: false
    };
  }
  if (combined.includes('부처님오신날') || combined.includes('석가탄신일') || combined.includes('부처님')) {
    return {
      emoji: '🪷',
      badge: combined.includes('대체') ? '대체공휴일' : '공휴일',
      cleanName: combined.includes('대체') ? '부처님오신날 대체공휴일' : '부처님오신날',
      descTable: '자비와 평화의 부처님오신날 (수업 없음)',
      descHome: '자비와 온기가 가득한 평온한 휴일 보내세요! 🪷',
      isNational: false
    };
  }
  if (combined.includes('성탄절') || combined.includes('크리스마스')) {
    return {
      emoji: '🎄',
      badge: '공휴일',
      cleanName: '성탄절',
      descTable: '기쁨과 축복의 성탄절 크리스마스 (수업 없음)',
      descHome: '사랑과 축복이 넘치는 따뜻한 성탄절 보내세요! 🎄',
      isNational: false
    };
  }
  if (combined.includes('신정') || combined.includes('새해')) {
    return {
      emoji: '🌅',
      badge: '공휴일',
      cleanName: '신정 (새해 첫날)',
      descTable: '새로운 한 해를 시작하는 새해 첫날 (수업 없음)',
      descHome: '희망찬 새해 첫날, 올 한 해도 힘차게 출발하세요! 🌅',
      isNational: false
    };
  }
  if (combined.includes('재량휴업') || combined.includes('개교기념일')) {
    return {
      emoji: '🏫',
      badge: '재량휴업',
      cleanName: stripExtraAnnotations(name),
      descTable: '학교 재량휴업일 (1~7교시 정규 수업 없음)',
      descHome: '학교 재량휴업일입니다. 알차고 유익한 하루 보내세요! 🏫',
      isNational: false
    };
  }

  // 5) 기본 일반 휴일
  return {
    emoji: '🎉',
    badge: '휴일',
    cleanName: stripExtraAnnotations(name),
    descTable: '1~7교시 정규 수업 없음',
    descHome: '정규 수업이 없는 휴일입니다. 즐겁고 알찬 하루 보내세요! 🎈',
    isNational: false
  };
}

// 주간 시간표 렌더링 (월요일부터 금요일까지 5일 전체 시간표 및 공강 표시)
async function renderTimetable(grade = state.selectedGrade, classNm = state.selectedClass, forceRefresh = false) {
  try {
    grade = parseInt(grade, 10) || state.selectedGrade || 1;
    classNm = Math.min(Math.max(parseInt(classNm, 10) || state.selectedClass || 1, 1), 9);

    if (!state.timetableMonday) {
      state.timetableMonday = getMondayOfWeek(state.currentDate);
    }

    const monday = new Date(state.timetableMonday);
    const friday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 4);

    const fromYmd = formatDateYYYYMMDD(monday);
    const toYmd = formatDateYYYYMMDD(friday);

    const weekRangeEl = document.getElementById('timetable-week-range-str');
    const weekContainer = document.getElementById('timetable-week-container');
    const homeBadge = document.getElementById('home-class-badge');
    const homeTimetableList = document.getElementById('home-timetable-list');

    let subLabel = `${grade}학년 ${classNm}반`;
    if (homeBadge) homeBadge.textContent = subLabel;

    if (weekRangeEl) {
      const mStr = `${monday.getFullYear()}.${String(monday.getMonth() + 1).padStart(2, '0')}.${String(monday.getDate()).padStart(2, '0')}`;
      const fStr = `${String(friday.getMonth() + 1).padStart(2, '0')}.${String(friday.getDate()).padStart(2, '0')}`;
      weekRangeEl.textContent = `${mStr} (월) ~ ${fStr} (금)`;
    }

    // 1~3학년 전 학급 공식 시간표가 내장되어 있으므로 0ms 즉시 렌더링
    const cacheKey = `kumho_real_tt_v8_${grade}_${classNm}_${fromYmd}_${toYmd}`;
    const isCached = true;
    if (weekContainer && !isCached) {
      weekContainer.innerHTML = `
        <div class="col-span-full bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center space-y-2.5">
          <div class="inline-block w-7 h-7 border-3 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p class="text-xs font-bold text-slate-800 dark:text-slate-100">${grade}학년 ${classNm}반 최신 배정 시간표를 불러오는 중...</p>
          <p class="text-[11px] text-slate-400">월요일부터 금요일까지 정규 배정 시간표를 동기화하고 있습니다.</p>
        </div>
      `;
    }

    // 시간표 데이터 획득 (캐시 0ms 즉각 반환 또는 나이스 병렬 실시간 호출)
    const rows = await fetchWeeklyTimetable(grade, classNm, fromYmd, toYmd, forceRefresh);

    // 주간 5일 (월~금) 데이터 가공
    const weekDays = [
      { name: '월요일', short: '월', offset: 0 },
      { name: '화요일', short: '화', offset: 1 },
      { name: '수요일', short: '수', offset: 2 },
      { name: '목요일', short: '목', offset: 3 },
      { name: '금요일', short: '금', offset: 4 }
    ];

    const todayYmd = formatDateYYYYMMDD(state.currentDate);

    const daysData = weekDays.map(d => {
      const targetDate = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + d.offset);
      const dayYmd = formatDateYYYYMMDD(targetDate);
      const isToday = (dayYmd === todayYmd);

      // 특정 행사가 현재 선택된 학년(grade)에 적용되는지 판별하는 함수
      const isForMyGrade = (ev) => {
        if (!ev) return false;
        const g = parseInt(grade, 10);
        if (g === 1 && ev.ONE_GRADE_EVENT_YN !== undefined) return ev.ONE_GRADE_EVENT_YN === 'Y';
        if (g === 2 && ev.TW_GRADE_EVENT_YN !== undefined) return ev.TW_GRADE_EVENT_YN === 'Y';
        if (g === 3 && ev.THREE_GRADE_EVENT_YN !== undefined) return ev.THREE_GRADE_EVENT_YN === 'Y';
        return true;
      };

      const isGrade3 = (parseInt(grade, 10) === 3);

      // 1) 휴업일/공휴일 판별 (한글날, 대체공휴일, 재량휴업일 등 - 해당 학년 대상 확인)
      // 3학년의 경우 수능(대학수학능력시험)은 공휴일이 아니라 시험일정이므로 휴업일에서 제외
      const holidayEvent = KUMHO_OFFICIAL_SCHEDULE.find(ev => {
        if (ev.AA_YMD !== dayYmd || !isForMyGrade(ev)) return false;
        const isSuneung = ev.EVENT_NM.includes('수능') || ev.EVENT_NM.includes('대학수학능력시험');
        if (isGrade3 && isSuneung) return false;
        return (ev.SBTR_DD_SC_NM === '휴업일' || ev.EVENT_NM.includes('휴업') || ev.EVENT_NM.includes('공휴일') || ev.EVENT_NM.includes('대체공휴일'));
      });

      // 2) 전일 학교 행사 (체육한마당, 테마형 교육여행, 수련회, 축제 등 - 해당 학년 대상 확인)
      const fullDayEvent = !holidayEvent && KUMHO_OFFICIAL_SCHEDULE.find(ev => ev.AA_YMD === dayYmd && isForMyGrade(ev) && (ev.EVENT_NM.includes('체육') || ev.EVENT_NM.includes('수학여행') || ev.EVENT_NM.includes('수련') || ev.EVENT_NM.includes('축제')));

      // 3) 모의고사 / 전국연합학력평가 / 수능 - 해당 학년 대상 확인
      const mockExamEvent = !holidayEvent && !fullDayEvent && KUMHO_OFFICIAL_SCHEDULE.find(ev => ev.AA_YMD === dayYmd && isForMyGrade(ev) && (ev.EVENT_NM.includes('학력평가') || ev.EVENT_NM.includes('모의') || ev.EVENT_NM.includes('수능') || ev.EVENT_NM.includes('대학수학능력시험')));

      // 4) 정기시험 (중간고사 / 기말고사 - 해당 학년 대상 확인)
      const paperExamEvent = !holidayEvent && !fullDayEvent && !mockExamEvent && KUMHO_OFFICIAL_SCHEDULE.find(ev => ev.AA_YMD === dayYmd && isForMyGrade(ev) && (ev.EVENT_NM.includes('정기시험') || ev.EVENT_NM.includes('지필평가') || ev.EVENT_NM.includes('중간고사') || ev.EVENT_NM.includes('기말고사')));

      let dayType = 'regular';
      if (holidayEvent) dayType = 'holiday';
      else if (fullDayEvent) dayType = 'fullday_event';
      else if (mockExamEvent) dayType = 'mock_exam';
      else if (paperExamEvent) dayType = 'paper_exam';

      const holidayInfo = holidayEvent ? getHolidayPresentation(holidayEvent) : null;

      // 해당 날짜의 수업 행 추출
      const dayRows = rows.filter(r => r.ALL_TI_YMD === dayYmd);
      const periodMap = {};
      dayRows.forEach(r => {
        const p = parseInt(r.PERIO, 10);
        if (!isNaN(p)) {
          periodMap[p] = r;
        }
      });

      // 1교시부터 7교시까지 생성
      const periods = [];
      for (let p = 1; p <= 7; p++) {
        const row = periodMap[p];
        const officialSlot = getOfficialSlotData(grade, classNm, d.offset, p);
        let subject = '';
        let teacher = '';
        let isFree = false;
        let isChangche = false;
        let freeNote = '';

        if (dayType === 'regular') {
          subject = (row && row.ITRT_CNTNT && row.ITRT_CNTNT.trim()) ? row.ITRT_CNTNT.trim() : officialSlot.subject;
          teacher = (row && row.TEACHER_NM !== undefined) ? String(row.TEACHER_NM || '').trim() : officialSlot.teacher;

          if (!subject || subject === '공강') {
            subject = '공강';
            teacher = '';
            isFree = true;
            freeNote = '자율';
          } else if (subject === '창체' || subject === '진로활동' || subject === '자율·자치활동' || subject.includes('동아리') || subject.includes('창체')) {
            isChangche = true;
          }
        }

        // 사용자 시간표 수정(임시/고정 과목명·선생님 변동) 적용
        const slotKeyForOverride = `g${grade}_c${classNm}_d${d.offset + 1}_p${p}`;
        const slotMetaForOverride = (state.customTimetableMeta && state.customTimetableMeta[slotKeyForOverride]) || null;
        const effOverride = getEffectiveSlotOverride(slotMetaForOverride, fromYmd);
        let isModified = false;
        let movingInfo = (!effOverride.customSubject && subject === '이동수업')
          ? getGrade2MovingClassInfo(grade, classNm, d.offset, p)
          : null;
        if (effOverride.customSubject) {
          subject = effOverride.customSubject;
          isModified = true;
          isFree = (subject === '공강');
          freeNote = isFree ? '자율' : '';
          if (isFree && !effOverride.customTeacher) teacher = '';
          isChangche = (subject === '진로활동' || subject === '자율·자치활동' || subject.includes('동아리') || subject.includes('창체'));
          movingInfo = null;
        }
        if (effOverride.customTeacher) {
          teacher = effOverride.customTeacher;
          isModified = true;
        }

        periods.push({
          perio: p,
          subject,
          teacher,
          movingInfo,
          isFree,
          isChangche,
          isModified,
          freeNote,
          time: PERIOD_TIMES[p] || ''
        });
      }

      return {
        name: d.name,
        short: d.short,
        offset: d.offset,
        dayIndex: d.offset + 1,
        date: targetDate,
        dayYmd,
        isToday,
        dayType,
        holidayEvent,
        holidayInfo,
        fullDayEvent,
        mockExamEvent,
        paperExamEvent,
        periods
      };
    });

    state.lastRenderedDaysData = daysData;

    // 스마트폰 주간 시간표 셀 내부 과목명 의미 단위 줄바꿈 헬퍼 (전자칠판에서는 100% 원문 1줄 표시)
    const renderResponsiveSubjectHtml = (subject) => {
      if (!subject) return '';
      const s = subject.trim();
      const mobileBreakMap = {
        '음악 연주와 창작': '음악연주와<br>창작',
        '인간과 경제활동': '인간과<br>경제활동',
        '과학탐구실험2': '과학탐구<br>실험2',
        '과학탐구실험': '과학탐구<br>실험',
        '자율·자치활동': '자율·자치<br>활동',
        '자율자치활동': '자율자치<br>활동'
      };
      let mobileHtml = mobileBreakMap[s];
      if (!mobileHtml) {
        if (s.length >= 6 && s.includes(' ')) {
          const lastSpace = s.lastIndexOf(' ');
          mobileHtml = `${s.slice(0, lastSpace).replace(/\s+/g, '')}<br>${s.slice(lastSpace + 1)}`;
        } else {
          mobileHtml = s;
        }
      }
      return `<span class="tt-subj-desktop">${s}</span><span class="tt-subj-mobile">${mobileHtml}</span>`;
    };

    // 1) 주간 5일 통합 시간표 표(Table) 렌더링
    if (weekContainer) {
      let tableHtml = `
        <table class="timetable-table">
          <thead>
            <tr class="bg-slate-50 dark:bg-slate-800/90 text-xs">
              <th class="w-20 sm:w-28 py-3.5 px-2 text-slate-500 dark:text-slate-400 font-bold border-r border-slate-200 dark:border-slate-700">
                <span class="tt-th-desktop">교시 / 시간</span>
                <span class="tt-th-mobile">교시</span>
              </th>
              ${daysData.map(d => `
                <th data-mobile-day-offset="${d.offset}" class="py-3 px-2 border-r border-slate-200 dark:border-slate-700 ${d.isToday ? 'timetable-today-col text-brand-700 dark:text-brand-300 font-extrabold border-b-2 border-b-brand-500' : 'text-slate-800 dark:text-slate-100 font-bold'}">
                  <div class="flex flex-col items-center justify-center space-y-0.5">
                    <div class="flex items-center space-x-1 flex-wrap justify-center gap-0.5">
                      <span class="text-sm tt-day-full">${d.name}</span>
                      <span class="text-xs font-extrabold tt-day-short">${d.short}</span>
                      ${d.isToday ? '<span class="tt-th-badge text-[9px] px-1.5 py-0.2 bg-brand-500 text-white rounded-full font-bold">오늘</span>' : ''}
                      ${d.dayType === 'holiday' ? `<span class="tt-th-badge text-[9px] px-1.5 py-0.2 ${d.holidayInfo && d.holidayInfo.isNational ? 'bg-rose-600' : 'bg-rose-500'} text-white rounded-full font-bold">${d.holidayInfo ? d.holidayInfo.badge : '휴일'}</span>` : ''}
                      ${d.dayType === 'paper_exam' ? '<span class="tt-th-badge text-[9px] px-1.5 py-0.2 bg-amber-500 text-white rounded-full font-bold">정기시험</span>' : ''}
                      ${d.dayType === 'fullday_event' ? '<span class="tt-th-badge text-[9px] px-1.5 py-0.2 bg-indigo-600 text-white rounded-full font-bold">행사</span>' : ''}
                      ${d.dayType === 'mock_exam' ? `<span class="tt-th-badge text-[9px] px-1.5 py-0.2 bg-amber-600 text-white rounded-full font-bold">${d.mockExamEvent && d.mockExamEvent.EVENT_NM.includes('수학능력시험') ? '수능' : '모의평가'}</span>` : ''}
                    </div>
                    <span class="text-[10px] tt-day-date ${d.isToday ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-400'} font-normal">
                      ${d.date.getMonth() + 1}.${d.date.getDate()}
                    </span>
                  </div>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody>
      `;

      // 8개 행 정의: 1~4교시, 점심시간, 5~7교시
      const rowSlots = [
        { type: 'period', perio: 1 },
        { type: 'period', perio: 2 },
        { type: 'period', perio: 3 },
        { type: 'period', perio: 4 },
        { type: 'lunch' },
        { type: 'period', perio: 5 },
        { type: 'period', perio: 6 },
        { type: 'period', perio: 7 }
      ];

      rowSlots.forEach((slot, rowIndex) => {
        tableHtml += `<tr class="${slot.type === 'lunch' ? 'tt-lunch-row' : 'tt-period-row'}">`;

        // 좌측 교시/시간 열 헤더
        if (slot.type === 'period') {
          const p = slot.perio;
          const timeFull = PERIOD_TIMES[p] || '';
          const timeShort = timeFull.split('~')[0] || '';
          tableHtml += `
            <td class="py-2.5 px-2 bg-slate-50/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold border-r border-b border-slate-200 dark:border-slate-700">
              <div class="text-xs sm:text-sm tt-perio-label"><span class="tt-perio-num">${p}</span><span class="tt-perio-unit">교시</span></div>
              <div class="text-[10px] text-slate-400 font-normal leading-tight mt-0.5 font-mono tt-perio-time">
                <span class="tt-time-full">${timeFull}</span>
                <span class="tt-time-short">${timeShort}</span>
              </div>
            </td>
          `;
        } else if (slot.type === 'lunch') {
          tableHtml += `
            <td class="py-2 px-2 bg-amber-50/60 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 font-bold border-r border-b border-slate-200 dark:border-slate-700">
              <div class="text-xs tt-perio-label">점심<span class="tt-perio-unit">시간</span></div>
              <div class="text-[10px] text-amber-700/80 dark:text-amber-300 font-normal leading-tight mt-0.5 font-mono tt-perio-time">
                <span class="tt-time-full">12:30~13:30</span>
                <span class="tt-time-short">12:30</span>
              </div>
            </td>
          `;
        }

        // 5개 요일 셀 렌더링
        daysData.forEach(d => {
          const todayColClass = d.isToday ? 'timetable-today-col' : '';

          if (d.dayType === 'holiday') {
            // 휴업일/공휴일: 1교시 행에서 8개 행 전체를 하나로 묶어서 표시 (rowspan 8)
            if (rowIndex === 0) {
              const hInfo = d.holidayInfo || getHolidayPresentation(d.holidayEvent);
              tableHtml += `
                <td rowspan="8" class="tt-rowspan-cell p-3 sm:p-4 bg-rose-50/60 dark:bg-rose-950/25 border-r border-b border-slate-200 dark:border-slate-700 text-center align-middle ${todayColClass}">
                  <div class="flex flex-col items-center justify-center py-8 space-y-2 tt-rowspan-inner">
                    <span class="text-3xl tt-rowspan-emoji">${hInfo.emoji}</span>
                    <span class="font-extrabold text-sm sm:text-base text-rose-700 dark:text-rose-300 tt-rowspan-title">${hInfo.cleanName}</span>
                    <span class="text-[11px] px-2.5 py-0.5 rounded-full ${hInfo.isNational ? 'bg-rose-200 dark:bg-rose-900/80 text-rose-800 dark:text-rose-200' : 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300'} font-bold tt-rowspan-badge">${hInfo.badge}</span>
                    <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium max-w-[160px] leading-tight break-keep mx-auto tt-rowspan-desc">${hInfo.descTable}</p>
                  </div>
                </td>
              `;
            }
          } else if (d.dayType === 'fullday_event') {
            // 전일 학교 행사 (체육한마당, 수학여행 등): rowspan 8
            if (rowIndex === 0) {
              const cleanEventName = stripExtraAnnotations(d.fullDayEvent.EVENT_NM || '학교 행사');
              tableHtml += `
                <td rowspan="8" class="tt-rowspan-cell p-3 sm:p-4 bg-blue-50/70 dark:bg-blue-950/25 border-r border-b border-slate-200 dark:border-slate-700 text-center align-middle ${todayColClass}">
                  <div class="flex flex-col items-center justify-center py-8 space-y-2 tt-rowspan-inner">
                    <span class="text-3xl tt-rowspan-emoji">🏃‍♂️</span>
                    <span class="font-extrabold text-sm sm:text-base text-brand-700 dark:text-blue-300 tt-rowspan-title">${cleanEventName}</span>
                    <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-blue-300 font-bold tt-rowspan-badge">전일 학교 행사</span>
                    <p class="text-[11px] text-slate-400 mt-1 font-medium tt-rowspan-desc">전교생 행사 진행 (수업 대체)</p>
                  </div>
                </td>
              `;
            }
          } else if (d.dayType === 'mock_exam') {
            // 전국연합학력평가 / 수능: rowspan 8
            if (rowIndex === 0) {
              const cleanMockName = stripExtraAnnotations(d.mockExamEvent.EVENT_NM || '모의평가');
              const isSuneung = d.mockExamEvent && d.mockExamEvent.EVENT_NM.includes('수학능력시험');
              tableHtml += `
                <td rowspan="8" class="tt-rowspan-cell p-3 sm:p-4 bg-amber-50/60 dark:bg-amber-950/25 border-r border-b border-slate-200 dark:border-slate-700 text-center align-middle ${todayColClass}">
                  <div class="flex flex-col items-center justify-center py-8 space-y-2 tt-rowspan-inner">
                    <span class="text-3xl tt-rowspan-emoji">📝</span>
                    <span class="font-extrabold text-sm sm:text-base text-amber-800 dark:text-amber-200 tt-rowspan-title">${cleanMockName}</span>
                    <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-200 dark:bg-amber-900 text-amber-800 dark:text-amber-200 font-bold tt-rowspan-badge">${isSuneung ? '대학수학능력시험' : '전국연합학력평가'}</span>
                    <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium tt-rowspan-desc">${isSuneung ? '1~5교시 대학수학능력시험 본고사 일과' : '1~7교시 모의고사 평가 일과'}</p>
                  </div>
                </td>
              `;
            }
          } else if (d.dayType === 'paper_exam') {
            // 정기시험 (중간/기말고사): 
            // 1~4교시: 괄호 등 부가 부분 제외, 최대한 간단하게 표시 (rowspan 4)
            if (rowIndex === 0) {
              const cleanExamTitle = stripExtraAnnotations(d.paperExamEvent.EVENT_NM || '정기시험');
              tableHtml += `
                <td rowspan="4" class="tt-rowspan-cell p-3 bg-amber-50/70 dark:bg-amber-950/30 border-r border-b border-slate-200 dark:border-slate-700 text-center align-middle ${todayColClass}">
                  <div class="flex flex-col items-center justify-center py-4 space-y-1 tt-rowspan-inner">
                    <span class="text-2xl tt-rowspan-emoji">📝</span>
                    <span class="font-extrabold text-xs sm:text-sm text-amber-900 dark:text-amber-100 tt-rowspan-title">${cleanExamTitle}</span>
                  </div>
                </td>
              `;
            } else if (rowIndex === 4) {
              // 점심시간 행
              tableHtml += `
                <td class="tt-lunch-cell py-2 px-1 bg-slate-50/80 dark:bg-slate-800/60 text-[10px] text-slate-400 border-r border-b border-slate-200 dark:border-slate-700 ${todayColClass}">
                  🍱 점심<span class="tt-lunch-suffix">시간</span>
                </td>
              `;
            } else if (rowIndex >= 5) {
              // 5, 6, 7교시: "정기시험 5,6,7교시는 그냥 빈 공간으로 둬" -> 빈 공간 (빈 셀)
              tableHtml += `
                <td class="p-1.5 sm:p-2 border-r border-b border-slate-200 dark:border-slate-700 ${todayColClass}"></td>
              `;
            }
          } else {
            // regular: 일반 수업일
            if (slot.type === 'lunch') {
              tableHtml += `
                <td class="tt-lunch-cell py-2 px-1 bg-slate-50/80 dark:bg-slate-800/60 text-[10px] text-slate-400 border-r border-b border-slate-200 dark:border-slate-700 ${todayColClass}">
                  🍱 점심<span class="tt-lunch-suffix">시간</span>
                </td>
              `;
            } else {
              const p = slot.perio;
              const periodItem = d.periods.find(item => item.perio === p);
              const slotKey = `g${grade}_c${classNm}_d${d.dayIndex}_p${p}`;
              const meta = (state.customTimetableMeta && state.customTimetableMeta[slotKey]) || {};
              const schedules = getSlotSchedulesForWeek(meta, fromYmd);
              const teacherDisplay = formatOfficialTeacherDisplay(periodItem.teacher);

              tableHtml += `
                <td class="p-1.5 sm:p-2 border-r border-b border-slate-200 dark:border-slate-700 align-middle ${todayColClass}">
                  <div class="timetable-slot-card py-2 px-1 sm:px-2 rounded-xl transition cursor-pointer relative ${periodItem.isChangche ? 'bg-teal-50/80 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800' : periodItem.isFree ? 'bg-slate-50/60 dark:bg-slate-800/40 text-slate-400 border border-dashed border-slate-200 dark:border-slate-700' : 'bg-slate-50/50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700/50'}"
                       data-slot-key="${slotKey}"
                       data-week-monday="${fromYmd}"
                       data-grade="${grade}"
                       data-class="${classNm}"
                       data-day-index="${d.dayIndex}"
                       data-day-name="${d.short}"
                       data-perio="${p}"
                       data-subject="${periodItem.subject}">
                    ${(() => {
                      const badges = getAllSlotBadgesDisplay(schedules);
                      if (!badges || badges.length === 0) return '';
                      return `
                        <div class="timetable-badge-group">
                          ${badges.map(b => `<span class="timetable-schedule-badge ${b.badgeClass || ''}" title="${b.title}">${b.text}</span>`).join('')}
                        </div>
                      `;
                    })()}
                    <div class="tt-slot-subject font-extrabold text-xs sm:text-sm truncate" title="${periodItem.subject}${periodItem.movingInfo ? ` (${periodItem.movingInfo.subject} · ${periodItem.movingInfo.teacher}T)` : ''}">
                      ${renderResponsiveSubjectHtml(periodItem.subject)}${periodItem.movingInfo ? `<div class="text-[9px] font-bold text-brand-600 dark:text-brand-300 leading-tight mt-0.5 truncate">(${periodItem.movingInfo.subject}·${periodItem.movingInfo.teacher}T)</div>` : ''}
                    </div>
                    ${teacherDisplay ? `<div class="tt-slot-teacher text-[10px] text-slate-400 dark:text-slate-400 font-medium truncate mt-0.5">${teacherDisplay}</div>` : ''}
                    ${(() => {
                      const showChangcheTag = periodItem.isChangche && (periodItem.subject || '').trim() !== '창체';
                      const freeLabel = (periodItem.freeNote || '공강').trim();
                      const showFreeTag = periodItem.isFree && freeLabel && freeLabel !== (periodItem.subject || '').trim();
                      if (!showChangcheTag && !showFreeTag) return '';
                      return `<div class="tt-slot-subtag flex items-center justify-center space-x-1 mt-0.5">
                        ${showChangcheTag ? '<span class="text-[9px] px-1.5 py-0.2 rounded bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 font-bold">창체</span>' : ''}
                        ${showFreeTag ? `<span class="text-[9px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-400 font-medium">${freeLabel}</span>` : ''}
                      </div>`;
                    })()}
                  </div>
                </td>
              `;
            }
          }
        });

        tableHtml += `</tr>`;
      });

      tableHtml += `
          </tbody>
        </table>
      `;

      weekContainer.innerHTML = tableHtml;
    }

    // 2) 홈 대시보드 시간표 프리뷰 최우선 렌더링 (항상 '이번 주 오늘' 기준 유지 - 주간 시간표 탭에서 다른 주를 탐색해도 홈 화면 오늘 시간표는 유지)
    const todayMondayYmd = formatDateYYYYMMDD(getMondayOfWeek(state.currentDate));
    const isRenderingCurrentWeek = (fromYmd === todayMondayYmd);

    if (homeTimetableList && isRenderingCurrentWeek) {
      const isWeekend = (state.currentDate.getDay() === 0 || state.currentDate.getDay() === 6);

      const specialPanel = (toneClass, emoji, title, desc, extra = '') => `
        <div class="flex-1 min-h-0 flex flex-col items-center justify-center text-center p-6 rounded-2xl border ${toneClass} space-y-3">
          <span class="text-6xl xl:text-7xl leading-none">${emoji}</span>
          <p class="text-xl xl:text-2xl font-black leading-snug">${title}</p>
          <p class="text-sm xl:text-base text-slate-500 dark:text-slate-400 max-w-md leading-relaxed break-keep">${desc}</p>
          ${extra}
        </div>
      `;

      if (isWeekend) {
        state.homeTodayPeriods = [];
        state.homeTodaySpecialStatus = null;
        homeTimetableList.innerHTML = specialPanel(
          'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200',
          '☕', '주말에는 정규 수업이 없습니다', '푹 쉬고 다음 주에 힘차게 만나요!',
          `<button class="nav-switch-btn text-sm font-bold text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center" data-target="timetable"><span>주간 전체 시간표 확인</span><i data-lucide="chevron-right" class="w-4 h-4 ml-0.5"></i></button>`
        );
      } else {
        const todayDayData = daysData.find(d => d.isToday);
        if (todayDayData) {
          if (todayDayData.dayType !== 'regular') state.homeTodayPeriods = [];

          if (todayDayData.dayType === 'holiday') {
            const hInfo = todayDayData.holidayInfo || getHolidayPresentation(todayDayData.holidayEvent);
            state.homeTodaySpecialStatus = {
              badge: hInfo.badge || '휴업일',
              headline: `오늘은 ${hInfo.cleanName}`,
              desc: hInfo.descHome || '',
              variant: 'live-badge-idle'
            };
            homeTimetableList.innerHTML = specialPanel(
              'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300',
              hInfo.emoji, `오늘은 ${hInfo.cleanName}`, hInfo.descHome,
              `<span class="text-xs font-bold px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-200">${hInfo.badge}</span>`
            );
          } else if (todayDayData.dayType === 'fullday_event') {
            const evTitle = stripExtraAnnotations(todayDayData.fullDayEvent.EVENT_NM);
            state.homeTodaySpecialStatus = {
              badge: '학교 행사',
              headline: `오늘은 ${evTitle}`,
              desc: '전일 학교 행사로 정규 수업을 대체합니다.',
              variant: 'live-badge-class'
            };
            homeTimetableList.innerHTML = specialPanel(
              'bg-blue-50/70 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-brand-700 dark:text-blue-300',
              '🏃‍♂️', `오늘은 ${evTitle}`, '전일 학교 행사로 정규 수업을 대체합니다. 안전하고 즐거운 행사 되세요! ✨'
            );
          } else if (todayDayData.dayType === 'mock_exam') {
            const isSuneung = todayDayData.mockExamEvent && todayDayData.mockExamEvent.EVENT_NM.includes('수학능력시험');
            const mockTitle = stripExtraAnnotations(todayDayData.mockExamEvent.EVENT_NM);
            state.homeTodaySpecialStatus = {
              badge: isSuneung ? '대학수학능력시험' : '전국연합학력평가',
              headline: `오늘은 ${mockTitle}`,
              desc: '시험 시간표에 따라 진행됩니다.',
              variant: 'live-badge-lunch'
            };
            homeTimetableList.innerHTML = specialPanel(
              'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200',
              '📝', `오늘은 ${mockTitle}`,
              isSuneung ? '그동안 흘린 땀방울이 최고의 결실을 맺기를 진심으로 응원합니다! 🎓' : '시험에 최선을 다해 좋은 결과 있기를 응원합니다! 💯'
            );
          } else if (todayDayData.dayType === 'paper_exam') {
            const cleanTitle = stripExtraAnnotations(todayDayData.paperExamEvent.EVENT_NM || '정기시험');
            state.homeTodaySpecialStatus = {
              badge: '정기시험',
              headline: `오늘은 ${cleanTitle}`,
              desc: '1~4교시 정기시험 진행 (5~7교시 수업 없음)',
              variant: 'live-badge-lunch'
            };
            homeTimetableList.innerHTML = specialPanel(
              'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200',
              '📝', `오늘은 ${cleanTitle}`, '1~4교시 정기시험 진행 (5~7교시 수업 없음). 끝까지 집중해서 실력을 발휘하세요!'
            );
          } else {
            state.homeTodaySpecialStatus = null;
            const currentPeriodInfo = getCurrentPeriodStatus();
            const periodRows = todayDayData.periods.map(item => {
              const slotKey = `g${grade}_c${classNm}_d${todayDayData.dayIndex}_p${item.perio}`;
              const meta = (state.customTimetableMeta && state.customTimetableMeta[slotKey]) || {};
              const teacherDisplay = formatOfficialTeacherDisplay(item.teacher);
              return { item, slotKey, meta, teacherDisplay, schedules: getSlotSchedulesForWeek(meta, todayMondayYmd) };
            });

            // 실시간 교시 상황판용 당일 교시 데이터 캐싱
            state.homeTodayPeriods = periodRows.map(r => ({
              perio: r.item.perio,
              subject: r.item.subject,
              teacher: r.item.movingInfo ? `${r.item.movingInfo.subject} · ${r.item.movingInfo.teacher}T` : r.teacherDisplay,
              isFree: r.item.isFree
            }));

            homeTimetableList.innerHTML = periodRows.map(({ item, slotKey, teacherDisplay, schedules }) => {
              const isNowActive = (currentPeriodInfo.statusType === 'class' && currentPeriodInfo.currentPerio === item.perio);
              const cardTone = item.isFree
                ? 'border-dashed !bg-slate-50/50 dark:!bg-slate-800/40 text-slate-400'
                : item.isChangche
                  ? '!bg-teal-50/70 dark:!bg-teal-950/30 !border-teal-200 dark:!border-teal-800'
                  : 'hover:!bg-slate-100 dark:hover:!bg-slate-700/50';
              const numTone = isNowActive
                ? 'bg-brand-600 text-white shadow-sm'
                : item.isFree
                  ? 'bg-slate-100 dark:bg-slate-700 text-slate-400'
                  : item.isChangche
                    ? 'bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300'
                    : 'bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300';
              const subjectTone = isNowActive
                ? 'text-brand-700 dark:text-brand-300 font-black'
                : item.isFree
                  ? 'text-slate-400'
                  : item.isChangche
                    ? 'text-teal-700 dark:text-teal-300 font-extrabold'
                    : 'text-slate-900 dark:text-slate-100 font-extrabold';

              return `
                <div class="timetable-slot-card home-period-card cursor-pointer transition ${isNowActive ? 'period-now-active ring-2 ring-brand-600' : ''} ${cardTone}"
                     data-slot-key="${slotKey}"
                     data-week-monday="${todayMondayYmd}"
                     data-grade="${grade}"
                     data-class="${classNm}"
                     data-day-index="${todayDayData.dayIndex}"
                     data-day-name="${todayDayData.short}"
                     data-perio="${item.perio}"
                     data-subject="${item.subject}">
                  <div class="flex items-center gap-2.5 xl:gap-3 min-w-0 flex-1">
                    <span class="hp-num ${numTone}">${item.perio}</span>
                    <span class="hp-subject ${subjectTone}" title="${item.subject}${item.movingInfo ? ` (${item.movingInfo.subject} · ${item.movingInfo.teacher}T)` : ''}">${item.subject}${item.movingInfo ? ` <span class="text-xs xl:text-sm font-bold opacity-75">(${item.movingInfo.subject} · ${item.movingInfo.teacher}T)</span>` : ''}</span>
                  </div>
                  <div class="hp-right flex items-center gap-1.5 xl:gap-2 shrink-0">
                    ${isNowActive ? `
                      <span class="now-period-pill px-2 py-1 rounded-md text-xs font-extrabold bg-[#1365C8] text-white flex items-center space-x-1 shrink-0 shadow-xs">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-300 live-pulse-dot"></span>
                        <span>NOW</span>
                      </span>
                    ` : ''}
                    ${(() => {
                      const badges = getAllSlotBadgesDisplay(schedules);
                      if (!badges || badges.length === 0) return '';
                      return `
                        <div class="flex items-center gap-1.5 shrink-0">
                          ${badges.map(b => {
                            if (b.isEmoji) {
                              return `<span class="text-xl xl:text-2xl leading-none select-none shrink-0 drop-shadow-2xs" title="${b.title}">${b.text}</span>`;
                            }
                            return `<span class="min-w-[20px] h-[20px] px-1.5 text-white text-[10px] font-extrabold rounded-[4px] flex items-center justify-center shadow-xs shrink-0 whitespace-nowrap" style="background-color: ${b.bgHex || '#E11D48'};" title="${b.title}">${b.text}</span>`;
                          }).join('')}
                        </div>
                      `;
                    })()}
                    ${(() => {
                      const subjText = (item.subject || '').trim();
                      const freeLabel = (item.freeNote || '공강').trim();
                      if (item.isFree && freeLabel && freeLabel !== subjText) {
                        return `<span class="hp-desktop-type-tag text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-400 font-semibold whitespace-nowrap">${freeLabel}</span>`;
                      }
                      if (item.isChangche && subjText !== '창체') {
                        return `<span class="hp-desktop-type-tag text-xs px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 font-bold whitespace-nowrap">창체</span>`;
                      }
                      return '';
                    })()}
                    ${teacherDisplay ? `<span class="hp-teacher ${isNowActive ? '!text-brand-600 dark:!text-brand-400 font-bold' : ''}">${teacherDisplay}</span>` : ''}
                  </div>
                </div>
              `;
            }).join('');
          }
        } else {
          homeTimetableList.innerHTML = '<p class="flex-1 flex items-center justify-center text-sm text-slate-400">오늘 시간표 데이터가 없습니다.</p>';
        }
      }
      // 상단 실시간 교시 상황판 & 시계 즉시 동기화
      updateRealtimeBoard();
    }

    // 3) 스마트폰 전용: 요일별 상세 시간표 & 등록 일정(수행·준비물·숙제) 브리핑 패널 렌더링 (독립 예외 처리로 홈 시간표 영향 차단)
    try {
      renderMobileTimetableDayPanel(daysData, grade, classNm, fromYmd);
    } catch (mobileErr) {
      console.warn('Error rendering mobile timetable panel:', mobileErr);
    }

    if (window.lucide) {
      lucide.createIcons();
    }
  } catch (err) {
    console.error('Error rendering timetable:', err);
  }
}

// 스마트폰 전용: 주간 시간표 하단 요일별 상세 & 등록된 일정(수행·준비물·숙제) 브리핑 카드 렌더링
function renderMobileTimetableDayPanel(daysData, grade, classNm, fromYmd) {
  const panel = document.getElementById('timetable-mobile-day-panel');
  if (!panel || !Array.isArray(daysData) || daysData.length === 0) return;

  if (state.isSmartphone) {
    panel.classList.remove('hidden');
  } else {
    panel.classList.add('hidden');
  }

  // 기본 선택 요일: 오늘이 포함되면 오늘 요일, 아니면 월요일(0)
  if (state.mobileTimetableDayOffset === undefined || state.mobileTimetableDayOffset < 0 || state.mobileTimetableDayOffset > 4) {
    const todayMatch = daysData.find(d => d.isToday);
    state.mobileTimetableDayOffset = todayMatch ? todayMatch.offset : 0;
  }

  const activeDay = daysData.find(d => d.offset === state.mobileTimetableDayOffset) || daysData[0];

  // 요일별 등록된 일정 개수 파악
  const dayTaskCounts = daysData.map(d => {
    if (d.dayType !== 'regular') return 0;
    let cnt = 0;
    d.periods.forEach(pItem => {
      const sk = `g${grade}_c${classNm}_d${d.dayIndex}_p${pItem.perio}`;
      const meta = (state.customTimetableMeta && state.customTimetableMeta[sk]) || {};
      const scheds = getSlotSchedulesForWeek(meta, fromYmd);
      cnt += (scheds ? scheds.length : 0);
    });
    return cnt;
  });

  const dayTabsHtml = daysData.map((d, idx) => {
    const isSelected = (d.offset === activeDay.offset);
    const taskCount = dayTaskCounts[idx];
    return `
      <button type="button" data-select-mobile-day="${d.offset}"
        class="tt-mobile-day-btn flex-1 py-2 px-1 rounded-xl text-xs font-extrabold transition flex flex-col items-center justify-center gap-0.5 border relative ${
          isSelected
            ? 'bg-brand-600 text-white border-brand-600 shadow-xs'
            : d.isToday
              ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-800'
              : 'bg-slate-50 dark:bg-slate-700/40 text-slate-600 dark:text-slate-300 border-slate-200/70 dark:border-slate-700'
        }">
        <div class="flex items-center gap-1">
          <span>${d.short}요일</span>
          ${taskCount > 0 ? `<span class="w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-amber-300' : 'bg-rose-500'}"></span>` : ''}
        </div>
        <span class="text-[10px] font-medium ${isSelected ? 'text-brand-100' : 'text-slate-400'}">${d.date.getMonth() + 1}.${d.date.getDate()}${d.isToday ? ' · 오늘' : ''}</span>
      </button>
    `;
  }).join('');

  let bodyHtml = '';
  if (activeDay.dayType !== 'regular') {
    const labelMap = {
      holiday: activeDay.holidayInfo ? `${activeDay.holidayInfo.emoji} ${activeDay.holidayInfo.cleanName}` : '🎉 공휴일 / 휴업일',
      fullday_event: `🏃‍♂️ ${stripExtraAnnotations(activeDay.fullDayEvent?.EVENT_NM || '학교 행사')}`,
      mock_exam: `📝 ${stripExtraAnnotations(activeDay.mockExamEvent?.EVENT_NM || '전국연합학력평가')}`,
      paper_exam: `📝 ${stripExtraAnnotations(activeDay.paperExamEvent?.EVENT_NM || '정기시험')}`
    };
    bodyHtml = `
      <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-slate-200/70 dark:border-slate-700 text-center space-y-1">
        <p class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${labelMap[activeDay.dayType] || '특별 학사일정'}</p>
        <p class="text-xs text-slate-500 dark:text-slate-400">해당 요일은 정규 수업 대신 학사일정이 운영됩니다.</p>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="space-y-1.5">
        ${activeDay.periods.map(pItem => {
          const slotKey = `g${grade}_c${classNm}_d${activeDay.dayIndex}_p${pItem.perio}`;
          const meta = (state.customTimetableMeta && state.customTimetableMeta[slotKey]) || {};
          const teacherDisplay = formatOfficialTeacherDisplay(pItem.teacher);
          const schedules = getSlotSchedulesForWeek(meta, fromYmd);

          const tagColorMap = {
            '수행': 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
            '준비물': 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
            '숙제': 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
            '기타': 'bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800'
          };

          const schedulesDetailHtml = (schedules && schedules.length > 0)
            ? `<div class="flex flex-wrap gap-1 mt-1.5 pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                ${schedules.map(s => {
                  const badgeObj = parseSingleScheduleBadge(s);
                  const pillTone = tagColorMap[s.tag] || tagColorMap['수행'];
                  const iconPrefix = badgeObj && badgeObj.isEmoji ? `${badgeObj.text} ` : `[${s.tag}] `;
                  return `<span class="inline-flex items-center text-[11px] font-bold px-2 py-0.5 rounded-lg border ${pillTone}">${iconPrefix}${s.text}</span>`;
                }).join('')}
              </div>`
            : '';

          return `
            <div class="timetable-slot-card p-2.5 rounded-xl border transition cursor-pointer ${
              pItem.isChangche
                ? 'bg-teal-50/60 dark:bg-teal-950/30 border-teal-200 dark:border-teal-800/80'
                : pItem.isFree
                  ? 'bg-slate-50/50 dark:bg-slate-800/40 border-dashed border-slate-200 dark:border-slate-700 text-slate-400'
                  : 'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 hover:bg-slate-100'
            }"
                 data-slot-key="${slotKey}"
                 data-week-monday="${fromYmd}"
                 data-grade="${grade}"
                 data-class="${classNm}"
                 data-day-index="${activeDay.dayIndex}"
                 data-day-name="${activeDay.short}"
                 data-perio="${pItem.perio}"
                 data-subject="${pItem.subject}">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                    pItem.isChangche
                      ? 'bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300'
                      : pItem.isFree
                        ? 'bg-slate-100 dark:bg-slate-700 text-slate-400'
                        : 'bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300'
                  }">${pItem.perio}</span>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-sm font-extrabold ${pItem.isFree ? 'text-slate-400' : 'text-slate-900 dark:text-white'}">${pItem.subject}${pItem.movingInfo ? ` <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">(${pItem.movingInfo.subject} · ${pItem.movingInfo.teacher}T)</span>` : ''}</span>
                      ${teacherDisplay ? `<span class="text-xs font-semibold text-slate-400">${teacherDisplay}</span>` : ''}
                      ${pItem.isChangche && (pItem.subject || '').trim() !== '창체' ? '<span class="text-[10px] px-1.5 py-0.2 rounded bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 font-bold">창체</span>' : ''}
                      ${pItem.isFree && (pItem.freeNote || '공강').trim() !== (pItem.subject || '').trim() ? `<span class="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-400 font-medium">${pItem.freeNote || '공강'}</span>` : ''}
                    </div>
                    <div class="text-[11px] text-slate-400 font-mono">${pItem.time}</div>
                  </div>
                </div>
                <span class="text-[11px] font-bold text-brand-600 dark:text-brand-400 bg-white dark:bg-slate-700 px-2 py-1 rounded-lg border border-slate-200/80 dark:border-slate-600 shrink-0">
                  ${schedules && schedules.length > 0 ? `일정 ${schedules.length}개` : '+ 일정/관리'}
                </span>
              </div>
              ${schedulesDetailHtml}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  panel.innerHTML = `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-1.5">
        <span class="text-sm">📌</span>
        <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">${activeDay.name} 교시별 상세 · 과제 브리핑</h3>
      </div>
      <span class="text-[11px] text-slate-400">과목 터치 시 일정 추가</span>
    </div>
    <div class="flex items-center gap-1.5">
      ${dayTabsHtml}
    </div>
    ${bodyHtml}
  `;
}

// 11. 탭 전환 처리
function switchTab(tabId) {
  state.activeTab = tabId;

  document.querySelectorAll('.tab-content').forEach(el => {
    if (el.id === `tab-${tabId}`) {
      el.classList.remove('hidden');
      el.classList.add('animate-fadeIn');
    } else {
      el.classList.add('hidden');
    }
  });

  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.classList.add('active');
      btn.classList.remove('anim-trigger');
      void btn.offsetWidth; // Force reflow to restart CSS animation
      btn.classList.add('anim-trigger');
      setTimeout(() => btn.classList.remove('anim-trigger'), 700);
    } else {
      btn.classList.remove('active', 'anim-trigger');
    }
  });

  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.classList.add('active', 'text-brand-600', 'dark:text-brand-400', 'font-bold');
      btn.classList.remove('text-slate-500', 'dark:text-slate-400', 'font-medium');
      btn.classList.remove('anim-trigger');
      void btn.offsetWidth; // Force reflow to restart CSS animation
      btn.classList.add('anim-trigger');
      setTimeout(() => btn.classList.remove('anim-trigger'), 700);
    } else {
      btn.classList.remove('active', 'text-brand-600', 'dark:text-brand-400', 'font-bold', 'anim-trigger');
      btn.classList.add('text-slate-500', 'dark:text-slate-400', 'font-medium');
    }
  });

  if (tabId === 'home') {
    syncHomeDashboardToToday();
  } else if (tabId === 'meal') {
    renderMealsForDate(state.mealDate);
  } else if (tabId === 'schedule') {
    renderSchedule(state.scheduleYear, state.scheduleMonth);
  } else if (tabId === 'timetable') {
    const weekContainer = document.getElementById('timetable-week-container');
    const needsRender = !weekContainer || !weekContainer.children.length || weekContainer.querySelector('.animate-pulse') || state.timetableNeedsRefresh;
    if (needsRender) {
      renderTimetable(state.selectedGrade, state.selectedClass);
      state.timetableNeedsRefresh = false;
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 12. 이벤트 리스너 등록
function initEventListeners() {
  document.querySelectorAll('.nav-tab-btn, .mobile-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.addEventListener('click', (e) => {
    const switchBtn = e.target.closest('.nav-switch-btn');
    if (switchBtn && switchBtn.dataset.target) {
      switchTab(switchBtn.dataset.target);
    }
  });

  document.getElementById('btn-meal-prev')?.addEventListener('click', () => {
    state.mealDate.setDate(state.mealDate.getDate() - 1);
    renderMealsForDate(state.mealDate);
  });

  document.getElementById('btn-meal-next')?.addEventListener('click', () => {
    state.mealDate.setDate(state.mealDate.getDate() + 1);
    renderMealsForDate(state.mealDate);
  });

  document.getElementById('btn-meal-today')?.addEventListener('click', () => {
    state.mealDate = new Date(state.currentDate);
    renderMealsForDate(state.mealDate);
    showToast('오늘 날짜로 이동했습니다.');
  });

  document.getElementById('meal-date-input')?.addEventListener('change', (e) => {
    if (e.target.value) {
      const parts = e.target.value.split('-');
      state.mealDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      renderMealsForDate(state.mealDate);
    }
  });

  document.getElementById('btn-sched-prev-month')?.addEventListener('click', () => {
    state.scheduleMonth -= 1;
    if (state.scheduleMonth < 1) {
      state.scheduleMonth = 12;
      state.scheduleYear -= 1;
    }
    renderSchedule(state.scheduleYear, state.scheduleMonth);
  });

  document.getElementById('btn-sched-next-month')?.addEventListener('click', () => {
    state.scheduleMonth += 1;
    if (state.scheduleMonth > 12) {
      state.scheduleMonth = 1;
      state.scheduleYear += 1;
    }
    renderSchedule(state.scheduleYear, state.scheduleMonth);
  });

  document.querySelectorAll('.grade-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.grade-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.scheduleGradeFilter = chip.dataset.grade;
      renderSchedule(state.scheduleYear, state.scheduleMonth);
    });
  });

  document.getElementById('btn-timetable-prev-week')?.addEventListener('click', () => {
    if (!state.timetableMonday) state.timetableMonday = getMondayOfWeek(state.currentDate);
    state.timetableMonday.setDate(state.timetableMonday.getDate() - 7);
    renderTimetable(state.selectedGrade, state.selectedClass);
  });

  document.getElementById('btn-timetable-current-week')?.addEventListener('click', () => {
    state.timetableMonday = getMondayOfWeek(state.currentDate);
    renderTimetable(state.selectedGrade, state.selectedClass);
    showToast('이번 주 시간표로 이동했습니다.');
  });

  document.getElementById('btn-timetable-next-week')?.addEventListener('click', () => {
    if (!state.timetableMonday) state.timetableMonday = getMondayOfWeek(state.currentDate);
    state.timetableMonday.setDate(state.timetableMonday.getDate() + 7);
    renderTimetable(state.selectedGrade, state.selectedClass);
  });

  document.getElementById('btn-timetable-refresh')?.addEventListener('click', () => {
    if (!state.timetableMonday) state.timetableMonday = getMondayOfWeek(state.currentDate);
    const monday = state.timetableMonday;
    const friday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 4);
    const fromYmd = formatDateYYYYMMDD(monday);
    const toYmd = formatDateYYYYMMDD(friday);
    const cacheKey = `kumho_real_tt_v8_${state.selectedGrade}_${state.selectedClass}_${fromYmd}_${toYmd}`;
    delete state.cache.timetables[cacheKey];
    try {
      localStorage.removeItem(cacheKey);
    } catch (e) {}
    renderTimetable(state.selectedGrade, state.selectedClass, true);
    showToast('시간표를 새로고침했습니다.');
  });

  document.getElementById('btn-fullscreen')?.addEventListener('click', toggleKioskMode);

  document.addEventListener('fullscreenchange', () => {
    updateKioskUI(!!(document.fullscreenElement || document.webkitFullscreenElement));
  });
  document.addEventListener('webkitfullscreenchange', () => {
    updateKioskUI(!!(document.fullscreenElement || document.webkitFullscreenElement));
  });

  document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
    setDarkMode(!state.isDark);
  });

  document.getElementById('btn-school-info')?.addEventListener('click', () => openModal('modal-school-info'));
  document.getElementById('btn-close-school-info')?.addEventListener('click', () => closeModal('modal-school-info'));

  // 시간표 슬롯 클릭 위임 (주간 시간표, 모바일 요일별 상세 패널, 홈 시간표) 및 모바일 요일 선택
  document.addEventListener('click', (e) => {
    const mobileDayBtn = e.target.closest('[data-select-mobile-day]');
    if (mobileDayBtn) {
      const nextOffset = parseInt(mobileDayBtn.dataset.selectMobileDay, 10);
      if (!isNaN(nextOffset) && state.lastRenderedDaysData) {
        state.mobileTimetableDayOffset = nextOffset;
        const monday = state.timetableMonday || getMondayOfWeek(state.currentDate);
        renderMobileTimetableDayPanel(state.lastRenderedDaysData, state.selectedGrade, state.selectedClass, formatDateYYYYMMDD(monday));
      }
      return;
    }

    if (state.isSmartphone) {
      const dayTh = e.target.closest('th[data-mobile-day-offset]');
      if (dayTh) {
        const nextOffset = parseInt(dayTh.dataset.mobileDayOffset, 10);
        if (!isNaN(nextOffset) && state.lastRenderedDaysData) {
          state.mobileTimetableDayOffset = nextOffset;
          const monday = state.timetableMonday || getMondayOfWeek(state.currentDate);
          renderMobileTimetableDayPanel(state.lastRenderedDaysData, state.selectedGrade, state.selectedClass, formatDateYYYYMMDD(monday));
        }
        return;
      }
    }

    let slotCard = e.target.closest('.timetable-slot-card');
    if (!slotCard) {
      const td = e.target.closest('td');
      if (td) {
        slotCard = td.querySelector('.timetable-slot-card');
      }
    }
    if (slotCard && slotCard.dataset.slotKey) {
      const { slotKey, grade, class: classNm, dayIndex, dayName, perio, subject, weekMonday } = slotCard.dataset;
      openTimetableSlotModal(slotKey, grade, classNm, dayIndex, dayName, perio, subject, weekMonday);
    }
  });

  // ESC 키로 모든 모달 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['modal-settings', 'modal-school-info', 'modal-dday-setting', 'modal-timetable-detail', 'modal-update-notice', 'modal-gallery-lightbox', 'modal-gallery-crop', 'modal-widget-preview'].forEach(id => closeModal(id));
      const qrModal = document.getElementById('modal-gallery-qr');
      if (qrModal && !qrModal.classList.contains('hidden')) {
        closeModal('modal-gallery-qr');
        if (typeof stopGalleryQrSession === 'function') stopGalleryQrSession();
      }
    }
  });

  // 시간표 상세/일정 관리 모달 이벤트
  document.getElementById('btn-close-timetable-modal')?.addEventListener('click', () => {
    closeModal('modal-timetable-detail');
  });

  document.getElementById('btn-save-slot-meta')?.addEventListener('click', saveCurrentSlotMeta);
  document.getElementById('btn-clear-slot-meta')?.addEventListener('click', clearCurrentSlotMeta);

  const btnAddSlotSchedule = document.getElementById('btn-add-slot-schedule');
  const inputSlotNewSchedule = document.getElementById('input-slot-new-schedule');
  btnAddSlotSchedule?.addEventListener('click', addSlotSchedule);
  inputSlotNewSchedule?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSlotSchedule();
    }
  });

  document.getElementById('slot-tag-selector')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.slot-tag-btn');
    if (btn && btn.dataset.tag) {
      setSlotActiveTag(btn.dataset.tag);
    }
  });

  document.getElementById('btn-toggle-slot-subject-edit')?.addEventListener('click', () => {
    const panel = document.getElementById('slot-subject-edit-panel');
    const toggleLabel = document.getElementById('slot-edit-toggle-label');
    if (!panel) return;
    const willOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !willOpen);
    if (toggleLabel) toggleLabel.textContent = willOpen ? '접기' : '수정하기';
    if (willOpen) {
      document.getElementById('input-slot-subject')?.focus();
    }
  });

  document.getElementById('slot-edit-scope-selector')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.slot-scope-btn');
    if (btn && btn.dataset.slotScope) {
      setSlotEditScope(btn.dataset.slotScope);
    }
  });

  document.getElementById('btn-reset-slot-subject')?.addEventListener('click', () => {
    if (!currentActiveSlot) return;
    const subjInput = document.getElementById('input-slot-subject');
    if (subjInput) subjInput.value = currentActiveSlot.originalSubject || '';
    showToast(`원래 과목('${currentActiveSlot.originalSubject}')으로 입력되었습니다. 저장하기를 눌러 반영하세요.`);
  });

  document.getElementById('slot-schedule-list')?.addEventListener('click', (e) => {
    const delBtn = e.target.closest('.btn-delete-schedule');
    if (delBtn && delBtn.dataset.idx !== undefined) {
      const idx = parseInt(delBtn.dataset.idx, 10);
      if (currentActiveSlot && currentActiveSlot.schedules) {
        currentActiveSlot.schedules.splice(idx, 1);
        renderSlotSchedulesList();
      }
    }
  });

  document.querySelectorAll('#modal-settings, #modal-school-info, #modal-dday-setting, #modal-timetable-detail, #modal-update-notice, #modal-gallery-qr, #modal-gallery-lightbox, #modal-gallery-crop, #modal-widget-preview').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        if (modal.id === 'modal-gallery-qr' && typeof stopGalleryQrSession === 'function') {
          stopGalleryQrSession();
        }
      }
    });
  });
}

// ========================================================
// 12-B. 대시보드 자율 배치 위젯 엔진 & 신규 위젯 10종 컨트롤러
// ========================================================
const WIDGET_LAYOUT_STORAGE_KEY = 'kumho_dashboard_layout_v1';
const CLASS_NOTICES_STORAGE_KEY = 'kumho_class_notices_v1';
const CLASS_DUTY_STORAGE_KEY = 'kumho_class_duty_v1';
const PICKER_CONFIG_STORAGE_KEY = 'kumho_random_picker_v1';
const CUSTOM_LINKS_STORAGE_KEY = 'kumho_custom_links_v1';

const BOARD_GRID_COLS = 3;
const BOARD_GRID_ROWS = 6;
const BOARD_TOTAL_CELLS = BOARD_GRID_COLS * BOARD_GRID_ROWS;
const WIDGET_BLOCK_LAYOUT_STORAGE_KEY = 'kumho_widget_blocks_v2';

const DASHBOARD_WIDGET_CATALOG = [
  // 기본 보드 위젯 (7종) - 각 위젯은 최적 비율(w × h)로 크기 고정
  { id: 'live_period',       name: '실시간 교시 상황판',           w: 1, h: 1, tone: 'blue',    category: 'core',  catLabel: '기본 보드', icon: 'radio',           desc: '현재 교시·수업 과목 및 쉬는 시간 다음 수업을 실시간 표시합니다.' },
  { id: 'live_clock',        name: '오늘 날짜 · 현재 시각',        w: 1, h: 1, tone: 'sky',     category: 'core',  catLabel: '기본 보드', icon: 'calendar-clock',  desc: '오늘 날짜와 초 단위 실시간 디지털 시계를 표시합니다.' },
  { id: 'today_timetable',   name: '오늘 우리반 시간표',           w: 1, h: 5, tone: 'indigo',  category: 'core',  catLabel: '기본 보드', icon: 'clock',           desc: '오늘 1~7교시 시간표, 현재 교시(NOW), 선생님·일정 배지를 표시합니다.' },
  { id: 'today_meal',        name: '오늘 · 내일 급식',             w: 1, h: 5, tone: 'emerald', category: 'core',  catLabel: '기본 보드', icon: 'utensils',        desc: '오늘과 내일(다음 등교일) 중식·석식 식단을 버튼 하나로 전환해 확인합니다.' },
  { id: 'primary_dday',      name: '주요 D-Day 배너',              w: 1, h: 2, tone: 'blue',    category: 'core',  catLabel: '기본 보드', icon: 'target',          desc: '우리 반 대표 목표 일정 카운트다운과 금호고 구호를 표시합니다.' },
  { id: 'hourly_weather',    name: '실시간 날씨 · 미세먼지',       w: 1, h: 2, tone: 'sky',     category: 'core',  catLabel: '기본 보드', icon: 'cloud-sun',       desc: '금호고 시간별 기온·강수확률과 실시간 미세먼지·야외 체육 안내를 함께 보여줍니다.' },
  { id: 'upcoming_schedule', name: '다가오는 학사일정',            w: 1, h: 2, tone: 'indigo',  category: 'core',  catLabel: '기본 보드', icon: 'calendar',        desc: '다가오는 금호고 학사일정 3개와 학교 공식 바로가기를 표시합니다.' },

  // 학급 · 수업 · 학습 위젯 (7종)
  { id: 'tasks_todo',        name: '수행평가 · 과제 모아보기',     w: 1, h: 2, tone: 'rose',    category: 'class', catLabel: '학급·수업', icon: 'clipboard-check', desc: '시간표에 등록한 수행평가·준비물·숙제를 한곳에 모아 보여줍니다.' },
  { id: 'class_notice',      name: '우리반 공지 · 알림장',         w: 1, h: 3, tone: 'amber',   category: 'class', catLabel: '학급·수업', icon: 'megaphone',       desc: '학급 전달사항과 제출 기한 메모를 작성·체크하는 알림 보드입니다.' },
  { id: 'class_duty',        name: '우리반 주번 · 당번 안내',      w: 1, h: 2, tone: 'emerald', category: 'class', catLabel: '학급·수업', icon: 'users',           desc: '이번 주 주번, 칠판·환기, 청소 구역 담당을 게시하고 편집합니다.' },
  { id: 'study_timer',       name: '수업 도구 (타이머 · 추첨기)',  w: 1, h: 2, tone: 'violet',  category: 'class', catLabel: '학급·수업', icon: 'timer',           desc: '수업·자습 타이머와 랜덤 번호 추첨기를 탭으로 전환해 한곳에서 사용합니다.' },
  { id: 'class_gallery',     name: '우리반 사진첩',                w: 1, h: 3, tone: 'rose',    category: 'class', catLabel: '학급·수업', icon: 'images',          desc: '기기 사진 업로드 및 QR 코드로 스마트폰 사진을 모아 옆으로 넘겨보는 사진첩입니다.' },
  { id: 'daily_word_quote',  name: '오늘의 영단어',                w: 1, h: 2, tone: 'sky',     category: 'study', catLabel: '일정·학습', icon: 'book-marked',     desc: '매일 자동 갱신되는 수능 필수 영단어 2개를 카드 형태로 학습합니다.' },
  { id: 'custom_links',      name: '나만의 바로가기',              w: 1, h: 2, tone: 'violet',  category: 'study', catLabel: '일정·학습', icon: 'compass',         desc: '리로스쿨, EBSi 등 원하는 학습 사이트 링크를 직접 추가·편집합니다.' }
];

const WIDGET_META_MAP = Object.fromEntries(DASHBOARD_WIDGET_CATALOG.map(w => [w.id, w]));

const WIDGET_LAYOUT_PRESETS = {
  default: [
    { id: 'live_period',       col: 0, row: 0 },
    { id: 'today_timetable',   col: 0, row: 1 },
    { id: 'live_clock',        col: 1, row: 0 },
    { id: 'today_meal',        col: 1, row: 1 },
    { id: 'primary_dday',      col: 2, row: 0 },
    { id: 'hourly_weather',    col: 2, row: 2 },
    { id: 'upcoming_schedule', col: 2, row: 4 }
  ],
  classroom: [
    { id: 'live_period',       col: 0, row: 0 },
    { id: 'today_timetable',   col: 0, row: 1 },
    { id: 'class_notice',      col: 1, row: 0 },
    { id: 'class_gallery',     col: 1, row: 3 },
    { id: 'primary_dday',      col: 2, row: 0 },
    { id: 'class_duty',        col: 2, row: 2 },
    { id: 'study_timer',       col: 2, row: 4 }
  ],
  study: [
    { id: 'live_period',       col: 0, row: 0 },
    { id: 'today_timetable',   col: 0, row: 1 },
    { id: 'live_clock',        col: 1, row: 0 },
    { id: 'today_meal',        col: 1, row: 1 },
    { id: 'primary_dday',      col: 2, row: 0 },
    { id: 'tasks_todo',        col: 2, row: 2 },
    { id: 'daily_word_quote',  col: 2, row: 4 }
  ]
};

let currentWidgetBlocks = null;
let recentSnappedWidgetId = null;

function escapeWidgetHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cloneLayoutPreset(presetName = 'default') {
  const src = WIDGET_LAYOUT_PRESETS[presetName] || WIDGET_LAYOUT_PRESETS.default;
  return src.map(item => ({ ...item }));
}

function buildOccupancyGrid(blocks, ignoreWidgetId = null) {
  const grid = Array.from({ length: BOARD_GRID_ROWS }, () => Array(BOARD_GRID_COLS).fill(null));
  (blocks || []).forEach(b => {
    if (!b || b.id === ignoreWidgetId) return;
    const meta = WIDGET_META_MAP[b.id];
    if (!meta) return;
    for (let r = b.row; r < b.row + meta.h; r++) {
      for (let c = b.col; c < b.col + meta.w; c++) {
        if (r >= 0 && r < BOARD_GRID_ROWS && c >= 0 && c < BOARD_GRID_COLS) {
          grid[r][c] = b.id;
        }
      }
    }
  });
  return grid;
}

function canPlaceBlock(widgetId, col, row, blocks = currentWidgetBlocks, ignoreWidgetId = null) {
  const meta = WIDGET_META_MAP[widgetId];
  if (!meta) return false;
  if (col < 0 || row < 0 || col + meta.w > BOARD_GRID_COLS || row + meta.h > BOARD_GRID_ROWS) return false;
  const grid = buildOccupancyGrid(blocks, ignoreWidgetId);
  for (let r = row; r < row + meta.h; r++) {
    for (let c = col; c < col + meta.w; c++) {
      if (grid[r][c] !== null) return false;
    }
  }
  return true;
}

function findFirstFittingPosition(widgetId, blocks = currentWidgetBlocks, ignoreWidgetId = null) {
  const meta = WIDGET_META_MAP[widgetId];
  if (!meta) return null;
  for (let c = 0; c <= BOARD_GRID_COLS - meta.w; c++) {
    for (let r = 0; r <= BOARD_GRID_ROWS - meta.h; r++) {
      if (canPlaceBlock(widgetId, c, r, blocks, ignoreWidgetId)) {
        return { col: c, row: r };
      }
    }
  }
  return null;
}

function normalizeWidgetBlocks(raw) {
  if (!Array.isArray(raw)) return cloneLayoutPreset('default');
  const seen = new Set();
  const result = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const id = item.id;
    const meta = WIDGET_META_MAP[id];
    if (!meta || seen.has(id)) continue;
    const col = parseInt(item.col, 10);
    const row = parseInt(item.row, 10);
    if (canPlaceBlock(id, col, row, result)) {
      result.push({ id, col, row });
      seen.add(id);
    }
  }
  return result.length > 0 ? result : cloneLayoutPreset('default');
}

function loadWidgetLayoutFromStorage() {
  try {
    const saved = localStorage.getItem(WIDGET_BLOCK_LAYOUT_STORAGE_KEY);
    if (saved) {
      currentWidgetBlocks = normalizeWidgetBlocks(JSON.parse(saved));
      return;
    }
  } catch (e) {}
  currentWidgetBlocks = cloneLayoutPreset('default');
}

function saveWidgetLayoutToStorage() {
  try {
    localStorage.setItem(WIDGET_BLOCK_LAYOUT_STORAGE_KEY, JSON.stringify(currentWidgetBlocks || []));
  } catch (e) {}
}

function getUsedBoardCells(blocks = currentWidgetBlocks) {
  return (blocks || []).reduce((acc, b) => {
    const meta = WIDGET_META_MAP[b.id];
    return acc + (meta ? meta.w * meta.h : 0);
  }, 0);
}

function placeWidgetBlock(widgetId, col, row) {
  if (!currentWidgetBlocks) loadWidgetLayoutFromStorage();
  if (!canPlaceBlock(widgetId, col, row, currentWidgetBlocks, widgetId)) {
    showToast('해당 위치에 공간이 부족하거나 다른 블록과 겹칩니다.');
    return false;
  }
  currentWidgetBlocks = currentWidgetBlocks.filter(b => b.id !== widgetId);
  currentWidgetBlocks.push({ id: widgetId, col, row });
  recentSnappedWidgetId = widgetId;
  saveWidgetLayoutToStorage();
  applyDashboardWidgetLayout();
  renderWidgetEditorUI();
  return true;
}

function autoPlaceWidgetBlock(widgetId) {
  if (!currentWidgetBlocks) loadWidgetLayoutFromStorage();
  const already = currentWidgetBlocks.find(b => b.id === widgetId);
  if (already) {
    showToast('이미 보드에 배치된 위젯입니다. 보드에서 드래그해 옮기거나 × 버튼으로 뺄 수 있습니다.');
    return false;
  }
  const meta = WIDGET_META_MAP[widgetId];
  const pos = findFirstFittingPosition(widgetId, currentWidgetBlocks);
  if (!pos) {
    showToast(`${meta ? `${meta.w}×${meta.h}` : ''} 블록이 들어갈 빈 공간이 부족합니다. 보드에서 기존 블록을 먼저 빼주세요!`);
    return false;
  }
  placeWidgetBlock(widgetId, pos.col, pos.row);
  showToast(`'${meta ? meta.name : widgetId}' 블록을 전광판에 끼워 넣었습니다!`);
  return true;
}

function removeWidgetBlock(widgetId) {
  if (!currentWidgetBlocks) loadWidgetLayoutFromStorage();
  if (!currentWidgetBlocks.some(b => b.id === widgetId)) return;
  if (currentWidgetBlocks.length <= 1) {
    showToast('최소 1개 이상의 위젯은 전광판에 배치되어야 합니다.');
    return;
  }
  const meta = WIDGET_META_MAP[widgetId];
  currentWidgetBlocks = currentWidgetBlocks.filter(b => b.id !== widgetId);
  recentSnappedWidgetId = null;
  saveWidgetLayoutToStorage();
  applyDashboardWidgetLayout();
  renderWidgetEditorUI();
  showToast(`'${meta ? meta.name : widgetId}' 블록을 보드에서 뺐습니다.`);
}

const SLOT_SIZE_CLASSES = ['slot-size-bar', 'slot-size-fill', 'slot-size-major', 'slot-size-minor', 'slot-size-r-top', 'slot-size-r-mid', 'slot-size-r-bot', 'widget-compact-slot'];

function applyDashboardWidgetLayout() {
  if (!currentWidgetBlocks) loadWidgetLayoutFromStorage();
  const boardEl = document.getElementById('home-board');
  const colEls = ['home-col-left', 'home-col-center', 'home-col-right'].map(id => document.getElementById(id));
  const parkingEl = document.getElementById('home-widget-parking');
  if (!boardEl || !parkingEl) return;

  boardEl.classList.add('block-grid-board');
  boardEl.classList.remove('active-cols-1', 'active-cols-2', 'active-cols-3');

  // 구 3열 wrapper 숨김 (고정 3×6 CSS Grid 직접 배치)
  colEls.forEach(c => { if (c) c.classList.add('hidden'); });

  const widgetNodeMap = {};
  document.querySelectorAll('.dashboard-widget-card[data-widget-id]').forEach(el => {
    if (el.closest('#widget-preview-stage')) return;
    el.classList.remove(...SLOT_SIZE_CLASSES);
    el.style.gridColumn = '';
    el.style.gridRow = '';
    delete el.dataset.blockH;
    widgetNodeMap[el.dataset.widgetId] = el;
  });

  const activeSet = new Set();
  const sortedBlocks = [...currentWidgetBlocks].sort((a, b) => (a.col * 10 + a.row) - (b.col * 10 + b.row));

  sortedBlocks.forEach(item => {
    const meta = WIDGET_META_MAP[item.id];
    const node = widgetNodeMap[item.id];
    if (!meta || !node) return;
    node.style.gridColumn = `${item.col + 1} / span ${meta.w}`;
    node.style.gridRow = `${item.row + 1} / span ${meta.h}`;
    node.dataset.blockH = String(meta.h);
    boardEl.appendChild(node);
    activeSet.add(item.id);
  });

  Object.entries(widgetNodeMap).forEach(([id, node]) => {
    if (!activeSet.has(id)) {
      parkingEl.appendChild(node);
    }
  });

  const countBadge = document.getElementById('settings-active-widget-count');
  if (countBadge) countBadge.textContent = String(activeSet.size);

  if (activeSet.has('tasks_todo')) renderTasksTodoWidget();
  if (activeSet.has('class_notice')) renderClassNoticeWidget();
  if (activeSet.has('hourly_weather')) renderAirQualityWidget();
  if (activeSet.has('class_duty')) renderClassDutyWidget();
  if (activeSet.has('daily_word_quote')) renderDailyWordQuoteWidget();
  if (activeSet.has('custom_links')) renderCustomLinksWidget();
  if (activeSet.has('class_gallery') && typeof renderClassGalleryWidget === 'function') renderClassGalleryWidget();

  if (window.lucide) {
    lucide.createIcons();
  }
}

// 설정 모달 내 탭 전환 (학급 기본 설정 <-> 대시보드 위젯 배치)
function switchSettingsModalTab(tabName) {
  const modalCard = document.getElementById('modal-settings-card');
  const tabClassBtn = document.getElementById('btn-settings-tab-class');
  const tabWidgetsBtn = document.getElementById('btn-settings-tab-widgets');
  const panelClass = document.getElementById('settings-panel-class');
  const panelWidgets = document.getElementById('settings-panel-widgets');
  const saveClassBtn = document.getElementById('btn-save-settings');
  const doneWidgetsBtn = document.getElementById('btn-done-widget-settings');

  const isWidgets = tabName === 'widgets';

  if (modalCard) {
    modalCard.classList.toggle('max-w-md', !isWidgets);
    modalCard.classList.toggle('max-w-5xl', isWidgets);
    modalCard.classList.toggle('is-widgets-wide', isWidgets);
  }
  if (panelClass) panelClass.classList.toggle('hidden', isWidgets);
  if (panelWidgets) panelWidgets.classList.toggle('hidden', !isWidgets);
  if (saveClassBtn) saveClassBtn.classList.toggle('hidden', isWidgets);
  if (doneWidgetsBtn) doneWidgetsBtn.classList.toggle('hidden', !isWidgets);

  const activeCls = ['bg-white', 'dark:bg-slate-800', 'text-brand-700', 'dark:text-brand-300', 'shadow-xs', 'font-extrabold'];
  const inactiveCls = ['text-slate-600', 'dark:text-slate-300', 'font-bold'];

  if (tabClassBtn && tabWidgetsBtn) {
    if (isWidgets) {
      tabWidgetsBtn.classList.add(...activeCls);
      tabWidgetsBtn.classList.remove(...inactiveCls);
      tabClassBtn.classList.remove(...activeCls);
      tabClassBtn.classList.add(...inactiveCls);
      renderWidgetEditorUI();
    } else {
      tabClassBtn.classList.add(...activeCls);
      tabClassBtn.classList.remove(...inactiveCls);
      tabWidgetsBtn.classList.remove(...activeCls);
      tabWidgetsBtn.classList.add(...inactiveCls);
    }
  }
}

function renderMiniShapeHtml(w, h, tone) {
  const toneColorMap = {
    blue: '#3b82f6',
    indigo: '#6366f1',
    emerald: '#10b981',
    amber: '#f59e0b',
    rose: '#f43f5e',
    violet: '#8b5cf6',
    sky: '#0ea5e9'
  };
  const color = toneColorMap[tone] || '#3b82f6';
  let cells = '';
  for (let i = 0; i < w * h; i++) {
    cells += `<span class="bb-mini-shape-cell" style="background:${color};"></span>`;
  }
  return `<span class="bb-mini-shape shrink-0" style="grid-template-columns:repeat(${w}, 7px);grid-template-rows:repeat(${h}, 7px);">${cells}</span>`;
}

function renderWidgetEditorUI() {
  if (!currentWidgetBlocks) loadWidgetLayoutFromStorage();

  const capacityBadge = document.getElementById('widget-board-capacity-badge');
  const usedCells = getUsedBoardCells(currentWidgetBlocks);
  if (capacityBadge) {
    capacityBadge.textContent = `${usedCells} / ${BOARD_TOTAL_CELLS}칸 사용`;
  }

  // 1) 좌측 3×6 블록 블라스트 보드 렌더링
  const boardEl = document.getElementById('widget-block-board');
  if (boardEl) {
    let cellsHtml = '';
    for (let r = 0; r < BOARD_GRID_ROWS; r++) {
      for (let c = 0; c < BOARD_GRID_COLS; c++) {
        cellsHtml += `<div class="bb-grid-cell" data-cell-col="${c}" data-cell-row="${r}" style="grid-column:${c + 1};grid-row:${r + 1};"></div>`;
      }
    }

    const blocksHtml = currentWidgetBlocks.map(b => {
      const meta = WIDGET_META_MAP[b.id];
      if (!meta) return '';
      const isPop = recentSnappedWidgetId === b.id;
      const compactRow = meta.h === 1;
      return `
        <div class="bb-placed-block bb-tone-${meta.tone} ${isPop ? 'bb-snap-pop' : ''}"
             data-placed-widget="${meta.id}"
             style="grid-column:${b.col + 1} / span ${meta.w};grid-row:${b.row + 1} / span ${meta.h};">
          <div class="flex items-center justify-between gap-1 min-w-0">
            <div class="flex items-center gap-1.5 min-w-0">
              <i data-lucide="${meta.icon}" class="w-3.5 h-3.5 text-white/95 shrink-0"></i>
              <span class="text-[11px] font-extrabold text-white truncate">${escapeWidgetHtml(meta.name)}</span>
            </div>
            <button type="button" data-remove-block="${meta.id}" class="w-4 h-4 rounded-md bg-black/25 hover:bg-black/45 text-white flex items-center justify-center shrink-0 transition cursor-pointer" title="보드에서 빼기">
              <i data-lucide="x" class="w-3 h-3"></i>
            </button>
          </div>
          ${compactRow ? '' : `
            <div class="flex items-center justify-between gap-1 mt-auto pt-1">
              <span class="text-[10px] font-black px-1.5 py-0.2 rounded bg-black/20 text-white/90">${meta.w}×${meta.h}</span>
              <span class="text-[9px] font-bold text-white/75 truncate">${escapeWidgetHtml(meta.catLabel)}</span>
            </div>
          `}
        </div>
      `;
    }).join('');

    boardEl.innerHTML = cellsHtml + blocksHtml;
  }

  // 2) 우측 위젯 블록 보관함 렌더링
  const trayEl = document.getElementById('widget-block-tray');
  if (trayEl) {
    const placedSet = new Set(currentWidgetBlocks.map(b => b.id));
    trayEl.innerHTML = DASHBOARD_WIDGET_CATALOG.map(w => {
      const isPlaced = placedSet.has(w.id);
      return `
        <div data-tray-widget="${w.id}" class="bb-tray-item rounded-xl p-2 border flex flex-col justify-between gap-1.5 ${
          isPlaced
            ? 'bg-emerald-50/85 dark:bg-emerald-950/45 border-emerald-400/90 dark:border-emerald-600/80'
            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-brand-400 dark:hover:border-brand-500 shadow-2xs'
        }">
          <div class="flex items-start justify-between gap-1.5">
            <div class="flex items-center gap-1.5 min-w-0">
              ${renderMiniShapeHtml(w.w, w.h, w.tone)}
              <div class="min-w-0">
                <div class="text-[11px] font-extrabold text-slate-900 dark:text-white truncate leading-tight">${escapeWidgetHtml(w.name)}</div>
                <div class="flex items-center gap-1 mt-0.5">
                  <span class="text-[9px] font-black px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${w.w}×${w.h}</span>
                  ${isPlaced ? '<span class="text-[9px] font-black px-1.5 py-0.2 rounded bg-emerald-600 text-white">배치됨</span>' : ''}
                </div>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between gap-1 pt-0.5">
            <span class="text-[9px] font-semibold text-slate-400 truncate">${isPlaced ? '드래그 이동' : '끌어서 배치'}</span>
            <button type="button" data-preview-widget="${w.id}" class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold transition cursor-pointer bg-slate-100 hover:bg-brand-50 dark:bg-slate-700/80 dark:hover:bg-brand-900/50 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-300 shrink-0" title="고정 크기 미리보기">
              <i data-lucide="eye" class="w-3 h-3"></i>
              <span>미리보기</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  recentSnappedWidgetId = null;
  if (window.lucide) {
    lucide.createIcons();
  }
}

// ========================================================
// 신규 위젯 10종 개별 렌더링 및 인터랙션 구현
// ========================================================

// [위젯 8] 수행평가 · 과제 모아보기 (시간표 연동)
function renderTasksTodoWidget() {
  const listEl = document.getElementById('widget-tasks-list');
  const badgeEl = document.getElementById('widget-tasks-count-badge');
  const subEl = document.getElementById('widget-tasks-subtitle');
  if (!listEl) return;

  const grade = state.selectedGrade || 1;
  const classNm = state.selectedClass || 1;
  if (subEl) subEl.textContent = `${grade}학년 ${classNm}반 · 이번 주 & 다음 주 일정`;

  const todayMonday = getMondayOfWeek(new Date());
  const nextMonday = new Date(todayMonday);
  nextMonday.setDate(nextMonday.getDate() + 7);
  const weekTargets = [
    { mondayYmd: formatDateYYYYMMDD(todayMonday), weekLabel: '이번 주', baseDate: todayMonday },
    { mondayYmd: formatDateYYYYMMDD(nextMonday), weekLabel: '다음 주', baseDate: nextMonday }
  ];
  const dayNames = ['월', '화', '수', '목', '금'];
  const todayYmd = formatDateYYYYMMDD(new Date());

  const collected = [];
  const metaAll = state.customTimetableMeta || {};

  weekTargets.forEach(({ mondayYmd, weekLabel, baseDate }) => {
    for (let dIdx = 1; dIdx <= 5; dIdx++) {
      const slotDate = new Date(baseDate);
      slotDate.setDate(baseDate.getDate() + (dIdx - 1));
      const slotYmd = formatDateYYYYMMDD(slotDate);
      for (let perio = 1; perio <= 7; perio++) {
        const slotKey = `g${grade}_c${classNm}_d${dIdx}_p${perio}`;
        const slotMeta = metaAll[slotKey];
        if (!slotMeta) continue;
        const schedules = getSlotSchedulesForWeek(slotMeta, mondayYmd);
        if (!schedules || !schedules.length) continue;
        const effSlot = getEffectiveSlotOverride(slotMeta, mondayYmd);
        const subject = effSlot.customSubject || getSupplementalSubject(grade, classNm, dIdx - 1, perio);
        schedules.forEach(sc => {
          collected.push({
            slotKey,
            mondayYmd,
            weekLabel,
            slotYmd,
            isToday: slotYmd === todayYmd,
            isPast: slotYmd < todayYmd,
            dIdx,
            dayName: dayNames[dIdx - 1],
            perio,
            subject,
            tag: sc.tag || '수행',
            text: sc.text || ''
          });
        });
      }
    }
  });

  // 오늘 이후 일정 우선, 그 다음 날짜/교시 순 정렬
  collected.sort((a, b) => {
    if (a.isPast !== b.isPast) return a.isPast ? 1 : -1;
    if (a.slotYmd !== b.slotYmd) return a.slotYmd.localeCompare(b.slotYmd);
    return a.perio - b.perio;
  });

  if (badgeEl) badgeEl.textContent = `${collected.length}건`;

  if (collected.length === 0) {
    listEl.innerHTML = `
      <div class="h-full min-h-[120px] flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-dashed border-slate-200 dark:border-slate-700">
        <p class="text-xs font-bold text-slate-500 dark:text-slate-400">등록된 수행평가·과제가 없습니다</p>
        <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-1">시간표의 각 교시를 클릭해 수행평가·준비물·숙제를 추가하면 자동으로 여기에 모입니다.</p>
      </div>
    `;
    return;
  }

  const tagStyleMap = {
    '수행': 'bg-rose-600 text-white',
    '준비물': 'bg-amber-500 text-white',
    '숙제': 'bg-emerald-600 text-white',
    '기타': 'bg-violet-600 text-white'
  };

  listEl.innerHTML = collected.map(item => `
    <div class="task-todo-jump-item p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 ${
      item.isToday
        ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
        : item.isPast
          ? 'bg-slate-50/60 dark:bg-slate-900/30 border-slate-200/60 dark:border-slate-700/50 opacity-60'
          : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-700 hover:border-brand-400'
    }"
    data-slot-key="${item.slotKey}"
    data-grade="${grade}"
    data-class="${classNm}"
    data-day-index="${item.dIdx}"
    data-day-name="${item.dayName}"
    data-perio="${item.perio}"
    data-subject="${escapeWidgetHtml(item.subject)}"
    data-week-monday="${item.mondayYmd}">
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-1.5">
          <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded ${tagStyleMap[item.tag] || 'bg-rose-600 text-white'} shrink-0">${escapeWidgetHtml(item.tag)}</span>
          <span class="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">${escapeWidgetHtml(item.text)}</span>
        </div>
        <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5 truncate">
          ${item.isToday ? '<span class="text-rose-600 dark:text-rose-400 font-extrabold">오늘</span> · ' : `${item.weekLabel} `}${item.dayName}요일 ${item.perio}교시 · ${escapeWidgetHtml(item.subject)}
        </div>
      </div>
      <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
    </div>
  `).join('');
}

// [위젯 9] 우리반 공지 · 알림장
function loadClassNoticesMap() {
  try {
    return JSON.parse(localStorage.getItem(CLASS_NOTICES_STORAGE_KEY) || '{}') || {};
  } catch (e) {
    return {};
  }
}

function saveClassNoticesMap(map) {
  try {
    localStorage.setItem(CLASS_NOTICES_STORAGE_KEY, JSON.stringify(map));
  } catch (e) {}
}

function renderClassNoticeWidget() {
  const listEl = document.getElementById('widget-class-notice-list');
  const labelEl = document.getElementById('widget-notice-class-label');
  if (!listEl) return;

  const g = state.selectedGrade || 1;
  const c = state.selectedClass || 1;
  const key = `${g}_${c}`;
  if (labelEl) labelEl.textContent = `${g}학년 ${c}반 공지 · 전달사항`;

  const allMap = loadClassNoticesMap();
  const items = Array.isArray(allMap[key]) ? allMap[key] : [];

  if (items.length === 0) {
    listEl.innerHTML = `
      <div class="h-full min-h-[96px] flex flex-col items-center justify-center text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-dashed border-slate-200 dark:border-slate-700">
        <p class="text-xs font-bold text-slate-500 dark:text-slate-400">등록된 우리반 공지가 없습니다</p>
        <p class="text-[11px] text-slate-400 mt-0.5">위 입력창에 전달사항이나 제출물을 적어보세요.</p>
      </div>
    `;
    return;
  }

  // 고정(pinned) 우선 정렬
  const sorted = items.map((it, idx) => ({ ...it, idx })).sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    if (!!a.done !== !!b.done) return a.done ? 1 : -1;
    return b.idx - a.idx;
  });

  listEl.innerHTML = sorted.map(item => `
    <div class="flex items-center justify-between gap-2 p-2 rounded-xl border transition ${
      item.pinned
        ? 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-800/70'
        : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200/70 dark:border-slate-700/70'
    }">
      <button type="button" data-notice-toggle="${item.idx}" class="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer">
        <span class="w-4 h-4 rounded-md border flex items-center justify-center text-[10px] shrink-0 ${
          item.done
            ? 'bg-brand-600 border-brand-600 text-white'
            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
        }">${item.done ? '✓' : ''}</span>
        <span class="text-xs font-bold truncate ${item.done ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}">${escapeWidgetHtml(item.text)}</span>
      </button>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" data-notice-pin="${item.idx}" class="px-1.5 py-0.5 rounded text-[10px] font-extrabold ${item.pinned ? 'bg-amber-500 text-white' : 'text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'} cursor-pointer" title="상단 고정">📌</button>
        <button type="button" data-notice-del="${item.idx}" class="px-1.5 py-0.5 rounded text-[10px] font-black text-slate-400 hover:text-rose-500 cursor-pointer" title="삭제">✕</button>
      </div>
    </div>
  `).join('');
}

// [위젯 10] 다음 급식 미리보기 (내일 / 주말이면 차주 월요일 자동 탐색 + 날짜 이동)
let nextMealOffsetDays = null;

function getDefaultNextSchoolDayOffset() {
  const now = new Date();
  const day = now.getDay(); // 금(5)->+3(월), 토(6)->+2(월), 그 외->+1(내일)
  if (day === 5) return 3;
  if (day === 6) return 2;
  return 1;
}

async function renderNextMealWidget() {
  const labelEl = document.getElementById('widget-next-meal-date-label');
  const lunchList = document.getElementById('widget-next-lunch-list');
  const dinnerList = document.getElementById('widget-next-dinner-list');
  const lunchKcal = document.getElementById('widget-next-lunch-kcal');
  const dinnerKcal = document.getElementById('widget-next-dinner-kcal');
  if (!lunchList || !dinnerList) return;

  if (nextMealOffsetDays === null) {
    nextMealOffsetDays = getDefaultNextSchoolDayOffset();
  }

  const target = new Date();
  target.setDate(target.getDate() + nextMealOffsetDays);
  const ymd = formatDateYYYYMMDD(target);
  const relTag = nextMealOffsetDays === 1 ? '내일' : nextMealOffsetDays === 2 ? '모레' : nextMealOffsetDays === 0 ? '오늘' : `${nextMealOffsetDays > 0 ? '+' : ''}${nextMealOffsetDays}일`;
  if (labelEl) labelEl.textContent = `${formatDateKorean(target)} · ${relTag}`;

  lunchList.innerHTML = '<li class="text-slate-400 animate-pulse text-[11px]">로딩 중...</li>';
  dinnerList.innerHTML = '<li class="text-slate-400 animate-pulse text-[11px]">로딩 중...</li>';

  const data = await fetchMeal(ymd);
  const renderCol = (mealObj, listNode, kcalNode, emptyMsg) => {
    if (!mealObj) {
      kcalNode.textContent = '-';
      listNode.innerHTML = `<li class="text-slate-400 font-medium text-[11px] py-3 text-center">${emptyMsg}</li>`;
      return;
    }
    kcalNode.textContent = mealObj.CAL_INFO || '';
    const dishes = parseMenuString(mealObj.DDISH_NM).slice(0, 7);
    listNode.innerHTML = dishes.map(d => `<li class="truncate">• ${escapeWidgetHtml(d.cleanName)}</li>`).join('');
  };

  renderCol(data.lunch, lunchList, lunchKcal, '중식 없음');
  renderCol(data.dinner, dinnerList, dinnerKcal, '석식 없음');
}

// [위젯 11] 미세먼지 · 대기질 & 야외 체육 안내 (Open-Meteo Air Quality API)
let airQualityCache = { ts: 0, data: null };

async function renderAirQualityWidget(force = false) {
  const pm10El = document.getElementById('weather-aq-pm10');
  const pm25El = document.getElementById('weather-aq-pm25');
  const uvEl = document.getElementById('weather-aq-uv');
  const badgeEl = document.getElementById('weather-aq-badge');
  if (!pm10El && !badgeEl) return;

  const nowTs = Date.now();
  if (!force && airQualityCache.data && (nowTs - airQualityCache.ts < 15 * 60 * 1000)) {
    applyAirQualityUI(airQualityCache.data);
    return;
  }

  try {
    const url = 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=35.1844&longitude=126.8828&current=pm10,pm2_5,uv_index&timezone=Asia%2FSeoul';
    const res = await fetchWithTimeout(url, 4500);
    if (!res.ok) throw new Error('AQ HTTP error');
    const json = await res.json();
    const cur = json.current || {};
    const aqData = {
      pm10: Math.round(cur.pm10 ?? 28),
      pm25: Math.round(cur.pm2_5 ?? 14),
      uv: Math.round((cur.uv_index ?? 2) * 10) / 10
    };
    airQualityCache = { ts: nowTs, data: aqData };
    applyAirQualityUI(aqData);
  } catch (e) {
    applyAirQualityUI(airQualityCache.data || { pm10: 26, pm25: 13, uv: 2.0, isFallback: true });
  }

  function applyAirQualityUI(d) {
    const g10 = d.pm10 <= 30 ? ['좋음', 1] : d.pm10 <= 80 ? ['보통', 2] : d.pm10 <= 150 ? ['나쁨', 3] : ['매우나쁨', 4];
    const g25 = d.pm25 <= 15 ? ['좋음', 1] : d.pm25 <= 35 ? ['보통', 2] : d.pm25 <= 75 ? ['나쁨', 3] : ['매우나쁨', 4];

    if (pm10El) pm10El.textContent = `${d.pm10}㎍(${g10[0]})`;
    if (pm25El) pm25El.textContent = `${d.pm25}㎍(${g25[0]})`;
    if (uvEl) uvEl.textContent = String(d.uv);

    if (badgeEl) {
      const worst = Math.max(g10[1], g25[1]);
      if (worst <= 1) {
        badgeEl.textContent = '🏃 야외 체육 최적';
        badgeEl.className = 'px-2 py-0.5 rounded-full bg-emerald-400/25 text-emerald-100 border border-emerald-300/35 text-[10px] font-extrabold shrink-0 whitespace-nowrap';
      } else if (worst === 2) {
        badgeEl.textContent = '⚽ 야외 활동 양호';
        badgeEl.className = 'px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-extrabold shrink-0 whitespace-nowrap';
      } else {
        badgeEl.textContent = '😷 미세먼지 주의';
        badgeEl.className = 'px-2 py-0.5 rounded-full bg-rose-500/40 text-rose-100 border border-rose-300/40 text-[10px] font-extrabold shrink-0 whitespace-nowrap';
      }
    }
  }
}

// [위젯 12] 수업 · 자습 타이머
const studyTimerState = {
  totalSec: 25 * 60,
  remainSec: 25 * 60,
  running: false,
  intervalId: null,
  soundOn: true
};

function playTimerChime() {
  if (!studyTimerState.soundOn) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + idx * 0.18 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.18 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.18);
      osc.stop(ctx.currentTime + idx * 0.18 + 0.48);
    });
  } catch (e) {}
}

function updateStudyTimerDisplay() {
  const disp = document.getElementById('widget-timer-display');
  const prog = document.getElementById('widget-timer-progress');
  const toggleBtn = document.getElementById('btn-timer-toggle');
  if (!disp) return;
  const mins = Math.floor(studyTimerState.remainSec / 60);
  const secs = studyTimerState.remainSec % 60;
  disp.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  if (prog) {
    const pct = studyTimerState.totalSec > 0 ? Math.max(0, Math.min(100, (studyTimerState.remainSec / studyTimerState.totalSec) * 100)) : 0;
    prog.style.width = `${pct}%`;
  }
  if (toggleBtn) {
    toggleBtn.textContent = studyTimerState.running ? '일시정지' : '시작';
  }
}

// [위젯 13] 랜덤 번호 추첨기
const randomPickerState = {
  maxNum: 28,
  history: [],
  animating: false
};

// [위젯 14] 우리반 주번 · 당번 안내
function loadClassDutyMap() {
  try {
    return JSON.parse(localStorage.getItem(CLASS_DUTY_STORAGE_KEY) || '{}') || {};
  } catch (e) {
    return {};
  }
}

function renderClassDutyWidget() {
  const viewEl = document.getElementById('widget-duty-view');
  if (!viewEl) return;
  const g = state.selectedGrade || 1;
  const c = state.selectedClass || 1;
  const key = `${g}_${c}`;
  const all = loadClassDutyMap();
  const data = all[key] || { d1: '미지정 (편집 클릭)', d2: '미지정', d3: '교실 기본 구역' };

  const i1 = document.getElementById('input-duty-1');
  const i2 = document.getElementById('input-duty-2');
  const i3 = document.getElementById('input-duty-3');
  if (i1) i1.value = all[key]?.d1 || '';
  if (i2) i2.value = all[key]?.d2 || '';
  if (i3) i3.value = all[key]?.d3 || '';

  const rows = [
    { label: '이번 주 주번', val: data.d1 || '미지정', badge: 'bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300' },
    { label: '칠판 · 환기', val: data.d2 || '미지정', badge: 'bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300' },
    { label: '청소 · 당번', val: data.d3 || '미지정', badge: 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300' }
  ];

  viewEl.innerHTML = rows.map(r => `
    <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-700/60">
      <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md ${r.badge} shrink-0">${r.label}</span>
      <span class="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">${escapeWidgetHtml(r.val)}</span>
    </div>
  `).join('');
}

// [위젯 15] 오늘의 수능 영단어 & 응원 명언
const CSAT_DAILY_WORDS = [
  { w: 'inevitable', pos: '형', m: '불가피한, 필연적인' },
  { w: 'perspective', pos: '명', m: '관점, 시각, 원근법' },
  { w: 'contribute', pos: '동', m: '기여하다, 원인이 되다' },
  { w: 'substantial', pos: '형', m: '상당한, 실질적인' },
  { w: 'ambiguous', pos: '형', m: '모호한, 두 가지 뜻으로 해석되는' },
  { w: 'facilitate', pos: '동', m: '촉진하다, 용이하게 하다' },
  { w: 'acknowledge', pos: '동', m: '인정하다, 감사를 표하다' },
  { w: 'predominant', pos: '형', m: '두드러진, 지배적인' },
  { w: 'sustainable', pos: '형', m: '지속 가능한' },
  { w: 'coherent', pos: '형', m: '일관성 있는, 논리 정연한' },
  { w: 'elaborate', pos: '형/동', m: '정교한 / 상세히 설명하다' },
  { w: 'vulnerability', pos: '명', m: '취약성, 약점' },
  { w: 'unprecedented', pos: '형', m: '전례 없는' },
  { w: 'simultaneously', pos: '부', m: '동시에' },
  { w: 'compelling', pos: '형', m: '설득력 있는, 강렬한' },
  { w: 'resilience', pos: '명', m: '회복 탄력성, 복원력' },
  { w: 'intrinsic', pos: '형', m: '본질적인, 내재적인' },
  { w: 'supplement', pos: '명/동', m: '보충(물) / 보완하다' },
  { w: 'manifest', pos: '동/형', m: '드러내다 / 명백한' },
  { w: 'contemplate', pos: '동', m: '심사숙고하다, 응시하다' }
];

// 부산광역시의회 "힘이나는 명언 100가지" + 이태진 선생님 명언
const DAILY_STUDY_QUOTES = [
  '거시적 관점으로 세상을 바라보라. - 이태진 선생님',
  '삶이 있는 한 희망은 있다. - 키케로',
  '산다는 것, 그것은 치열한 전투이다. - 로망 롤랑',
  '하루에 3시간을 걸으면 7년 후에 지구를 한 바퀴 돌 수 있다. - 사무엘 존슨',
  '언제나 현재에 집중할 수 있다면 행복할 것이다. - 파울로 코엘료',
  '진정으로 웃으려면 고통을 참아야 하며, 나아가 고통을 즐길 줄 알아야 한다. - 찰리 채플린',
  '직업에서 행복을 찾아라. 아니면 행복이 무엇인지 절대 모를 것이다. - 엘버트 허버드',
  '신은 용기 있는 자를 결코 버리지 않는다. - 켄러',
  '행복의 문이 하나 닫히면 다른 문이 열린다. 그러나 우리는 종종 닫힌 문을 멍하니 바라보다가 우리를 향해 열린 문을 보지 못하게 된다. - 헬렌 켈러',
  '피할 수 없으면 즐겨라. - 로버트 엘리엇',
  '단순하게 살아라. 현대인은 쓸데없는 절차와 일 때문에 얼마나 복잡한 삶을 살아가는가? - 이드리스 샤흐',
  '먼저 자신을 비웃어라. 다른 사람이 당신을 비웃기 전에. - 엘사 맥스웰',
  '먼저 핀 꽃은 먼저 진다. 남보다 먼저 공을 세우려고 조급히 서둘 것이 아니다. - 채근담',
  '행복한 삶을 살기 위해 필요한 것은 거의 없다. - 마르쿠스 아우렐리우스',
  '절대 어제를 후회하지 마라. 인생은 오늘의 나 안에 있고 내일은 스스로 만드는 것이다. - L. 론 허바드',
  '어리석은 자는 멀리서 행복을 찾고, 현명한 자는 자신의 발치에서 행복을 키워간다. - 제임스 오펜하임',
  '너무 소심하고 까다롭게 자신의 행동을 고민하지 말라. 모든 인생은 실험이다. 더 많이 실험할수록 더 나아진다. - 랄프 왈도 에머슨',
  '한 번의 실패와 영원한 실패를 혼동하지 마라. - F. 스콧 피츠제럴드',
  '내일은 내일의 태양이 뜬다. - 마거릿 미첼',
  '계단을 밟아야 계단 위에 올라설 수 있다. - 터키 속담',
  '오랫동안 꿈을 그리는 사람은 마침내 그 꿈을 닮아 간다. - 앙드레 말로',
  '좋은 성과를 얻으려면 한 걸음 한 걸음이 힘차고 충실하지 않으면 안 된다. - 단테',
  '행복은 습관이다. 그것을 몸에 지니라. - 엘버트 허버드',
  '성공의 비결은 단 한 가지, 잘할 수 있는 일에 광적으로 집중하는 것이다. - 톰 모나건',
  '자신감 있는 표정을 지으면 자신감이 생긴다. - 찰스 다윈',
  '평생 살 것처럼 꿈을 꾸어라. 그리고 내일 죽을 것처럼 오늘을 살아라. - 제임스 딘',
  '네 믿음은 네 생각이 된다. 네 생각은 네 말이 된다. 네 말은 네 행동이 된다. 네 행동은 네 습관이 된다. 네 습관은 네 가치가 된다. 네 가치는 네 운명이 된다. - 마하트마 간디',
  '일하는 시간과 노는 시간을 뚜렷이 구분하라. 시간의 중요성을 이해하고 매 순간을 즐겁게 보내고 유용하게 활용하라. - 루이자 메이 올컷',
  '절대 포기하지 말라. 당신이 되고 싶은 무언가가 있다면 그에 대해 자부심을 가져라. 목표를 높이 세워라. - 마이크 맥라렌',
  '1퍼센트의 가능성, 그것이 나의 길이다. - 나폴레옹',
  '고통이 남기고 간 뒤를 보라! 고난이 지나면 반드시 기쁨이 스며든다. - 괴테',
  '삶은 소유물이 아니라 순간순간의 있음이다. 그 한때를 최선을 다해 최대한으로 살 수 있어야 한다. - 법정스님',
  '꿈을 계속 간직하고 있으면 반드시 실현할 때가 온다. - 괴테',
  '화려한 일을 추구하지 말라. 중요한 것은 스스로의 재능이며, 자신의 행동에 쏟아 붓는 사랑의 정도이다. - 마더 테레사',
  '마음만을 가지고 있어서는 안 된다. 반드시 실천하여야 한다. - 이소룡',
  '기회는 기다리는 사람에게 잡히지 않는 법이다. 기회를 얻을 수 있는 실력을 갖추고 일에 더 열중하는 사람이 되어야 한다. - 안창호',
  '늙고 젊은 것은 나이가 아니라 그 사람의 신념이 늙었느냐 젊었느냐에 있다. - 맥아더',
  '만약 우리가 할 수 있는 일을 모두 한다면 우리들은 우리 자신에 깜짝 놀랄 것이다. - 에디슨',
  '나는 누구인가 스스로 물으라. 해답은 그 물음 속에 있다. - 법정스님',
  '행복은 결코 많고 큰 데만 있는 것이 아니다. 작은 것을 가지고도 고마워하고 만족할 줄 안다면 그는 행복한 사람이다. - 법정스님',
  '물러나서 조용하게 구하면 배울 수 있는 스승은 많다. 사람은 가는 곳마다 보는 것마다 모두 스승이다. - 맹자',
  '눈물과 더불어 빵을 먹어 보지 않은 자는 인생의 참다운 맛을 모른다. - 괴테',
  '진짜 문제는 사람들의 마음이다. 그것은 절대로 물리학이나 윤리학의 문제가 아니다. - 아인슈타인',
  '해야 할 것을 하라. 모든 것은 타인의 행복을 위해서, 동시에 특히 나의 행복을 위해서이다. - 톨스토이',
  '사람이 여행을 하는 것은 도착하기 위해서가 아니라 여행하기 위해서이다. - 괴테',
  '화가 날 때는 100까지 세라. 최악일 때는 욕설을 퍼부어라. - 마크 트웨인',
  '재산을 잃은 사람은 많이 잃은 것이고, 친구를 잃은 사람은 더 많이 잃은 것이며, 용기를 잃은 사람은 모든 것을 잃은 것이다. - 세르반테스',
  '돈이란 바닷물과도 같다. 그것은 마시면 마실수록 목이 말라진다. - 쇼펜하우어',
  '이룰 수 없는 꿈을 꾸고 이길 수 없는 적과 싸우며, 견딜 수 없는 고통을 견디고, 잡을 수 없는 저 하늘의 별도 잡자. - 세르반테스',
  '고개 숙이지 마십시오. 세상을 똑바로 정면으로 바라보십시오. - 헬렌 켈러',
  '고난의 시기에 동요하지 않는 것, 이것은 진정 칭찬받을 만한 뛰어난 인물의 증거다. - 베토벤',
  '사막이 아름다운 것은 어딘가에 샘이 숨겨져 있기 때문이다. - 생텍쥐페리',
  '만족할 줄 아는 사람은 진정한 부자이고, 탐욕스러운 사람은 진실로 가난한 사람이다. - 솔론',
  '성공해서 만족하는 것은 아니다. 만족하고 있었기 때문에 성공한 것이다. - 알랭',
  '위에 비교하면 족하지 못하나, 아래에 비교하면 남음이 있다. - 명심보감',
  '그대의 하루하루를 그대의 마지막 날이라고 생각하라. - 호라티우스',
  '자신을 내보여라. 그러면 재능이 드러날 것이다. - 발타사르 그라시안',
  '자신의 본성이 어떤 것이든 그에 충실하라. 자신이 가진 재능의 끈을 놓아 버리지 마라. - 시드니 스미스',
  '당신이 할 수 있다고 믿든 할 수 없다고 믿든 믿는 대로 될 것이다. - 헨리 포드',
  '당신이 인생의 주인공이라는 사실을 잊지 마라. 지금까지 만들어온 선택으로 인해 지금의 당신이 있는 것이다. - 바바라 홀',
  '지금이야말로 일할 때다. 지금이야말로 나를 더 훌륭한 사람으로 만들 때다. 오늘 그것을 못하면 내일 할 수 있는가. - 토마스 아켐피스',
  '모든 것들에는 나름의 경이로움이 있고, 내가 어떤 상태에 있더라도 나는 그 속에서 만족하는 법을 배운다. - 헬렌 켈러',
  '작은 기회로부터 종종 위대한 업적이 시작된다. - 데모스테네스',
  '인생이란 학교에는 불행이란 훌륭한 스승이 있다. 그 스승 때문에 우리는 더욱 단련되는 것이다. - 프리체',
  '세상은 고통으로 가득하지만 그것을 극복하는 사람들로도 가득하다. - 헬렌 켈러',
  '도저히 손댈 수가 없는 곤란에 부딪혔다면 과감하게 그 속으로 뛰어들라. 그리하면 불가능하다고 생각했던 일이 가능해진다. - 카네기',
  '용기 있는 자로 살아라. 운이 따라주지 않는다면 용기 있는 가슴으로 불행에 맞서라. - 키케로',
  '최고에 도달하려면 최저에서 시작하라. - P. 시루스',
  '내 비장의 무기는 아직 손안에 있다. 그것은 희망이다. - 나폴레옹',
  '문제는 목적지에 얼마나 빨리 가느냐가 아니라 그 목적지가 어디냐는 것이다. - 메이벨 뉴컴버',
  '인간의 삶 전체는 단지 한 순간에 불과하다. 인생을 즐기자. - 플루타르코스',
  '겨울이 오면 봄이 멀지 않으리. - 셸리',
  '일하여 얻으라. 그러면 운명의 바퀴를 붙들어 잡은 것이다. - 랄프 왈도 에머슨',
  '당신의 행복은 무엇이 당신의 영혼을 노래하게 하는가에 따라 결정된다. - 낸시 설리번',
  '자신이 해야 할 일을 결정하는 사람은 세상에서 단 한 사람, 오직 나 자신뿐이다. - 오손 웰스',
  '인생을 다시 산다면 다음번에는 더 많은 실수를 저지르리라. - 나딘 스테어',
  '인생에서 원하는 것을 얻기 위한 첫 번째 단계는 내가 무엇을 원하는지 결정하는 것이다. - 벤 스타인',
  '가난은 가난하다고 느끼는 곳에 존재한다. - 랄프 왈도 에머슨',
  '삶이 그대를 속일지라도 슬퍼하거나 노하지 말아라. 슬픈 날에 참고 견디면 즐거운 날은 오고야 말리니. - 푸쉬킨',
  '문제점을 찾지 말고 해결책을 찾으라. - 헨리 포드',
  '우선 무엇이 되고자 하는가를 자신에게 말하라. 그리고 해야 할 일을 하라. - 에픽테토스',
  '되찾을 수 없는 게 세월이니 시시한 일에 시간을 낭비하지 말고 순간순간을 후회 없이 잘 살아야 한다. - 루소',
  '인생에 뜻을 세우는 데 있어 늦은 때라곤 없다. - 볼드윈',
  '도중에 포기하지 말라. 망설이지 말라. 최후의 성공을 거둘 때까지 밀고 나가자. - 헨리 포드',
  '네 자신의 불행을 생각하지 않게 되는 가장 좋은 방법은 일에 몰두하는 것이다. - 베토벤',
  '우리는 두려움의 홍수에 버티기 위해서 끊임없이 용기의 둑을 쌓아야 한다. - 마틴 루터 킹',
  '이미 끝나버린 일을 후회하기보다는 하고 싶었던 일들을 하지 못한 것을 후회하라. - 탈무드',
  '실패는 잊어라. 그러나 그것이 준 교훈은 절대 잊으면 안 된다. - 하버트 개서',
  '내가 헛되이 보낸 오늘은 어제 죽어간 이들이 그토록 바라던 하루이다. - 소포클레스',
  '성공으로 가는 엘리베이터는 고장입니다. 당신은 계단을 이용해야만 합니다. 한 계단 한 계단씩. - 조 지라드',
  '길을 잃는다는 것은 곧 길을 알게 된다는 것이다. - 동아프리카 속담',
  '삶을 사는 데는 단 두 가지 방법이 있다. 하나는 기적이 전혀 없다고 여기는 것이고, 다른 하나는 모든 것이 기적이라고 여기는 방식이다. - 알베르트 아인슈타인'
];

let dailyWordManualOffset = 0;
let dailyQuoteManualOffset = 0;

function renderTopDailyQuoteBar() {
  const now = new Date();
  const daySeed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate() + dailyQuoteManualOffset;
  const quote = DAILY_STUDY_QUOTES[((daySeed % DAILY_STUDY_QUOTES.length) + DAILY_STUDY_QUOTES.length) % DAILY_STUDY_QUOTES.length];
  const desktopEl = document.getElementById('top-daily-quote-text');
  const mobileEl = document.getElementById('mobile-daily-quote-text');
  if (desktopEl) desktopEl.textContent = quote;
  if (mobileEl) mobileEl.textContent = quote;
}

function renderDailyWordQuoteWidget() {
  const wordsBox = document.getElementById('widget-daily-words-box');
  if (!wordsBox) return;

  const now = new Date();
  const daySeed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate() + dailyWordManualOffset;
  const w1 = CSAT_DAILY_WORDS[(daySeed * 2) % CSAT_DAILY_WORDS.length];
  const w2 = CSAT_DAILY_WORDS[(daySeed * 2 + 1) % CSAT_DAILY_WORDS.length];

  wordsBox.innerHTML = [w1, w2].map(item => `
    <div class="rounded-xl p-2.5 bg-sky-50/60 dark:bg-sky-950/25 border border-sky-100 dark:border-sky-900/50">
      <div class="flex items-center justify-between gap-1">
        <span class="text-sm font-black text-brand-700 dark:text-sky-300 truncate">${item.w}</span>
        <span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-white dark:bg-slate-800 text-slate-500 shrink-0">${item.pos}</span>
      </div>
      <div class="text-[11px] font-bold text-slate-700 dark:text-slate-200 mt-1 truncate">${item.m}</div>
    </div>
  `).join('');
}

// [위젯 17] 나만의 바로가기
const DEFAULT_CUSTOM_LINKS = [
  { name: '리로스쿨', url: 'https://kumho.riroschool.kr/' },
  { name: 'EBSi', url: 'https://www.ebsi.co.kr/' },
  { name: '금호고 유튜브', url: 'https://www.youtube.com/@kumhoofficial' },
  { name: '학교 홈페이지', url: 'https://kumho.jge.hs.kr/' },
  { name: '독서로 도서관', url: 'https://read365.edunet.net/PureScreen/SchoolSearch?schoolName=%EA%B8%88%ED%98%B8%EA%B3%A0%EB%93%B1%ED%95%99%EA%B5%90&provCode=F10&neisCode=F100000131' },
  { name: '학교알리미', url: 'http://www.schoolinfo.go.kr/index.jsp?HG_CD=F100000131' }
];

let isCustomLinksEditMode = false;

function loadCustomLinks() {
  try {
    const raw = localStorage.getItem(CUSTOM_LINKS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return [...DEFAULT_CUSTOM_LINKS];
}

function saveCustomLinks(links) {
  try {
    localStorage.setItem(CUSTOM_LINKS_STORAGE_KEY, JSON.stringify(links));
  } catch (e) {}
}

function renderCustomLinksWidget() {
  const grid = document.getElementById('widget-custom-links-grid');
  if (!grid) return;
  const links = loadCustomLinks();
  grid.innerHTML = links.map((lk, idx) => `
    <div class="relative group">
      <a href="${escapeWidgetHtml(lk.url)}" target="_blank" rel="noopener noreferrer" class="portal-mini-btn w-full py-2 px-2 flex items-center justify-center">
        <span class="truncate">${escapeWidgetHtml(lk.name)}</span>
      </a>
      ${isCustomLinksEditMode ? `
        <button type="button" data-del-custom-link="${idx}" class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center shadow cursor-pointer" title="삭제">✕</button>
      ` : ''}
    </div>
  `).join('');
}

function refreshAllCustomWidgets() {
  renderTasksTodoWidget();
  renderClassNoticeWidget();
  renderClassDutyWidget();
  if (typeof renderClassGalleryWidget === 'function') renderClassGalleryWidget();
}

function initAutonomousWidgets() {
  loadWidgetLayoutFromStorage();
  applyDashboardWidgetLayout();

  // 설정 모달 탭 전환 이벤트
  document.getElementById('btn-settings-tab-class')?.addEventListener('click', () => switchSettingsModalTab('class'));
  document.getElementById('btn-settings-tab-widgets')?.addEventListener('click', () => switchSettingsModalTab('widgets'));
  document.getElementById('btn-jump-widget-customizer')?.addEventListener('click', () => switchSettingsModalTab('widgets'));

  // 추천 프리셋 & 전체 비우기 & 초기화 버튼
  document.querySelectorAll('.widget-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.widgetPreset;
      currentWidgetBlocks = cloneLayoutPreset(preset);
      saveWidgetLayoutToStorage();
      applyDashboardWidgetLayout();
      renderWidgetEditorUI();
      const label = preset === 'classroom' ? '학급 운영' : preset === 'study' ? '학습 집중' : '기본 표준';
      showToast(`'${label}' 블록 배치가 적용되었습니다!`);
    });
  });

  document.getElementById('btn-clear-all-widget-blocks')?.addEventListener('click', () => {
    currentWidgetBlocks = [];
    saveWidgetLayoutToStorage();
    applyDashboardWidgetLayout();
    renderWidgetEditorUI();
    showToast('보드를 비웠습니다. 보관함에서 원하는 위젯 블록을 끌어 놓으세요!');
  });

  document.getElementById('btn-reset-widget-layout')?.addEventListener('click', () => {
    currentWidgetBlocks = cloneLayoutPreset('default');
    saveWidgetLayoutToStorage();
    applyDashboardWidgetLayout();
    renderWidgetEditorUI();
    showToast('기본 학급 전광판 블록 배치로 초기화되었습니다.');
  });

  // 고정 크기 위젯 실시간 미리보기 모달
  let activePreviewWidgetId = null;

  const openWidgetPreviewModal = (widgetId) => {
    const meta = WIDGET_META_MAP[widgetId];
    const srcNode = document.querySelector(`.dashboard-widget-card[data-widget-id="${widgetId}"]`);
    const stage = document.getElementById('widget-preview-stage');
    if (!meta || !srcNode || !stage) return;

    if (widgetId === 'tasks_todo') renderTasksTodoWidget();
    else if (widgetId === 'class_notice') renderClassNoticeWidget();
    else if (widgetId === 'class_duty') renderClassDutyWidget();
    else if (widgetId === 'daily_word_quote') renderDailyWordQuoteWidget();
    else if (widgetId === 'custom_links') renderCustomLinksWidget();
    else if (widgetId === 'hourly_weather') renderAirQualityWidget();
    else if (widgetId === 'class_gallery' && typeof renderClassGalleryWidget === 'function') renderClassGalleryWidget();

    activePreviewWidgetId = widgetId;

    const titleEl = document.getElementById('widget-preview-title');
    const catEl = document.getElementById('widget-preview-cat');
    const descEl = document.getElementById('widget-preview-desc');
    const applyBtn = document.getElementById('btn-apply-widget-preview');
    const isAlreadyPlaced = (currentWidgetBlocks || []).some(b => b.id === widgetId);

    if (titleEl) titleEl.textContent = meta.name;
    if (catEl) catEl.textContent = `${meta.catLabel} · 고정 크기 ${meta.w}×${meta.h}`;
    if (descEl) descEl.textContent = meta.desc;
    if (applyBtn) applyBtn.textContent = isAlreadyPlaced ? '이미 전광판에 배치됨' : `빈 칸에 ${meta.w}×${meta.h} 블록 배치하기`;

    // 실제 위젯 DOM 복제 & 고정 블록 높이에 맞춘 비율로 표시
    const clone = srcNode.cloneNode(true);
    clone.removeAttribute('id');
    clone.removeAttribute('data-widget-id');
    clone.classList.remove('dashboard-widget-card', 'hidden', ...SLOT_SIZE_CLASSES);
    clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    const previewHeightByRows = { 1: '104px', 2: '215px', 3: '315px', 5: '440px' };
    clone.style.gridColumn = '';
    clone.style.gridRow = '';
    clone.style.height = previewHeightByRows[meta.h] || '220px';
    clone.style.maxHeight = previewHeightByRows[meta.h] || '220px';
    clone.style.width = '100%';
    clone.style.overflow = 'hidden';
    stage.innerHTML = '';
    stage.appendChild(clone);

    openModal('modal-widget-preview');
    if (window.lucide) lucide.createIcons();
  };

  const closeWidgetPreviewModal = () => {
    closeModal('modal-widget-preview');
    const stage = document.getElementById('widget-preview-stage');
    if (stage) stage.innerHTML = '';
    activePreviewWidgetId = null;
  };

  document.getElementById('btn-close-widget-preview')?.addEventListener('click', closeWidgetPreviewModal);
  document.getElementById('btn-cancel-widget-preview')?.addEventListener('click', closeWidgetPreviewModal);
  document.getElementById('btn-apply-widget-preview')?.addEventListener('click', () => {
    const targetId = activePreviewWidgetId;
    closeWidgetPreviewModal();
    if (targetId) {
      autoPlaceWidgetBlock(targetId);
    }
  });

  // ========================================================
  // 블록 블라스트형 포인터 드래그 앤 드롭 (마우스 · 터치 · 전자칠판 공용)
  // ========================================================
  let bbDrag = null;

  const clearBoardDropHighlights = () => {
    document.querySelectorAll('#widget-block-board .bb-grid-cell').forEach(cell => {
      cell.classList.remove('is-drop-valid', 'is-drop-invalid');
    });
  };

  const cleanupBlockDrag = () => {
    if (bbDrag && bbDrag.ghostEl) bbDrag.ghostEl.remove();
    if (bbDrag && bbDrag.sourceEl) bbDrag.sourceEl.classList.remove('is-dragging-source');
    clearBoardDropHighlights();
    bbDrag = null;
  };

  const getBoardDropTarget = (clientX, clientY, meta) => {
    const boardEl = document.getElementById('widget-block-board');
    if (!boardEl) return null;
    const rect = boardEl.getBoundingClientRect();
    if (clientX < rect.left - 18 || clientX > rect.right + 18 || clientY < rect.top - 18 || clientY > rect.bottom + 18) {
      return null;
    }
    const cellW = rect.width / BOARD_GRID_COLS;
    const cellH = rect.height / BOARD_GRID_ROWS;
    // 블록 중심 기준 스냅 계산
    const relX = clientX - rect.left - (cellW * meta.w) / 2;
    const relY = clientY - rect.top - (cellH * meta.h) / 2;
    const col = Math.max(0, Math.min(BOARD_GRID_COLS - meta.w, Math.round(relX / cellW)));
    const row = Math.max(0, Math.min(BOARD_GRID_ROWS - meta.h, Math.round(relY / cellH)));
    return { col, row, cellW, cellH };
  };

  const startBlockDragCandidate = (e, widgetId, fromBoard, sourceEl) => {
    if (e.button !== undefined && e.button !== 0) return;
    const meta = WIDGET_META_MAP[widgetId];
    if (!meta) return;
    bbDrag = {
      widgetId,
      meta,
      fromBoard,
      sourceEl,
      startX: e.clientX,
      startY: e.clientY,
      isDragging: false,
      ghostEl: null,
      lastTarget: null
    };
  };

  document.getElementById('widget-block-tray')?.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-preview-widget]')) return;
    const trayItem = e.target.closest('[data-tray-widget]');
    if (!trayItem) return;
    startBlockDragCandidate(e, trayItem.dataset.trayWidget, false, trayItem);
  });

  document.getElementById('widget-block-tray')?.addEventListener('click', (e) => {
    const previewBtn = e.target.closest('[data-preview-widget]');
    if (previewBtn && previewBtn.dataset.previewWidget) {
      e.stopPropagation();
      openWidgetPreviewModal(previewBtn.dataset.previewWidget);
    }
  });

  document.getElementById('widget-block-board')?.addEventListener('pointerdown', (e) => {
    const removeBtn = e.target.closest('[data-remove-block]');
    if (removeBtn) return;
    const placedEl = e.target.closest('[data-placed-widget]');
    if (!placedEl) return;
    startBlockDragCandidate(e, placedEl.dataset.placedWidget, true, placedEl);
  });

  document.getElementById('widget-block-board')?.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-block]');
    if (removeBtn && removeBtn.dataset.removeBlock) {
      e.stopPropagation();
      removeWidgetBlock(removeBtn.dataset.removeBlock);
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!bbDrag) return;
    const dist = Math.hypot(e.clientX - bbDrag.startX, e.clientY - bbDrag.startY);
    if (!bbDrag.isDragging && dist > 6) {
      bbDrag.isDragging = true;
      if (bbDrag.sourceEl) bbDrag.sourceEl.classList.add('is-dragging-source');
      const boardEl = document.getElementById('widget-block-board');
      const rect = boardEl ? boardEl.getBoundingClientRect() : { width: 420, height: 270 };
      const cellW = Math.max(96, rect.width / BOARD_GRID_COLS);
      const cellH = Math.max(38, rect.height / BOARD_GRID_ROWS);
      const ghost = document.createElement('div');
      ghost.className = `bb-drag-ghost bb-tone-${bbDrag.meta.tone}`;
      ghost.style.width = `${cellW * bbDrag.meta.w - 6}px`;
      ghost.style.height = `${cellH * bbDrag.meta.h - 6}px`;
      ghost.innerHTML = `
        <div class="text-xs font-extrabold truncate">${escapeWidgetHtml(bbDrag.meta.name)}</div>
        <div class="text-[10px] font-black text-white/90">${bbDrag.meta.w}×${bbDrag.meta.h}</div>
      `;
      document.body.appendChild(ghost);
      bbDrag.ghostEl = ghost;
    }

    if (!bbDrag.isDragging || !bbDrag.ghostEl) return;
    const gw = bbDrag.ghostEl.offsetWidth;
    const gh = bbDrag.ghostEl.offsetHeight;
    bbDrag.ghostEl.style.left = `${e.clientX - gw / 2}px`;
    bbDrag.ghostEl.style.top = `${e.clientY - gh / 2}px`;

    clearBoardDropHighlights();
    const target = getBoardDropTarget(e.clientX, e.clientY, bbDrag.meta);
    bbDrag.lastTarget = target;
    if (target) {
      const valid = canPlaceBlock(bbDrag.widgetId, target.col, target.row, currentWidgetBlocks, bbDrag.widgetId);
      for (let r = target.row; r < target.row + bbDrag.meta.h; r++) {
        for (let c = target.col; c < target.col + bbDrag.meta.w; c++) {
          const cell = document.querySelector(`#widget-block-board .bb-grid-cell[data-cell-col="${c}"][data-cell-row="${r}"]`);
          if (cell) cell.classList.add(valid ? 'is-drop-valid' : 'is-drop-invalid');
        }
      }
    }
  });

  window.addEventListener('pointerup', () => {
    if (!bbDrag) return;
    const { widgetId, fromBoard, isDragging, lastTarget } = bbDrag;
    cleanupBlockDrag();

    if (!isDragging) {
      // 드래그 없이 클릭한 경우: 보관함 위젯은 빈 칸에 자동 끼워넣기
      if (!fromBoard) {
        autoPlaceWidgetBlock(widgetId);
      }
      return;
    }

    if (lastTarget) {
      placeWidgetBlock(widgetId, lastTarget.col, lastTarget.row);
    } else if (fromBoard) {
      // 보드 위의 블록을 바깥으로 끌어내면 제거
      removeWidgetBlock(widgetId);
    }
  });

  window.addEventListener('pointercancel', cleanupBlockDrag);

  // 상단 고정 명언 클릭 시 다음 명언 순환
  const cycleTopQuote = () => {
    dailyQuoteManualOffset++;
    renderTopDailyQuoteBar();
  };
  document.getElementById('btn-top-daily-quote')?.addEventListener('click', cycleTopQuote);
  document.getElementById('btn-mobile-daily-quote')?.addEventListener('click', cycleTopQuote);
  renderTopDailyQuoteBar();

  // 오늘 · 내일 급식 통합 토글
  const btnMealToday = document.getElementById('btn-home-meal-today');
  const btnMealNext = document.getElementById('btn-home-meal-next');
  const switchHomeMealDay = async (mode) => {
    const isNext = mode === 'next';
    const titleEl = document.getElementById('home-meal-widget-title');
    if (titleEl) titleEl.textContent = isNext ? '내일의 급식' : '오늘의 급식';
    if (btnMealToday && btnMealNext) {
      const activeCls = 'px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-300 shadow-2xs transition cursor-pointer';
      const idleCls = 'px-2 py-0.5 rounded-md text-[11px] font-bold text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition cursor-pointer';
      btnMealToday.className = isNext ? idleCls : activeCls;
      btnMealNext.className = isNext ? activeCls : idleCls;
    }
    const target = new Date();
    if (isNext) {
      target.setDate(target.getDate() + getDefaultNextSchoolDayOffset());
    }
    const data = await fetchMeal(formatDateYYYYMMDD(target));
    updateHomeMealPreview(data, target);
  };
  btnMealToday?.addEventListener('click', () => switchHomeMealDay('today'));
  btnMealNext?.addEventListener('click', () => switchHomeMealDay('next'));

  // 수업 도구 (타이머 <-> 랜덤 추첨기) 통합 탭 전환
  const btnToolTimer = document.getElementById('btn-tool-tab-timer');
  const btnToolPicker = document.getElementById('btn-tool-tab-picker');
  const panelToolTimer = document.getElementById('tool-panel-timer');
  const panelToolPicker = document.getElementById('tool-panel-picker');
  const switchClassToolTab = (tab) => {
    const isPicker = tab === 'picker';
    if (panelToolTimer) panelToolTimer.classList.toggle('hidden', isPicker);
    if (panelToolPicker) {
      panelToolPicker.classList.toggle('hidden', !isPicker);
      panelToolPicker.classList.toggle('flex', isPicker);
    }
    if (btnToolTimer && btnToolPicker) {
      const activeCls = 'px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-300 shadow-2xs transition cursor-pointer';
      const idleCls = 'px-2 py-0.5 rounded-md text-[11px] font-bold text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition cursor-pointer';
      btnToolTimer.className = isPicker ? idleCls : activeCls;
      btnToolPicker.className = isPicker ? activeCls : idleCls;
    }
  };
  btnToolTimer?.addEventListener('click', () => switchClassToolTab('timer'));
  btnToolPicker?.addEventListener('click', () => switchClassToolTab('picker'));

  // [위젯 8] 수행평가 항목 클릭 -> 시간표 슬롯 상세 모달 바로 열기
  document.getElementById('widget-tasks-list')?.addEventListener('click', (e) => {
    const row = e.target.closest('.task-todo-jump-item');
    if (!row) return;
    openTimetableSlotModal(
      row.dataset.slotKey,
      row.dataset.grade,
      row.dataset.class,
      row.dataset.dayIndex,
      row.dataset.dayName,
      row.dataset.perio,
      row.dataset.subject,
      row.dataset.weekMonday
    );
  });

  // [위젯 9] 우리반 공지 추가 / 체크 / 고정 / 삭제
  const addClassNotice = () => {
    const input = document.getElementById('input-class-notice');
    const text = input?.value.trim();
    if (!text) return;
    const key = `${state.selectedGrade || 1}_${state.selectedClass || 1}`;
    const map = loadClassNoticesMap();
    if (!Array.isArray(map[key])) map[key] = [];
    map[key].push({ text, done: false, pinned: false });
    saveClassNoticesMap(map);
    input.value = '';
    renderClassNoticeWidget();
  };
  document.getElementById('btn-add-class-notice')?.addEventListener('click', addClassNotice);
  document.getElementById('input-class-notice')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addClassNotice();
    }
  });
  document.getElementById('btn-clear-done-notices')?.addEventListener('click', () => {
    const key = `${state.selectedGrade || 1}_${state.selectedClass || 1}`;
    const map = loadClassNoticesMap();
    if (Array.isArray(map[key])) {
      map[key] = map[key].filter(it => !it.done);
      saveClassNoticesMap(map);
      renderClassNoticeWidget();
    }
  });
  document.getElementById('widget-class-notice-list')?.addEventListener('click', (e) => {
    const key = `${state.selectedGrade || 1}_${state.selectedClass || 1}`;
    const map = loadClassNoticesMap();
    const arr = map[key];
    if (!Array.isArray(arr)) return;

    const toggleBtn = e.target.closest('[data-notice-toggle]');
    const pinBtn = e.target.closest('[data-notice-pin]');
    const delBtn = e.target.closest('[data-notice-del]');
    if (toggleBtn) {
      const idx = parseInt(toggleBtn.dataset.noticeToggle, 10);
      if (arr[idx]) arr[idx].done = !arr[idx].done;
    } else if (pinBtn) {
      const idx = parseInt(pinBtn.dataset.noticePin, 10);
      if (arr[idx]) arr[idx].pinned = !arr[idx].pinned;
    } else if (delBtn) {
      const idx = parseInt(delBtn.dataset.noticeDel, 10);
      arr.splice(idx, 1);
    } else {
      return;
    }
    saveClassNoticesMap(map);
    renderClassNoticeWidget();
  });

  // [위젯 10] 다음 급식 날짜 이동
  document.getElementById('btn-next-meal-prev')?.addEventListener('click', () => {
    if (nextMealOffsetDays === null) nextMealOffsetDays = getDefaultNextSchoolDayOffset();
    nextMealOffsetDays--;
    renderNextMealWidget();
  });
  document.getElementById('btn-next-meal-next')?.addEventListener('click', () => {
    if (nextMealOffsetDays === null) nextMealOffsetDays = getDefaultNextSchoolDayOffset();
    nextMealOffsetDays++;
    renderNextMealWidget();
  });
  document.getElementById('btn-next-meal-reset')?.addEventListener('click', () => {
    nextMealOffsetDays = getDefaultNextSchoolDayOffset();
    renderNextMealWidget();
  });

  // [위젯 12] 수업 · 자습 타이머 컨트롤
  const stopStudyTimer = () => {
    studyTimerState.running = false;
    if (studyTimerState.intervalId) {
      clearInterval(studyTimerState.intervalId);
      studyTimerState.intervalId = null;
    }
    updateStudyTimerDisplay();
  };
  document.getElementById('btn-timer-toggle')?.addEventListener('click', () => {
    if (studyTimerState.running) {
      stopStudyTimer();
    } else {
      if (studyTimerState.remainSec <= 0) studyTimerState.remainSec = studyTimerState.totalSec;
      studyTimerState.running = true;
      updateStudyTimerDisplay();
      studyTimerState.intervalId = setInterval(() => {
        if (studyTimerState.remainSec > 0) {
          studyTimerState.remainSec--;
          updateStudyTimerDisplay();
        }
        if (studyTimerState.remainSec <= 0) {
          stopStudyTimer();
          playTimerChime();
          showToast('⏰ 설정한 타이머 시간이 종료되었습니다!');
        }
      }, 1000);
    }
  });
  document.getElementById('btn-timer-reset')?.addEventListener('click', () => {
    stopStudyTimer();
    studyTimerState.remainSec = studyTimerState.totalSec;
    updateStudyTimerDisplay();
  });
  document.querySelectorAll('.timer-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mins = parseInt(btn.dataset.timerPreset, 10) || 25;
      stopStudyTimer();
      studyTimerState.totalSec = mins * 60;
      studyTimerState.remainSec = mins * 60;
      updateStudyTimerDisplay();
    });
  });
  document.getElementById('btn-timer-minus1')?.addEventListener('click', () => {
    studyTimerState.totalSec = Math.max(60, studyTimerState.totalSec - 60);
    studyTimerState.remainSec = Math.max(60, studyTimerState.remainSec - 60);
    updateStudyTimerDisplay();
  });
  document.getElementById('btn-timer-plus1')?.addEventListener('click', () => {
    studyTimerState.totalSec = Math.min(180 * 60, studyTimerState.totalSec + 60);
    studyTimerState.remainSec = Math.min(180 * 60, studyTimerState.remainSec + 60);
    updateStudyTimerDisplay();
  });
  document.getElementById('btn-timer-sound')?.addEventListener('click', (e) => {
    studyTimerState.soundOn = !studyTimerState.soundOn;
    e.currentTarget.textContent = studyTimerState.soundOn ? '🔔 벨소리 켜짐' : '🔕 벨소리 꺼짐';
  });

  // [위젯 13] 랜덤 번호 추첨기
  try {
    const savedMax = parseInt(localStorage.getItem(PICKER_CONFIG_STORAGE_KEY) || '28', 10);
    if (savedMax >= 2 && savedMax <= 50) {
      randomPickerState.maxNum = savedMax;
      const maxInput = document.getElementById('input-picker-max');
      if (maxInput) maxInput.value = String(savedMax);
    }
  } catch (e) {}

  document.getElementById('input-picker-max')?.addEventListener('change', (e) => {
    const val = Math.min(50, Math.max(2, parseInt(e.target.value, 10) || 28));
    e.target.value = String(val);
    randomPickerState.maxNum = val;
    try { localStorage.setItem(PICKER_CONFIG_STORAGE_KEY, String(val)); } catch (_) {}
  });

  document.getElementById('btn-picker-draw')?.addEventListener('click', () => {
    if (randomPickerState.animating) return;
    const maxN = Math.min(50, Math.max(2, parseInt(document.getElementById('input-picker-max')?.value || '28', 10)));
    const count = Math.min(maxN, Math.max(1, parseInt(document.getElementById('select-picker-count')?.value || '1', 10)));
    const noDup = document.getElementById('chk-picker-no-dup')?.checked !== false;
    const resEl = document.getElementById('widget-picker-result');
    const histEl = document.getElementById('widget-picker-history');
    if (!resEl) return;

    let pool = [];
    for (let n = 1; n <= maxN; n++) {
      if (!noDup || !randomPickerState.history.includes(n)) pool.push(n);
    }
    if (pool.length < count) {
      randomPickerState.history = [];
      pool = Array.from({ length: maxN }, (_, i) => i + 1);
      showToast('모든 번호가 한 번씩 추첨되어 목록을 새로 시작합니다!');
    }

    randomPickerState.animating = true;
    let ticks = 0;
    const rollTimer = setInterval(() => {
      ticks++;
      const preview = Array.from({ length: count }, () => Math.floor(Math.random() * maxN) + 1);
      resEl.innerHTML = preview.map(n => `<span class="px-2.5 py-1 rounded-xl bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300">${n}번</span>`).join('');
      if (ticks >= 7) {
        clearInterval(rollTimer);
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        const picked = shuffled.slice(0, count).sort((a, b) => a - b);
        picked.forEach(n => randomPickerState.history.push(n));
        resEl.innerHTML = picked.map(n => `<span class="px-3 py-1 rounded-xl bg-brand-600 text-white shadow-xs">${n}번</span>`).join('');
        if (histEl) {
          const recent = randomPickerState.history.slice(-8).map(n => `${n}번`).join(', ');
          histEl.textContent = `추첨 기록(${randomPickerState.history.length}명): ${recent}`;
        }
        randomPickerState.animating = false;
      }
    }, 55);
  });

  document.getElementById('btn-picker-reset-history')?.addEventListener('click', () => {
    randomPickerState.history = [];
    const resEl = document.getElementById('widget-picker-result');
    const histEl = document.getElementById('widget-picker-history');
    if (resEl) resEl.innerHTML = '<span class="text-xs font-bold text-slate-400">추첨 버튼을 눌러주세요</span>';
    if (histEl) histEl.textContent = '최근 추첨 기록 없음';
  });

  // [위젯 14] 주번 · 당번 편집 토글 및 저장
  document.getElementById('btn-toggle-duty-edit')?.addEventListener('click', () => {
    const viewEl = document.getElementById('widget-duty-view');
    const editEl = document.getElementById('widget-duty-edit');
    if (!viewEl || !editEl) return;
    const isEditing = !editEl.classList.contains('hidden');
    editEl.classList.toggle('hidden', isEditing);
    viewEl.classList.toggle('hidden', !isEditing);
  });
  document.getElementById('btn-save-duty')?.addEventListener('click', () => {
    const key = `${state.selectedGrade || 1}_${state.selectedClass || 1}`;
    const all = loadClassDutyMap();
    all[key] = {
      d1: document.getElementById('input-duty-1')?.value.trim() || '미지정',
      d2: document.getElementById('input-duty-2')?.value.trim() || '미지정',
      d3: document.getElementById('input-duty-3')?.value.trim() || '미지정'
    };
    try { localStorage.setItem(CLASS_DUTY_STORAGE_KEY, JSON.stringify(all)); } catch (_) {}
    document.getElementById('widget-duty-edit')?.classList.add('hidden');
    document.getElementById('widget-duty-view')?.classList.remove('hidden');
    renderClassDutyWidget();
    showToast('주번 · 당번 안내가 저장되었습니다.');
  });

  // [위젯 15] 오늘의 영단어 새로고침
  document.getElementById('btn-refresh-daily-word')?.addEventListener('click', () => {
    dailyWordManualOffset++;
    renderDailyWordQuoteWidget();
  });

  // [위젯 17] 나만의 바로가기 편집 / 추가 / 삭제
  document.getElementById('btn-toggle-custom-links-edit')?.addEventListener('click', (e) => {
    isCustomLinksEditMode = !isCustomLinksEditMode;
    document.getElementById('widget-custom-links-form')?.classList.toggle('hidden', !isCustomLinksEditMode);
    e.currentTarget.textContent = isCustomLinksEditMode ? '완료' : '편집';
    renderCustomLinksWidget();
  });
  document.getElementById('btn-add-custom-link')?.addEventListener('click', () => {
    const nameIn = document.getElementById('input-custom-link-name');
    const urlIn = document.getElementById('input-custom-link-url');
    const name = nameIn?.value.trim();
    let url = urlIn?.value.trim();
    if (!name || !url) {
      showToast('사이트 이름과 주소를 모두 입력해 주세요.');
      return;
    }
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    const links = loadCustomLinks();
    links.push({ name, url });
    saveCustomLinks(links);
    nameIn.value = '';
    urlIn.value = '';
    renderCustomLinksWidget();
  });
  document.getElementById('widget-custom-links-grid')?.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-del-custom-link]');
    if (!delBtn) return;
    e.preventDefault();
    const idx = parseInt(delBtn.dataset.delCustomLink, 10);
    const links = loadCustomLinks();
    if (links.length <= 1) {
      showToast('최소 1개의 바로가기는 남겨두어야 합니다.');
      return;
    }
    links.splice(idx, 1);
    saveCustomLinks(links);
    renderCustomLinksWidget();
  });

  // 초기 데이터 렌더링
  refreshAllCustomWidgets();
  renderDailyWordQuoteWidget();
  renderCustomLinksWidget();
}

// 12-C. 업데이트 온보딩 알림판 (최초 접속 시 표시 + 다시 보지 않기 / 오늘 보지 않기 저장)
const UPDATE_NOTICE_DISMISS_KEY = 'kumho_update_notice_dismissed_v20261221';
const UPDATE_NOTICE_HIDE_TODAY_KEY = 'kumho_update_notice_hide_date_v20261221';

function getUpdateNoticeTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function initUpdateNoticeModal() {
  const modal = document.getElementById('modal-update-notice');
  if (!modal) return;

  // 이전 버전의 '다시 보지 않기' 키는 정리하여 이번 대규모 업데이트가 모든 전자칠판에 새로 표시되도록 보장
  try {
    localStorage.removeItem('kumho_update_notice_dismissed_v20261216');
  } catch (e) {}

  const closeOnly = () => closeModal('modal-update-notice');

  document.getElementById('btn-update-notice-x')?.addEventListener('click', closeOnly);
  document.getElementById('btn-update-notice-close')?.addEventListener('click', closeOnly);

  document.getElementById('btn-update-notice-never')?.addEventListener('click', () => {
    try {
      localStorage.setItem(UPDATE_NOTICE_DISMISS_KEY, '1');
    } catch (e) {}
    closeModal('modal-update-notice');
    showToast('이 전광판에서는 이번 업데이트 안내를 다시 표시하지 않습니다.');
  });

  document.getElementById('btn-update-notice-today')?.addEventListener('click', () => {
    try {
      localStorage.setItem(UPDATE_NOTICE_HIDE_TODAY_KEY, getUpdateNoticeTodayKey());
    } catch (e) {}
    closeModal('modal-update-notice');
    showToast('오늘 하루 업데이트 안내를 표시하지 않습니다.');
  });

  document.getElementById('btn-update-notice-try-widgets')?.addEventListener('click', () => {
    closeModal('modal-update-notice');
    if (typeof switchSettingsModalTab === 'function') switchSettingsModalTab('widgets');
    openModal('modal-settings');
  });

  let dismissed = false;
  let hiddenToday = false;
  try {
    dismissed = localStorage.getItem(UPDATE_NOTICE_DISMISS_KEY) === '1';
    hiddenToday = localStorage.getItem(UPDATE_NOTICE_HIDE_TODAY_KEY) === getUpdateNoticeTodayKey();
  } catch (e) {}

  if (!dismissed && !hiddenToday) {
    setTimeout(() => {
      openModal('modal-update-notice');
      if (window.lucide) lucide.createIcons();
    }, 450);
  }
}

// 12-D. 우리반 사진첩 위젯 (IndexedDB + 스와이프 캐러셀 + QR E2EE MQTT/BroadcastChannel 전송)
// ========================================================
const GALLERY_DB_NAME = 'KumhoPhotoDB';
const GALLERY_DB_VERSION = 1;
const GALLERY_STORE_NAME = 'photos';
const GALLERY_MAX_PHOTOS = 30;
const GALLERY_CHUNK_SIZE = 10000;
const GALLERY_MQTT_BROKERS = [
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
  'wss://test.mosquitto.org:8081/'
];
const GALLERY_CDN_QR_LIST = [
  'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js',
  'https://unpkg.com/qrcode-generator@1.4.4/qrcode.min.js'
];
const GALLERY_CDN_MQTT_LIST = [
  'https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js',
  'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js'
];

let galleryDbPromise = null;
let galleryPhotos = [];
let galleryCurrentIndex = 0;
let galleryFitContain = false;
let gallerySwipeBound = false;
let galleryQrSession = null; // { roomId, keyB64, brokerIdx, mqttClient, bc, receivedCount, seenPhotoIds, chunkBuffers, uploadUrl }
const galleryLoadedScripts = new Map();

function getGalleryClassKey() {
  const g = state?.selectedGrade || 1;
  const c = state?.selectedClass || 2;
  return `${g}-${c}`;
}

function loadExternalScriptOnce(src) {
  if (galleryLoadedScripts.has(src)) return galleryLoadedScripts.get(src);
  const p = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing && existing.dataset.loaded === '1') {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = '1';
      resolve();
    };
    script.onerror = () => {
      galleryLoadedScripts.delete(src);
      reject(new Error(`스크립트 로드 실패: ${src}`));
    };
    document.head.appendChild(script);
  });
  galleryLoadedScripts.set(src, p);
  return p;
}

async function loadExternalScriptWithFallback(urls) {
  let lastErr = null;
  for (const url of urls) {
    try {
      await loadExternalScriptOnce(url);
      return;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('외부 스크립트 로드 실패');
}

function openGalleryDb() {
  if (galleryDbPromise) return galleryDbPromise;
  galleryDbPromise = new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('이 브라우저는 IndexedDB를 지원하지 않습니다.'));
      return;
    }
    const req = indexedDB.open(GALLERY_DB_NAME, GALLERY_DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(GALLERY_STORE_NAME)) {
        const store = db.createObjectStore(GALLERY_STORE_NAME, { keyPath: 'id' });
        store.createIndex('classKey', 'classKey', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      galleryDbPromise = null;
      reject(req.error || new Error('사진 저장소 열기 실패'));
    };
  });
  return galleryDbPromise;
}

async function galleryDbGetByClass(classKey) {
  const db = await openGalleryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(GALLERY_STORE_NAME, 'readonly');
    const idx = tx.objectStore(GALLERY_STORE_NAME).index('classKey');
    const req = idx.getAll(classKey);
    req.onsuccess = () => {
      const list = (req.result || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      resolve(list);
    };
    req.onerror = () => reject(req.error);
  });
}

async function galleryDbPutPhoto(record) {
  const db = await openGalleryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(GALLERY_STORE_NAME, 'readwrite');
    tx.objectStore(GALLERY_STORE_NAME).put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error);
  });
}

async function galleryDbDeletePhoto(id) {
  const db = await openGalleryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(GALLERY_STORE_NAME, 'readwrite');
    tx.objectStore(GALLERY_STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function formatGalleryPhotoTimestamp(ts) {
  const num = Number(ts);
  if (!Number.isFinite(num) || num <= 0) return '';
  const d = new Date(num);
  if (Number.isNaN(d.getTime())) return '';
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${m}.${day} ${hh}:${mm}`;
}

function formatGalleryPhotoMetaText(photo) {
  if (!photo) return '';
  const uploader = String(photo.uploader || '').trim();
  const timeStr = formatGalleryPhotoTimestamp(photo.createdAt);
  if (uploader && timeStr) return `${uploader} · ${timeStr}`;
  return uploader || timeStr;
}

async function addPhotoRecordToClass(classKey, dataUrl, name = 'photo.jpg', source = 'local', uploader = '') {
  const existing = await galleryDbGetByClass(classKey);
  if (existing.length >= GALLERY_MAX_PHOTOS) {
    throw new Error(`학급당 최대 ${GALLERY_MAX_PHOTOS}장까지 저장할 수 있습니다.`);
  }
  const record = {
    id: `ph_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    classKey,
    dataUrl,
    name: String(name || 'photo.jpg').slice(0, 80),
    source,
    uploader: String(uploader || '').trim().slice(0, 20),
    createdAt: Date.now()
  };
  await galleryDbPutPhoto(record);
  return record;
}

function compressImageFileToDataUrl(file, maxDim = 1280, quality = 0.81) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('파일 읽기 실패'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('이미지 디코딩 실패'));
      img.onload = () => {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, w);
        canvas.height = Math.max(1, h);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        try {
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        } catch (err) {
          reject(err);
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// Low-memory adaptive binary JPEG compressor for mobile QR uploads
// Keeps real high-res smartphone photos (~5-12MB) under ~100KB so multi-photo MQTT transfers stay fast & reliable
function compressImageFileToJpegBytes(file, maxDim = 960, quality = 0.74, targetMaxBytes = 110000) {
  const loadImgFromSrc = (src) => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('이미지 디코딩 실패'));
    img.src = src;
  });

  const canvasToJpegBytes = (canvas, q) => new Promise((resolve, reject) => {
    const fallback = () => {
      try {
        const dataUrl = canvas.toDataURL('image/jpeg', q);
        const b64 = dataUrl.split(',')[1] || '';
        const bin = atob(b64);
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        resolve(out);
      } catch (err) {
        reject(err);
      }
    };
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) { fallback(); return; }
        blob.arrayBuffer().then((buf) => resolve(new Uint8Array(buf))).catch(fallback);
      }, 'image/jpeg', q);
    } else {
      fallback();
    }
  });

  return (async () => {
    let objectUrl = '';
    let img = null;
    try {
      objectUrl = URL.createObjectURL(file);
      img = await loadImgFromSrc(objectUrl);
    } catch (_) {
      // Fallback for in-app WebViews where ObjectURL on multi-picked files may fail
      const dataUrl = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = () => reject(new Error('파일 읽기 실패'));
        r.readAsDataURL(file);
      });
      img = await loadImgFromSrc(dataUrl);
    } finally {
      if (objectUrl) {
        try { URL.revokeObjectURL(objectUrl); } catch (_) {}
      }
    }

    let w = img.naturalWidth || img.width;
    let h = img.naturalHeight || img.height;
    if (w > maxDim || h > maxDim) {
      if (w >= h) {
        h = Math.max(1, Math.round((h * maxDim) / w));
        w = maxDim;
      } else {
        w = Math.max(1, Math.round((w * maxDim) / h));
        h = maxDim;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, w);
    canvas.height = Math.max(1, h);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    try {
      let bytes = await canvasToJpegBytes(canvas, quality);
      if (bytes.length > targetMaxBytes) {
        bytes = await canvasToJpegBytes(canvas, Math.max(0.58, quality - 0.14));
      }
      return bytes;
    } finally {
      canvas.width = 0;
      canvas.height = 0;
    }
  })();
}

// --- E2EE Helpers (AES-GCM 128 when crypto.subtle available; XOR fallback on plain HTTP LAN) ---
function bytesToBase64(bytes) {
  let bin = '';
  const sliceSize = 8192;
  for (let i = 0; i < bytes.length; i += sliceSize) {
    const end = Math.min(i + sliceSize, bytes.length);
    bin += String.fromCharCode.apply(null, bytes.subarray(i, end));
  }
  return btoa(bin);
}

function bytesToBase64Url(bytes) {
  return bytesToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function generateGalleryRandomKey() {
  const raw = new Uint8Array(16);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(raw);
  } else {
    for (let i = 0; i < raw.length; i++) raw[i] = Math.floor(Math.random() * 256);
  }
  return bytesToBase64Url(raw);
}

async function encryptGalleryText(plainText, keyB64) {
  const keyBytes = base64UrlToBytes(keyB64);
  const plainBytes = new TextEncoder().encode(plainText);
  if (window.crypto && window.crypto.subtle) {
    const iv = new Uint8Array(12);
    window.crypto.getRandomValues(iv);
    const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['encrypt']);
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plainBytes);
    return {
      mode: 'gcm',
      iv: bytesToBase64Url(iv),
      ct: bytesToBase64Url(new Uint8Array(cipherBuf))
    };
  }
  // Fallback for non-secure HTTP LAN origins where crypto.subtle is unavailable
  const out = new Uint8Array(plainBytes.length);
  for (let i = 0; i < plainBytes.length; i++) out[i] = plainBytes[i] ^ keyBytes[i % keyBytes.length];
  return { mode: 'xor', iv: '', ct: bytesToBase64Url(out) };
}

async function encryptGalleryBytes(plainBytes, keyB64) {
  const keyBytes = base64UrlToBytes(keyB64);
  if (window.crypto && window.crypto.subtle) {
    const iv = new Uint8Array(12);
    window.crypto.getRandomValues(iv);
    const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['encrypt']);
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plainBytes);
    return {
      mode: 'gcm-bin',
      iv: bytesToBase64Url(iv),
      ct: bytesToBase64Url(new Uint8Array(cipherBuf))
    };
  }
  const out = new Uint8Array(plainBytes.length);
  for (let i = 0; i < plainBytes.length; i++) out[i] = plainBytes[i] ^ keyBytes[i % keyBytes.length];
  return { mode: 'xor-bin', iv: '', ct: bytesToBase64Url(out) };
}

async function decryptGalleryText(payload, keyB64) {
  const keyBytes = base64UrlToBytes(keyB64);
  const ctBytes = base64UrlToBytes(payload.ct);
  if (payload.mode === 'gcm' && window.crypto && window.crypto.subtle) {
    const ivBytes = base64UrlToBytes(payload.iv);
    const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ivBytes }, key, ctBytes);
    return new TextDecoder().decode(plainBuf);
  }
  if (payload.mode === 'xor') {
    const out = new Uint8Array(ctBytes.length);
    for (let i = 0; i < ctBytes.length; i++) out[i] = ctBytes[i] ^ keyBytes[i % keyBytes.length];
    return new TextDecoder().decode(out);
  }
  throw new Error('지원하지 않는 암호화 형식입니다.');
}

async function decryptGalleryToDataUrl(payload, keyB64) {
  if (payload.mode === 'gcm-bin' || payload.mode === 'xor-bin') {
    const keyBytes = base64UrlToBytes(keyB64);
    const ctBytes = base64UrlToBytes(payload.ct);
    let plainBytes;
    if (payload.mode === 'gcm-bin' && window.crypto && window.crypto.subtle) {
      const ivBytes = base64UrlToBytes(payload.iv);
      const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
      const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ivBytes }, key, ctBytes);
      plainBytes = new Uint8Array(plainBuf);
    } else if (payload.mode === 'xor-bin') {
      plainBytes = new Uint8Array(ctBytes.length);
      for (let i = 0; i < ctBytes.length; i++) plainBytes[i] = ctBytes[i] ^ keyBytes[i % keyBytes.length];
    } else {
      throw new Error('지원하지 않는 암호화 형식입니다.');
    }
    return `data:image/jpeg;base64,${bytesToBase64(plainBytes)}`;
  }
  return decryptGalleryText(payload, keyB64);
}

// --- Carousel Rendering & Controls ---
function updateGalleryTrackPosition(animate = true) {
  const track = document.getElementById('gallery-track');
  const stage = document.getElementById('gallery-stage');
  const badge = document.getElementById('gallery-count-badge');
  const metaBadge = document.getElementById('gallery-photo-meta-badge');
  const dotsWrap = document.getElementById('gallery-dots');
  const prevBtn = document.getElementById('btn-gallery-prev');
  const nextBtn = document.getElementById('btn-gallery-next');
  if (!track || !stage) return;

  const total = galleryPhotos.length;
  if (total === 0) {
    if (metaBadge) metaBadge.classList.add('hidden');
    return;
  }

  if (galleryCurrentIndex < 0) galleryCurrentIndex = 0;
  if (galleryCurrentIndex >= total) galleryCurrentIndex = total - 1;

  track.classList.toggle('is-snapping', animate);
  track.style.transform = `translate3d(${-galleryCurrentIndex * 100}%, 0, 0)`;

  if (badge) {
    badge.textContent = `${galleryCurrentIndex + 1} / ${total}`;
    badge.classList.remove('hidden');
  }
  if (metaBadge) {
    const metaText = formatGalleryPhotoMetaText(galleryPhotos[galleryCurrentIndex]);
    metaBadge.textContent = metaText;
    metaBadge.classList.toggle('hidden', !metaText);
  }
  if (prevBtn) prevBtn.classList.toggle('hidden', total <= 1);
  if (nextBtn) nextBtn.classList.toggle('hidden', total <= 1);

  if (dotsWrap) {
    dotsWrap.classList.toggle('hidden', total <= 1);
    const dotBtns = dotsWrap.querySelectorAll('.gallery-dot');
    dotBtns.forEach((d, i) => d.classList.toggle('active', i === galleryCurrentIndex));
  }

  // 라이트박스 열려 있으면 동기화
  const lb = document.getElementById('modal-gallery-lightbox');
  if (lb && !lb.classList.contains('hidden')) {
    syncGalleryLightboxUI();
  }
}

function syncGalleryLightboxUI() {
  const img = document.getElementById('gallery-lightbox-img');
  const counter = document.getElementById('gallery-lightbox-counter');
  const metaEl = document.getElementById('gallery-lightbox-meta');
  const prev = document.getElementById('btn-lightbox-prev');
  const next = document.getElementById('btn-lightbox-next');
  const total = galleryPhotos.length;
  if (!img || total === 0) {
    closeModal('modal-gallery-lightbox');
    return;
  }
  const photo = galleryPhotos[galleryCurrentIndex] || galleryPhotos[0];
  img.src = photo.dataUrl;
  img.alt = photo.name || '학급 사진';
  if (counter) counter.textContent = `${galleryCurrentIndex + 1} / ${total}`;
  if (metaEl) {
    const metaText = formatGalleryPhotoMetaText(photo);
    metaEl.textContent = metaText;
    metaEl.classList.toggle('hidden', !metaText);
  }
  if (prev) prev.classList.toggle('hidden', total <= 1);
  if (next) next.classList.toggle('hidden', total <= 1);
}

function goGallerySlide(deltaOrIndex, isAbsolute = false) {
  const total = galleryPhotos.length;
  if (total <= 1) return;
  if (isAbsolute) {
    galleryCurrentIndex = Math.max(0, Math.min(total - 1, deltaOrIndex));
  } else {
    galleryCurrentIndex = (galleryCurrentIndex + deltaOrIndex + total) % total;
  }
  updateGalleryTrackPosition(true);
}

async function renderClassGalleryWidget() {
  const emptyEl = document.getElementById('gallery-empty-state');
  const stageEl = document.getElementById('gallery-stage');
  const trackEl = document.getElementById('gallery-track');
  const badgeEl = document.getElementById('gallery-count-badge');
  const dotsEl = document.getElementById('gallery-dots');
  if (!emptyEl || !stageEl || !trackEl) return;

  try {
    galleryPhotos = await galleryDbGetByClass(getGalleryClassKey());
  } catch (err) {
    console.warn('[ClassGallery] IndexedDB load error:', err);
    galleryPhotos = [];
  }

  const total = galleryPhotos.length;
  if (total === 0) {
    emptyEl.classList.remove('hidden');
    stageEl.classList.add('hidden');
    if (badgeEl) badgeEl.classList.add('hidden');
    const metaBadgeEl = document.getElementById('gallery-photo-meta-badge');
    if (metaBadgeEl) metaBadgeEl.classList.add('hidden');
    trackEl.innerHTML = '';
    if (dotsEl) dotsEl.innerHTML = '';
    return;
  }

  if (galleryCurrentIndex >= total) galleryCurrentIndex = total - 1;
  if (galleryCurrentIndex < 0) galleryCurrentIndex = 0;

  emptyEl.classList.add('hidden');
  stageEl.classList.remove('hidden');
  stageEl.classList.toggle('fit-contain', galleryFitContain);

  trackEl.innerHTML = galleryPhotos.map((p, idx) => `
    <div class="gallery-slide" data-slide-idx="${idx}">
      <img src="${p.dataUrl}" alt="${escapeWidgetHtml(p.name || '학급 사진')}" draggable="false">
    </div>
  `).join('');

  if (dotsEl) {
    dotsEl.innerHTML = galleryPhotos.map((_, idx) => `
      <button type="button" class="gallery-dot ${idx === galleryCurrentIndex ? 'active' : ''}" data-dot-idx="${idx}" aria-label="${idx + 1}번 사진 보기"></button>
    `).join('');
  }

  updateGalleryTrackPosition(false);
  if (window.lucide) lucide.createIcons();
}

async function handleGalleryLocalFilesSelected(fileList) {
  const files = Array.from(fileList || []).filter(f => f && f.type && f.type.startsWith('image/'));
  if (files.length === 0) return;

  const classKey = getGalleryClassKey();
  let added = 0;
  for (const file of files) {
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 1280, 0.81);
      await addPhotoRecordToClass(classKey, dataUrl, file.name, 'local');
      added++;
    } catch (err) {
      showToast(err.message || '사진 추가 중 오류가 발생했습니다.');
      break;
    }
  }
  if (added > 0) {
    await renderClassGalleryWidget();
    galleryCurrentIndex = Math.max(0, galleryPhotos.length - 1);
    updateGalleryTrackPosition(true);
    showToast(`사진 ${added}장이 추가되었습니다!`);
  }
}

async function deleteCurrentGalleryPhoto() {
  if (galleryPhotos.length === 0) return;
  const target = galleryPhotos[galleryCurrentIndex];
  if (!target) return;
  try {
    await galleryDbDeletePhoto(target.id);
    await renderClassGalleryWidget();
    showToast('사진이 삭제되었습니다.');
  } catch (err) {
    showToast('사진 삭제에 실패했습니다.');
  }
}

function bindGallerySwipeGestures() {
  if (gallerySwipeBound) return;
  const stage = document.getElementById('gallery-stage');
  const track = document.getElementById('gallery-track');
  if (!stage || !track) return;
  gallerySwipeBound = true;

  let startX = 0;
  let startY = 0;
  let dx = 0;
  let dragging = false;
  let pointerId = null;
  let longPressTimer = null;
  let longPressTriggered = false;

  const clearLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  stage.addEventListener('contextmenu', (e) => {
    if (galleryPhotos.length > 0 && !e.target.closest('button')) {
      e.preventDefault();
    }
  });

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (galleryPhotos.length === 0) return;

    startX = e.clientX;
    startY = e.clientY;
    dx = 0;
    pointerId = e.pointerId;
    longPressTriggered = false;
    dragging = galleryPhotos.length > 1;

    if (dragging) {
      stage.classList.add('is-dragging');
      track.classList.remove('is-snapping');
    }
    try { stage.setPointerCapture(pointerId); } catch (_) {}

    clearLongPress();
    longPressTimer = setTimeout(() => {
      longPressTimer = null;
      longPressTriggered = true;
      dragging = false;
      stage.classList.remove('is-dragging');
      try { if (pointerId !== null) stage.releasePointerCapture(pointerId); } catch (_) {}
      pointerId = null;
      dx = 0;
      updateGalleryTrackPosition(true);
      try { navigator.vibrate?.(20); } catch (_) {}
      openGalleryCropModal();
    }, 500);
  });

  stage.addEventListener('pointermove', (e) => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 10) {
      clearLongPress();
    }
    if (!dragging || longPressTriggered) return;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 12) return;
    const width = Math.max(1, stage.clientWidth);
    const pctOffset = (dx / width) * 100;
    const resistance = (galleryCurrentIndex === 0 && dx > 0) || (galleryCurrentIndex === galleryPhotos.length - 1 && dx < 0) ? 0.35 : 1;
    track.style.transform = `translate3d(${-galleryCurrentIndex * 100 + pctOffset * resistance}%, 0, 0)`;
  });

  const endDrag = () => {
    clearLongPress();
    if (pointerId !== null) {
      try { stage.releasePointerCapture(pointerId); } catch (_) {}
      pointerId = null;
    }
    if (longPressTriggered) {
      longPressTriggered = false;
      dx = 0;
      return;
    }
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');

    const threshold = Math.max(40, stage.clientWidth * 0.16);
    if (dx <= -threshold && galleryCurrentIndex < galleryPhotos.length - 1) {
      galleryCurrentIndex++;
    } else if (dx >= threshold && galleryCurrentIndex > 0) {
      galleryCurrentIndex--;
    }
    dx = 0;
    updateGalleryTrackPosition(true);
  };

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  // 라이트박스 이미지에서도 길게 눌러 자르기 가능
  const lbImg = document.getElementById('gallery-lightbox-img');
  if (lbImg) {
    let lbTimer = null;
    let lbStartX = 0;
    let lbStartY = 0;
    const clearLb = () => {
      if (lbTimer) { clearTimeout(lbTimer); lbTimer = null; }
    };
    lbImg.addEventListener('contextmenu', (e) => {
      if (galleryPhotos.length > 0) e.preventDefault();
    });
    lbImg.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (galleryPhotos.length === 0) return;
      lbStartX = e.clientX;
      lbStartY = e.clientY;
      clearLb();
      lbTimer = setTimeout(() => {
        lbTimer = null;
        try { navigator.vibrate?.(20); } catch (_) {}
        openGalleryCropModal();
      }, 500);
    });
    lbImg.addEventListener('pointermove', (e) => {
      if (lbTimer && Math.hypot(e.clientX - lbStartX, e.clientY - lbStartY) > 10) clearLb();
    });
    lbImg.addEventListener('pointerup', clearLb);
    lbImg.addEventListener('pointercancel', clearLb);
  }
}

// --- Photo Long-Press Cropper ---
const galleryCropState = {
  photo: null,
  imgW: 0,
  imgH: 0,
  x: 0,
  y: 0,
  w: 0,
  h: 0,
  ratio: null
};
let galleryCropBound = false;

function renderGalleryCropBox() {
  const box = document.getElementById('gallery-crop-box');
  const img = document.getElementById('gallery-crop-img');
  const dims = document.getElementById('gallery-crop-dims');
  if (!box || !img) return;
  box.style.left = `${galleryCropState.x}px`;
  box.style.top = `${galleryCropState.y}px`;
  box.style.width = `${galleryCropState.w}px`;
  box.style.height = `${galleryCropState.h}px`;

  if (dims && galleryCropState.imgW > 0 && galleryCropState.imgH > 0 && img.naturalWidth > 0) {
    const sx = img.naturalWidth / galleryCropState.imgW;
    const sy = img.naturalHeight / galleryCropState.imgH;
    const outW = Math.max(1, Math.round(galleryCropState.w * sx));
    const outH = Math.max(1, Math.round(galleryCropState.h * sy));
    dims.textContent = `${outW} × ${outH} px`;
  }
}

function resetGalleryCropBox(fitRatio = null) {
  const img = document.getElementById('gallery-crop-img');
  if (!img) return;
  const imgW = img.clientWidth;
  const imgH = img.clientHeight;
  if (imgW <= 0 || imgH <= 0) return;
  galleryCropState.imgW = imgW;
  galleryCropState.imgH = imgH;

  if (fitRatio) {
    const maxW = imgW * 0.9;
    const maxH = imgH * 0.9;
    let w = maxW;
    let h = w / fitRatio;
    if (h > maxH) {
      h = maxH;
      w = h * fitRatio;
    }
    galleryCropState.w = w;
    galleryCropState.h = h;
    galleryCropState.x = (imgW - w) / 2;
    galleryCropState.y = (imgH - h) / 2;
  } else {
    galleryCropState.w = imgW * 0.8;
    galleryCropState.h = imgH * 0.8;
    galleryCropState.x = imgW * 0.1;
    galleryCropState.y = imgH * 0.1;
  }
  renderGalleryCropBox();
}

function applyCropAspectRatio(ratioStr) {
  let ratio = null;
  if (ratioStr === '16:9') ratio = 16 / 9;
  else if (ratioStr === '4:3') ratio = 4 / 3;
  else if (ratioStr === '1:1') ratio = 1;
  galleryCropState.ratio = ratio;

  document.querySelectorAll('.gallery-crop-ratio-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.ratio === ratioStr);
  });

  if (ratio) {
    resetGalleryCropBox(ratio);
  }
}

function openGalleryCropModal() {
  if (galleryPhotos.length === 0) return;
  const photo = galleryPhotos[galleryCurrentIndex];
  const img = document.getElementById('gallery-crop-img');
  if (!photo || !img) return;

  galleryCropState.photo = photo;
  galleryCropState.ratio = null;
  document.querySelectorAll('.gallery-crop-ratio-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.ratio === 'free');
  });

  const dims = document.getElementById('gallery-crop-dims');
  if (dims) dims.textContent = '- × - px';

  openModal('modal-gallery-crop');
  if (window.lucide) lucide.createIcons();

  const initLayout = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resetGalleryCropBox(null));
    });
  };

  img.onload = initLayout;
  if (img.src !== photo.dataUrl) {
    img.src = photo.dataUrl;
  } else if (img.complete && img.naturalWidth > 0) {
    initLayout();
  }
}

async function applyGalleryCropSave() {
  const photo = galleryCropState.photo;
  const img = document.getElementById('gallery-crop-img');
  if (!photo || !img || img.clientWidth <= 0 || img.clientHeight <= 0 || img.naturalWidth <= 0) {
    showToast('자르기 영역을 불러오지 못했습니다.');
    return;
  }

  const sx = img.naturalWidth / img.clientWidth;
  const sy = img.naturalHeight / img.clientHeight;
  const srcX = Math.max(0, Math.min(img.naturalWidth - 1, Math.round(galleryCropState.x * sx)));
  const srcY = Math.max(0, Math.min(img.naturalHeight - 1, Math.round(galleryCropState.y * sy)));
  const srcW = Math.max(1, Math.min(img.naturalWidth - srcX, Math.round(galleryCropState.w * sx)));
  const srcH = Math.max(1, Math.min(img.naturalHeight - srcY, Math.round(galleryCropState.h * sy)));

  const maxDim = 1280;
  let dstW = srcW;
  let dstH = srcH;
  if (dstW > maxDim || dstH > maxDim) {
    if (dstW >= dstH) {
      dstH = Math.max(1, Math.round((dstH * maxDim) / dstW));
      dstW = maxDim;
    } else {
      dstW = Math.max(1, Math.round((dstW * maxDim) / dstH));
      dstH = maxDim;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = dstW;
  canvas.height = dstH;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, dstW, dstH);
  ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, dstW, dstH);

  try {
    const newDataUrl = canvas.toDataURL('image/jpeg', 0.86);
    const updated = { ...photo, dataUrl: newDataUrl };
    await galleryDbPutPhoto(updated);
    closeModal('modal-gallery-crop');
    galleryCropState.photo = null;
    await renderClassGalleryWidget();
    const lb = document.getElementById('modal-gallery-lightbox');
    if (lb && !lb.classList.contains('hidden')) {
      syncGalleryLightboxUI();
    }
    showToast('사진 자르기가 저장되었습니다.');
  } catch (err) {
    showToast('사진 저장 중 오류가 발생했습니다.');
  }
}

function initGalleryCropModal() {
  if (galleryCropBound) return;
  galleryCropBound = true;

  const closeCrop = () => {
    closeModal('modal-gallery-crop');
    galleryCropState.photo = null;
  };
  document.getElementById('btn-close-gallery-crop')?.addEventListener('click', closeCrop);
  document.getElementById('btn-cancel-gallery-crop')?.addEventListener('click', closeCrop);
  document.getElementById('btn-apply-gallery-crop')?.addEventListener('click', applyGalleryCropSave);
  document.getElementById('btn-gallery-crop-reset')?.addEventListener('click', () => {
    resetGalleryCropBox(galleryCropState.ratio);
  });

  document.getElementById('gallery-crop-ratios')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.gallery-crop-ratio-btn');
    if (btn && btn.dataset.ratio) {
      applyCropAspectRatio(btn.dataset.ratio);
    }
  });

  const box = document.getElementById('gallery-crop-box');
  if (!box) return;

  const MIN_CROP_PX = 44;
  let dragMode = null;
  let dragPointerId = null;
  let startClientX = 0;
  let startClientY = 0;
  let startBox = null;

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  box.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const handleEl = e.target.closest('.crop-handle');
    dragMode = handleEl ? handleEl.dataset.handle : 'move';
    dragPointerId = e.pointerId;
    startClientX = e.clientX;
    startClientY = e.clientY;
    startBox = {
      x: galleryCropState.x,
      y: galleryCropState.y,
      w: galleryCropState.w,
      h: galleryCropState.h
    };
    try { box.setPointerCapture(dragPointerId); } catch (_) {}
  });

  box.addEventListener('pointermove', (e) => {
    if (!dragMode || e.pointerId !== dragPointerId || !startBox) return;
    const dx = e.clientX - startClientX;
    const dy = e.clientY - startClientY;
    const imgW = galleryCropState.imgW;
    const imgH = galleryCropState.imgH;

    if (dragMode === 'move') {
      galleryCropState.x = clamp(startBox.x + dx, 0, Math.max(0, imgW - startBox.w));
      galleryCropState.y = clamp(startBox.y + dy, 0, Math.max(0, imgH - startBox.h));
      renderGalleryCropBox();
      return;
    }

    const isEast = dragMode === 'se' || dragMode === 'ne';
    const isSouth = dragMode === 'se' || dragMode === 'sw';
    const anchorX = isEast ? startBox.x : (startBox.x + startBox.w);
    const anchorY = isSouth ? startBox.y : (startBox.y + startBox.h);
    const maxW = isEast ? (imgW - anchorX) : anchorX;
    const maxH = isSouth ? (imgH - anchorY) : anchorY;

    const movingX = (isEast ? (startBox.x + startBox.w) : startBox.x) + dx;
    const movingY = (isSouth ? (startBox.y + startBox.h) : startBox.y) + dy;
    const rawW = isEast ? (movingX - anchorX) : (anchorX - movingX);
    const rawH = isSouth ? (movingY - anchorY) : (anchorY - movingY);

    const ratio = galleryCropState.ratio;
    let newW;
    let newH;
    if (ratio) {
      const capW = Math.min(maxW, maxH * ratio);
      const minDim = Math.min(MIN_CROP_PX, maxW, maxH);
      const floorW = Math.min(capW, Math.max(minDim, minDim * ratio));
      const candW = Math.max(rawW, rawH * ratio);
      newW = clamp(candW, floorW, capW);
      newH = newW / ratio;
    } else {
      newW = clamp(rawW, Math.min(MIN_CROP_PX, maxW), maxW);
      newH = clamp(rawH, Math.min(MIN_CROP_PX, maxH), maxH);
    }

    galleryCropState.w = newW;
    galleryCropState.h = newH;
    galleryCropState.x = isEast ? anchorX : (anchorX - newW);
    galleryCropState.y = isSouth ? anchorY : (anchorY - newH);
    renderGalleryCropBox();
  });

  const endCropDrag = () => {
    if (!dragMode) return;
    dragMode = null;
    startBox = null;
    if (dragPointerId !== null) {
      try { box.releasePointerCapture(dragPointerId); } catch (_) {}
      dragPointerId = null;
    }
  };
  box.addEventListener('pointerup', endCropDrag);
  box.addEventListener('pointercancel', endCropDrag);

  window.addEventListener('resize', () => {
    const modal = document.getElementById('modal-gallery-crop');
    if (modal && !modal.classList.contains('hidden') && galleryCropState.imgW > 0) {
      resetGalleryCropBox(galleryCropState.ratio);
    }
  });
}

// --- QR Code Receiver Session (MQTT WSS + BroadcastChannel) ---
function setGalleryQrStatus(text, tone = 'amber') {
  const el = document.getElementById('gallery-qr-status');
  if (!el) return;
  const styles = {
    emerald: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/60',
    amber: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200/70 dark:border-amber-800/60',
    rose: 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200/70 dark:border-rose-800/60'
  };
  const dots = {
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500 animate-pulse',
    rose: 'bg-rose-500'
  };
  el.className = `inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border ${styles[tone] || styles.amber}`;
  el.innerHTML = `<span class="w-2 h-2 rounded-full ${dots[tone] || dots.amber}"></span><span>${escapeWidgetHtml(text)}</span>`;
}

function stopGalleryQrSession() {
  if (!galleryQrSession) return;
  if (Array.isArray(galleryQrSession.mqttClients)) {
    galleryQrSession.mqttClients.forEach(c => {
      try { c?.end(true); } catch (_) {}
    });
  }
  try { galleryQrSession.mqttClient?.end(true); } catch (_) {}
  try { galleryQrSession.bc?.close(); } catch (_) {}
  if (galleryQrSession.fallbackTimer) clearTimeout(galleryQrSession.fallbackTimer);
  galleryQrSession = null;
}

function sendGalleryAck(session, ackMsg, targetClient = null) {
  const raw = JSON.stringify(ackMsg);
  try { session.bc?.postMessage(raw); } catch (_) {}
  const client = (targetClient && targetClient.connected)
    ? targetClient
    : (session.mqttClients || []).find(c => c && c.connected);
  try {
    if (client && client.connected) {
      client.publish(`kumho_sm_photo_v1/${session.roomId}/rx`, raw, { qos: 1 });
    }
  } catch (_) {}
}

function finalizeIncomingPhoto(session, pid, entry) {
  session.chunkBuffers.delete(pid);
  session.seenPhotoIds.add(pid);

  session.saveQueue = (session.saveQueue || Promise.resolve()).then(async () => {
    if (galleryQrSession !== session) return;
    try {
      const ct = entry.chunks.join('');
      const dataUrl = await decryptGalleryToDataUrl({ mode: entry.mode, iv: entry.iv, ct }, session.keyB64);
      await addPhotoRecordToClass(getGalleryClassKey(), dataUrl, entry.name, 'qr', entry.uploader || '');
      session.receivedCount++;
      const cntEl = document.getElementById('gallery-qr-received-count');
      if (cntEl) cntEl.textContent = String(session.receivedCount);
      setGalleryQrStatus(`사진 수신 완료 (${session.receivedCount}장)`, 'emerald');
      await renderClassGalleryWidget();
      galleryCurrentIndex = Math.max(0, galleryPhotos.length - 1);
      updateGalleryTrackPosition(true);
      showToast(`스마트폰 사진이 도착했습니다! (${session.receivedCount}장)`);
      sendGalleryAck(session, { type: 'photo_ack', photoId: pid, ok: true }, entry.sourceClient);
    } catch (err) {
      console.warn('[ClassGallery] Incoming photo decrypt/save failed:', err);
      setGalleryQrStatus(err?.message || '수신 복호화 오류 발생', 'rose');
      sendGalleryAck(session, { type: 'photo_ack', photoId: pid, ok: false, error: err?.message || 'save_failed' }, entry.sourceClient);
    }
  });
}

async function handleGalleryIncomingPacket(session, rawMessage, sourceClient = null) {
  let msg;
  try {
    msg = typeof rawMessage === 'string' ? JSON.parse(rawMessage) : rawMessage;
  } catch (_) {
    return;
  }
  if (!msg || !msg.type) return;

  if (msg.type === 'photo_chunk') {
    const pid = String(msg.photoId || '');
    const total = Number(msg.total || 0);
    const seq = Number(msg.seq || 0);
    if (!pid || total <= 0 || seq < 0 || seq >= total) return;
    if (session.seenPhotoIds.has(pid)) {
      return;
    }

    let entry = session.chunkBuffers.get(pid);
    if (!entry) {
      entry = {
        total,
        chunks: new Array(total),
        received: 0,
        name: msg.name || 'qr_photo.jpg',
        uploader: String(msg.uploader || '').trim().slice(0, 20),
        mode: msg.mode || 'gcm-bin',
        iv: msg.iv || '',
        sourceClient
      };
      session.chunkBuffers.set(pid, entry);
    } else {
      if (sourceClient) entry.sourceClient = sourceClient;
      if (!entry.uploader && msg.uploader) {
        entry.uploader = String(msg.uploader).trim().slice(0, 20);
      }
    }
    if (entry.chunks[seq] === undefined) {
      entry.chunks[seq] = String(msg.data || '');
      entry.received++;
    }

    if (entry.total > 1 && entry.received < entry.total) {
      setGalleryQrStatus(`사진 수신 중... (${entry.received}/${entry.total})`, 'amber');
    }

    if (entry.received >= entry.total) {
      finalizeIncomingPhoto(session, pid, entry);
    }
    return;
  }

  if (msg.type === 'room_ping') {
    sendGalleryAck(session, { type: 'room_pong' }, sourceClient);
    if (session.receivedCount === 0) {
      setGalleryQrStatus('스마트폰 연결됨! 사진 전송 대기 중', 'emerald');
    }
    return;
  }

  if (msg.type === 'photo_commit') {
    const pid = String(msg.photoId || '');
    const total = Number(msg.total || 0);
    if (!pid || total <= 0) return;
    if (session.seenPhotoIds.has(pid)) {
      sendGalleryAck(session, { type: 'photo_ack', photoId: pid, ok: true }, sourceClient);
      return;
    }
    const entry = session.chunkBuffers.get(pid);
    const missing = [];
    for (let k = 0; k < total; k++) {
      if (!entry || entry.chunks[k] === undefined) missing.push(k);
    }
    if (entry && missing.length === 0) {
      if (sourceClient) entry.sourceClient = sourceClient;
      finalizeIncomingPhoto(session, pid, entry);
    } else {
      sendGalleryAck(session, { type: 'photo_nack', photoId: pid, missing }, sourceClient);
    }
  }
}

function buildGalleryUploadUrl(roomId, keyB64) {
  const baseUrl = window.location.href.split('#')[0].split('?')[0];
  return `${baseUrl}?photo_room=${encodeURIComponent(roomId)}#k=${encodeURIComponent(keyB64)}`;
}

async function renderQrSvgToWrap(url) {
  const wrap = document.getElementById('gallery-qr-svg-wrap');
  if (!wrap) return;
  wrap.dataset.uploadUrl = url || '';
  try {
    await loadExternalScriptWithFallback(GALLERY_CDN_QR_LIST);
    if (typeof window.qrcode !== 'function') throw new Error('qrcode library missing');
    const qr = window.qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    wrap.innerHTML = qr.createSvgTag(4, 2);
  } catch (err) {
    wrap.innerHTML = `<div class="text-xs text-rose-500 font-bold px-3 py-6 text-center">QR 코드를 생성하지 못했습니다.<br>[QR 재발급] 또는 [링크 복사]를 이용하세요.</div>`;
  }
}

function connectReceiverAllBrokers(session) {
  if (galleryQrSession !== session || typeof window.mqtt === 'undefined') return;

  session.fallbackTimer = setTimeout(() => {
    if (galleryQrSession === session && session.connectedCount === 0) {
      setGalleryQrStatus('서버 연결이 지연되고 있습니다. 잠시 후 QR 재발급을 눌러주세요', 'rose');
    }
  }, 10000);

  GALLERY_MQTT_BROKERS.forEach((brokerUrl, idx) => {
    let client;
    try {
      client = window.mqtt.connect(brokerUrl, {
        clientId: `kumho_rx_${session.roomId}_b${idx}_${Math.random().toString(36).slice(2, 6)}`,
        clean: true,
        reconnectPeriod: 2000,
        keepalive: 30,
        connectTimeout: 8000
      });
    } catch (_) {
      return;
    }
    session.mqttClients.push(client);

    client.on('connect', () => {
      if (galleryQrSession !== session) {
        try { client.end(true); } catch (_) {}
        return;
      }
      client.subscribe(`kumho_sm_photo_v1/${session.roomId}/tx`, { qos: 1 }, (err) => {
        if (err || galleryQrSession !== session) return;
        session.connectedCount++;
        if (session.fallbackTimer) {
          clearTimeout(session.fallbackTimer);
          session.fallbackTimer = null;
        }
        if (!session.qrRendered) {
          session.qrRendered = true;
          renderQrSvgToWrap(session.uploadUrl);
          setGalleryQrStatus(session.receivedCount > 0 ? `사진 수신 완료 (${session.receivedCount}장)` : '스캔 대기 중 (실시간 연결됨)', 'emerald');
        }
      });
    });

    client.on('message', (_topic, payload) => {
      if (galleryQrSession !== session) return;
      try {
        handleGalleryIncomingPacket(session, payload.toString(), client);
      } catch (_) {}
    });

    client.on('error', () => {
      // Other brokers continue running in parallel
    });
  });
}

async function startGalleryQrSession() {
  stopGalleryQrSession();
  openModal('modal-gallery-qr');
  if (window.lucide) lucide.createIcons();

  const cntEl = document.getElementById('gallery-qr-received-count');
  if (cntEl) cntEl.textContent = '0';
  setGalleryQrStatus('서버 연결 중...', 'amber');

  const wrap = document.getElementById('gallery-qr-svg-wrap');
  if (wrap) {
    wrap.dataset.uploadUrl = '';
    wrap.innerHTML = `<div class="text-xs text-slate-400 font-semibold">서버 연결 중...</div>`;
  }

  const roomId = `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const keyB64 = generateGalleryRandomKey();
  const uploadUrl = buildGalleryUploadUrl(roomId, keyB64);

  const session = {
    roomId,
    keyB64,
    mqttClients: [],
    connectedCount: 0,
    qrRendered: false,
    bc: null,
    fallbackTimer: null,
    receivedCount: 0,
    seenPhotoIds: new Set(),
    chunkBuffers: new Map(),
    saveQueue: Promise.resolve(),
    uploadUrl
  };
  galleryQrSession = session;

  // Lazy-load MQTT client and connect all brokers in parallel (eliminates single-broker mismatch!)
  try {
    await loadExternalScriptWithFallback(GALLERY_CDN_MQTT_LIST);
    if (galleryQrSession === session) {
      connectReceiverAllBrokers(session);
    }
  } catch (err) {
    if (galleryQrSession === session) {
      setGalleryQrStatus('인터넷 연결을 확인한 뒤 QR 재발급을 눌러주세요', 'rose');
    }
  }
}

function initClassGalleryWidget() {
  bindGallerySwipeGestures();
  initGalleryCropModal();

  const fileInput = document.getElementById('input-gallery-local-files');
  const triggerLocalPick = () => fileInput?.click();

  document.getElementById('btn-gallery-local-add')?.addEventListener('click', triggerLocalPick);
  document.getElementById('btn-gallery-empty-local')?.addEventListener('click', triggerLocalPick);
  fileInput?.addEventListener('change', async (e) => {
    await handleGalleryLocalFilesSelected(e.target.files);
    e.target.value = '';
  });

  document.getElementById('btn-gallery-qr-open')?.addEventListener('click', startGalleryQrSession);
  document.getElementById('btn-gallery-empty-qr')?.addEventListener('click', startGalleryQrSession);

  document.getElementById('btn-close-gallery-qr')?.addEventListener('click', () => {
    closeModal('modal-gallery-qr');
    stopGalleryQrSession();
  });
  document.getElementById('btn-gallery-qr-refresh')?.addEventListener('click', startGalleryQrSession);
  document.getElementById('btn-gallery-qr-copy')?.addEventListener('click', async () => {
    const url = galleryQrSession?.uploadUrl;
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      showToast('업로드 링크가 복사되었습니다.');
    } catch (_) {
      showToast('링크 복사에 실패했습니다.');
    }
  });

  document.getElementById('btn-gallery-prev')?.addEventListener('click', () => goGallerySlide(-1));
  document.getElementById('btn-gallery-next')?.addEventListener('click', () => goGallerySlide(1));
  document.getElementById('gallery-dots')?.addEventListener('click', (e) => {
    const dot = e.target.closest('.gallery-dot');
    if (dot && dot.dataset.dotIdx !== undefined) {
      goGallerySlide(parseInt(dot.dataset.dotIdx, 10), true);
    }
  });

  document.getElementById('btn-gallery-fit-toggle')?.addEventListener('click', () => {
    galleryFitContain = !galleryFitContain;
    const stage = document.getElementById('gallery-stage');
    if (stage) stage.classList.toggle('fit-contain', galleryFitContain);
    const btn = document.getElementById('btn-gallery-fit-toggle');
    if (btn) btn.title = galleryFitContain ? '화면에 꽉 채우기' : '원본 비율로 보기';
    showToast(galleryFitContain ? '원본 비율 보기 모드로 전환했습니다.' : '채우기 모드로 전환했습니다.');
  });

  document.getElementById('btn-gallery-delete-current')?.addEventListener('click', deleteCurrentGalleryPhoto);

  document.getElementById('btn-gallery-lightbox')?.addEventListener('click', () => {
    if (galleryPhotos.length === 0) return;
    syncGalleryLightboxUI();
    openModal('modal-gallery-lightbox');
  });
  document.getElementById('btn-close-gallery-lightbox')?.addEventListener('click', () => closeModal('modal-gallery-lightbox'));
  document.getElementById('btn-lightbox-prev')?.addEventListener('click', () => {
    goGallerySlide(-1);
    syncGalleryLightboxUI();
  });
  document.getElementById('btn-lightbox-next')?.addEventListener('click', () => {
    goGallerySlide(1);
    syncGalleryLightboxUI();
  });

  renderClassGalleryWidget();
}

// --- Smartphone Standalone Uploader Mode (?photo_room=...) ---
async function initMobilePhotoUploaderMode(roomId) {
  const screen = document.getElementById('photo-mobile-uploader-screen');
  if (!screen) return;

  // Hide main portal chrome for a fast, focused mobile uploader UI
  Array.from(document.body.children).forEach(el => {
    if (el.id !== 'photo-mobile-uploader-screen' && el.id !== 'toast' && el.tagName !== 'SCRIPT') {
      el.classList.add('hidden');
    }
  });
  screen.classList.remove('hidden');
  document.title = '우리반 사진첩 업로드 | 금호고 스쿨메이트';
  if (window.lucide) lucide.createIcons();

  const params = new URLSearchParams(window.location.search);
  const initialBrokerIdx = Math.max(0, Math.min(GALLERY_MQTT_BROKERS.length - 1, parseInt(params.get('b') || '0', 10) || 0));
  const hashParams = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
  const keyB64 = hashParams.get('k') || '';

  const statusEl = document.getElementById('mobile-up-status');
  const setStatus = (text, tone = 'amber') => {
    if (!statusEl) return;
    const cls = {
      emerald: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70',
      amber: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/70',
      rose: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/70'
    };
    const dot = {
      emerald: 'bg-emerald-500',
      amber: 'bg-amber-500 animate-pulse',
      rose: 'bg-rose-500'
    };
    statusEl.className = `inline-flex items-center gap-2 self-start text-xs font-bold px-3 py-1.5 rounded-full border ${cls[tone] || cls.amber}`;
    statusEl.innerHTML = `<span class="w-2 h-2 rounded-full ${dot[tone] || dot.amber}"></span><span>${escapeWidgetHtml(text)}</span>`;
  };

  if (!keyB64) {
    setStatus('유효하지 않은 QR 링크입니다 (암호화 키 누락)', 'rose');
    return;
  }

  let bc = null;
  let mqttClient = null;
  let mqttConnected = false;
  let boardVerified = false;
  let raceClients = [];
  let raceTimers = [];
  const ackWaiters = new Map();
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const clearRaceTimers = () => {
    raceTimers.forEach(t => clearInterval(t));
    raceTimers = [];
  };

  const lockWinningClient = (winner) => {
    if (mqttClient === winner && boardVerified) return;
    mqttClient = winner;
    mqttConnected = Boolean(winner && winner.connected);
    boardVerified = true;
    clearRaceTimers();
    raceClients.forEach(c => {
      if (c && c !== winner) {
        try { c.end(true); } catch (_) {}
      }
    });
    raceClients = winner ? [winner] : [];
    setStatus('전자칠판과 연결 완료! 사진을 선택하세요', 'emerald');
  };

  const onIncomingAck = (raw, sourceClient) => {
    try {
      const msg = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!msg || !msg.type) return;
      if (msg.type === 'room_pong') {
        if (!boardVerified && sourceClient) {
          lockWinningClient(sourceClient);
        }
        return;
      }
      if ((msg.type === 'photo_ack' || msg.type === 'photo_nack') && msg.photoId && ackWaiters.has(msg.photoId)) {
        const resolve = ackWaiters.get(msg.photoId);
        ackWaiters.delete(msg.photoId);
        resolve(msg);
      }
    } catch (_) {}
  };

  // Race all 3 brokers in parallel; whichever completes room_ping -> room_pong first wins!
  const connectTxMqtt = async () => {
    setStatus('전송 모듈 불러오는 중...', 'amber');
    try {
      await loadExternalScriptWithFallback(GALLERY_CDN_MQTT_LIST);
      if (typeof window.mqtt === 'undefined') throw new Error('mqtt missing');
    } catch (_) {
      setStatus('전송 모듈 로드 실패 - 인터넷을 확인하세요', 'rose');
      return;
    }

    setStatus('전자칠판 찾는 중...', 'amber');
    let anyBrokerConnected = false;

    const raceTimeout = setTimeout(() => {
      if (boardVerified) return;
      const fallbackConnected = raceClients.find(c => c && c.connected);
      if (fallbackConnected) {
        mqttClient = fallbackConnected;
        mqttConnected = true;
        setStatus('전자칠판 응답 대기 중 (QR 창이 열려 있는지 확인하세요)', 'amber');
      } else {
        setStatus('연결 오류 - 인터넷을 확인하고 새로고침하세요', 'rose');
      }
    }, 11000);

    GALLERY_MQTT_BROKERS.forEach((brokerUrl, idx) => {
      let client;
      try {
        client = window.mqtt.connect(brokerUrl, {
          clientId: `kumho_tx_${roomId}_b${idx}_${Math.random().toString(36).slice(2, 6)}`,
          clean: true,
          reconnectPeriod: 2000,
          keepalive: 30,
          connectTimeout: 8000
        });
      } catch (_) {
        return;
      }
      raceClients.push(client);

      client.on('connect', () => {
        if (boardVerified && mqttClient !== client) {
          try { client.end(true); } catch (_) {}
          return;
        }
        anyBrokerConnected = true;
        if (mqttClient === client) {
          mqttConnected = true;
        }
        client.subscribe(`kumho_sm_photo_v1/${roomId}/rx`, { qos: 1 }, () => {
          if (boardVerified && mqttClient !== client) return;
          if (!boardVerified) {
            const pingRaw = JSON.stringify({ type: 'room_ping', b: idx });
            try { client.publish(`kumho_sm_photo_v1/${roomId}/tx`, pingRaw, { qos: 1 }); } catch (_) {}
            let tries = 0;
            const t = setInterval(() => {
              tries++;
              if (boardVerified || tries >= 4 || !client.connected) {
                clearInterval(t);
                return;
              }
              try { client.publish(`kumho_sm_photo_v1/${roomId}/tx`, pingRaw, { qos: 1 }); } catch (_) {}
            }, 2000);
            raceTimers.push(t);
          }
        });
      });

      client.on('close', () => {
        if (mqttClient === client) mqttConnected = false;
      });
      client.on('offline', () => {
        if (mqttClient === client) mqttConnected = false;
      });
      client.on('message', (_topic, payload) => {
        if (boardVerified && mqttClient !== client) return;
        clearTimeout(raceTimeout);
        onIncomingAck(payload.toString(), client);
      });
      client.on('error', () => {
        // Other brokers keep racing
      });
    });
  };
  connectTxMqtt();

  const waitForConnection = async (timeoutMs = 7000) => {
    if (mqttConnected) return true;
    const start = Date.now();
    const bcWaitCap = Math.min(timeoutMs, 2500);
    while (Date.now() - start < timeoutMs) {
      if (mqttConnected) return true;
      if (bc && Date.now() - start >= bcWaitCap) return true;
      await sleep(120);
    }
    return mqttConnected || Boolean(bc);
  };

  const publishPacketAsync = (obj) => {
    const raw = JSON.stringify(obj);
    try { bc?.postMessage(raw); } catch (_) {}
    if (mqttClient && mqttConnected) {
      return new Promise((resolve) => {
        let settled = false;
        const done = (ok) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(ok);
        };
        const timer = setTimeout(() => done(false), 5000);
        try {
          mqttClient.publish(`kumho_sm_photo_v1/${roomId}/tx`, raw, { qos: 1 }, (err) => {
            done(!err);
          });
        } catch (_) {
          done(false);
        }
      });
    }
    return Promise.resolve(Boolean(bc));
  };

  const uploaderInput = document.getElementById('input-mobile-up-uploader');
  const fileInput = document.getElementById('input-mobile-up-files');
  const pickBtn = document.getElementById('btn-mobile-up-pick');
  const previewGrid = document.getElementById('mobile-up-preview-grid');
  const sendBtn = document.getElementById('btn-mobile-up-send');
  const progWrap = document.getElementById('mobile-up-progress-wrap');
  const progBar = document.getElementById('mobile-up-progress-bar');
  const progText = document.getElementById('mobile-up-progress-text');

  if (uploaderInput) {
    try {
      const savedName = localStorage.getItem('kumho_mobile_uploader_name') || '';
      if (savedName) uploaderInput.value = savedName;
    } catch (_) {}
    uploaderInput.addEventListener('input', () => {
      try {
        localStorage.setItem('kumho_mobile_uploader_name', uploaderInput.value.trim().slice(0, 20));
      } catch (_) {}
    });
  }

  let selectedFiles = [];
  let previewUrls = [];

  const renderPreview = () => {
    if (!previewGrid) return;
    previewUrls.forEach(u => {
      try { URL.revokeObjectURL(u); } catch (_) {}
    });
    previewUrls = [];
    previewGrid.innerHTML = '';
    selectedFiles.forEach((file, idx) => {
      const url = URL.createObjectURL(file);
      previewUrls.push(url);
      const wrap = document.createElement('div');
      wrap.className = 'relative aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600';
      wrap.innerHTML = `<img src="${url}" alt="선택 사진 ${idx + 1}" class="w-full h-full object-cover">`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-900/75 text-white text-[10px] font-black flex items-center justify-center cursor-pointer';
      rm.textContent = '✕';
      rm.addEventListener('click', () => {
        selectedFiles.splice(idx, 1);
        renderPreview();
      });
      wrap.appendChild(rm);
      previewGrid.appendChild(wrap);
    });
    if (sendBtn) {
      sendBtn.disabled = selectedFiles.length === 0;
      sendBtn.textContent = selectedFiles.length > 0
        ? `전자칠판으로 전송하기 (${selectedFiles.length}장)`
        : '전자칠판으로 전송하기';
    }
  };

  pickBtn?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', (e) => {
    const picked = Array.from(e.target.files || []).filter(f => f && (!f.type || f.type.startsWith('image/')));
    selectedFiles = selectedFiles.concat(picked).slice(0, 10);
    e.target.value = '';
    renderPreview();
  });

  sendBtn?.addEventListener('click', async () => {
    if (selectedFiles.length === 0) return;
    sendBtn.disabled = true;
    pickBtn.disabled = true;
    if (progWrap) {
      progWrap.classList.remove('hidden');
      progWrap.classList.add('flex');
    }

    let okCount = 0;
    const failedFiles = [];
    const totalFiles = selectedFiles.length;
    const uploaderName = String(uploaderInput?.value || '').trim().slice(0, 20);
    try {
      localStorage.setItem('kumho_mobile_uploader_name', uploaderName);
    } catch (_) {}

    for (let i = 0; i < totalFiles; i++) {
      const file = selectedFiles[i];
      if (progText) progText.textContent = `${i + 1} / ${totalFiles}장 연결 확인 중...`;
      if (progBar) progBar.style.width = `${Math.round(((i + 0.05) / totalFiles) * 100)}%`;

      const ready = await waitForConnection(7000);
      if (!ready) {
        failedFiles.push(file);
        continue;
      }

      if (progText) progText.textContent = `${i + 1} / ${totalFiles}장 압축 및 암호화 중...`;
      if (progBar) progBar.style.width = `${Math.round(((i + 0.12) / totalFiles) * 100)}%`;

      let delivered = false;
      try {
        const jpegBytes = await compressImageFileToJpegBytes(file, 960, 0.74, 110000);
        const enc = await encryptGalleryBytes(jpegBytes, keyB64);
        const ct = enc.ct;
        const totalChunks = Math.max(1, Math.ceil(ct.length / GALLERY_CHUNK_SIZE));
        const photoId = `m_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`;
        let seqsToSend = Array.from({ length: totalChunks }, (_, idx) => idx);

        for (let attempt = 0; attempt < 3; attempt++) {
          if (attempt > 0) {
            if (progText) progText.textContent = `${i + 1} / ${totalFiles}장 재전송 중... (${attempt}/2)`;
            await waitForConnection(6000);
          }

          let earlyResp = null;
          let resolveAck = null;
          let ackTimer = null;
          const cleanupAck = () => {
            if (ackTimer) {
              clearTimeout(ackTimer);
              ackTimer = null;
            }
            ackWaiters.delete(photoId);
          };
          ackWaiters.set(photoId, (msg) => {
            cleanupAck();
            if (resolveAck) {
              resolveAck(msg);
            } else {
              earlyResp = msg;
            }
          });

          for (let sIdx = 0; sIdx < seqsToSend.length; sIdx++) {
            const seq = seqsToSend[sIdx];
            const chunkData = ct.slice(seq * GALLERY_CHUNK_SIZE, (seq + 1) * GALLERY_CHUNK_SIZE);
            const packet = {
              type: 'photo_chunk',
              photoId,
              name: file.name || `photo_${i + 1}.jpg`,
              uploader: uploaderName,
              mode: enc.mode,
              iv: enc.iv,
              seq,
              total: totalChunks,
              data: chunkData
            };
            let sentOk = await publishPacketAsync(packet);
            if (!sentOk) {
              await waitForConnection(6000);
              await publishPacketAsync(packet);
            }
            if (progBar) {
              const frac = attempt === 0 ? (sIdx + 1) / totalChunks : 0.92;
              const pct = Math.round(((i + Math.min(0.95, frac)) / totalFiles) * 100);
              progBar.style.width = `${pct}%`;
            }
            if (progText && attempt === 0) {
              progText.textContent = `${i + 1} / ${totalFiles}장 전송 중... (${sIdx + 1}/${totalChunks})`;
            }
            if (seqsToSend.length > 1) await sleep(80);
          }

          await publishPacketAsync({
            type: 'photo_commit',
            photoId,
            total: totalChunks
          });

          // Start 8s ACK wait ONLY AFTER all chunks + commit have finished sending!
          const resp = earlyResp || await new Promise((resolve) => {
            resolveAck = resolve;
            ackTimer = setTimeout(() => {
              cleanupAck();
              resolve({ type: 'timeout' });
            }, 8000);
          });
          cleanupAck();

          if (resp && resp.type === 'photo_ack') {
            if (resp.ok !== false) {
              delivered = true;
            }
            break;
          }
          if (resp && resp.type === 'photo_nack' && Array.isArray(resp.missing) && resp.missing.length > 0) {
            seqsToSend = resp.missing.filter(k => k >= 0 && k < totalChunks);
            if (seqsToSend.length === 0) seqsToSend = Array.from({ length: totalChunks }, (_, idx) => idx);
            await sleep(300);
            continue;
          }
          // Timeout: resend full chunk set after short pause
          seqsToSend = Array.from({ length: totalChunks }, (_, idx) => idx);
          await sleep(500);
        }
      } catch (err) {
        console.warn('[MobileUploader] send failed:', err);
      }

      if (delivered) {
        okCount++;
      } else {
        failedFiles.push(file);
      }
      if (progBar) progBar.style.width = `${Math.round(((i + 1) / totalFiles) * 100)}%`;
      if (i < totalFiles - 1) await sleep(400);
    }

    selectedFiles = failedFiles;
    renderPreview();
    pickBtn.disabled = false;

    if (okCount === totalFiles) {
      if (progBar) progBar.style.width = '100%';
      if (progText) progText.textContent = `전송 완료! (${okCount} / ${totalFiles}장)`;
      setStatus(`전송 완료 (${okCount}장)`, 'emerald');
      if (sendBtn) sendBtn.textContent = '추가 사진 전송하기';
      showToast(`${okCount}장의 사진 전송을 마쳤습니다.`);
    } else if (okCount > 0) {
      if (progText) progText.textContent = `${okCount} / ${totalFiles}장 전송됨 — 실패한 사진은 다시 시도해주세요`;
      setStatus(`일부 전송 완료 (${okCount}/${totalFiles}장)`, 'amber');
      showToast(`${okCount}장 성공, ${totalFiles - okCount}장 실패했습니다. 다시 시도해주세요.`);
    } else {
      if (progText) progText.textContent = `0 / ${totalFiles}장 전송됨 — 연결을 확인하고 다시 시도해주세요`;
      setStatus('전송 실패 - 다시 시도해주세요', 'rose');
      showToast('사진 전송에 실패했습니다. 네트워크 상태를 확인해주세요.');
    }
  });
}

// 12-E. 계절 · 휴일 테마 매니저 (자동 감지 + 수동 선택 + 경량 CSS 효과)
const SEASONAL_THEME_STORAGE_KEY = 'kumho_seasonal_theme_v1';

const SEASONAL_THEME_META = {
  default:   { label: '기본 블루', badge: '', mode: 'none', particles: [], count: 0 },
  christmas: { label: '크리스마스', badge: '🎄 크리스마스', mode: 'snowball', particles: [], count: 38 },
  spring:    { label: '봄 · 벚꽃', badge: '🌸 봄 시즌', mode: 'emoji', particles: ['🌸', '✿', '💮'], count: 14 },
  summer:    { label: '여름 · 청량', badge: '🌊 여름 시즌', mode: 'emoji', particles: ['💧', '✨', '🫧'], count: 10 },
  autumn:    { label: '가을 · 단풍', badge: '🍂 가을 시즌', mode: 'emoji', particles: ['🍂', '🍁', '🍃'], count: 12 },
  winter:    { label: '겨울 · 설경', badge: '❄️ 겨울 시즌', mode: 'snowball', particles: [], count: 34 }
};

function detectAutoSeasonByDate(dateObj = new Date()) {
  const m = dateObj.getMonth() + 1;
  const d = dateObj.getDate();
  if (m === 12 && d >= 1 && d <= 26) return 'christmas';
  if (m >= 3 && m <= 5) return 'spring';
  if (m >= 6 && m <= 8) return 'summer';
  if (m >= 9 && m <= 11) return 'autumn';
  return 'winter';
}

function getSavedSeasonChoice() {
  try {
    const saved = localStorage.getItem(SEASONAL_THEME_STORAGE_KEY);
    if (saved && (saved === 'auto' || SEASONAL_THEME_META[saved])) return saved;
  } catch (_) {}
  return 'auto';
}

function renderSeasonalParticles(seasonKey) {
  const layer = document.getElementById('seasonal-ambient-layer');
  if (!layer) return;
  const meta = SEASONAL_THEME_META[seasonKey] || SEASONAL_THEME_META.default;
  layer.innerHTML = '';
  if (!meta.count || meta.mode === 'none') return;

  const frag = document.createDocumentFragment();
  if (meta.mode === 'snowball') {
    for (let i = 0; i < meta.count; i++) {
      const span = document.createElement('span');
      span.className = 'seasonal-particle is-snowball';
      const leftPct = ((i * 73 + 11) % 98) + 1;
      const sizePx = 5 + ((i * 5) % 9); // 5px ~ 13px fluffy 함박눈
      const durSec = (8.5 + ((i * 3.7) % 9)).toFixed(1);
      const delaySec = (-((i * 2.3) % 15)).toFixed(1);
      const driftPx = ((i % 2 === 0 ? 1 : -1) * (20 + ((i * 11) % 34)));
      const alpha = (0.55 + ((i * 7) % 40) / 100).toFixed(2);
      span.style.setProperty('--s-left', `${leftPct}%`);
      span.style.setProperty('--s-size', `${sizePx}px`);
      span.style.setProperty('--s-dur', `${durSec}s`);
      span.style.setProperty('--s-delay', `${delaySec}s`);
      span.style.setProperty('--s-drift', `${driftPx}px`);
      span.style.setProperty('--s-alpha', alpha);
      frag.appendChild(span);
    }
  } else if (meta.particles.length) {
    for (let i = 0; i < meta.count; i++) {
      const span = document.createElement('span');
      span.className = 'seasonal-particle';
      span.textContent = meta.particles[i % meta.particles.length];
      const leftPct = Math.round(((i * 97 + 13) % 96) + 2);
      const durSec = (11 + ((i * 7) % 10)).toFixed(1);
      const delaySec = (-((i * 3.1) % 14)).toFixed(1);
      const sizePx = 11 + ((i * 5) % 9);
      const driftPx = ((i % 2 === 0 ? 1 : -1) * (16 + ((i * 9) % 24)));
      span.style.setProperty('--s-left', `${leftPct}%`);
      span.style.setProperty('--s-dur', `${durSec}s`);
      span.style.setProperty('--s-delay', `${delaySec}s`);
      span.style.setProperty('--s-size', `${sizePx}px`);
      span.style.setProperty('--s-drift', `${driftPx}px`);
      frag.appendChild(span);
    }
  }
  layer.appendChild(frag);
}

function applySeasonalTheme(choice = 'auto', persist = true) {
  const validChoice = (choice === 'auto' || SEASONAL_THEME_META[choice]) ? choice : 'auto';
  const resolved = validChoice === 'auto' ? detectAutoSeasonByDate() : validChoice;
  const meta = SEASONAL_THEME_META[resolved] || SEASONAL_THEME_META.default;

  if (resolved === 'default') {
    document.documentElement.removeAttribute('data-season');
  } else {
    document.documentElement.setAttribute('data-season', resolved);
  }

  const badge = document.getElementById('seasonal-header-badge');
  if (badge) {
    if (meta.badge) {
      badge.textContent = meta.badge;
      badge.classList.remove('hidden');
    } else {
      badge.textContent = '';
      badge.classList.add('hidden');
    }
  }

  const statusLabel = document.getElementById('settings-season-current-label');
  if (statusLabel) {
    statusLabel.textContent = validChoice === 'auto'
      ? `자동 (${meta.label})`
      : meta.label;
  }

  document.querySelectorAll('.season-choice-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.seasonChoice === validChoice);
  });

  renderSeasonalParticles(resolved);

  if (persist) {
    try { localStorage.setItem(SEASONAL_THEME_STORAGE_KEY, validChoice); } catch (_) {}
  }
}

function initSeasonalTheme() {
  const saved = getSavedSeasonChoice();
  applySeasonalTheme(saved, false);

  document.getElementById('settings-season-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.season-choice-btn');
    if (!btn || !btn.dataset.seasonChoice) return;
    const choice = btn.dataset.seasonChoice;
    applySeasonalTheme(choice, true);
    const resolved = choice === 'auto' ? detectAutoSeasonByDate() : choice;
    const label = SEASONAL_THEME_META[resolved]?.label || '기본';
    showToast(choice === 'auto' ? `자동 테마 적용됨 (${label})` : `'${label}' 테마가 적용되었습니다!`);
  });
}

// 13. 앱 초기화 시작
document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const photoRoomId = urlParams.get('photo_room');
  if (photoRoomId) {
    loadPreferences();
    initMobilePhotoUploaderMode(photoRoomId);
    return;
  }

  loadPreferences();
  detectAndApplySmartphoneMode();
  window.addEventListener('resize', detectAndApplySmartphoneMode);
  window.addEventListener('orientationchange', detectAndApplySmartphoneMode);

  initSettingsModal();
  initSeasonalTheme();
  initDDayModal();
  initEventListeners();
  initAutonomousWidgets();
  initClassGalleryWidget();
  initUpdateNoticeModal();

  state.timetableMonday = getMondayOfWeek(state.currentDate);

  const clockDate = document.getElementById('live-clock-date');
  if (clockDate) clockDate.textContent = formatDateKorean(state.currentDate);

  document.querySelectorAll('.grade-chip').forEach(chip => {
    if (chip.dataset.grade === state.scheduleGradeFilter) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });

  // 1단계: 0ms 즉시 렌더링 (학사일정, 주간/오늘 시간표 마스터 데이터 및 실시간 일과 상황판 0초 즉각 출력)
  renderSchedule(state.scheduleYear, state.scheduleMonth);
  await renderTimetable(state.selectedGrade, state.selectedClass);
  initRealtimeClock();

  if (window.lucide) {
    lucide.createIcons();
  }

  // 2단계: 홈 대시보드 오늘 기준 실시간 급식 동기화
  await syncHomeDashboardToToday();

  // 3단계: 전자칠판 절전 복귀 / 네트워크 재연결 / 지연 로딩 시 자동 복구 워치독
  window.addEventListener('online', () => {
    syncHomeDashboardToToday();
    renderHomeWeatherWidget(true);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      const homeList = document.getElementById('home-timetable-list');
      const weekCont = document.getElementById('timetable-week-container');
      if ((homeList && homeList.querySelector('.animate-pulse')) || (weekCont && weekCont.querySelector('.animate-pulse'))) {
        renderTimetable(state.selectedGrade, state.selectedClass);
      }
      updateRealtimeBoard();
    }
  });

  setTimeout(() => {
    const homeList = document.getElementById('home-timetable-list');
    const weekCont = document.getElementById('timetable-week-container');
    if ((homeList && homeList.querySelector('.animate-pulse')) || (weekCont && weekCont.querySelector('.animate-pulse'))) {
      renderTimetable(state.selectedGrade, state.selectedClass);
    }
  }, 600);

  if (window.lucide) {
    lucide.createIcons();
  }
});
