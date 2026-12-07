// 공개 전 연락처와 예시 내용을 수정하세요. PDF는 assets/resume.pdf에서 교체합니다.
const portfolio = {
  name:'정수아', latin:'SUA JEONG', slogan:'기능과 데이터를 잇는 백엔드 개발자', role:'신입 백엔드 / Java · Spring 웹 개발자', location:'대한민국', school:'신구대학교 컴퓨터소프트웨어 계열', github:'https://github.com/jeongsua-web', email:'sua@example.com', blog:'https://example.com', photo:'', resume:'assets/resume.pdf',
  keywords:['Java','Spring Boot','MySQL'],
  flow:[
    ['Client','클라이언트','브라우저가 학습 기록을 조회하기 위해 서버에 HTTP 요청을 보냅니다.','GET /api/records HTTP/1.1\nAccept: application/json','HTTP'],
    ['Controller','요청 진입점','컨트롤러가 조회 요청을 받아 서비스 호출로 연결합니다.','@GetMapping("/api/records")\nList<RecordDto> list(Authentication auth) {\n  return records.findByUser(auth.getName());\n}','Java'],
    ['Security','접근 권한','HTTP 인증 필터는 컨트롤러 진입 전에 실행됩니다. 서비스 메서드에도 접근 권한을 지정할 수 있습니다.','@PreAuthorize("isAuthenticated()")\npublic List<RecordDto> findByUser(String name) { … }','Java'],
    ['Service','비즈니스 로직','읽기 전용 트랜잭션에서 사용자별 기록을 조회하고 응답 객체로 변환합니다.','@Transactional(readOnly = true)\npublic List<RecordDto> findByUser(String name) {\n  return repo.findByUsername(name).stream()\n      .map(RecordDto::from).toList();\n}','Java'],
    ['DB','데이터 조회','사용자 조건에 해당하는 학습 기록을 조회합니다.','SELECT id, title FROM records\nWHERE username = ?;','SQL'],
    ['Response','응답 반환','Spring이 응답 객체를 JSON으로 직렬화해 클라이언트에 전달합니다.','HTTP/1.1 200 OK\nContent-Type: application/json\n\n[{"id": 1, "title": "오늘의 학습"}]','HTTP']
  ],
  skills:[['백엔드','Java · Spring Boot','JPA · MyBatis','요청 처리부터 서비스 로직, 데이터 접근까지 구현합니다.'],['데이터베이스','MySQL · MariaDB','PostgreSQL · H2','관계를 모델링하고 SQL로 필요한 데이터를 조회합니다.'],['프론트엔드·도구','HTML · CSS · JavaScript','Git · Docker · GitHub Actions','웹 화면을 구현하고 컨테이너 기반 배포를 경험했습니다.']],
  activities:[['2026 · 팀 프로젝트','SIM:US','참여 화면 구현과 웹·Unity 이벤트 연동'],['캡스톤 프로젝트','Fluento','Spring Boot 백엔드 개발과 배포 환경 구성'],['개인 프로젝트','ArticleBuddy','기술 선택과 구현 과정을 ADR 6편으로 기록']],
  education:[['재학','신구대학교','컴퓨터소프트웨어 계열 · 3학년'],['2026.02','정보처리산업기사','필기 합격']],
  credential:'정보처리산업기사 필기 합격',
  projects:[
    {name:'Fluento',art:'fluento',kind:'Spring',short:'학습 기록을 관리하는 웹 서비스입니다.\nSpring Boot API와 데이터 모델을 설계했습니다.',tags:['Java','Spring Boot','Docker'],url:'https://github.com/jeongsua-web/3mong',details:['학습 데이터를 사용자별로 기록하고 조회할 구조가 필요했습니다.','요구사항 정리, 백엔드 개발, DB 설계와 배포를 담당했습니다.','웹 클라이언트 → Spring Boot → 관계형 데이터베이스','데이터 접근 계층을 구성하고 EC2·Docker 환경에서 CI/CD 배포를 구성했습니다.']},
    {name:'SIM:US',art:'simus',kind:'기타',short:'참가자의 선택이 도시 지표를 바꾸는 3D 시뮬레이션입니다.\n참여 화면과 Unity 사이의 이벤트를 연결했습니다.',tags:['Next.js','Unity WebGL','PostgreSQL'],url:'https://github.com/jeongsua-web/simus',details:['여러 참가자의 선택을 하나의 도시 상태에 반영해야 했습니다.','메인 참여 화면과 백엔드 일부, 맵 품질 개선을 담당했습니다.','브라우저 ↔ Caddy ↔ Next.js ↔ PostgreSQL','웹과 Unity가 postMessage로 이벤트를 주고받고, 웹은 회차 스냅샷을 주기적으로 조회합니다.']},
    {name:'ArticleBuddy',art:'article',kind:'기타',short:'브라우저에서 사용하는 개인 웹 프로젝트입니다.\n구현 과정의 기술적 의사결정을 문서화했습니다.',tags:['HTML','CSS','JavaScript'],url:'https://github.com/jeongsua-web/ArticleBuddy',details:['개인 프로젝트에서 기술 선택의 근거를 추적하고 싶었습니다.','기획, 화면 구현과 배포를 진행했습니다.','브라우저 → GitHub Pages 정적 파일','프론트엔드를 정적 사이트로 배포하고 기술 선택의 배경을 ADR에 정리했습니다.']}
  ],
  competencies:[['인증·권한 관리','인증과 인가의 경계를 이해하고 사용자별 리소스 접근 조건을 설계합니다.','Fluento · 설계 예시'],['트랜잭션·예외 처리','선택 기록과 도시 상태 갱신이 함께 완료되도록 처리 경계를 검토합니다.','SIM:US'],['REST API 설계','리소스와 HTTP 메서드를 기준으로 학습 기록 조회 흐름을 설계합니다.','Fluento'],['DB 설계·쿼리 최적화','참여자와 회차의 관계를 모델링하고 조회 조건에 맞는 인덱스를 검토합니다.','SIM:US']],
  trouble:[['관리자 요청의 403 응답','SIM:US','회차 시작 요청이 출처 검증에서 차단됐습니다.','프록시를 통과한 요청의 출처와 배포 도메인 설정을 대조했습니다.','출처 검증을 회차 시작 실패의 원인으로 좁혔습니다.'],['선택과 도시 상태의 일관성','SIM:US','선택 저장과 지표 갱신이 여러 단계에 걸쳐 있었습니다.','접근부터 선택·결과·귀환까지 API 응답과 DB 상태를 대조했습니다.','v003 광장 이벤트의 상태 전환을 확인했습니다.'],['WebGL 빌드 버전 혼선','SIM:US','빌드 교체 시 이전 파일이 섞일 가능성이 있었습니다.','빌드별 경로를 나누고 v002 파일의 SHA-256 값을 고정했습니다.','고정된 파일 목록을 기준으로 빌드 변경을 확인할 수 있게 됐습니다.']]
};
