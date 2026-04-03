좋다.
이제 브레인스토밍 종료 → **실제 제품 정의 단계(PRD)** 들어간다.

아래는 그대로 개발 시작 가능한 수준의 **Product Requirements Document**다.

---

# 📄 PRD — Personal Interactive Landing

**Project Name:** NAYE.EXE
**Owner:** 신나예
**Version:** v1.0
**Product Type:** Interactive Personal Web Experience
**Deployment:** Public Web (URL Accessible)

---

# 1. 🎯 Product Vision

신나예의 다양한 창작 경험(음악, 영상, 창업, 세계관, AI)을 하나의 인터랙티브 경험으로 통합하여,

> **협업을 유도하고 AI 크리에이터로 포지셔닝하는 퍼스널 웹 허브**

를 구축한다.

이 웹사이트는 단순 자기소개가 아닌:

* Personal Brand Engine
* Collaboration Entry Point
* Creative Identity Generator

역할을 수행한다.

---

# 2. 🧭 Product Goals

## Primary Goals

* 협업 제안 유도
* AI 크리에이터 브랜딩 확립
* 개인 활동 허브 URL 확보

## Success Criteria (v1)

* 누구나 접속 가능한 URL 확보
* 모바일/데스크탑 반응형 완성
* 방문자가 3분 이상 체류
* Contact 클릭 유도

---

# 3. 👤 Target Users

### 1️⃣ 잠재 협업자

* 크리에이터
* 개발자
* 스타트업 관계자
* 브랜드 담당자

### 2️⃣ 팬/팔로워

* 인스타 유입
* 음악 청취자
* 세계관 콘텐츠 소비자

---

# 4. 🧠 Core Experience Concept

UX 철학:

> **"신나예라는 사람을 읽는 것이 아니라 경험한다."**

스토리 흐름:

```
정체성 소개
→ 창작의 역사
→ 능력 축적
→ AI/Vibe Coding
→ Creator Generator
→ 협업 유도
```

---

# 5. 🏗 Information Architecture (IA)

## 1. Hero Section

**목적:** 첫 인상 + 정체성 선언

포함:

* 이름: 신나예
* 한 줄 선언
* 배경 애니메이션
* Scroll indicator

---

## 2. Story Timeline

세로 스크롤 스토리 구조.

### Chapters

1. Creative Origin
2. Jazz Piano & Band
3. Video Editing / YouTube Dream
4. Cafe Founder Story
5. Album Release
6. Hanbok World (Instagram Universe)
7. Vibe Coding Awakening

---

## 3. Skills / Interests Section (필수 요구사항)

표현 방식: **Capability Based**

예:

* Music Production
* Story Worldbuilding
* Video Direction
* Creative Experimentation
* AI Prototyping
* Vibe Coding

---

## 4. Works & Media Section

Grid Layout.

포함:

* 연주 영상
* 편집 영상
* 앨범
* 인스타 콘텐츠

Interaction:

* Hover reveal
* Modal 확대

---

## 5. Music Player

Floating Player.

요구사항:

* 클릭 시 재생
* 자동재생 금지
* 루프 가능
* 페이지 전체 유지

---

## 6. ⭐ Creator Generator (Signature Feature)

### 목적

방문자의 기억에 남는 인터랙션 제공 + 브랜딩 강화.

### 기능

* 버튼 클릭
* 픽셀 한국 판타지 아바타 회전
* 랜덤 정체성 출력

### Identity Pool (12개 이상)

* Creative Chimera
* AI Mystic
* Narrative Engineer
* Worldbuilder
* Chaos Designer
* Emotional Technologist
* Experimental Human
* Digital Nomad Artist
* Future Producer
* Reality Hacker
* Sound Architect
* Undefined Entity

### 결과 후 CTA

```
Want to build something together?
[ Collaborate ]
```

---

## 7. Contact Section (필수 요구사항)

포함:

* Email
* Instagram
* YouTube
* GitHub (optional)

명확한 CTA 필요.

---

# 6. 🎨 Design Principles

## Visual Direction

Hybrid Style:

* Minimal Modern Base
* Korean Fantasy Identity
* Pixel Interaction Layer
* Experimental Creator Mood

## Keywords

Minimal / Cinematic / Playful / Mystical / Indie Tech

---

# 7. 📱 Responsive Requirements (필수)

지원:

* Desktop
* Tablet
* Mobile First

모바일에서:

* 스크롤 흐름 유지
* 가챠 기능 동일 동작

---

# 8. ⚙ Technical Requirements

## Frontend Stack

* HTML
* Tailwind CSS
* Vanilla JavaScript

## Libraries

* GSAP → animation
* Howler.js → audio
* Lenis → smooth scroll

## Performance

* Initial load < 3s
* Lazy loading media

---

# 9. 🌐 Deployment Requirements (필수)

* Public URL 제공
* Vercel 배포
* GitHub Repository 연결
* 자동 배포 파이프라인

Expected URL:

```
https://shinnaye.vercel.app
```

---

# 10. 🧩 Non-Functional Requirements

* 직관적 UX
* 과도한 텍스트 금지
* 감성 + 기술 균형
* 방문자 기억성 최우선

---

# 11. 🚀 Future Expansion (v2+)

* AI Chat Persona
* Creator Type Share Card
* Collaboration Request Form
* Dynamic Project Feed
* Multilingual Mode (KR/EN)

---

# ✅ PRD 상태

✔ 컨셉 확정
✔ UX 확정
✔ 기능 확정
✔ 기술 스펙 확정

TRD — Technical Requirements Document

Project: NAYE.EXE
Type: Interactive Personal Landing Website
Architecture: Static Frontend + Client Interaction

1. System Architecture
Overall Structure
Browser
 ↓
Static Site (HTML)
 ↓
Tailwind CSS Styling
 ↓
JavaScript Interaction Layer
 ↓
Animation / Audio Engine

서버 없음.
백엔드 없음.
→ 초기 최적 구조

Deployment Flow
Local Development
↓
GitHub Repository
↓
Vercel Auto Deploy
↓
Public URL
2. Tech Stack
Core
HTML5
Tailwind CSS
Vanilla JavaScript (ES6)
Interaction Libraries
GSAP → animation engine
Lenis → smooth scrolling
Howler.js → audio control
Optional (v1.1)
Three.js (background effect)
Lottie (micro animation)
3. Project Folder Structure
naye-exe/
│
├── index.html
├── /assets
│   ├── images
│   ├── audio
│   ├── video
│   └── pixel
│
├── /css
│   └── style.css
│
├── /js
│   ├── main.js
│   ├── animation.js
│   ├── gacha.js
│   ├── audio.js
│   └── scroll.js
│
└── tailwind.config.js
4. Component Architecture
Page Sections
Component	Responsibility
Hero	Identity introduction
Timeline	Story narrative
Skills	Capability display
Works	Media showcase
MusicPlayer	Audio system
CreatorGenerator	Gacha interaction
Contact	Conversion
5. Interaction System
Scroll Engine
Requirement
Smooth cinematic scroll
Section fade-in
Parallax layer support
Implementation
Lenis → scroll control
GSAP → reveal animation
Animation Rules
Global Principles
No sudden motion
300–700ms transitions
Ease-out curves
Standard Effects
fade-up
opacity reveal
slight scale
blur → focus
6. Creator Generator (Core Feature)
Functional Requirements
Input

User clicks generator button.

Process
Avatar spin animation
Random identity selection
Reveal animation
CTA display
Data Structure
const identities = [
 "Creative Chimera",
 "AI Mystic",
 "Worldbuilder",
 "Chaos Designer",
 "Future Producer",
 "Experimental Human",
 "Reality Hacker",
 "Sound Architect",
 "Digital Nomad Artist",
 "Narrative Engineer",
 "Emotional Technologist",
 "Undefined Entity"
];
Random Logic
const result =
identities[Math.floor(Math.random()*identities.length)];
Animation Flow
Click
→ Spin Loop
→ Glitch Effect
→ Slow Down
→ Stop
→ Reveal Text
→ Show CTA
7. Music System
Requirements
Manual play only
Persistent playback
Loop enabled
Floating UI
Audio Control

Howler.js responsibilities:

preload audio
toggle play/pause
volume control
8. Media Optimization
Images
WebP format
Lazy loading
Video
max 720p
muted preview autoplay allowed
Audio
mp3 compressed
9. Responsive Rules
Breakpoints
Device	Width
Mobile	<768px
Tablet	768–1024px
Desktop	>1024px
Mobile Adjustments
Timeline stacked vertically
Gacha full screen modal
Large touch targets
10. Performance Targets
Lighthouse ≥ 90
First Load < 3s
JS bundle < 500kb
11. SEO / Metadata

Required:

title
description
OpenGraph image
social preview
🎨 DESIGN SYSTEM — NAYE.EXE

이건 매우 중요하다.

왜냐면:

👉 이 사이트는 세계관 UI다.

1. Design Philosophy

Hybrid Identity UI

Minimal Base
Korean Fantasy Mood
Pixel Interaction Accent
Experimental Creator Tone
2. Color System
Core Palette
Base
Background: #0B0B0F
Surface: #111118
Text
Primary: #FFFFFF
Secondary: #A1A1AA
Accent
Mystic Purple: #8B5CF6
Cyber Blue: #22D3EE
Warm Gold: #FBBF24

👉 80% dark / 20% accent rule.

3. Typography
Primary Font
Pretendard
Inter
Style Rules
Large Hero typography
Wide spacing
Minimal paragraphs
Font Scale
Usage	Size
Hero	56–72px
Section Title	32px
Body	16–18px
Caption	14px
4. Layout System
Grid
Max Width: 1200px
Center aligned
Padding: 24px
Section Spacing
Padding Top/Bottom: 120px
5. Component Tokens
Button

Primary:

rounded-xl
subtle glow
hover scale 1.05

Secondary:

outline style
Card
dark surface
soft shadow
hover lift
Pixel Element Rules
only interactive areas
never full background
reward interaction
6. Motion System
Motion Personality
mysterious
smooth
intentional
Durations
micro: 0.3s
reveal: 0.6s
cinematic: 1.2s
7. Audio Identity

Tone:

ambient
cinematic
emotional minimal

No loud transitions.

8. UX Tone

사용자가 느껴야 하는 감정:

궁금함
몰입
발견
놀람
협업 욕구
