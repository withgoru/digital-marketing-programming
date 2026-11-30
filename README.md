# 디지털마케팅프로그래밍 (Digital Marketing Programming)

국민대학교 경영대학원 디지털마케팅MBA **「디지털마케팅프로그래밍」** 강좌의 Slidev 기반 강의안 및 라이브 시연 리포지토리입니다.

- **학점 / 시수:** 1.5학점 / 주 1회 75분 (총 15주)
- **수업 방식:** 이론 강의 및 교수자 라이브 시연 중심 (교과서 대체형 자체 완결 슬라이드 제공)
- **교육 초점:** 코드 작성·암기가 아닌 **웹 표준·웹 접근성 기반 HTML·CSS·JavaScript 해독(Reading)·검증(QA)·협업(Collaboration)** 역량 배양

---

## 주차별 강의 교안

| 주차 | 대주제 | 교안 파일 | 배포 URL |
|---|---|---|---|
| **1주** | 오리엔테이션 & 마케터의 개발자 협업(QA) 기초 | [slides/week01/slides.md](./slides/week01/slides.md) | - |
| **2주** | 웹의 이해, 웹 표준과 웹 접근성 | [slides/week02/slides.md](./slides/week02/slides.md) | - |
| **3주** | HTML ① 문서 골격과 메타데이터 | [slides/week03/slides.md](./slides/week03/slides.md) | - |
| **4주** | HTML ② 시맨틱 마크업과 콘텐츠 구조 | [slides/week04/slides.md](./slides/week04/slides.md) | - |
| **5주** | HTML ③ 폼(Form)과 사용자 입력 구조 | [slides/week05/slides.md](./slides/week05/slides.md) | - |
| **6주** | CSS ① 스타일 규칙, 선택자와 이메일 HTML | [slides/week06/slides.md](./slides/week06/slides.md) | - |
| **7주** | CSS ② 박스 모델과 레이아웃(Flexbox) | [slides/week07/slides.md](./slides/week07/slides.md) | - |
| **8주** | CSS ③ 반응형 웹, 웹 배포 기초 & 중간 프로젝트 가이드 | [slides/week08/slides.md](./slides/week08/slides.md) | - |
| **9주** | **중간 프로젝트 제출 및 리뷰** | [slides/week09/slides.md](./slides/week09/slides.md) | - |
| **10주** | JavaScript ① 역할과 기본 문법 읽기 | [slides/week10/slides.md](./slides/week10/slides.md) | - |
| **11주** | JavaScript ② 함수와 DOM 조작 | [slides/week11/slides.md](./slides/week11/slides.md) | - |
| **12주** | JavaScript ③ 이벤트(Event)와 상호작용 | [slides/week12/slides.md](./slides/week12/slides.md) | - |
| **13주** | JavaScript ④ 비동기 통신, JSON과 렌더링 | [slides/week13/slides.md](./slides/week13/slides.md) | - |
| **14주** | 마케터를 위한 실무 웹 코드 해독 & 총정리 | [slides/week14/slides.md](./slides/week14/slides.md) | - |
| **15주** | **기말고사** | - | - |

---

## 핵심 문서

- [syllabus.md](./syllabus.md) — 15주 상세 강의 계획서 및 생성형 AI 활용 정책 (단일 진실 공급원, SSOT)
- [AGENTS.md](./AGENTS.md) — Slidev 교안 제작 지침 및 검수 체크리스트
- [docs/midterm-spec-template.md](./docs/midterm-spec-template.md) — 중간 프로젝트(Linktree 웹페이지) 요구사항정의서(스펙시트) 양식
- [docs/midterm-report-template.md](./docs/midterm-report-template.md) — 중간 프로젝트(Linktree 웹페이지) AI 활용 내역 및 웹 표준·접근성 검증 보고서 양식·루브릭

---

## 디렉터리 구조

```text
.
├── AGENTS.md                         # 교안 제작 지침서
├── syllabus.md                       # 15주 강의 계획서 (SSOT)
├── package.json                      # Slidev 의존성 및 실행 스크립트
├── scripts/
│   └── slidev.mjs                    # 주차별 dev / build / export 헬퍼 스크립트
├── docs/
│   ├── midterm-spec-template.md      # 중간 프로젝트 요구사항정의서(스펙시트) 양식
│   └── midterm-report-template.md    # 중간 프로젝트 보고서 양식 & 평가 루브릭
├── slides/                           # 주차별 Slidev 교안 (week01 ~ week14)
├── demos/                            # 교수자 라이브 시연용 HTML/CSS/JS 예제
└── public/
    └── images/                       # 주차별 스크린샷 및 시각 자료
```

---

## 시작하기 및 실행 명령어

### 1. 의존성 설치

```bash
npm install
```

### 2. 주차별 교안 미리보기 / 빌드 / PDF 내보내기

`week01` 또는 숫자(`1`) 또는 `slides/week01/slides.md` 경로를 인자로 전달합니다.

```bash
# 개발 서버 실행 (라이브 미리보기)
npm run dev -- week01
npm run dev -- 1

# 정적 웹 빌드 (출력: dist/week01)
npm run build -- week01

# 수강생 배포용 PDF 내보내기 (출력: exports/week01.pdf)
npm run export -- week01
```

### 3. Slidev CLI 직접 실행

```bash
npx slidev slides/week01/slides.md
npx slidev build slides/week01/slides.md --out dist/week01
npx slidev export slides/week01/slides.md --output exports/week01.pdf
```
