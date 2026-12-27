/* -------------------------------------------------------------
 * Interactive Logic - yeondoo0407 Portfolio
 * Features: Mobile Nav, Canvas Ambient Particles, Category Filters,
 *           Comprehensive Modal System for Projects, Experiences & Certs
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            const bars = menuToggle.querySelectorAll('.bar');
            if (menuToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                const bars = menuToggle.querySelectorAll('.bar');
                bars.forEach(bar => bar.style.transform = 'none');
                if (bars[1]) bars[1].style.opacity = '1';
            });
        });
    }

    // 3. Scrollspy (Highlight active menu item on scroll)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // 4. Ambient Canvas Particles
    const canvas = document.getElementById('ambient-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = 40;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.opacity = Math.random() * 0.4 + 0.1;
                this.color = `rgba(190, 24, 93, ${this.opacity})`;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };
        initParticles();

        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    }

    // 5. Project Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('#projects-container .project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 6. Comprehensive Data Source for Modal (Projects, Exps, Certs)
    // -------------------------------------------------------------
    const projectsData = {
        'proj-contest': {
            tag: 'Data Analytics',
            tagClass: 'tag-analytics',
            title: 'OTT(TVING) vs 영화관(CGV) 비즈니스 구조 및 재무 안정성 분석',
            period: '2025.09.29 ~ 2025.11.08',
            role: '데이터 수집 및 전처리, 통계 분석(3인 팀)',
            tools: 'Python (OLS 회귀분석), Excel, DART 전자공시시스템',
            background: '2025 경영 데이터 분석 경진대회 출품작으로, 구독 기반 OTT 플랫폼(TVING)과 전통 극장 산업(CJ CGV)의 수익 모델 차이가 코로나19와 같은 거시경제적 외부 충격 및 위기 극복 탄력성에 미치는 영향을 재무적 관점에서 실증 규명하고자 했습니다.',
            actions: [
                '금융감독원 전자공시시스템(DART)에서 2019~2024년 분기별 재무제표를 추출하여 엑셀 기반 데이터셋 구축',
                '분기별 매출액, 영업이익, 총자산, 부채비율, 당기순이익 변수에서 불필요한 결측치 및 비정상치를 정제하는 전처리 수행',
                '피어슨 상관분석을 통해 ROA(총자산이익률)와 ROE(자기자본이익률)의 높은 다중공선성을 확인하고, 수익성 대표 지표로 ROA를 채택',
                'Python Statsmodels OLS 모듈을 활용하여 단순 및 다중선형 회귀분석 모델을 구축하고 가설 검증 진행',
                '예상과 달리 초기 가설 일부가 기각된 원인을 분석하기 위해, OTT 오리지널 콘텐츠 제작비 상각 주기 및 감가상각비의 회계적 특성을 추가 파악하여 논리적 해석 제시'
            ],
            results: [
                '단순 데이터 비교에 그치지 않고, 가설 검증 실패 요인을 기업 회계 구조와 투자 특성으로 역추적하는 깊이 있는 분석력 발휘',
                '경영 데이터 분석 경진대회 1차 통과 및 팀 내 정량적 데이터 분석 핵심 역량 입증'
            ],
            deliverables: [
                { name: '📄 분석 보고서 PDF 열람', url: 'assets/projects/data_contest_2025.pdf', isPdf: true }
            ]
        },
        'proj-philips': {
            tag: 'Strategy & MIS',
            tagClass: 'tag-strategy',
            title: '필립스(Philips) 디지털 헬스케어 MIS 전략 및 플랫폼 전환 제안',
            period: '2026.03.02 ~ 2026.05.19',
            role: '시장 분석, CRM 전략 및 HaaS 비즈니스 모델 설계(4인 팀)',
            tools: '경영정보시스템(MIS), CRM 분석, SWOT, Gartner 분석',
            background: '전통 가전 기업에서 디지털 헬스케어 전문 솔루션 기업으로 혁신을 꾀한 필립스의 사업 구조와 정보시스템(MIS) 전략을 분석하고, 향후 병원·개인 간 의료 데이터 파편화를 극복하기 위한 차세대 통합 플랫폼 전략을 제안했습니다.',
            actions: [
                '필립스의 연혁 및 재무 실적을 분석하고, 의료기기용(B2B)과 개인용 헬스케어(B2C) 시장의 고객 세그먼트와 경쟁사(지멘스, GE헬스케어) 사업구조 비교',
                '기존 필립스의 고객 관계 관리(CRM) 방식과 데이터 분절 문제를 파악하여 SWOT 분석 도출',
                '데이터 무결성과 보안을 강화하기 위한 블록체인 기반 분산 의료정보 시스템(MIS) 아키텍처 제안',
                '병원과 개인을 연결하는 통합 건강 데이터 생태계를 구축하고, 장비 일회성 판매에서 구독형 건강관리인 HaaS(Healthcare as a Service) 의료 플랫폼으로의 전환 로드맵 설계'
            ],
            results: [
                '경영 전략과 IT 기술의 접점을 실무 수준으로 구조화하여 학과 전공 과제 최고 평가 달성',
                'B2B와 B2C가 융합된 복합 비즈니스 모델에서의 CRM 데이터 파이프라인 설계 역량 습득'
            ],
            deliverables: [
                { name: '📄 발표자료 PDF 열람', url: 'assets/projects/philips_mis.pdf', isPdf: true }
            ]
        },
        'proj-dolphiners': {
            tag: 'Strategy & Org',
            tagClass: 'tag-strategy',
            title: '크리에이티브 기업 "돌고래유괴단" 조직문화 및 경영전략 분석',
            period: '2025.03.20 ~ 2025.05.15',
            role: '현직 감독 심층 인터뷰 기획/진행, 재무 데이터 분석, SWOT 전략 도출(7인 팀)',
            tools: '심층 인터뷰(In-depth Interview), 4개년 재무제표 분석, SWOT 분석, PPTX',
            background: '기존 광고업계의 불문율을 깨고 바이럴 영상의 새로운 문법을 창조한 콘텐츠 제작사 ‘돌고래유괴단’의 독창적 조직문화와 경영 전략을 분석하기 위해 기획된 프로젝트입니다.',
            actions: [
                '돌고래유괴단 현직 연출 감독(서대원 PD)과 직접 연락하여 섭외 후 심층 대면 인터뷰 수행',
                '영업 조직 없이 콘텐츠 파급력만으로 수주를 이끄는 인바운드 비즈니스 모델 규명',
                '광고주의 개입을 배제한 창작 독립성, 전 직원 참여 ‘슈퍼패스’ 채용, 직급 파괴 호칭 문화 등 조직문화 분석',
                '단순 하청 제작사에 머무르지 않고 매체 집행 부서를 신설해 대행 수수료까지 내재화한 종합 대행사 전환 과정 분석',
                '돌고래유괴단 4개년 재무 데이터를 분석하여 고정비 부담과 인하우스 대행사 대비 리스크 요인을 진단하고, AI 도입 공정 효율화 및 장기 파트너십 구축 SWOT 전략 제안'
            ],
            results: [
                '현직 인터뷰를 바탕으로 교과서적 이론을 넘어선 생생한 현장 중심의 조직 혁신 프로세스 규명',
                '조직 분석과 정량적 재무 분석을 결합한 다각도 전략 보고서 완성 및 성공적 발표'
            ],
            deliverables: [
                { name: '📄 현직 PD 인터뷰 녹취 및 전문 PDF', url: 'assets/projects/dolphiners_interview.pdf', isPdf: true },
                { name: '📊 거시조직론 발표자료 PPTX 다운로드', url: 'assets/projects/dolphiners_org_ppt.pptx', isDownload: true }
            ]
        },
        'proj-travel': {
            tag: 'Business Planning',
            tagClass: 'tag-strategy',
            title: '사용자 맞춤형 여행 일정 설계 및 VR 사전체험 플랫폼 "여행갈까"',
            period: '2024.09.19 ~ 2024.12.05',
            role: '4인 팀 조장(PM), 서비스 기획, 마일스톤 간트차트 및 추정 손익계산서 모델링',
            tools: 'Gantt Chart, Excel (Financial Modeling), 손익계산서, 시장조사',
            background: '개인 맞춤화 트렌드와 실시간 데이터 기술을 결합하여, 여행 전 VR로 동선을 미리 체험하고 AI가 개인 맞춤형 스케줄을 자동으로 최적화해 주는 여행 플랫폼 ‘여행갈까’의 사업 타당성 및 런칭 계획을 수립했습니다.',
            actions: [
                '4인 팀의 조장으로서 전체 프로젝트 일정 관리, 역할 분담 및 피드백 조율 총괄',
                '시장조사부터 UI/UX 기획, 개발, 베타테스트, 공식 배포까지 서비스 런칭을 위한 12단계 마일스톤 간트차트 정밀 설계',
                '인건비, 서버/개발 장비 임차료, 연구개발비, 마케팅 프로모션 비용 등 초기 소요 자금을 추정하여 현실적인 자금조달 계획 수립',
                '예상 사용자 유입률, 수수료 수익 및 광고 매출을 기반으로 향후 3개년 추정 손익계산서(P&L) 시뮬레이션 모델링 구축'
            ],
            results: [
                '아이디어 제안에 그치지 않고, 현실적인 일정과 회계·재무적 숫자로 사업 실행 가능성을 완벽히 검증',
                '팀원 간 의견 차이를 조율하고 각 영역의 결과물을 하나의 완성도 높은 사업계획서로 집약하는 프로젝트 매니징 역량 발휘'
            ],
            deliverables: [
                { name: '📄 사업계획서 과제 PDF 열람', url: 'assets/projects/travel_startup_biz.pdf', isPdf: true }
            ]
        },
        'proj-scm': {
            tag: 'SCM Operations',
            tagClass: 'tag-strategy',
            title: '지속가능경영 전략 및 글로벌 스마트 공급망(SCM) 구축 사례 연구',
            period: '2024.03.18 ~ 2024.05.27',
            role: '글로벌 기업 SCM 사례 분석 및 미래형 공급망 네트워크 프레임워크 도출(6인 팀)',
            tools: 'SCM 분석, Bullwhip Effect 모델, ESG 프레임워크, PPT',
            background: '지정학적 리스크, 환경 규제, 공급망 단절 위기 속에서 지속가능경영을 달성하기 위해 경제적(탄력 SCM), 환경적(그린 SCM), 사회적(상생 SCM) 관점의 통합 공급망 혁신 방안을 도출하고자 했습니다.',
            actions: [
                '경제적 관점: 노키아와 삼성SDS 사례를 조사하여 실시간 데이터 센싱 및 디지털 컨트롤타워 기반의 공급망 복원력(Resilience) 분석',
                '환경적 관점: 현대자동차의 폐배터리 순환 라이프사이클과 월마트의 블록체인 기반 식품 유통기한 추적 및 탄소 배출 저감 체계 분석',
                '사회적 관점: 포드의 ABF(공급망 동반성장)와 도요타의 협력사 상생 모델을 Carroll의 CSR 모델과 연계하여 분석',
                '생산, 물류, 창고가 유기적으로 연결되는 미래 지향적 스마트 SCM 통합 네트워크 모델 제시'
            ],
            results: [
                '글로벌 선도 기업들의 SCM 혁신 요인을 3대 지속가능성 축으로 체계화',
                '공급망 내 비효율과 채찍효과(Bullwhip Effect)를 줄이는 정량적 운영 전략 수립 역량 강화'
            ],
            deliverables: [
                { name: '📄 SCM 연구 발표자료 PDF 열람', url: 'assets/projects/scm_sustainability.pdf', isPdf: true }
            ]
        },
        'proj-p5': {
            tag: 'Creative Coding',
            tagClass: 'tag-tech',
            title: 'p5.js 인터랙티브 그래픽 & 생성형 AI 활용 웹페이지 제작 프로젝트',
            period: '2026.03.02 ~ 2026.06.08',
            role: '인터랙티브 그래픽스 코딩, AI 프롬프트 엔지니어링, 웹 포트폴리오 구축 및 배포',
            tools: 'p5.js, JavaScript, HTML5 Canvas, Google Antigravity, GitHub Pages',
            background: '코딩과 인터랙티브 미디어를 비즈니스 웹 환경에 접목하기 위해 p5.js를 활용한 인터랙티브 그래픽 작품을 직접 구현하고, Google Antigravity AI와의 자연어 협업을 통해 포트폴리오 웹사이트를 구축 및 배포하는 프로젝트입니다.',
            actions: [
                '마우스 궤적, 클릭 및 키보드 입력에 반응하여 동적으로 변화하는 p5.js 그래픽 알고리즘 4종 코딩',
                'Google Antigravity를 활용하여 자연어 대화로 UI/UX 요구사항, 색상 팔레트, 반응형 그리드 프롬프트를 반복 고도화',
                '작성한 크리에이티브 코드와 생성형 AI 결과물을 통합하고 GitHub Pages로 웹서비스 배포 완료',
                '자연어 기반 AI 협업 워크플로우를 통해 아이디어를 실제 프로덕트로 기획·개발·개선하는 전 과정 주도'
            ],
            results: [
                '라이브 웹사이트 성공적 런칭 및 인터랙티브 크리에이티브 코딩 역량 검증',
                '디자인 감각과 테크놀로지를 융합한 차별화된 포트폴리오 자산 확보'
            ],
            deliverables: [
                { name: '🔗 p5.js 과제 전시 웹사이트 열기 (GitHub Pages)', url: 'https://yeondoo0407.github.io/yondoo0407-p5-assignments/', isExternal: true }
            ]
        },
        'proj-divorce': {
            tag: 'Data Analytics',
            tagClass: 'tag-analytics',
            title: '공공데이터를 활용한 사회적 현상(이혼율 감소 원인) 분석',
            period: '2023.09.04 ~ 2023.12.21',
            role: '4인 팀 팀장, 가설 설정, 데이터 수집 및 Python 시각화 분석 총괄',
            tools: 'Python, Google Colab, Matplotlib/Seaborn, 통계청 공공데이터',
            background: '‘이혼율이 지속적으로 감소하는 현상’의 이면에 주목하여, 단순한 관계 안정화가 아닌 ‘혼인 건수 자체의 급감’이 주요인일 것이라는 가설을 세우고 공공데이터를 통해 다각도로 분석했습니다.',
            actions: [
                '통계청 마이크로데이터 포털에서 시도별 혼인 건수, 이혼 건수, 비혼 사유 조사 데이터를 직접 수집 및 결합',
                'Python과 Google Colab을 활용하여 연도별 추이 꺾은선 그래프, 지역별 막대그래프, 비혼 사유 파이차트로 다차원 시각화',
                '분석 범위를 사회경제적 지표로 확장하여 청년층 고용 불안정성 및 소비자 물가지수 데이터를 교차 분석',
                '팀장으로서 팀원별 분석 역할을 분담하고 회의를 주재하며 일관된 분석 스토리라인과 최종 결론 도출'
            ],
            results: [
                '직관적 추측을 통계 데이터와 사회경제적 지표의 상관관계로 증명해내는 데이터 리터러시 역량 배양',
                '팀장으로서 프로젝트 기획부터 코드 리뷰, 보고서 작성 및 발표까지 전 과정 리드'
            ],
            deliverables: [
                { name: '📊 사회 데이터 분석 발표 PPTX 다운로드', url: 'assets/projects/divorce_analysis_ppt.pptx', isDownload: true },
                { name: '📄 분석 최종 보고서 HWP 다운로드', url: 'assets/projects/divorce_analysis_report.hwp', isDownload: true }
            ]
        },
        'proj-rpg': {
            tag: 'Software Dev',
            tagClass: 'tag-tech',
            title: 'Python 객체지향 기반 텍스트 RPG 게임 프로그램 개발',
            period: '2023.03.02 ~ 2023.06.04',
            role: '5인 팀 팀장, 게임 코어 아키텍처 및 전투 루프 클래스 코딩, 발표 자료 제작',
            tools: 'Python (OOP, Class), winsound 모듈, time 모듈, Word 보고서',
            background: '컴퓨팅적 사고와 코딩기초 교과목의 기말 프로젝트로, Python의 객체지향 프로그래밍(OOP) 패러다임을 적용하여 사용자와 상호작용하는 텍스트 RPG 게임을 개발했습니다.',
            actions: [
                '5인 팀 팀장으로 전체 게임 구조를 설계하고 팀원별로 미니게임(가위바위보, 스무고개 등)을 구현하도록 조율',
                'Player 클래스와 Enemy 클래스를 설계하여 체력(HP), 공격력, 방어력, 스킬 속성을 캡슐화',
                'while 반복문과 조건문을 결합하여 턴제 전투 로직, 도망치기, 랜덤 데미지 산출 알고리즘 구현',
                'time 모듈을 활용한 텍스트 딜레이 효과 및 winsound 라이브러리를 통한 레트로 효과음을 결합하여 콘솔 환경의 몰입감 극대화'
            ],
            results: [
                '클래스 상속, 모듈화, 예외 처리 등 파이썬 프로그래밍 기초를 탄탄히 다짐',
                '팀원들의 코드를 하나의 통합 프로그램으로 병합하고 디버깅하는 소프트웨어 협업 능력 향상'
            ],
            deliverables: [
                { name: '💻 파이썬 소스코드 (python_rpg.py) 다운로드', url: 'assets/projects/python_rpg.py', isDownload: true },
                { name: '📄 프로젝트 최종 개발보고서 Word 다운로드', url: 'assets/projects/python_rpg_report.docx', isDownload: true }
            ]
        },
        'proj-esg': {
            tag: 'ESG Strategy',
            tagClass: 'tag-strategy',
            title: '용인시산업진흥원 ESG 경영 아이디어 공모전 (커피찌꺼기 수거함)',
            period: '2024.08.15 ~ 2024.08.18',
            role: '아이디어 구체화, 커피찌꺼기 발생 데이터 통계 모델링 및 제안서 작성',
            tools: 'Excel (정량적 산출식 모델링), ESG 프레임워크, 한글(HWP)',
            background: '환경 보호와 자원 순환을 위한 용인시산업진흥원 공모전으로, ‘커피찌꺼기(원두박) 전용 분리 수거함 개발 및 친환경 순환 시스템 구축’을 제안했습니다.',
            actions: [
                '단순 아이디어 제안에 그치지 않기 위해 서울 및 경기 권역의 일일 커피 소비량과 커피찌꺼기 배출량 공공데이터 조사',
                '엑셀 함수와 수식을 활용하여 거점별 예상 수거량과 수거 비용, 폐기물 처리비 절감액을 수치 모델링',
                '원두박 매립 시 발생하는 메탄가스 저감량 및 수질 정화 효과를 정량적으로 계산하여 제안서에 반영',
                '팀원들과 역할을 분담하여 조사를 체계화하고 최종 제안서 및 발표 문서를 완성도 높게 제작'
            ],
            results: [
                '비즈니스 제안서에 데이터 기반의 객관적 근거와 기대효과를 부여하는 역량 입증',
                '환경(E) 영역에서의 실질적인 자원 순환 아이디어를 체계화'
            ],
            deliverables: [
                { name: '📄 공모전 제안서 HWP 다운로드', url: 'assets/projects/esg_coffee_proposal.hwp', isDownload: true }
            ]
        }
    };

    const experienceData = {
        'exp-hackers': {
            badge: '산학인턴',
            title: '해커스 챔프스터디 (교육기획 3팀)',
            period: '2025.12.29 ~ 2026.02.28',
            role: '온라인 플랫폼 관리 & 마케팅 콘텐츠 기획 인턴',
            organization: '챔프스터디 (해커스 어학원/인강 전문 교육기업)',
            background: '수험생들의 합격을 지원하는 해커스 공식 네이버 카페 커뮤니티와 공식 블로그를 운영하며, 고객 니즈에 부합하는 타깃 맞춤형 콘텐츠와 시즌 프로모션을 기획·집행했습니다.',
            actions: [
                '수험생들의 질문과 게시글을 상시 모니터링하여 학습 수준과 목표 시점에 맞는 1:1 맞춤형 수험 교재 및 전략 제안',
                '데일리 주요 뉴스 브리핑, 자격증 퀴즈, 취업 공고 등 타깃 맞춤형 정보성 데일리 콘텐츠를 매일 작성하여 카페 유입 활성화',
                '시즌별 프로모션 및 이벤트 기획, 홍보물 및 카드뉴스 직접 제작, 당첨자 상품 전달 프로세스 총괄',
                '네이버 카페, 오픈채팅방 등 주요 채널별 홍보 URL 클릭률(CTR)과 유입 데이터를 매일 추적·기록',
                '엑셀을 활용해 핵심 성과 지표(KPI) 보고서를 작성하고 정기 보고를 수행하여 데이터 기반의 성과 분석 역량 체득',
                'AI 기반 디지털 전환 툴을 활용해 업무 내용을 사전 검증하고 효율적인 보고 체계를 수립'
            ],
            results: [
                '정해진 마감기한과 스케줄을 철저히 준수하며 시간 엄수와 체계적인 온라인 플랫폼 관리 역량 입증',
                '정량적 유입 데이터 추적을 통해 마케팅 캠페인의 개선 포인트를 도출하는 실무 능력 배양'
            ],
            deliverables: []
        },
        'exp-frame': {
            badge: '동아리 임원진',
            title: '숭실대학교 사진편집 동아리 FRAME',
            period: '2025.03.02 ~ 2025.11.10',
            role: '출사장 & SNS 공식 홍보 기획 담당',
            organization: '숭실대학교 중앙 사진편집 동아리 FRAME',
            background: '동아리 부원들의 출사 활동을 기획·운영하고, 공식 인스타그램 채널을 전략적으로 리뉴얼하여 부원 유입과 대외 인지도를 높이고자 했습니다.',
            actions: [
                '출사장으로서 매주 금요일 출사 장소를 선정하고, 참여 인원과 이동 동선을 사전에 면밀히 고려한 일정 계획표를 제작하여 공유',
                '동아리 인스타그램 피드의 톤앤매너, 색감, 폰트 스타일을 통일감 있게 재정비하는 브랜딩 가이드라인 기획',
                '공식 행사 공지 및 출사 활동 결과물을 가독성 높은 카드뉴스로 직접 제작하여 업로드',
                '매월 초 부원들의 사진을 대상으로 한 달력 공모전 행사를 주관하고 우수작 선정 달력 포스터 제작',
                '동아리 박람회 및 교내 축제 부스 운영에 필요한 홍보 포스터 및 부스 디스플레이 제작'
            ],
            results: [
                '인스타그램 피드 리뉴얼 및 톤앤매너 재정비 결과 게시물 조회수 50%(약 3,000회) 증가 달성',
                '부원들의 참여도를 높이고 대외적인 동아리 브랜드 이미지를 전문적으로 구축'
            ],
            deliverables: []
        },
        'exp-cx': {
            badge: '현장 운영 & CX',
            title: '고객 경험(CX) 및 매장 운영 관리',
            period: '2024.07.24 ~ 2026.04.30 (약 3년간 지속)',
            role: '메가커피 & 파리바게뜨 장기 근무',
            organization: '식음료(F&B) 프랜차이즈 매장 현장 운영',
            background: '단순한 아르바이트를 넘어 비즈니스의 최전선에서 고객의 미세한 불편과 행동 양식을 관찰하고, 데이터와 현장 감각으로 매출과 운영 효율을 극대화하는 배움의 현장으로 임했습니다.',
            actions: [
                '상권 분석: 초·중·고 인근 상권 특성을 파악하여 평일(학생 고객 위주)과 주말(직장인·가족 단위 고객 위주)의 연령대별 소비 패턴 분석',
                '데이터 기반 추천: 고객의 취향과 시간대별 선호도를 선제적으로 파악하여 맞춤형 메뉴 추천 제공',
                '주말 인기 메뉴 판매 자발적 재개: 직원 부담으로 중단되었던 주말 인기 메뉴를 고객 만족을 위해 자발적으로 재개하여 주말 매출 증대에 직접 기여',
                '인스타그램 등 SNS 트렌드 음료 모니터링을 통해 본사 발주 전략에 반영할 수 있는 아이디어 제안',
                '바쁜 피크타임 동료 간 업무 동선과 역할을 재조정하여 고객 대기 시간을 획기적으로 단축'
            ],
            results: [
                '한곳에서 오래 일하며 증명한 높은 성실성과 책임감 체득',
                '현장의 작은 비효율을 발견하고 이를 개선해 고객 만족과 매출 성과로 연결하는 실천적 CX 역량 확립'
            ],
            deliverables: []
        },
        'exp-student-council': {
            badge: '교내 자치활동',
            title: '국제통상학과 학생회 BGM',
            period: '2022.03.02 ~ 2022.12.31',
            role: '미디어국원 (SNS 채널 운영 및 홍보 콘텐츠 제작)',
            organization: '명지대학교 국제통상학과 학생회',
            background: '학과 학우들과의 원활한 소통을 도모하고, 학생회 주요 행사와 복지 혜택의 인지도를 제고하기 위해 미디어 콘텐츠를 기획·제작했습니다.',
            actions: [
                '학과 공식 인스타그램 계정을 전담 관리하며 공지사항, 행사 일정, 복지 혜택을 카드뉴스로 제작',
                '신입생 오리엔테이션 홍보 시 ‘학생회비를 내면 누릴 수 있는 실질적인 혜택’을 학생의 눈높이에서 공감할 수 있도록 시각화한 포스터 및 영상 제작',
                '학과 축제 부스 콘셉트 기획 및 홍보 배너, 리플릿 디자인 제작',
                '학생회 내부 구성원들과 일정 및 게시 스케줄을 조율하며 원활한 협업 프로세스 유지'
            ],
            results: [
                '학생 관점의 혜택 중심 홍보를 통해 학과 신입생 학생회비 납부율을 50% 이상으로 대폭 끌어올리는 쾌거 달성',
                '타깃의 심리를 파악하고 행동 변화를 유도하는 커뮤니케이션의 위력을 실감'
            ],
            deliverables: []
        }
    };

    const certificatesData = {
        'cert-tax-accounting-1': {
            title: '전산회계 1급 (국가공인)',
            agency: '한국세무사회',
            date: '2026.12.24 (유효기간: 2031.12.23)',
            number: '비공개',
            desc: '제129회 국가공인 전산회계 1급 합격 확인 내역입니다. 공개용 이미지는 개인정보와 자격번호를 제외한 부분입니다.',
            imgUrl: 'data:image/png;base64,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'
        },
        'cert-sqld': {
            title: 'SQL 개발자 (SQLD)',
            agency: '한국데이터산업진흥원',
            date: '2026.12.04 (유효기간: 2028.12.04)',
            number: 'SQLD-063005455',
            desc: '데이터 모델링의 이해와 SQL 기본 및 활용 역량을 검증하는 국가공인 자격입니다.',
            imgUrl: 'assets/certificates/sqld.png',
            pdfUrl: 'assets/certificates/sqld.pdf'
        },
        'cert-adsp': {
            title: '데이터분석준전문가 (ADsP)',
            agency: '한국데이터산업진흥원',
            date: '2026.06.05',
            number: 'ADsP-049010317',
            desc: '데이터 이해, 데이터 분석 기획, 데이터 분석 실무(R/통계 분석) 역량을 공인받은 국가공인 데이터 전문 자격입니다.',
            pdfUrl: 'assets/certificates/adsp.pdf'
        },
        'cert-com2': {
            title: '컴퓨터활용능력 2급',
            agency: '대한상공회의소',
            date: '2025.08.12',
            number: '25-K9-050014',
            desc: '스프레드시트(엑셀) 실무 데이터 입력, 표 작성, 함수 계산, 데이터베이스 관리 등 OA 실무 처리 역량을 인증받은 국가공인 자격입니다.',
            imgUrl: 'assets/certificates/com_2nd.png'
        },
        'cert-mos': {
            title: 'MOS Excel 2016 Expert',
            agency: 'Microsoft Corporation',
            date: '2025.06.10',
            number: 'oRrn-uST5',
            desc: 'Microsoft에서 주관하는 엑셀 최고 등급 국제 공인 자격으로, 고급 수식, 데이터 피벗 분석, 매크로 등 전문적인 비즈니스 분석 역량을 증명합니다.',
            imgUrl: 'assets/certificates/mos_excel.png',
            pdfUrl: 'assets/certificates/mos_excel.pdf'
        },
        'cert-acc': {
            title: '회계관리 2급 (국가공인)',
            agency: '삼일회계법인',
            date: '2024.08.02',
            number: '2-116-00188',
            desc: '재무상태표, 손익계산서 등 기업 재무제표의 기본 원리와 계정과목, 회계 순환 과정을 체계적으로 이해하고 있음을 검증받은 국가공인 자격입니다.',
            imgUrl: 'assets/certificates/accounting_2nd.png',
            pdfUrl: 'assets/certificates/accounting_2nd.pdf'
        },
        'cert-history': {
            title: '한국사능력검정시험 1급',
            agency: '국사편찬위원회',
            date: '2026.08.21',
            number: '79-102957',
            desc: '교육부 국사편찬위원회에서 주관하는 한국사능력검정시험 제79회 심화 1급에 합격한 공식 인증서입니다.',
            imgUrl: 'assets/certificates/history_1st.png'
        },
        'cert-opic': {
            title: 'OPIc (영어 말하기) IM2',
            agency: 'ACTFL (미국외국어교육위원회)',
            date: '2026.09.07 (만료일: 2028.09.06)',
            number: '2A9540325622',
            desc: '일상적이고 친숙한 사회적·비즈니스 상황에서 자연스럽게 문장을 조합하여 의사를 명확히 표현할 수 있는 글로벌 커뮤니케이션 역량을 인증받았습니다.',
            imgUrl: 'assets/certificates/opic_im2.jpg'
        }
    };

    // -------------------------------------------------------------
    // 7. Modal Open & Close Controller
    // -------------------------------------------------------------
    const modal = document.getElementById('detail-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalContentArea = document.getElementById('modal-content-area');

    function openModalWithContent(htmlContent) {
        if (!modal || !modalContentArea) return;
        modalContentArea.innerHTML = htmlContent;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Handle Project Card Clicks
    document.querySelectorAll('[data-project-id]').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-project-id');
            const data = projectsData[id];
            if (!data) return;

            let deliverablesHtml = '';
            if (data.deliverables && data.deliverables.length > 0) {
                deliverablesHtml = `
                    <div class="modal-section modal-deliverables-box">
                        <h4 class="modal-section-title"><span>📁</span> 관련 산출물 및 문서 보기</h4>
                        <div class="deliverables-btn-group">
                            ${data.deliverables.map(d => `
                                <a href="${d.url}" ${d.isExternal || d.isPdf ? 'target="_blank"' : ''} ${d.isDownload ? 'download' : ''} class="modal-btn ${d.isPdf ? 'modal-btn-primary' : 'modal-btn-download'}">
                                    ${d.name}
                                </a>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            const html = `
                <span class="modal-header-tag">${data.tag}</span>
                <h2 class="modal-title">${data.title}</h2>
                
                <div class="modal-meta-grid">
                    <div class="modal-meta-item">
                        <span class="label">진행 기간</span>
                        <span class="val">${data.period}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="label">수행 역할</span>
                        <span class="val">${data.role}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="label">활용 도구 / 기술</span>
                        <span class="val">${data.tools}</span>
                    </div>
                </div>

                <div class="modal-section">
                    <h4 class="modal-section-title"><span>📌</span> 프로젝트 배경 및 기획 의도</h4>
                    <p class="modal-desc-p">${data.background}</p>
                </div>

                <div class="modal-actions-box">
                    <h4 class="modal-section-title"><span>⚡</span> 내가 취한 구체적 행동 및 핵심 기여</h4>
                    <ul class="modal-action-list">
                        ${data.actions.map(act => `<li>${act}</li>`).join('')}
                    </ul>
                </div>

                <div class="modal-section">
                    <h4 class="modal-section-title"><span>🏆</span> 주요 성과 및 배운 점</h4>
                    <ul class="modal-results-list">
                        ${data.results.map(res => `<li>${res}</li>`).join('')}
                    </ul>
                </div>

                ${deliverablesHtml}
            `;

            openModalWithContent(html);
        });
    });

    // Handle Experience Card Clicks
    document.querySelectorAll('[data-exp-id]').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-exp-id');
            const data = experienceData[id];
            if (!data) return;

            const html = `
                <span class="modal-header-tag">${data.badge}</span>
                <h2 class="modal-title">${data.title}</h2>
                
                <div class="modal-meta-grid">
                    <div class="modal-meta-item">
                        <span class="label">활동 기간</span>
                        <span class="val">${data.period}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="label">소속 / 역할</span>
                        <span class="val">${data.role}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="label">조직 구분</span>
                        <span class="val">${data.organization}</span>
                    </div>
                </div>

                <div class="modal-section">
                    <h4 class="modal-section-title"><span>📌</span> 활동 개요 및 조직 배경</h4>
                    <p class="modal-desc-p">${data.background}</p>
                </div>

                <div class="modal-actions-box">
                    <h4 class="modal-section-title"><span>⚡</span> 담당 직무 및 실행한 구체적 행동</h4>
                    <ul class="modal-action-list">
                        ${data.actions.map(act => `<li>${act}</li>`).join('')}
                    </ul>
                </div>

                <div class="modal-section">
                    <h4 class="modal-section-title"><span>🏆</span> 조직 기여 성과 및 체득한 역량</h4>
                    <ul class="modal-results-list">
                        ${data.results.map(res => `<li>${res}</li>`).join('')}
                    </ul>
                </div>
            `;

            openModalWithContent(html);
        });
    });

    // Handle Certificate Card Clicks
    document.querySelectorAll('[data-cert-id]').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-cert-id');
            const data = certificatesData[id];
            if (!data) return;

            let pdfBtn = '';
            if (data.pdfUrl) {
                pdfBtn = `
                    <div style="margin-top: 1.2rem; display: flex; gap: 0.8rem; flex-wrap: wrap;">
                        <a href="${data.pdfUrl}" target="_blank" class="modal-btn modal-btn-primary">
                            📄 공식 인증서 PDF 원본 새 창 열람 / 다운로드 ↗
                        </a>
                    </div>
                `;
            }

            let previewContent = '';
            if (data.imgUrl) {
                previewContent = `
                    <div class="cert-preview-img-wrapper">
                        <img src="${data.imgUrl}" alt="${data.title} 인증 내역">
                    </div>
                `;
            } else if (data.pdfUrl) {
                previewContent = `
                    <iframe class="cert-preview-iframe" src="${data.pdfUrl}" title="${data.title} 인증서"></iframe>
                `;
            }

            const html = `
                <span class="modal-header-tag">공인 자격 인증</span>
                <h2 class="modal-title">${data.title}</h2>
                
                <div class="modal-meta-grid">
                    <div class="modal-meta-item">
                        <span class="label">발급 / 인증기관</span>
                        <span class="val">${data.agency}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="label">취득 일자</span>
                        <span class="val">${data.date}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="label">자격 / 인증 번호</span>
                        <span class="val">${data.number}</span>
                    </div>
                </div>

                <div class="modal-section">
                    <h4 class="modal-section-title"><span>📌</span> 자격 내용 및 검증 역량</h4>
                    <p class="modal-desc-p">${data.desc}</p>
                </div>

                ${pdfBtn}

                <div class="modal-section">
                    <h4 class="modal-section-title"><span>🔍</span> 자격 증빙 확인</h4>
                    ${previewContent}
                </div>
            `;

            openModalWithContent(html);
        });
    });

});
