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
            number: '210129012465',
            desc: '제129회 국가공인 전산회계 1급 합격 확인 내역입니다. 공개용 이미지는 주민등록번호 및 개인 사진을 제외한 자격 내역입니다.',
            imgUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABmgAAAEOCAIAAAACEQ9GAAAACXBIWXMAACTTAAAk0wHQbB1KAAAgAElEQVR42uy9fVSU553/f3WqjjgyVQkgMkFxfMiIaEhmaEATFtQYibMNm0NhY9nsV/zWhy2W71ljPKYx37iJx9D0/GjcTUxW/NalyUI5LbZYGjWBkii6DKkRwanGETWDKDhqZxx11J38/vgk196dueeeex4Z8P06PT0TvOd+muvhc72vz8O3vvrqKyaPs2fPMsamT5/OAAAAAAAAAAAAAAAYJty9e/fLL79kjKlUquTkZPlfVODdAQAAAAAAAAAAAADgDYQzAAAAAAAAAAAAAABEgHAGAAAAAAAAAAAAAIAIowL9AmU6AwAAAAAAAAAAAABgeOF0OgM6Hh5nAAAAAAAAAAAAAACIAOEMAAAAAAAAAAAAAAAR5IZq3rhxgz4kJSWNHz8eL24YwaNrp0+fjrcBAEYAAAC6JABhbM9ozABgOgBgWHDnzh2r1coYGzduXEBfhMcZAAAAAAAAAAAAABjJfOtb3/L4IBMIZwAAAAAAAAAAAAAAiADhDAAAAAAAAAAAAAAAESCcAQAAAAAAAAAAAAAgAoQzAAAAAAAAAAAAAABEgHAGAAAAAAAAAAAAAIAIEM4AAAAAAAAAAAAAABABwhkAAAAAAAAAAAAAACJAOAMAAAAAAAAAAAAAQAQIZwAAAAAAAAAAAAAAiADhDAAAAAAAAAAAAAAAESCcAQAAAAAAAAAAAAAgAoQzAAAAAAAAAAAAAABEgHAGAAAAAAAAAAAAAIAIEM4AAAAAAAAAAAAAABABwhkAAAAAAAAAAAAAACKMGqkPdu66gzGWOG6sasxo/MxgSBh03nLevacaPSpRFRfRCznv3B28eZsxplGrRimghgMQkQklCv0raoMGACOAe2631e6MjrF37rojClehJ8IIAGKTqFmbhy9cOv+XG1O/M35B2mS89vtkuQQTC8Q+I1Y4075VxxirLcp/LnPGkN/Mil+3MMZWzJtRODMNbe7+ofLDI3U9FsbYf2/53xG90G9PnS9rbE1WxX1RUTJqjMKv3fPbU+dDvKL8bvXBiTNRuAoAUZhQKrIzqp/KjcKgEYUL0ayU82Dyj7Iz8PuC4Eby3AeTp02IH8IGZrU7o2bs0YWa/n5pRA05/kSRvhAAkbY2Q+Ft08no2M8gdpZLi9KnHCh7OgoXKs3Qvv9swX37tv+1o+fIl5cZYzJfwqDzVuWHRxhj6wxzIGQPD+GMb3F4MyQuNr60AF92G43+jDGYQUAU8meRia+FSv60KXI2wwdv3i5rbA3xhuUvUUK5FoQzEFMMOm9LH8D9X+QgseeZnZoU6Wfhs1LQusa56472Ly+L/pOEngKGKaIjeW1Rvq8fWmYDo/1/mfcQCy7VcxInRudC12/fQauL1Yngluni4PtdZxhjrecuXnbeor8nq+Lyp01hjCWqxhbPmf5dTVLozVVimB1CG0mmtQlAQPzjw7ODVgO8Cd1B+Nx1B21jhIJM5TcUJwPG2PdmT5X/sEe+vEwbtDKPd969RxP664sMaKXDQzijLQ7Rf7KsL42+ge7rZrDOH2GQr3hAXwluxRjQ0Bzi/ptq9KjSDK2vf+0ZvHZi4KrQBAwLr+Q9OmOSWubBVYeP0z0AEC6CMEoCMkQI7i0ihyi4lUWU9i8v+5oKJfQUMEypLcoXne9CPC33y5ZDuOw95527n1+ynf/Ljd+fvsAYy3kwefrEeMOUxLAE70grHbGmgICAaP7iwqrffcKVMg8uO2/xxryjo4cxVpqhfc/4eCird4lhNpabTUCRDWj8w53gAlmCMLEk1ADROSvEpiVzuSRxTOjCgvzJMdCXGYUN2hHJ8BDOpn5nvK92qRo9BI8Qlk4CYh/uKx7Q6iKiK8bQ216iKk7CO3fFr1toJrjsvBWiwSfkH+bPlP9afn/6AoQzEF6CMEqCMESiZrXQRmhm0qS9pU/66lnf3vrvjLHIxT58b/ZUy/pS8UFm3Fg0uRFGLCxuNWpV6Cf54MSZDQeOCrUPPsv//KncNXpdiF5C0koHtINhyj23+/nGP1JTyUyatOqRhybFKTOTJsUrPeeIPruTNNm6Hktdj6X13MWG4sVBxzdJLH+CYMWvW+TbtKHoDvIjG5JVcWj8wx3lqG/HoIkVOtLLpa1tf6KlSlgCGH1ZU9L8sOmTj3svBnfFM1ftMqOdTg5eQyPnDA/hbEHa5JiKqr2fQ6PvK3LEttMHb96icUrUmpn6nfFBXMivE9k9tzvt//vA1z5nuDh33SE0qn576jwMGjAyEO2ttGHoy7kyiF2ZaRPi/fZl7vw/YeyYEB/qxMBVv3p04rhIZcBVjRmNaJ2RyuELl942nQxixgw08vf9Zwv8GlRb2/70attnjLEQJa17bnfh+3+g6Zt6/dOz0hhjHX0DfzzXf2Lg6o8/bN/26bEvKkpCadi+lA6K6ctMmpQRrWBPEEb+yzpA1tGi9CnNK5ZJNMVpE+IXMPZc5ox1hjlP/KLpsvPWPzUf/nzNsyNj+SNXcRg3VtRHVQjFFoQxsgEMmZSgUFRkZ3jnspD2yQrCxHouc4bfVcmJy1cffvfXLBwO0dKzyc7Or6fIV9s+C317MjiXC27gBfH1V9s+o4kVBNbaY/O2AsoUE3rLA0CUH2VneC8D+Lp3T9HfRC3fyn9ZB0g1WzFvhnckCMWbhMig81ZuzW/pc7Iq7rLzVllj69VbLuQOByMA0cX5ByfOlDW25k+bEs29kOqjJ+hD3tQU72Dwnpjc2QsosQgm6BHA+b/cCNTbmk+aYb8ZWp9QQhaPLnPmql3+eTYcOEqqWW1R/vczpvPpm1Zihy9cIpmjqP5AKKsgX0rHk7W/v9x7a+OC+diOGo40nDxLHxpLnpRp+C1Im/xK3qOvtn12YuDqoPOWnEDggFL++VhIS+V1qn4qx2+Woj6784lfNIX4ulRjRku383tud+jJdkHsIJp3goewRNPEavzzOfqgUasiZGLdc7uFbssf917c2vanLXmPDNXLTw4qyYD8XRzuLwJYzApnAWWKEYLyKyCarTRq68B/aj78tfGt1fyq52zYDY4Tl68u/WUzTQOv5D26+fGHaWf+xx+2H/nychhjNgGINep6LFGz6px37lLum0XpU1RjRgcRDD4kBJRYBBP0CEDOxn50OHH5Kk1M5VkPsaDyJxDnrjt42inRR1uQNrm2KL+ssfXj3ouHL1wKu5sPFh7DmklxX4eft53vD6LM1zh5zjUBpfwTRTq+MlEVl+jvDA7XXfoQXPyETMyD1+nDinnQkUc+99zuqPkZ0EbLK3mPjlIoImFiCT2XX8l7lAlct6KvnZEOGJzbpvxdnLAUSRgxjMIrkENAeQGwQhjZcKsiahy+cIk2bWgm8I4E4e7Qwa3khaviT/7RSAuG5hXLKKMH/a8iO6PysUw4jICRREDuKmHhZ0e+djf72ZM5TCwYXFijLXYIb54dMKw5d90RerUy+dQc+zNjLDNpUmbyJO8uI38nnLtpVz+V4+uY72dMJz+Cj3svRig+LvpjDggLi9Kn0NrY+J/7P1/9LLVGaU5cvkpfoW0SOVfJCTm4LHS1ixuTD09OiNz75G5BeVNT0LpGPFHzM2j+4gJZUP8wf2YkTKxz1x08rdii9ClcKSPt7Dfm3n8rXBDN2GrqrTmRDEoFHsSocCYnU0w0kc51tSh9SuTyyIBYg1sV7V9ejsJMcM/tJnezZFXc5scfZmKRIBRxFvCDXL5ac+zPtAnPGCvN0FY/lcOjCUYpFO8/W7Bi3gyqIbWjo2dHRw81dcoLIwx18csPmz6R30daz2FnHkSDU1e+3vSWGUcTuuJA66jSDC2tu7yDwQPdpAmxhLlMhmmeHRCuOeiAxbr5Y5PH9kyyKm6Nfs5avS5yfWdr259ohtpb+iT9xaPLBLoTnpk0SeJuRykUa/RzXm37jI8MYXyHHmMOGF58V5P086dyf/xhO2Ns6S+bv58xPTs1iZIocR2Zksw4XHfbzvf/7tQ5WiBkJk16/+/kejSLpgeJMr/4/BT17oiK4+QWVJqhRTTDCCbKqScGnbeM/7mfMfZK3qO0OgvdxBLONS99bOLfFbp2bsl7RD/lgVW/++TEwNUnftGUmTTp3woXpKpVkV4hDn6jAGZFUuMGnnbCcLlRXj5caADpEidEx/lTdDLjCQgbS57E0H//wBOKRWfreNunn9NyZf8PCsPS2is/bKdEyMKuxDdJyPJTjR5Fq4vCmWlfVJT87MiJnZ0naR+eMVbXY/EV7eILRKmAGJQDuA106UbEhbN7bvcPmz6hBcl7xsfDddqhTRNDw8XJwWvXb9+hv0wYO2ZO4kSNWhW1uAwQadN8/s5f8yj+GZPUuQ8m99mdxy7Ztn16jLbZuZ+yyNdv3hLW7eIzixyav7hAQnNFdkboKxCqxXFi4KpEGOag8xZdMewb+DwwrQflyYbpYkmh+FF2xvJZaeRvsqOjh7Ee6a8kq+I2P54Vep3Wc9cdVKlT+MfMpEnTJ8aHfenhvHOXrLXvZ0yP3Mv84MSZy85b4Z0KQQyaWHyh0Rd5jzOaqpjAySBcssPvT18Q+ql5OBkQtFb6YdOndT0Wks/o74vSp1Q+lhlEcLccTBcH6UNwzqGoqhnkXDAs7DaJsH/KxzQkNnrb+f6vbUGoZvcNwrqTvzH3RjqgnVcT+/lTuXJCA+Tw0uNZv+o5y74pK+ZRR5mnF2z6+6U01qvGjN6S98jmxx/+L+vAx70XSUHzm1+W48t1lHvJIagZDAnUC4jGP58LV//yZUHypBjt5d8L45QhUbmMa2re5URCx8Nf1XvFuEY/Z6imZhDGdkuqWWbSpMMr/5a322kT4hekTV6j11Grliga+HHvRaFHWGmGVmY+wcMXLpHvQLIq7s0nHwv9WeZ8kwW5uOGjC//nOdGWWfnhEfoQ9vCx7Yc+/7rjyM4TD2KQaRPiD5Q97bxzt+18//tdZ0QXJplJk/5mWkrxnOnf1SSFMgDec7t3dpq3fXpMIrIs7Mvy3546Tx8opWCE1nQ0N7355GNYPY1gDlis/HPDybMRdVrnUxULn5PBzbv3ihs+Eva+0gzt64sMvhRA1ZjR7z9b8J7xce5qwBjrHrhmmJIY0TcctHMoqmoGxzAQzrhqtih9ysK0lEXpUxhjxy7ZyBGagooPlhVG3xD53alzaED3Gy99bPqfpWMkLWAq2kLr0lfyHhU6PHpXuAvI9y1RFfdFRQnzJ/jO+etiK6MUCgrX2pL3COx+MAIUgQ0HjvL/jKgIPui8taS2mbZeP/lHo9Dq8q6hNngzsOwbEo6fXDhr//JyeB3TuKBPpuTTs9IykybFK0efHLx29pqDVnqvtn126EJ/84pl0M6GL+bB62T97y0VcasfpVA0ljyp3v4LCTcu2p7h/ynTk4sKXH7desu/J2xCHl1G/k74tAnxVOLwsvNW4ft/eP/vCoSzmPPO3Zdavg7D4ZHU4UK438YYq+85i1rVwxrVmNGFM9MKZ6a9/2wBed3S38PoaSvca8lMmrTqkYcmxSlzBd1n3+kL2z499nHvxY97L76S92hY5i8+LfKUgmHHeecuuQUtSp8iPzH5/7z5QFxWwdCyWbBc2tHR83qBIUI6KZlYNFV5OBmEYmIlquL2/6Dw4Xd/XZqhXTFvhmFKopy2R64GW/IeOXfdse/0hbypKZFrsbT7G0RlgKBdqlWjkRk/5oWzE5evksFhWV8qXG8sSJv8o+wM8sw8MXD19U+PiZbCjei6i0efOe/clTMc9AxeE+ajyX0wGanWhxfc/OWpLkwXByPhgnvuuuOZugO8IICHSRR6hbsQZy8YLmC486ues2RmUR29yIngzV9cIMcZJqi8wQm9hpocRFP7B33dwxcukWqWrIprL/+ecBbjWUXIn/Tj3ovPN/4xmnXoQZgNsIGr9ENL7LEvSp9Cq3dR4Sx/2pRAG8C/dvTQ9JqsimsoXuxx6VC6zObHHz50oZ/udvLPflmaoc15MHlSnFIYiROJ8DHabyNHpB0dPb87dQ7C2chZRCkUkbDkNxw4SksMX1Uyf5SdsUav07/XeGLg6qttn/3D/Jmh3wafFjcumB+Jd+W8c7eo/gBdQn7et+BcVsGQL5do+uDLpeDK0cq5UG7Nb3kyAY+hNUQTKzN5UtAxMdMmxEd0nB903qKnpqzTARELuRSH8Zgf4/dH/u08z5/3An7z41k//rD9Vz1noyycCcN8fnvqvJydkxMDV4V6R21RPoSz4QV3N1uj11295Xq17bNVv/vEV9CHx8gu/E/pbUlhpn/RjcTwVtUE4H6D76tTqj6qoydn98UjYRP7RiqSuAoPZhTNAxWdqpqiqf2Dtia5r9muv33C1+M/lznjF5+f+rj3Yl2P5T3j44jHGaYsmZ7KGLvsvPXBiTOiRs7hC5doef/POZlhWQLxgmWZSZNEIwmCrqpJGseBsqebv7hAFW+oYLTwgNqi/ICK3siB7/5uW2SYkzhxR0fPx70XT1y+6tejxyMBTTQrmYIh54/n+qkXSOQaG6VQ7C19knSl0GtV8QhK+b5gAcH7Hc2G2H8d2VQfPcEYq8jOWKPXkRP65o9NT2o10qOrx6An7WB4z+3e9unn3CAZQhMrlCkvoOI2opQ1tnr4Unh4GoHwEuvC2TrDnLoey87Ok/+ck+ltNNxzu3f96c+MsbCkwAhi3ZWsirvsvFV1+LicacYjZiH0otEgmnDz95W8R0cpFGv1Ogr62HDgqN/1tsfIKDqoDTpvHTzbR6tNai37f1AoalsHV1Xz8IVLb5tO+jeevnFjllkH0yNFGvsmKaHfL/IcySt+3SLn/ec8mIwdEhAWtn36OVlO6wxzaPooa2zd0dHzpFYjvSPqkbCJ+cjQd+Ly1bbz/Tw3jWgqWSKMJZ+iNvdxXUP6Xb1nfILe1eeXbKjIOUxJVMVReCMZPB6i0uELl4obPqI5MURN58Tlq41/PseXQBXZGW8++ZjoEivEqpqMscKZaRf/+Qe0PKO6FhQBF4mKFvfcbj4106IxM2nSiYGrS3/Z/EVFifRL80hA48vzCER0WRv27JCMse/Nnuq3v9BW6MYF86Xb5LQJ8dSiQr+rFb9pIctTvi9YQCsm6T0kCZAGd9jR/MUF+rnLsx4apVCQg8uJgas7O83SZrzHoOfLwXDQeau+5yw3sXztsgRtYslclQSKtx2oGj3KOxpAdLlEfXxR+hQ56zIEVEaUWH+5C9Im06zww6ZP1xnmzEr4DjU7qnbRcPLsiYGrEdoekYD7Mx9f8yzFip677vCr7wYRswBiZ7m49JfNZFWs1etoRVGaoa3rschZb3uMjMJBjXbseSJJ4udP5YZeicmD83+5EdCCXOY2/tOz0hb89V+cd+8FdCH5B0M4A2FZC5Fltih9Cpnv38+YTk5nq373yfE1z0rscHpsfngMEQcs1gMWqzBffrIqbtffPhGhgkr8caL59lz3/ps+ZPx1DkQJ0y1VrUKrG75syXtkUpzyxx+2lzW2bjhwNH/alETV2EHnbW7KZyZNCs7djHcZblDR2WqL8iNaqYMrDkzSYzQs7Ow083glmtBri/IffvfXl523ftj0qbRBmJk0SdjLsNUafcKeHZKwrC/1K5yRebnhwFFple2DE2eogYXYPLa2/YlMvobixeH1BSN5ncdB+9oPBiOGQeetVb/7hEws+q2509mPP2wvyZgu0cA8Bj0PfzHakqT85tzECkvh2qBXJQHx+iKDR5mARFWcHFmA+0a8Z3wiuDkrQnsA92fKqWGgSv5b4YInftHEneqTVXGMMaHK8J7xiSgPCrT7+kreo4mquF1/+4TxP/fn1vxWesUFhjU7O83U5IRWxXvGx6lN+l1vS4yM5/9yQ7jB8kreo6LOlaHzXOaM6OjLiePGSlT6CxosG0Do3HO7n6k7wP56X32UQkHD+GXnrRW/aTlQ9rSvr0tvfgiLrFEpwLCHfXkTup9/QKjGjKatrLoey4p5MyQ0QfJfiII2ASLNj7Iz/tfDs9rO9x+wWAedtwedtxljGYkTVz3yUN7UlFCWwdVHT3AP682PZ0mvqYacQD1fzl13UHKfRelT+K5PZvIk0kTqeixPz0qTmJQ3LpgPF7OhRTQ7JPsm2svXPgppyhK7LHL8QTYtfJiuUlR/wKOQhVBH4MGV39UkBT0n8ni3V/IeDaN3MN0e94YrzdAibP9+MLFW/KaFlkt8bT5KoaAs+2QYSJhY0oOeh1dy8ZzpEXJmH3lOjhHaA7g/U04NA+FsQdpk10/K/8s60HDyLN+ZzEya9He69KKHpkV574LKEdCUufnxhxljhTPTyAyav/PX0M5GJNz89bAqVGNGU2ZxWm/7Mm6keS5zRmbSpLbz/XlTU3SJE4JbZpN5F3SdlLAvrWHug9jkVz1nyY732FcvnJlGetDHvRcrP2z3FSYmNZUqFO8/W0C5xpdMTw16IqBeHMsy8cYF88kCW/W7TxqKF3tbrlSgkASRCniJjgh4GUH5X7GsL5XWCEYpFM0rlu3sNIeivvFQl4C6jLBMU6DIibOjBeQPmz5hjCWr4ppXLBP+U/VTOaSwlzW2Thg7JqIeqSDE1YfoypyivXzto5B7SIghJpnJk46veXZJbTMVsuCeOLMfmHDqynUmSNVUmqHdU/Q3wZmOwtqdi9KnhKu0tIdklpk06d8KFyBg/35g26efU3P6+VO5QkklM3kSVQn4uPfi1rY/bX784SBaLLk/Z01O+K4mKegtSTKxYmS5FDW+N3sqzcjSnBy8RsWsmv5+6Rx/UQWMscRxY+/DRj484mBHKRQ0gVU+lvl12pQ1z0b/NoRS+v4fFPJ++57xcZrDJv/sl01/vxRm0EiCp3FZlD6FpFIh38+YTlnJyLgJ7tfPTP668rfzzt1fnTob3H0+PSstlMW2sKR6n935F9cdPmhGIvMLANEfvfm++s+fyvU24g+WFdKmyI6Onj+e699b+mQQO2ncryRox/hJccqnZ6X5DW+cNiF+qDZFn8ucceaqnTI8PvGLJtrEmjFJTf/6+9MXuNtdZtKkKKcfBZGAp618fZFBfqegWjrrDHMkRORRCkXoXYZqigUUERzK3rucOLtB560Vv2n5uPdisiru+JpnPSbQRFXcJ/9ofOIXTYwx43/uD0X4ACOYRFXc52uePXzh0j81Hz4xcNU7kVlphjagLundSpfUNvPq7d72bdDYXXd4HPe2RQa/KeHBiJkmaPZflD5ljV7nccAavY6iLF9t++w35l5fWclkmljOO3d/e+p80CZWGJdLwtknZt2vVGNGB+TsOSdxImIFfNotI+x5zl13RGidL6z31PT3S4UbpKoxoynZ2WXnLeN/7s9MmhTcogvEWluqPnqCMhYtSp/SvGKZd7uiPXO+ZReiETx483YoBn1phjbQPT1KsSlMGSBKZtKkVY88tHxWWqCt+vCFS+f/ciOUJTraIQgdvvZgYgXL+SqFD+MnBq5q36oLJRt3iI7xMe4AvyXvkUXpU942nazrsfha0T09K+17s6divTQC4Gkrnw5kCqCvUP2NWOsycvbevZETFn3P7f5Vz1n+IL4yRi1Im8y1s7oeS+u5i8j9BLz59tZ/p+GUfAV4Rktq6it+3UJtMtBNFGqllNmT+ajeHgrUvOkDXY7uHJVhRyT33O6dnWaKy5FeLjWWPDlzRz2ZWJN/9stQTKwoL5fuud3/ZR34uPfib8y90rU4FqVP+dvZ02I87QAIhVHDok+SuNtnd/LlPXna//70BaGJRgRascW/1Xjn7kstJumKMImquC8qSorqD3zce5EWXdhFHNYIa3UtSp/SWPKkr5+StLPnG/9IjbCuxxJ0/UeZBVa84XmaA+pWwjpH7JsKBrR7T5y5aj915XrruYsnBq7++MP2H3/YLlHsTBRaWgf9K0A4A6EjrDkrvUIg7Yxvwpc1tmYmTQpuNesrOY5fgqiVThWgpDOOhR3yAX/P+PjgzdvcvR+bRsAD+Y5gwXWZwZu3ZNaxERK5Jsp30ZJVcaKBzB7iAmlnl523lv6y+cL/eQ4WI/Bm08KHJdptQOHwzjt3/9/np4XlCCM0YgtbvtXuJHMalWFHJELVTNrEIi8ToYkVdHb5oJdLQZhY3IOY/pPSF85+YAJ3tGeMdfQNDDpv1/VYKALpxx+2h12PDiP/2tFz5MvLTDIBN/BFLApnhy9cImNCAlGlWWah1oBw3rlLArlfS0g1ZvSBsqe5a8PsBybABhq+TJsQf+mffzB/5683P57lVwWj9EabFj689JfNbz75WNCWgcwCK9LSQKD2/aL0KX6zs/FpY0dHz696zl785x/IvEr1UzmvLzIE+jjctROA0Hkuc8bU74wvbvhIjk9Hoiqu84dFOzvN2z491l7+vaBXFL6S4/hFTq10D/jx0c8SQP7//C1lwL1/RMO3KiNBcF1GuMUVkF03ePN2JJ6iecWyDQeOnhy8Jifn6YK0yfZN//jDpk8Hb94S9dEAgDEWr5Ty0spOlVsWwGNyiUT1dnAf8qPsjLypKTKXP0ITK5S04EEvlwI1sZx37lIgApOs3kYP/v6zBVzBeLXts0lxyh/FZJrXI19eppcA4SwIYlE4W5A2OVkVx9NeevwrV3mnfmc8bWZG1PtXNWZ0Q/HiJ37RVJGd8XqBwe+FFqRNpqwEQde4ATFCoipOvkLEGMtMnhTQ8UPIoPMW3xWXY98nquLe/7sCmjwuO2+du+6QuTxOVMUlBvHmx8HDGYR5TpHfNynv0o9GelZ7Kn2LYrVAPry4+XDnt6fOR6LEGI0e1U/lBmRhYukCokP1UznkoRm56u1hZJ1hjjAAAsQyAS1/hpeJ9f8+P83lCDkeZEJX4l1/+vOPUB9pxBGjoZoNxYuPXbLFyGYI7QoGNMegfAyIZQ6e7eMdTeaGT6IqjhRkxlj7l5fhVwLAsAYhMyBQXsl79B/mz5R5cBCOYNEniGAfiTqhAASHdGWM/zj+hTAojAkgeSkAACAASURBVNMzeI359gP1Lv+aqIprXrHMde+/h0WisQVpkxegZYCh5sg3HfM94+Pymy5VaT8xcNV55+4wyuunUasoAagmkGI79xsxagEEHecSIZDPEowkvjd7Kn0obvhIprO0885dqi7KGMtMQg5jAO4LAqrv0TN4jdKPShN0WhMwtMyYpB5hPxy8vUAsIF0Zg4pB+8KXH6ho+ddRCsWoMYjNBEAuOQ8mU/96qcUk05v48IVLlMQtWRU3vNSDUQoFbDP/bwmvAID7DdWY0aUZ2roey2XnrRW/aWkseVJ6cHfeuVtUf4Bn+kPxLwDuEwKq73Fi4KqcCLgYrxkKAADRJOhiMlJmHlwjAQiZ//XwLCp9sKOjZ1Lc2M2PPywdCXfi8lWepX2Nfg5e4MgDAysA9yN7iv5m9gMTXm377OPei+rtvxAtE8MY+/3pC8KSnVRVE28PgFij9dxFKq8ZKOsMcyT8u3MeTI7EKhG/13Ck6vDxiNYHiD5yHCS9QZgzCC+xFmQTUwNI0HXqAQgd1ZjRl/75B1QJ9NW2z15t+ywzaVJG4kSPBHxXb7l4xn0ilqtqhjIDYvqDcAbAfdnzFYoteY/8w/yZ1UdP7Ojouey8Je1XUpGdUZ71EHzNAIhN/HZhXzw9K00ilcz9UCcByISStoykJwquRABWDgBEcwDBHASGEKoEesBirT564uPei9SMfZlbyaq4Nfo5RQ9NGxbLpSBmQEx/I1Y4o5JhuRHYLQdAJlGrCkR+/kH4hkybEF/9VO7rBYa28/1nrzmO/HV62pwHkyfFKad+Z/x3NUnRLNORg24LYnJCiYKrFDX+gC7031v+N34gEJ1eIN9o/vbWf4/CLalGj6IYt4C6TO6DydSjY3GRNm4szNcYh0ZpGCry7UxMUkDOcikKg15wnXeUQlE4M61wZtqg89bBs31nrtpPXbkuPIDWehHK38pDucMVf42StaHwra+++krOcTdu3BgYGGCMJSUljR+POIvAoAiaofI3Pnv2LH2YPn06fgsA7jcwAgCALhk099xuq93JGEscN1Z+quNz1x2MMY1aFQu10UEU2jPmF8J55+7gzduq0aNklizH06H7wEIDIMrcvXv3yy+/ZIypVKrk5ACEVIRqRgNUbgIAAADAsCO4Sluo/wDuT1RjRg+vUnp4OgAAkAl2AgEAAAAAAAAAAAAAEAHCGQAAAAAAAAAAAAAAIkA4AwAAAAAAAAAAAABABAhnAAAAAAAAAAAAAACIAOEMAAAAAAAAAAAAAAARIJwBAAAAAAAAAAAAACAChDMAAAAAAAAAAAAAAESAcAYAAAAAAAAAAAAAgAgQzgAAAAAAAAAAAAAAEAHCGQAAAAAAAAAAAAAAIkA4AwAAAAAAAAAAAABABAhnAAAAAAAAAAAAAACIAOEMAAAAAAAAAAAAAAARIJwBAAAAAAAAAAAAACAChDMAAAAAAAAAAAAAAESAcAYAAAAAAAAAAAAAgAjf+uqrr+Qcd+PGjYGBAbwvAAAAAAAAAAAAADB8mT59uvyD4XEGAAAAAAAAAAAAAIAIcoWzu3fv4mUBAAAAAAAAAAAAgPuHUTKPGz16NH1ISkoaP348Xtww4uzZs/QhIF9EAABGAAAAuiQAftszGjMAmA4AGHZdLyAQqgkAAAAAAAAAAAAAgAgQzgAAAAAAAAAAAAAAEAHCGQAAAAAAAAAAAAAAIkA4AwAAAAAAAAAAAABABAhnAAAAAAAAAAAAAACIAOEMAAAAAAAAAAAAAAARIJwBAAAAAAAAAAAAACAChDMAAAAAAAAAAAAAAESAcAYAAAAAAAAAAAAAgAij8AoAAAAAAAAAwBuHw2E2mwcGBi5dusQY02q1aWlpWq3W18Hnz5/v6elxOByTJ0/OyspKSUlRKBQSZ+7t7XU4HH7PzI/v6upijE2ePHnatGkzZ85UKpXBPZfFYmltbdVqtfn5+RKH9fX19fX1edxkenq6r4eSwGazWSwW+c8LAACxA4QzAAAAAAAAAPgr3G53Q0NDS0uL8I8mk4kxptPpysvL4+Pjhf+0b9++pqYm4V+amprUavWWLVs8jnS5XHv37vV15rVr13rIYW63+6233jKbzR53qFari4uLs7Ozg3i6zs5OuqIv4czhcNTX19Mxch5fApfLVVtbK3oqg8FQVlbmV/6rrq6mx9+2bVtCQgIaJwAgynz7//7f/yvnuDt37jidTsaYSqUaM2YMXtww4tq1a/Rh4sSJeBsAYAQAAKBLAhDG9jwiG7Pb7X7xxRf//Oc/039qNJri4uJHHnlk1KhRFy9evHLlytGjR3Nycrjiw1UzjUaTl5f3+OOPT5w40Waz2e12jyPdbvfmzZu9z3z79u0rV65cuXLl8OHDHsdz1Uyn0y1evHju3LkXLlxwuVwul+vYsWPJycmpqamBPt1//Md/uFyu1NTURx55xPsAm8324osvXrx4ke5Qr9cXFBQ88sgjEydO7O3tvXLlyoEDB3Jzc8eNG+f3Wi6X6yc/+Ulvb6/o8168ePHw4cN5eXmjRvn05+jo6Dhw4AB9XrRokZyLYjoAAIS368HjDAAAAAAAAAD+h7a2NrvdzhgzGAz5+fk8ojA7O7uoqGj79u12u72mpmb9+vUKhaK7u5tUM6PRuHz5cn5kcXExaV5bt2597bXXSAuTOLPNZvM4M2OMzuDhuZafn9/X19fQ0GA2mxsaGvR6vfzYSVLi6B58UVtbSx/Ky8uFHm3Z2dmFhYXV1dVWq/Xtt99+6aWX/F734MGD/HmXLVvGNb7s7Oy+vr6tW7fa7fZ33nmnsrJS9OsOh6OmpgYNEgAwtKA4AAAAAAAAAAB8jcvlqqurY4wVFBSsWrXKIw9XQkJCXl4eY8xsNnd2djLGGhsb6WCumn290FIo1q5dq1ar7XZ7e3t7QGc+efIkY8xisXirZkRqamp5eTljzG6308HSOBwOm83W0dHx4osvekd9CqGLMi/VjIiPj1+4cCFjzGq1+r2uw+HgkuKqVas8PONSU1ONRiM9b3d3t+gZSDXTaDRolgCAIQTCGQAAAAAAAAB8jdVqZd9kEBM9YMmSJfSBUt3T8YsXL/Y+UqlUFhYWMsaam5v5mSlcUfrM586dY4x98MEHjLHCwkLRhGLx8fEGg4Ex9tFHH0k/UUdHx4YNGzZv3lxTU2O32zUaDX1RFFLN1Gq1Xq8XPYD/vaenR/q6dCqNRkMvwZucnBz6cPPmTdHbNpvNBoNh6dKlaJYAgCEEwhkAAAAAAAAAfI3NZmOMzZ4921ccolKpLCgoYIw5HI62tjb6o6+k9bm5uYwxu91usVjozBKlNvmZL126ZLPZSGjzJWAxxkpKSrZt21ZWVib9RAkJCQaDobS0tLy8fMuWLS+//PK8efN8HUz1QyUePz4+nlzAyOFOgoGBAcZYVlaWr1PRjTHGqFqoEB6kWVJSgjYJABhakOMMAAAAAAAAAL6GMtl7xFF6kJ6eTh9IOCO1SxSlUqnT6cxmc2trK/1FQrQSnpn8yDQajUT9SpmlLbVarfTjCPEofylKSkqK1WqVTpTGvtHgkpKSJI6ZPHmy6N9JNQuofCcAAEQICGcAAAAAAAAA8DV6vT49PV1aaSIPqfHjx5N4xNUuUXJzc81m840bN4xG47x58+ScOT4+vqWlhTEW/ShFSp0mfZMkrknEexLz5s3z+7wkrnmIiRSkqdPpvJOsAQBA9IFwBgAAAAAAAABf49c/y+FwkHKUmJgo/7Rms7myslL6zDabjc784IMP0l/GjRtHVzSbzV1dXadOnbLb7Tqdbv78+bm5uVSpM7z41aosFgt98OsL5vdUfX199Lz0mITL5WpoaGDfSHgAADDkQDgDAAAAAAAAAFm4XK7q6mr6PHPmTPog1H288agmKXHm7du302fuwpaSktLX17d161b6T7VazRgzm81ms7m5ufn555+fO3duNB/f7XZTyQLGmK+U/zJxOBz0JtVqNX+TjLHa2lq73V5aWoogTQBAjADhDAAAAAAAAAD809fXV11dTeGZpaWl3/72t+nvKSkpEt8aO3as3zNbLJadO3fSmcvLy8eMGUN/7+/v37NnD2NMp9MZjUatVksVCZqamux2+44dOyoqKqKmndlstu3bt9NNbty4MRRhS/i8xcXF3HWuu7vbZDJpNJq8vDy0NwBAjADhDAAAAAAAAAD80NraWldXR5+NRmN+fn53d3ckzpydnc3DIXfs2MEY27ZtG6/aGR8fv3z58iVLltTW1ppMpj179rzxxhu+ylaGke7ubroZxtjGjRvlVxvwZt++fU1NTfS5vLycR3S6XC5SCdetWxeFJwIAAJlAOAMAAAAAAAAAn7hcLlKpGGNqtXrNmjUkG0k7moVyZpvNxo8pLy/nqhlHqVQWFRWZTCa73d7c3Lx8+fKIPv7evXupWIFGo6msrAza18zhcNTU1JjNZnreyspKYRwrBWkajUbv5wUAgCEEwhkAAAAAAAAAiNPR0VFTU0OfS0tL8/LywuIM5Xa7Ozs7fZ1ZKCfp9XrRMyQkJOh0OrPZTIUpI4Hb7W5ububeYaE8vtvtbmtr44515eXler1eeCoK0lSr1SGmTgMAgLAD4QwAAAAAAAAAPBG6RxmNxiVLlviqYmmxWCScpPr7+wM9M0+LptPpJISq3Nxcs9l86tSpSDy+MKGbwWAoKioK2hHMZrO9/fbbVqvV1/PyIM3KykoEaQIAYg0IZwAAAAAAAADwV1gslqqqKsaYWq3etGmTqGYkU0gaHBxkjBkMBo8zazSadevWSZ9k/PjxEv9KjmmkbYUXnnbNO6Ay6DcpEeZ5/PhxegpeP1SUzZs304d3330XTRQAEDUgnAEAAAAAAADA/8C1HoPBsHLlSgkfKI1GY7Va29vbeYZ7bw4dOsQYI8GIn7mgoKC4uNjXmYc2yRdP3q/T6dauXevLzy6gNyn9vAAAEMtAOAMAAAAAAACAr3G5XKT1GI1Gv0n3Fy5cWFdXZzabXS6XqMDU19dHIYp6vT6gMxsMBpPJ5B3mKeT06dNM4MsWFiwWC6lmRqOxsLAwFKnLZrPR85aWlubn50scmZ2dLaE88jRzwuqiAAAQNSD5R2n2tdlsNpvN7XbjbYDw4nA4qHXhVQAAAAAAhM7BgwcZYzKz1PPM/aSOefOHP/yBMabRaLRaLT+znCKYpDRZrVZfZp7b7SZftvDCS16GqJoxxhobG+nZpVUzAGKZXbt27dq1q6+vDwvG+xkIZ9Hg+PHjmzdv3rx5s9PpxNuItXFw9erVL7zwgsvlisT5Ozo6Vq9evXr1aovFEqFHqK+v37x58/bt2yP3lugR/uVf/gXKLwAAAABGNm63m/ytZJaPjI+P1+l0jLGdO3c6HA6Pf6VKkYyxpUuXCs8s5060Wq1Go2GMHTlyRPSAtrY2UuuWLVsWxjdw7NgxxljoYZV9fX307AsXLkS7AsMXk8lkMplIAR+mRGHBOOJBqGYw+BJrJ06cKDHBGAwG0VyYIBK/hSjjx48XdaGfPXt2QLkbLBbLhQsX0tLSNBqNzC9OmDAhoq2ruLg4XK+UnOHVavWWLVuELTYlJSU201Ls2rWLzLIgMBgMq1atQj8CAAAAAHHt2jX6kJSU5NfOHDNmTHx8fHFx8datW+12+9atW9esWUP2ocPhMJvNFGCoVqvnz5/Pgy6nTZsm88wrV67cunVrU1PTmTNnjEZjeno6N8Z48v7S0lKeuX/16tX8DMGlz3e5XCTGpaam+r1JblqLXpd76KSlpcl8XjS/+xlhKwqCoa0XYbFYWltbQzxJWVlZKPkE/RLGBeN9CISzYOD1XDxA1H3s/BailJeXS2RPkI/NZiNLZcuWLaHUGIrl1jV79myYLwAAAAC43+BRAqR5SUM7cKmpqRs3bqyqqrLb7ZTSSwiVklQqlVxI2rFjh/wzb9mypbq62mw2m81mtVqdl5fndDr7+/spoNJgMMj0X5MJDziVrm4px7QeGBigD97vxNfzovndzwSXqu/UqVN2u518M4cQm80W9EY+B10glhlmwhkvyyKhKLvd7ubm5kuXLvG2q1ar9Xr94sWLvXWHjo6Orq4u6m+MMZ1ON2PGjGnTps2dO1d6khD9u3S5aBAJvH+Lrq4uk8mk0WiWLl3q8U9arTYsF+Uht2PHjo3CE4XYuuRsgMTsME2WorRZVlJSUlRUFOiZjxw5QuESYHhhs9kaGxv7+/u5Za/RaGbNmiU6wgfUkPr6+o4dO3bmzBlaitB0kJWVJS2Oyzmzr3suLCz0kKfdbndbW5vFYuHzl8Fg0Gq1er1eVMgWveecnBxpkf2FF16w2+1+38Yf/vAH4T3rdLqUlJRnnnnG716ow+Gor69njOXn54uOut3d3efOneO3TXO099uor6/3DnoS4uv8IFyINoMZM2YsWbLEuxl0d3f39PScPn2aDpZuut3d3UePHpV5Zrfb3dnZ2dvby0+u0WiysrJED5aDy+Vav34987cj5WEi0kNNnjw5iKxP9Lwep5o3b55er/d7Kr8dCsQIWq1248aNTU1NNLIJ1yAhxjySdtbc3NzZ2Wm324XWS7i2hD3mrHCd6tKlS2gYINKyEYWepKSkhKVVS4f4SI8AvhZxfqHVq/weeuTIEa51qNXq2bNnS0y4IFwMM+FMOBX5MvKqq6u5XULY7faWlpaWlhZh/RqXy1VbW8vbqEajiY+Pp80c5q/STdinKBA03r8F7W6lpKRE7mfiW5HXr18PuxdYJAwg6bE4vJWYotzl2TfF3QMlKSkJ3Wd4QaISOXsKsVqtVqu1paVFomKX34bEd2WEXzGbzU1NTRs3bpRYrEqfmTZyvCVa0Xt2OBw1NTX8hDqdjrLDmEymuro679vo7u728FmQc89ut9tjivQ+oKGhoaWlxftJzWaz9Hsm6uvracyZN2+ex2243e7du3fzEUmn05nNZj5He5zZ+x488D4/CGN3k2gGTU1NHj/Wvn37PNo5Nd3m5maPqH+/Z/YQAtxu91tvvcX7hUajsX5DW1vbmjVrgmgDN27ckD7AozMKH4oxFtB1PaxNj/ezf//+yspK6VmM3wkafDRty+CMMa1WW1lZyVfp3hlCgj5zfHx8SUlJSUmJy+WiBuwr/Ujojxn0TYrqIOHamg3jXYERyeTJkyX+VX6I0ltvvRVcz0pISAhlVShHOBO1Ku12O7cVjUZj0FtKwC/DSTjjpZElBAJyKqYqMPPmzaO/d3V1NTc30xZNUlISDbvvvPMOGSIVFRVC/zJaijQ1NTmdzpKSEm5C3blzJ9AbDn1KA0Fw5swZxph06e4Q4Tb3hQsXQrdig9vZk78f4msDxOl0emsQMcW+ffvQngFHaCvodLrFixenpKTcvn379OnT1JLr6uoSExO9/YX9NiSuQNHcMWvWLMbY6dOnDx06ZLVaq6qqfOlQfs/MRSKNRlNUVETboR73PGvWrNTUVLfbTflx1Gq1cE3Olaaqqirhjg5PbeNxzzTZ+bpn0ixk3rPBYHjsscf4PR87dozeP79nXy/Tl/EnVEA2btxIOYBcLtcXX3zR2NhotVqFZ6aBkbxyJAY39IsIIdoMurq6qFNQM5g3bx4tEurr60kII19vrVZ7/fp1s9nc1tZGKZ+E2pn3mal10cGkE2m1WjozbzNqtbqyspJSbbpcrvb2dt4933zzzYC2T9xud21trfQB1BkZY0ajUafTUZbS69evt7a2mkwmu92+c+fO1157TY6Nx63NgoICvV5Pp+rv76c2b7Vaq6urX3rpJV8TekdHh5wNJBBrRC63hlKplG54Q5XmaWjTS4H7GVqXTZs2LVxdbKgehGqMSCDcRhLOzhaLZf/+/Vartamp6dixYxJzChj5wpnL5Tp48KDfuCqyhDQajUdzyc/Pz83NraqqslqtZJBZLBZqdt45qubOnbtt27bNmze3tLQsXLiQ/pXvnwdEJNyngV+DmH5Zq9XqcrkiMfbZbDY+Zh0/fjz06toBpWnjyE955msDhGdqk1iXDhU2m622tjaiqwWUuB1eOBwOmgJKS0s9ypylpqbm5ub+5Cc/sdvte/bsEa5mKUZSevR2u91cNRMu74Wnraqqeuedd4QXldNEeTUxbxet1NRUvV5Pi/Pq6uo33nijoaGBFuqbNm0SdliFQrFq1ar4+PiWlpampiYKw3S5XFw187hnftqdO3e+8cYbwnvu6+vbvXs3j4wThUeJemwp0cnz8vI2bNjAGKN79jbL3G73nj17fJ28ubmZq2Zc81IqlXPnzp0zZ87atWvpzD/96U9JpKDRCdNo9OFN18OMyc/Pz8/Pt9ls27dvt9vttbW1lZWVfX19pJrpdLr169dTq0hISNBqtTqdjlI+1dfXk9cJb2Aewm5qaury5cv7+vpo+7OxsZGO3717N6lmwnauVCrJrqNwy5qaGvLxkUN3d/eePXuknS5JffaeZ+mhHnvssR07dtDj+3Wl6e7u9m7zdKq5c+eSm57Vam1ubhaNciDHN7VaLX3DAABwP0PDrHSopl9h19tvOvpIp+VpbW2lJ/W2hBMSErKzs2kTy2q1NjQ0cO8fEEZiWox0OBy7du164YUX1q9fT01ZrVZL2HnUmNatW+dtzSuVysrKSvq6xWKhLXeDwSC6Z56QkEDBa8O66Oz9SW9vL//c3t4eiUs0NjYKR+owZoIYKsJe3yBoWltbd+3atXr16s2bN9NiSaLLhwiPtwXDgubmZpoCPGwFPsI///zzjDG73X7lyhVhQzKZTNINiQ8aHgFldNotW7bQ55MnTwbaRGmioXv2/leqwkb3TGGbjDGj0Sgqcz/zzDN0oSNHjjDGvvjiC1/3HB8fv2nTJjotPRq/561bt1qtVul7/uCDDxhjGo1GNNFnfHw8ua/a7XZedc7jkSlBr3cAOEXakhbj7SmmUCiMRiOdmQZV+v9x48ah8UcfbiOJqpYJCQnUdMnoOnbsGLUZrppxtFptRUUFY8xkMlG6OmpgBQUFot6Cqamp1MBIXHM4HPRBNJhRqVRSmzGbzW63W/qJdu3aVV1dvXr1atK8JHJIu1wuMjh9dca5c+dS85azn0o6sq/nXb58eUFBAWOMuoY3lJmeBjcAAACicoEc1ckvlI8vchUGbDabzWbzNVuRwSYdbUqWMGMsNzdX1KHsmWeeoQ8tLS1+p0UQBDHtcXbnzh0e5EK5nyV8B6hOjcFg8OWGEx8fP3v2bJPJ1N/fT3t3Eo42+fn5FC1cVFSUkJAQxhB9EDncbjcZ5bQ9Kwwk4aZziOVOeL6wgoICStHKN8aDZsid2x944IEY+QW5MwLPmixMhxReKJgXoV7DhdOnTzPGRFUzYubMmXwuCKgh0SKZ0lyKThwGg8FkMjU2Ns6dOzegM5OsIJFHnPvkcyEsJydH9EilUllYWFhXV9fU1LRkyRKS73U6neg9JyQkUO6wpqamysrKgO6Z/NG8K6sIpRDegzxmW+55tG7dOuEGA3Hy5EmaefV6veiZs7Ky6LewWCwJCQldXV3M3wYyiBDUdCWKrvCme+vWLfrVFi5cKNrO58yZQzNyW1vb8uXLqYEVFhb6bWBcadVoNL52d5YsWUJX7+3tlR7MhRmUKcX+6tWrRY/kqRh8dUayHrm0JxEl6nK5qM3zxYw3ixcvbmlpEXUooyBNg8EgXa4KAADuZ86fP88tpVDOQ6N6VlZWhO6TAowKCgq8fcHcbjeZTxLRpnxCKSgo8PWktJ9E02J/f3/sOEaMGGJaOJs4caL8/Hyk1EoHnZGtc+HCBQ/7zBtKQsEteO/2ffLkyZs3b/b29jocjsmTJyclJZEPP5rUENLW1kZG+aZNmyiQ5O233w5vmDetBtVq9TPPPJOenl5TU8PV1XBdgjL+8Nal1WpVKlVqamrYhz+KhNJoNO3t7UL3q4imh5OmpKQkago1NZW0tDR0nNjH7XbT7yVR0oHPFF1dXfIbksvlIo1g4cKFvo6hfRSr1Wqz2eSfmfuiqlQqX8fwJTdlZpSGt9Wuri56G7m5ub4ONhqNlGrd4XAEcc8Sfl58rDt37pxwPU+52BhjpaWlouMhDZ5Go9HXgJyamrpt2zb2zabxEA5E9zl8937ixIl+my6PVqYse94oFIq8vLympiYKNPb4uqjhx1sjWf8S+p1SqXzzzTfv3Lnj19FAfh40PhuOGTPG1zHc2BsYGJA4LdfgJOxYfuceGhwFadK0iDYJAAC+OHfuXBgnPr9ZxkJk8eLFvkQMJrlZyCeU9PR0ifPzPci+vj4IZ2EnpoUzhUIhXzxOSkqScDfjJg5j7KuvvvJ7Nm4w9fb2eoQqtLa28vwXHqjV6uLiYiRkGSpbn5L+FBQUUCBJTU2N1WrdvXs3XzR6ew4G5IO2b98+Ovj5559XKpV6vZ4SMW7fvt07YCo4dcC7VIqw8OvKlSvDOAi2traSXsAdUoacqBVR5kujyLlkgzDidDopNkpO+4+Pj5ffkK5cuUIfpDPQk8uMxWKRP7yPGTOG7lliQ8XlcnmsqyXW/3w7h0sVEmfmdtXAwID8HZ3bt2/TPU+dOtWvcekhYtK+hUajEY1LtdlsJPZJePGwv06nTcdLaDcgclAzkNhz4k2XzCrpvknCGWPs2rVrfos48+yTPBnfnDlzQp815I8J48aNo5uU+ApXdXmvFOX69esGg0E69IavhTx0OlLNysvLozYtAgDAkNDR0RHK13m6AI/zBLQe7+zs9DCfognftpSwebh9uH//folH4wWgoJpFglEj5kkoZ630MbSrP3v27J6eHlok+DqS19DkiwQunfC4nqysrGnTpqWkpFD1qGPHjlHxgYGBAdEkryByUA0s+l0o94per29vbzebzSaTafLkyaH/It3d3fTTFxQUkJ+FQqGorKykPNwbNmzwVXfPw87mw5+HKCysN6fT6WbMmEGVvPr7+3t6ejo7O61W69atW8NVcYLn3DfhjgAAIABJREFUjtHr9Xq9Xrilf+TIkSHPjimHXbt2Bf1d/nMIa6tptdrQSz2ASBAfHy/fFTEgo4di/Jm/1BgU5h/2e+ayHV8b37hxw9d2EZ+wKA0Hk6zaplAoKFrTZrPJF85SU1P93jMXSoRX5/sWK1euFFVbeI/j37LZbBaLpbe3NykpKS0tjSpsehuRCoXC4XCYzWan02mxWCj63uNgEP3uxpsuyVvSOxC8eU+cOFF+A6O+qdFoqEW5XK7jx4/zZpCamvrAAw9EohnMnTvXb2gkd3CQHje0Wq3f3se7hvBZqKSATqfDRiwAYMRD+wQhQmtw4V8CGj8PHTpES7whKUaZnZ2dnZ3tcrkkrq5UKjUaDdVittlsohYgL37IkOkiMoy6fx6Vl/TmTpgSTox8iXLq1ClhcyRBwWAwCI0/CtIsLCwk4aOpqSkrKwtCb9Qgyclut1O5ehp0FApFeXk5qVpNTU0qlSoUTcRisfC6eyTM8fUADwutqqryrnLCoa9zvPWvtrY2XipFeKtUe+uZZ56h6n41NTV6vT70YZ3njvHezZaIhospwuIl53ESCGfDeoSnD8G52UuvwKmbdHV1hXcdS/Vn1Gr1o48+euDAASa5ncM1Pgqy9kuIWXJ9wfNICrUSslYLCgp8TXzCSAqLxVJVVeV9jHBUpGdUq9VUIsq7w5aXl4dlJATBzbnV1dXsG8c0+Qa6aO4LjzPv3LmT2hIJxHRmj2JnPGHZmjVrop8igydf0+l0ISp3LpeLVw/w/mNZWRkaGwBgxOPXE5kvyWmtN3v27PDegMVioU0g0TjKqOF3Qlm5ciW5iWzfvr24uHj+/PnCr/T19dEESmtJGEiR4H4RziwWC7fshZlifK2CyO2TMSYMyeTJ0URTTlBRMNI+rl27BuEsaiYsd9Ras2aNUAaKj4/fsmULaWd1dXXHjx8PIurB5XLV1taSma7T6byrhiUkJAiv0tzcXFxc7L2iMxqNQkHK29bnwYOigU48NTi1rhBTqnG7/7nnnhu+Pz0VXwsjYUxUB4ZqhK+oqAioj1MGer9EwnW/u7ubBhbhwHXs2DHRucPtdu/fvz+Iq/DAt7DQ2tpKxmVlZSU312hTymNTwQMSQdRqtcPhINVMo9GkpKRotVqLxULWcE1NTVdXF21KkceZ3W5vaWnR6XTz58+fNWvW7du3P/jgA7qBmpqa9vZ27wEZRGfOJdOopKRkw4YNMtdFfrc6XC7XO++8w7Ppc3WV71nqdLqUlJSkpCTeZmi/KpobHpTLjxZvIc5BHs/L/15bW2u3233lCgQAgBGGzJACyq4ze/bs8GZD5pXldDqd31H3xo0b3COerx1sNhsl/peD/CM93HQYY6mpqQUFBVRPhssaer3eZrMNDAzw7SWdTgc/gAgx8oUzYd4onU5H1kl5eTmldS8pKfFeZfFi5B7k5uZSdrPm5mZR7YxHcUqn5ADh+mU7OzsbGhrI7iwvL/dWo0g7q66utlqtZrN5w4YNFRUVMgtU0fm5329BQUFxcbHoIi0+Pv6NN96gQnU0lnnn8s/JyZEejouKimhd0dnZ6a3nUjNmknVj5dPW1ma32zUazbAuZ4EYFkBdo6GhgZySSktLh0X5OeE9V1RUUDckZYGKZnrvOlKwdkBXocxKFoslLPaTcAuhoqKCj28ul4sSaqxZs8avhqVWq2mz1Gg08vD5/Px8Pk2bTKZly5alpqZyQdMjBP7ll1+22Wy1tbVU+kB0tASRo6+vr7q6mubcQEVq+WfeuHGjUqmkBn/q1ClqdcKWkJ+f73K59u7d29LSUldXp9fro5MIzGazvf3221arVa1Wb9q0KZSLWiyWnTt3Cp+X/k56uq9cgQAAAMILt6/kOPmazWYP5evdd9+N5t2WlJSkp6fzxW9LS4vQK5+2MH3VLgehM8KFM6FpIhQ+9Ho9tbkNGzYYjUa+UHE4HG1tbdwJ32w2C6NRlEolpZxvaWlRqVQ6nS4pKSk+Pt7lclmt1s7OTvJ78pXkBYQX7mhGyzBfy6f4+PiXXnqpra2trq5Op9MFpGlSlRM5WfkVCsWqVauKiopqa2uNRmMQ/oYJCQm0jdDQ0OB0OnnSH4fDcf78+Y8++oiaceixGzabjTzXuLtZa2trjFTVBCAguru79+zZQ94fEQ3aCqPflvCeKysr+VhRVlZGAsFPfvKTwsLC3NxcmpUsFktra6vJZKIQVD7o+YWnQgsR4RYF6QVC7Z68YwwGg5yXT7apt4uQQqFYvnw55QndvXv3Sy+9lJ+fT3msvMfShISE9evXv/jii3a7vaGhwSNUAUQIoXLq0XTlwFPg+z2zRwPj0pJHAyN7rLOz026319fXR7ocs8vlOnjwIN+CXbt2bdCtzuFw1NfXiz4vD9Jct24dzEgAAIg0vH4xVZbze7xGo1m6dKnHHydOnEg1wcOLr8rO2dnZ8+fPP378eG9vb39/v9lspio0SUlJSGERaUaN4J7ATRNv4UOhUPDUVFQl3WAw3Lhxg69JKioqBgcHzWazR+aO7Ozsrq4u8gsQ9UoLTjQBQbB+/frdu3efOnXKrwWvUCjy8/Nzc3NHjx4tf0BRKBQlJSWLFy+W7+GVkJBQWVkZ9BMVFxefPn3aarWSsOVNRUVFiEtEt9v99ttvM8aEC93YqaoJgEwsFguP2jMYDGVlZcF1DZk+I0JlOUL3rFQqN27cSDs9dXV1dXV1RqORtCSaxWjEC/SioYiJHl693l63fX19JpNJrVbLF/QlIgiee+65qqoqq9V67do16azqCoVizZo1VVVVdrvdarUOa8/ZYUFHRwdvBsF1N1HB18Ot29eZCwoKRH9ihUJBe5kmkylyG5ZCyYwxJpHJVE6Hoj08X6ciGVrm+g0AAECIayKagNRqtTBeXoKUlBRvRw2FQhHlQVupVFI9AfyIUWZkCmcdHR3cFPNVhTAhIeGNN97gUZxcODAYDPPmzZs7d66vmn2rVq0qKysjFzNyj1Sr1VSaMD09HUJv1CAnL7fbLfOdB7eujuZQqFAoXn75ZZfL9cUXXxw9epTLvllZWWEpN0G5aSjMRBhrTM4d/D9JGh5ejYEyDowZM0Z+7Izb7b527RpjbOLEiei2wwhKDCTc5AglPJMnL5MzkgQdmUVbmnTParX6+eefF71nrVb72muvUQAaE8T+z5o1q7CwUKFQULGa73znOx4pNiRQqVRhuWdvhz6eIf7555+XP7rm5ub6+id+/uvXr/sdePkPF1DZUBBKM9DpdGVlZR4/DYUYSziUCRk3bpzwzJRFwdeZORLZmnklkNBTf4oiDCDVaDTr1q0L+io8zJP5kAgpSFM6VyAAAIBwzW58Dtq0aVPkXNf5csOD8ePHw19+2DFq5HUDbuRpNJrKykqJpQ6FhyxfvtzlcpHZJzSJaIkiFBSEEgzthzscDpPJVFxcDNF3qBh5kodSqZw7d+7cuXNJvQrFUvcYuH1VUfB27hh2whllHNiyZYt8aePatWubN29Wq9WvvfYapq7hgsc6VnqEDwjphTdNEMGVCBBmDNDpdNIlSpRKZUlJSUlJicPhuHPnjoddRSdJS0s7e/YsY8zlckk03VB6sZx7PnnyJB1w8+ZNXtKUQxHfPFWZ2+2mD9IbAJQhQY4Wxkf+sJc6BRzhHqR0Dn7pCGL+63MXfjln5vUEfIWrMIGWLVGONmhaW1u5d5hEktNA36Sv3VwK0pw9e3ZnZ6ev8/AOpdVq4ZUGABjBk46EbePLvPE1uorKBVTVjTFWUVER9uGUfCB6enoon4DEkRqNZuHChbNmzUpJScEufuwzooQzcrnk5b3kG9NKpdJj+eFyuaihB92XaNkTkAsMCOWnJzk/ovo9eXnEwhaB6KJa+nguKJeWlo5UB42xY8cG+pXZs2dDNRsu9PX1UWr5QEd4CeR4Obndbuo7Qn8ZmVgsFioOKOFoJq0ICB+fPsybN++Pf/wjY+zKlSu+dCiXy0UfgvBUFd6zROa4mzdv0gcJM5cbuPwk0p10/PjxaOcxAq9UazAYioqKfPWOefPm0U8sIeNStlD2jQTW3d3NzyxaoMmjC0gIZ7TqsFqtfX194c2SsW/fPp7RTMIbLqCloHSUK9mcEmtC4b+Wl5dDOAMAgOBmN161uby8POxFpbq7u3fs2CH8i8Fg4DOm0+mk7B+UIYrn51Gr1QFt/+/atSs+Pn7hwoXIEBVNRpRwtnv3brPZ7HdLXw7t7e3cJvMWLPr7+2nNwDfVBwYGKBMzlUjnx6vV6p/+9KdoZ5GGvIdYILsNQcDdmiI0SJEw55FN6ciRI06n0+FwMC8XEu9Cxb5mCGH1LoQ1geEIOdWzkDNzezBx4kT6YDabfXUN7gAyc+bMQO+ZjLOw3POxY8doTpkxYwb/i6+xiE9hDzzwQKCjEL/n9evXS+x/zp8/XyIbLhW+NBqNOTk5jLGrV6+++eabNBz59ew7duwYCQ3vvPOO3w1YDGgR6m7UDPxOqbwFSiSba21tJWsqPj7eZrPRisJvkDV38Lxx44ZE36FAm/A2g46ODlLNhOVfg16hUWP2O/lK55Ym84N3KEjMAICRh7Rd4XeElGPhHDlyhOesjMSaiG+60IidlZXl7UrGnazJMe2jjz4ym812u33r1q3yC+/QkjApKQnCWTQZOcIZZSlmjEnb+sTq1aulLcJDhw6RnadUKnft2iUd8+L9rxqNhkIStFotD1IAI4Mg3JokeOGFF6SdeL1rUPDWJRpH7K010LoiiDpoww6ZEycYjtTX11NVRzkjvHwUCoXRaGxqampra/O1Qt6/fz9jzGAwBKp8kdJHef2l75nvT7755puiuz6UVpwxlpeXp1QqqQLvsWPHfN1zc3MzY6ygoCDQe6biIRQGK32kt6e2EFrYJyUlkUyWkJCgVqvtdvvAwICvr3DPvuzs7D/96U9MMn6W9hIYY2lpaegdYYe0ntLSUr8bUampqeTz1dnZKboCcblcZCNRJbLa2lo6s99N/vnz59MHCW9Q7lkp7ZUWEC6Xix4/dNWMMfbBBx8wxioqKvwuz+R4kPEOBQAAIw9puyIUbDZbY2MjX7BHaE3kdrtp1Saz1DtPzkNym91uP3TokDAJtV/8rgRBeBk5whntxhcUFMhZU1HujJqaGtFK9t3d3aQ1FBUVMcby8/Opp+l0OuEuH1V+ZYyNGzeOhAwEZg47SkpKioqKwmhze5v+tHnCHVs8KCwsJB9d7sdLaLVayurNW1cQIaIqlWrp0qU1NTUh5mcBYGihbJKMsUg045ycHLJXuru7vRfzfDpYtmxZoFYaffG5557ze89z5syhDwMDA6KTCCUUU6vVS5YsYYzp9fqWlhar1WqxWLwts46ODpLjJbKqi9LX18fvOew/Io11TU1NVOjA+4CGhgb68NBDD9EHCfc0khGZl1c4CB2Xy0UKpl6vl3P8woUL6+rqWlpaCgsLvVvv3r176YNer3c4HHRmiRoRwhUFmWoffPDByy+/LHrMO++8Q0uUMJpe3FuT+lqIAxd1qECdVQEAAIQLDw+YyK2JKBCNDJ6AfNmWL19OVdQ7OzsDEs4CYtWqVXIClYAEI0Q447vxCxculHP8Y489Rl1o7969Hp3HYrHQzr9Op6PFjFarraiomDlzJnIhjTwiLXT63TzJzc1NTEycM2dOJEZwhUKRnZ2t1+vvE8msoqKCJ5+WM7155CAAMQuv7ShzJR8QCQkJ5DKzY8eObdu2CZUah8NBjUSj0QS6M0kx1xqNRo7xpFAoyIls586dmzZt8lCL+KxUXFxM44lWqyUHrqqqKg8nNZvNRv4yGo0mUOcUSqMm854DJTc3lzYJdu/evWzZMo/32dHRQbVEy8vL4+LiSktL6+rqampqvJOgu1yu9vZ22tQtLS3FvBx2jh8/TiaQzPmR/7Jbt2594403hNNNd3c3/axGo1GhUFDUs06nk/mr0bal1Wqtr6/3VuX27dtHI4Nf78ggeq7RaAy9aZFdGoTjJwAAgHDBV/0ajWblypWRC77huWhnzZoV6HdTUlKsVqvdbpdT5B0MFSNEOOvt7aUNdkodLQ1lhqLqXS0tLZ2dnXl5eTk5OdevXzebzTwdrDC4JuyJAwEgyE03ope4f8bflJQUhLGMSJxOJ2PMbrevXbtW5ggf0PkrKyupvtL27dsLCwvJ4jl9+jTF7JNLfxCzEmPMarVSZgC/91xWVtbS0mK32zdv3qzRaJYuXarVavv7+3t6erj0IIyb27JlC93z1q1bhfdMQZrB3TPV7JN5zx4io5yxjuQwSnDOn/H27duHDh2iZzQYDPSM+fn5FovFZDJR6du8vLysrKzbt2+3trbyfWOdTpeXl4feEXYoNtlsNstvBhs3bqyqqrLb7a+//jr9rGRQkXKk0+kKCwvZN0kw5J9Zq9WSoEzodDqj0ThhwoTr1683NTXxcjfCVRA/87vvvhvc41MDa2pq8s6T4A2/iuh16fHp5sPeoQAAAMhh7ty5paWlaWlpkU6KqtPp6EOgEZcdHR1c2oNqFsuMEOFMonq3L9auXbt3715aqHhYSH6TIgMAAIgaHhUzwk58fDzXoch3hhNonSMOT8IlE6VSWV5eTs5iVqvVo1Sld7qlSNxzpMnPz581a1Z1dbXdbhd9RpJXiJUrV06ePJmiaL1VDISfRwgeXRgQWq2WtDPvn5UbVDx4OSBKSkoyMjLI49JsNpNYxiktLeVZlmMNm80mncAUjCSotrvFYqFaYZR4SDQbDGPM5XJduXKlr6+vq6tr3rx5qampDzzwgC+3RJvNZrFYqBIfpYhJSEiQXv+7XC5KJihRtVb+gFBfX88Yk96O4k9EO0ZU2cPX40sjPJXD4ZB+k/Ry6J1ThhNvJ2UAmCAff6SNSe6X09/fL6dWodvtPnnyJJ83KRkoiFm+9dVXX8k57saNG5TTNykpaQir+VBRS+aVRZX/XQ7CTGTCehYajSYrK2vatGlhj5ujYuRB+EGEhbNnz9KH6dOnj9R2bLPZQkwML2ezl7aUjUYj5bYLFL+2TnBQ6H4Yy4l6N1d68CFpwNS1/eZ3C+KnGRgYaGpqGqpeiREguJE/0BE+oIbkcrmOHz/e1dVF+34Gg2HevHl+TX9fZw7unl0u18GDB8+cOUMCAc1KWVlZviIL6J7b29vp+Gje88SJEyUmSokXzt8zFaFWq9WzZ89+7LHHRH1v+/r6Dh06dPr0adJcNBrNrFmzhnv99VjukrT+l3+8sBnYbLaurq7jx4+bzWYKrM7IyOAGVShn9uibEs1AvscZlbH2bsb0d/nTuq/rhvK8vu42iFSnUWvPI9jC9Et3d/eePXtEdVKj0bhkyRLhr8ZLwXjgXeCPRCvR6mQGg0FCFGttbaXdlNDdGMkglOhQbre7s7OzoaHB+/HVanVxcXFA2UI6OjpET8UYKy0tzcvLE44JtbW1oi+H9mCGy7bK/bBGiwJ+i/6F6xJ+Vw1ut/utt97iezwajWbhwoVpaWkTJkwQHnb79m1Sh4X+yAFtBclx3A5lzTviCa7rDTOPM1+TRNA7KryeBSKKgUzkhG+IYjAYIu0kHBaooEHkCiaEpcuH96cBw3TkD+8ZlEpldnZ2dnb2ypUrmewY5/DOSkqlknuWyZmV+D0HNIWFfSYN6FT8nuU8Y2pqKo93wDQdBRQKRdD2dEJCQn5+fn5+vugvFcqZeZtZtWqVdDOQH6Hp62aCu0nv64byvOG6KxAF6uvraelLewCTJ092Op18MdzU1HTp0iW+0qbaefRZp9PNmDGDb5NUVVUJtTO3282rohcUFCxcuHDs2LH9/f2NjY1Wq9VkMp06dcojpSD/IgXshwXyIJPQCF5//XW+q5GSkqLVap1O56VLl0wmk91ur6mpcTqdMrWA6upqvmNEpxoYGOBvsq6uzmKx8DdJ/q2kNZBXWldXV3NzM3konzlzJrypDwGQP4euX7++s7Nz//79VqvVarV6xAT4WiF6534FMcgovALe0O8TJWJEMnHiRCpeGcoZ/B4T4iUi1ACoMGgY/UC9CxrQg8d+A0ZxABD700GEbmOYKkr3wzOiB43I7gkAY6yvr4/noBR6ORUXF/f29lJORpPJlJ+fr9VqLRYLqWYajeall17iB3MXlaqqKu4J0tnZyYUhLjwlJCTMnTuXYizsdntDQ4N3HqXOzs5wxQi3trZKp+drbm6mm/T29CkqKqqtrTWbzXV1dXq93u+uTHd3N6lm5eXlQic1epOU09BkMhUVFSUkJHR0dFitVrVaLaylQ6o9uciZzebW1taYjeMGYcdgMLAIbzDIXwpRZbbs7GyXy2W1Wm02G0UTC4+hsGvGWNDBxUHn8QShAOEsGvgtrQhCt6SjsB8bm1u+UchkFPt73UHMHwkJCZh1AAAAABAc1dXVjDG1Wu2Rg1KhUGi12vT09P7+fqvV2traqtVqKR0zVW4R6r/kokKuWx999BFpYQ0NDSQHeKs/CQkJPI8SHWyxWGw2m9PpPHToUBCZBDlut7u3t5fW+W1tbdICnMPhIB3Qo3ANv8mysjJKotLc3CydKN3lcu3Zs4cxVlBQ4HEqepPr169/8cUX7XY7vR96OcXFxd7WaXZ2Nnn61NXVQTi7f4hC0pUglkJKpVKr1Q6LYCMgV3DAKwAAAAAAAAAAmTgcDpKWfJX3VSgUlOq7v7/f7XaT99bzzz/vvd+pUCiee+45xlhLS4vL5eJnXrZsmeiZjUYjfXC5XIyxqqqqmpqauro6q9Wq0WjI+yYIrl27RqeiqixUx9bXwTyLk6/HT0hIoDs5ffq09HVv3LhBz/vMM8/4epNUOsbhcPCX4yubFb1JFniJHgAAkAYeZwAAAAAAAAAgF+6QlZOT4+sYcjaxWq0nT56kv0ydOlX0yPT0dLVabbfbDx48OG3aNPqjWq0WPZjXQbpx4wZVZB43blxKSgrVmeno6BDNmu+X8ePHl5eXJyQkTJgwgSpR2Gw2X9ljqWQck4x70Gq1JpPJarVKpyakwtkGg0EiOicxMZEx1t/fT9fVaDS+jqSanowx+bVuAABADhDOAAAAAAAAAEAufX19jDGNRiMnhuvo0aN0sC+ZiZyq6v5/9u49vqn6/h/4+/35nJP0QjK6IlAbRa3KCgi6tYiIIggiSLf53WoZG3MCzttgzCnfiQM3pg6QKYJTnJSpKNbhhq6O/RBW1o3hvpSJoFABsw5NKSuUS9rSJjnn8/798WkPIU1Dr+Dl/fyjjxCSk5xLLueV9+f9KSoqLS0dO3asbqjU2o2dai/90F01k6CehaONN9Y9mxIEWACQmpqqL9TX1yfI13QWlrjxSHJyMgAEg0Gfz5e4bbQeEgsAXdj8lzHGgIMzxhhjjDHGGGs7Z3bgBHQtlc/nq6qqAoDE8xcNHjy4qKgoGAyetjPy+vXrobkh+tkyffr0tjeWShyKTZw4MaZJXEsfffQRAPTv3z/xxlFK6Q5oPp+Pu0szxroW9zhjjDHGGGOMsS6jlNIJ16WXXqp79iduE+5UUSVozhUKhfSckgAwbNiwT/gW2LJlCwBkZ2d3fkuuW7futBtQ30wPoR0xYgQfgYyxrsUVZ4wxxhhjjLHPHT0lZXV19cGDB/v27du7d+8hQ4a0VqxUU1Ozc+fONk7XuGbNGp1wjRkzRs8M4AxdjMspy4ppzhUKherq6nbu3Bk9aeaMGTMGDRr0Sd6wb775ph5SOmXKlM4sRym1cuVKHYcNHz685f9WVVVVVlbW19c7qVleXh5PqckY63IcnDHGGGOMMcY+R0Kh0DPPPOP0C4uWm5s7atSo6PompVRpaWlRUREAnH/++YlLnwDgzTff1GFZ5wdU7tixo7CwMPqaSZMmfZJTMx116QkKJk2a1JYecK2pra0tLCzU+ygvL69loHn06NH58+dHX5OXl3fagZ+MMdYBHJwxxhhjjDHGPi8qKyuXLFmiC5RGjx49cODAjIyMxsbGvXv3rlu3rqysrKyszOfzjRgxIjU1dcuWLU6+lp2d3bNnzwRL9vv9q1ev1qVh2dnZU6ZMqaur68xTzcrKmjZtWn19vd/vr6qqCgQCRUVF9fX1EyZMSDBV5dny/vvvv/DCC07l18iRIzu8KL/fv3z5cr2o7OzsCRMmtLyNnglUFwzu2bMnGAwWFxenpqaOHDnyE7hxGGOfahycMcYYY4wxxj4vkpKSgsFgdnb2tGnTolvXZ2Zmjhw5ctu2bevXr9cRlfNfXq83Pz8/wYQAMSVskyZN0vFNzNDLBHePe316erou2tLDD3WcVFxcXFpa+vDDD39yWuBHV4d5vd5bb721w2VxtbW1S5YsccalTpo0qbWhl9EzgSqltm3bVlhYWFRUtGPHjpkzZ3J2xhjrQhycMcYYY4wxxj4v0tPTZ8+eHXfEpRBCz5hZW1tbXV1dU1OTmZmZlJSUlpaWIIipqalZsGCBU2k1duxYJ9Jygrn6+voET6mNhWlZWVk/+clP5syZEwwGt2zZ8glp5rV161Y9nlTHizk5OR0OrZxCM6/XO2HChOHDh7cxHNQ7Lj09fdGiReXl5du2bTvttKeMMdZ2HJwxxhhjjDHGPkdO26fM4/F4PJ7T3iy6/Zkem9laVy+/39+WnKtHjx6Jb5Cenj569OiSkpI2LrBbRXc0a1nB195FrVmzRveGGz16dH5+fgfSt6ysrOzs7PLy8jVr1nBwxhjrQhycMcYYY4wxxlj7OIMKEw9O1FFO4kU1NjbqC20psBo4cGBJSUlZWdn06dPP7urPnz9f19lNmzatM4VmzqK8Xu+dd9552rwygYsvvri8vFw/K8YY6yocnDHGGGOMMcZYOzhZT3Z2duKOWhkZGeXl5Ylzrs2bNwOAz+e74447AKC1kaRaWlraWV99Z4KF7Ozsu+66qzPd1pwtmZeXl2DSg5qamjlz5gDAjBkzEjRQ6927t74QCoU+OT3gGGOfdtw0kTHGGGNtGsLMAAAgAElEQVSMMcbawYmNTtuHfsSIEfpCTU1N3BuEQiE9RHHcuHHZ2dkAUFxcnGCBlZWVAODz+c7WuodCIR11+Xy+mTNndjKfcvLHiRMnJtiSTly4cePGBEvbuXMnAHi9Xk7NGGNdiIMzxhhjjDHGGGur2tpaPe3jtGnTTjs+MTMzU4dcOtNpaceOHQDg9XpzcnJ0j7Py8vLa2trWFrh+/XoAyMjIOFurv2HDBn3h7rvv7uTklX6/Xw+rvOuuu05z1iqE3ozl5eVKqdZuVlVVBQD9+/fno5Qx1oU4OGOMMcYYY4yxtiotLQWA3NzcNvbCHzduHAAUFRW1LDqrra1ds2YNAIwcOVII4fT71w/R0tatW3VmN3jw4LO7+qNHj25tJoS227ZtGwDk5eW1pUDMqd2rqKiIewO/33/WNw5j7DOJe5wxxhhjjDHGWFs5qdbWrVtPe+OhQ4cOGTLE6/UGg8EFCxbMmjUrIyNDF2o5ncK8Xu/YsWMBICsrS0+aWVxc3Lt37+iO+0qpdevW6VGcubm5HZ41UrdRA4Bnn322A3dXSukasdTU1Las/pAhQ3Qo1vJxlVJ6jGp9fX1bFjVy5MjNmzcHAoHly5dHz8YQCoUCgcC2bdv00rKzs3lKTcZY1+LgjDHGGGOMMcbapLKyUidHZWVlZWVlp7390KFD3W73vHnzdDOv+fPnw6lTbXq93nnz5jklV/n5+VVVVeXl5YWFhYWFhT6fLyMjY8+ePc5MkdnZ2VOnTj1bq3/06FF9IXEjNsejjz7aWjXZ7t279QUdeLVlS959990LFiwIBoPLli0DAJ/P5/F4oict9fl806ZN46OUMda1ODhjjDHGGGOMsTZpbGzMzc1t7708Hs+8efNeffVVnbU5WU9ubm5BQUH0kE8hxKxZs7Zu3bpmzZpgMBgIBPTwQwDwer3RlVYtpaen6+fmcrk6uZoulyvuarZ2fYLltPZfycnJ7d2S6enpCxcudCrvnC2jN05+fj7XmjHGugMSUVtuV1dXV11dDQC9e/fWTSvZp8W///1vfeGiiy7ircEYvwMwxvglyVgXHs98MLdXTU2N3+/Pyso6bY+w2tra6urqmpqazMxMr9fbxpZqn5/NeOzYsU/vxuGPA8Y+RS89rjhjjDHGGGOMsTMkPT29jW31PR6Px+PJysrijdbaZuSNwxg7A3hWTcYYY4wxxhhjjDHG4uDgjDHGGGOMMcYYY4yxODg4Y4wxxhhjjDHGGGMsDg7OGGOMMcYYY4wxxhiLg4MzxhhjjDHGGGOMMcbi4OCMMcYYY4wxxhhjjLE4ODhjjDHGGGOMMcYYYywODs4YY4wxxhhjjDHGGIuDgzPGGGOMMcYYY4wxxuLg4IwxxhhjjDHGGGOMsTg4OGOMMcYYY4wxxhhjLA4korbcrq6urrq6mrcXY4wxxhhjjDHGGPv0uuiii9p+Y644Y4wxxhhjjDHGGGMsjrYGZ6mpqbyxGGOMMcYYY4wxxtjnR1uHajLGGGOMMcYYY4wx9rnCQzUZY4wxxhhjjDHGGIuDgzPGGGOMMcYYY4wxxuLg4IwxxhhjjDHGGGOMsTg4OGOMMcYYY4wxxhhjLA4OzhhjjDHGGGOMMcYYi4ODM8YYY4wxxhhjjDHG4uDgjDHGGGOMMcYYY4yxODg4Y4wxxhhjjDHGGGMsDg7OGGOMMcYYY4wxxhiLg4MzxhhjjDHGGGOMMcbi4OCMMcYYY4wxxhhjjLE4ODhjjDHGGGOMMcYYYywODs4YY4wxxhhjjDHGGIuDgzPGGGOMMcYYY4wxxuLg4IwxxhhjjDHGGGOMsTg4OGOMMcYYY4wxxhhjLA4OzhhjjDHGGGOMMcYYi4ODM8YYY4wxxhhjjDHG4uDgjDHGGGOMMcYYY4yxODg4Y4wxxhhjjDHGGGMsDg7OGGOMMcYYY4wxxhiLg4MzxhhjjDHGGGOMMcbi4OCMMcYYY4wxxhhjjLE4ODhjjDHGGGOMMcYYYywODs4YY4wxxhhjjDHGGIuDgzPGGGOMMcYYY4wxxuLg4IwxxhhjjDHGGGOMsTg4OGOMMcYYY4wxxhhjLA4OzhhjjDHGGGOMMcYYi4ODM8YYY4wxxhhjjDHG4jB4EzDGGGOMMcYYY58xCkABIJFAAlIIoAgskCYAEhBRCCgMGDphb97yr02l7+za+++K/YETIVshpHqSLszsM/CSC667asiIoVf0Tu9BGFFKAYBhmESkq3AQkYicvwAQ/c/W/ipSjXajRCEIDCmbrgckIES0bBuEsElJlBIkIiqlENG2bUQUIAARiJy/BESkpJSnPIStEICIRPP1FtgKKfqOcf8aiBD7hA2ipjUlAr2OhhQx6wXOHRUhAClABCUAAAEIEZUiIhKIQjQ/SaUsyzJNE6h5XUgBIBChISzLdlZKP6pQQLYFUoAUiKiIIhAhpQSCBEQCAACSBAIBSD8wAAIotAAp+ipUBgJG3waAAC0CAAQCABQW2S50CWxlTQGJSG9RkKcsnYgQAQH0Op48Tghb7DulF6slOGyg+bKtbABAAgGiae1IAQEgktHyqSogBUiSmo5OBEEgUT+/NsOmPc8YY4wxxhhjjLHPCgKwm4IzAFJISAgKUShAwJBlVx2rf7rwpTV/KDkerBOGCWgYhjsUsWyyhQSwI25BYIX6npN2041jp07JO8/XFwkQQSIg2ACIKDsQnEWsCBgAREgkQN8NEJGAAFERKQQikCgFCCd8ISLLskxptAzOhBCWZRmGcfKBIhYBoJRR4ZFNp4ZHcf+KFtcohUo1BzEAtm2bphmT07UWnFG8MX7OvWzb1s9cCumskWXbUghCEOKUO5MioQAQCQmbgzMLLARAIgQQiKAIUVJsPgWENgIQNKeToJ+ZOCU0BIWg9C6IWBESQkiJCg1htCE4a36SREIIJ2VqThtJKWXbdst9p5StiEzThBYhbNy/SjUFbUCEKJrTRhKIlm1Ll6lOvX3ECqMgQ0o7HDYNE4kAUJFEACFl27MzDs4YY4wxxhhjjLHPGgJQFBXdEBBSBGxli30fVj37/O/W/nnTCVsJIxUIQo0n3Kboc84X+/Q+p0+f3gAQCocPHzp08L/V1dXVLpfrC24x5vprpt92y8D+FxhIoMKmMDvW/UmRCluhN15f++4770gQOr4gnY4hXDtq1JixYxWRlIYACc1hXDAY3L1rt0vGPqJNdP4FF/Tq1QsApGyKcFTEQiGOHz8OTojTVIGXEIJqEaYIYQhhAIBAkZKaosvZRPMDtbLdFejatKgni00r2vQAlmVVVFQcPnzYEEJi05W6tq5nzzThMqr/W62UMkzD2WouNFJ6pF7c/1Js3ggRFW5oOGFKKU5WnGHsTkFSGLviSAIJY583KmjKW5VhmiikIQxsbRfHXU0dOAJgc+qn9119ff2uXbtaDni0FA0afJnb7RZCIJ4+x7Ii1r//7S8sXHnkSI1ojrIQwbKsiy++5Cc/fTAm3lJgHz125MM9e0zDALtphZVCUnR5zldcbncbj1geqskYY4wxxhhjjH3WIJBsKjlC21YAGFGKXMazL/xu0eLn6iJm8hfSrEi9rK3und5zyvduuenG6y7NOi/ZBAAkRSgwQtRoYfne//zutT+/uf6vv3/9rfUbNs6ZPfPbBRMlugiaaqyaHq71ijNdr6NrkRBRAAqg8eNunPfAg5FQCJuHjgKCTdSzZ9oNN9xApAQKXYkGAEop0zTr6urunzWz5vBhp/4LACIKfvXkkm9961vRw/1QCCL6xc9/vn79+kgkIqUUti1AnWakJoAl9EBF0OsCTU8MEVApNWDggG99a/ItkwoQjdYqzg5UVj63fLmK2EopJZXOkmzbTktL+/F990nTrW8vhOjZs+dzzz33/MqVSVFpoJTyO9+d8sN77132ysurV682XaYuuAMbDJDjxt/43PO/peb6LDti/Wb5s78tLARbkW0DAQKiEHpYa/NxgBbZMbV1Qp2MqXTtm2kYRIr0RlDqkQWP5t9yC8YrBNM1ayfq65984onQiQYgsNEmIEAgRUKKa0ZcM27CTdS872zbdrvd4XD4Bz+452BVVfQhSoZZ/Kc/DRkyJGaopuYcMACgC9xM07w46+K+ffq8/MILLqNpoymlDMOoqf4vNO3Dk6sqAHskpxw+dOj+e39cF6xFAtSVjkD/fGe777zz2vhS4uCMMcYYY4wxxhj7DCJSAMKybMtGw4SPDxz+xeJlG0vLGiHZdBvhhuMXZPScOflbX51wQ+/eaYgWYCOABQqAJNhSokgy5LDs8788544f3PWt9W/97YUXX/7Zzx7ZuvWdBx/4UWa6B2xLCKHrvJwkS1+I/qsv6DSHiIhsQxqeHp7GEydkc38tIAKBoBQpBQQCEXRIQ6SU0uHI6NHXfeXyIX/ZuNGQUjUvWZgIUbEdNId3iDjjhz/8xz/+ceDAASEE2pZxupImAlA6OAMgACGEbVkodNMvEEJs2/p/u997r2/vc64bc4MzgM/pfKYv983I+OpXv/a1iXkCAQzSJVhE4PH0+OHMGdIwCKReWnp6+u2337561Ytm1BMTAgVAr17pEybcuPb3rxEpKQQAoECyUA8Rhebc0O1yzfzBD/aVl/+/P60zsOmpEynDNE+OA5XSgtiBhoIAiUDXJCJKKU80NggUhEAICsAKR3SbspZ7U4eq7qSkq68e8d3J3zYNaUGkudIMI5GIHQnfcOM4QEPfXh8eI0ZcPfzKoX/84x+dnQUASgo9wDb6IaLbogGAUkpAUzmdsiylbK/HY0qB1FRGh6QEkNTjY52at6Ztodwu14QbJxQ+8+yO7e82RbRAiALb0+OMgzPGGGOMMcYYY+wzCAkJAFEKSUeOnZh178/e/fBAWPUAlGSfGPblC3/9+EP90tORSAggQEJBZAihi9WQqCkPMgX069XjewUTvj7+uod+8WTxm5t27Tn0yoqfn9vLowfZJehxVldXh4iRSKSpdAiRSJEdJkUul0uFI/pRdZKDBHY4EgmFGhobpWGq5sbxoVAoLS0NgUhZUgApS5ycakBCi8Io27aEYVxwwQXPrVjx25UrTdO0IqHTD9UEEKdGTHv27HnvvfdQKEQkZae4TWWFtv7fllFjxzkzBsRUnAHQZUMGIyIiCFTQ1Gofe/f6ojvJJCI9OYBt2zpRUrYtjJPLEU0DRm1DgLJChmE0RW9KEDRvQKfizLZNwwQCl2mSpZBIGtKybWWFk9zu5ORkpRQKYdknm+s3pYq6jxxRUlLSwYMHBZrY3DsMnHZzunCrRcWZkBKIBGJW1kVCCtu2ZXM+aNuWgXSe79zoJ3nyQUGZEi3LciYcUHCyG5pz8AghlFKNjY1Hjx7V/xQ2oSIiQiEi4XD90eNIINCZWIDIjoQaTlQfqIp5UEX2F9PTmoaCAiKRAFBACO1rWXYWgrOampo5c+Z4vd4777wzKyurOx5ixYoVZWVlubm506dPPysr6Pf7U1JSBgwYENPPrws3IAB4vd7HHnvsbO1Bn883a9Ysj8fzqfjACIVCdXV1AJCWlqZ3ytatWwsLCwFg8eLFn5a1aHmYAUBOTk53HGYAcMcddwDA7Nmzu+l1etY3oH4jmjdv3lk5AJw3ikGDBnXfCgLAjBkzuukh9DttXl7exIkTu/Ugz87O7qZ9pFchOzt71qxZnV+aUuro0aMtr09PT2/tfWnHjh0AMGTIEHebOyx04FU8evTogoKCT+M+OgObiDHGGPsMI1IECsFQRJX/PTrjx/O3vldB5hcEAtgnvvXNG+bPuTPVrRMIVAQKBZC0gQSgHuMpBNg2CAGAJFV9ipmC3h5Tb/tuyd/f3eP/aObs+SufWdjTRGxRXBb9t2xr2R133OEyDStiSYlCICglCRDRbgybhmFFLBJoKSWEAIEvvvjCK6+sJkACUDoXAeybce6GDRsIQAipiKSQRHoCR9A3JGVT81wBQEJIqWeoHDBw4ONLlhARCt0Cvy0bDgCALAsBV7344q5du3ScBICRiG24TNBBXysVZ0T0QfluZUcMl0m2aqqoQxx8+ZcBJDY9c8Cm8OjkU9VXNy1MoZAm6QIwIGjKehSAIlLNTwAkSlIq2Z2kLIVEiKCURURK0fgJN8392c+kaZIiOKUjGwIQEugY8cjhw2NGj4pEwoaUzcNfCQgRmmZuaFlxpixbSIECq/970I6ETUM6q2nbkJScMuSKHGUTytgjAVHo1nVKNa0vAjSvFCpSoinaAgCwLGvq927bu3cvESUZEm1FRNIwENG2LAClNwoKJFsRwJ59e0eOuFoPstVzQJAiV5KrdPPf3S63AKGnUKCTG+GTHZxpwWDwM3k2DgB+v7+wsDA7O7ubTlYd+fn5XbKc2traV199teX1iWPHQCDgcrkSL3nTpk36nKpjCgoKuupMbMeOHYWFhT6f78EHH4y+Pjc397QP4ff7a2pqOvCg3Xqmpw+z3NzcoUOHduthlpSU1MlgopNPoFvj72AwGA6Hz+IbRW5ubne/UXT38g8ePNiZg2HUqFGtfRboTQQAjz76aJc8Vf2OlJWVNWrUqJiXapcs/+jRozqsjPHss8/GvX1dXZ1ewaVLl3brPhozZky3HsYJ1jH6g2b//v2HDh3SHwp9+/a94IIL+vXrl/gd2NlEjz76aLveTpVSFRUVNTU19fX1MR9DHo/nwgsvTElJueSSSziMY4wx9tmmUBHalgUozV8sXlnyzodgfqGHywUNh264asDCn95pCDKkJERBJJAsK0IEbmnYBChQCiSlXIaOPEiRWV9vH6qtu2fW3GONDaJH8l+377nngceee+KnHgMBbESpA5KYOqNhw4aNvPba4tdf75GSFLEtZYUNlIIkIRkoIhErxZNa39AALpMQBUFjY2OkMQyKCEmY2BCKmO6k48ePCSEsq3kqT0CnhMplmtVVB/aU71K2LYQQUiYnJ/v6XaTLmgxpEpFT4nTav4CoAxkSAIAHPj5ANggQINAmBUISyr6ZPmy5QHDK7lTpxrdMSaDCCNA0LBKNocOuATQBmqa81CNAm2YMiFoaoCAQJNyKDEIXAQrS810qEArQQlQEqJ+AECYJAjQUgERQZAsUACANE6TRs1df0hOWilbnrFQowopQIAnd7B8BBRESSAQRt+KMlK4MtN5/b4dAWyAQASkgFKZpupM9AwZdLqRJEPtwiqBpxs/m9RUCpABSNiAgAClSSkkjSUrp8Xh+9dhjX5uYFwmFIyaSshExHNaZIwIoG5QQwlK2NGQ4HAaBKtTo1KxFIhEAkKaBwiQShKjnOm2aEfTMB2d+v7+8vPzgwYNlZWUAkJ2dnZGRMXDgwC6st6qtra2uro4OL7KyspzSoS7nVGq0RWvVFj169Pi0vJ+Gw2G979obWJz2lMPv98ddctuDs65d04yMjA4cM5s2berYWrT3TK9bORV2cZ9naxUxnQ/OOnMAnIHgrOPfQlqpLUqsXe9a7Upsuyql9fv9DQ0NGRkZPXr06PKjN+7BMHjw4DP2I4p+R+rbt2/M9ampqV2yfJfLlZub24E7trapnXqutsjKykrwQu7kIdeZAywUCr3++uslJSWtfYZOmDDhtK+Ltq9aZWXlmjVrysvL23Jjn883bty47v75gTHGGDtbCMAGAShKN+986y+bklNSQhaFGuoyv+h94vFHXIYhJSiyJVi6SgtR2gqUAiHQVqBIGRKBFIACApuEu4f7sZ8/uf/AwYjhlmAQyA1v/eVvm8ePH5mj85rWviPNmDHDFAJJnagL/mXDetNlkmoqoAKB4UgkJzdnf2Ug8PHHSaYL8eRAuj59+uQMHdYQivTJOPeUKSajv5kTPf6rxxcuWADNBV9f/drXnlv5Qme3HpEQ4sCBA9jcNsswZMiy7Ei4d+/eie6JYv369U5ve+cb0fCrr1aKhMCoNv3U3OANP0VHlWEYRAql3LljhzNpafNZEo0fP97j8SilmmcRTcQOW2DZqOM9IZSyUJ1c4CX9+8+a9aPqgwcjkYa//600EAggCiGaW9oJOXDQIER87733XO4kirqjx+O56aablFJouoUUgJ3dvJ0Kzt5///21a9cGAoHoK8vLy8vLy0tKSrxe74QJE2J+2O9AhvX000/HPITzfXfy5MndccbVlpOfqqoq/ayuuuqqzj9iKBQ6fPgwAPTq1evMRy3p6emnLRbomFGjRg0ePLi999q5c6c+wW57uZnegN269fT5VbuefwesWLGib9++2dnZn5l6zASHVm1t7X333ae37dy5czuw8NaKJVuLFTr5dhSttdqixBJnlDHaldh2VcmS86DdMUS3m95n2us0X3Q6wePxdG3O69RztcXs2bM7GZwlOOQ6/DNA9A9RPp/v0ksvvfDCCwGgoqJi7969gUCguLi4tLR04cKFnf8lTCm1bt264uJi55rc3Ny4n0EVFRXbtm0LBoOBQKCwsHDLli133XUXV58xxhj77BEgbMKq6mMPzH00ZEEEIwIpSYZn33tPSrJLCNQNsEiFACQJaaP4oOI/fv9/gsePDxk8YGD2JbYCKRAICUih8fyqtW/8eQO6UgnNhohyg+ly91j8+PKrr3zGm2wI0lGYaDFADwcNGrT0qacO/bfqjqm36c9cXXtESBMmTpz70Lxz+vaprat76cVVixYslLp0q+lb9/Frrr3269/IF0ISoLJVdLCl/4YbG0HK5ORkPfkAIkZPVtCBv02RFqKy7X379qFAUHqGTVRKKUUXXXRRnDs2TQJAH+7d8/77u1DgySGciGPGjDnvvPMUkWiasQF04ROQivs0mgMpZ0AoOdmann40+kGb5x8gjPOUmtqWtba+ENXtK2r8KTr/0dodg8eObdm82TBNpWydFwKA2+2++5579KwO2Mo0EdHXSMIf3zPTNE13kjscCgPCwEGDHlnyZNNoVoC7Z/wAAV96vrDoldVSSsMwLMsionPP8y1YvPjKYcOkFKWb/jpz5sxjx46ZzQs/dvy4aZr3P/CAO6UHASilnOkInLU7Q8GZUuqFF14IBoNOppCZmdnY2Lht2zb9fTQYDBYVFen0pGMP8eqrrzq/UXu93v79++vLe/bs0d93Fy1aNGnSpC48GW77yc+KFSsCgYDP5+v8icq6dev0ZnTWtPOB4ydEVlZWx869y8rKvF5v229fV1c3f/586M5WPhkZGW2vSuhwcKbvePDgwS7PLIYMGdLaeLe0tLSzcnhs27ZNXwgEAkp3NGin1oolW/PpelkVFBTcfPPNiW/jRBJdfs7fJUdgB8Y4d6yU2BkGmJqa2vnCq7br2Ejktg9CT/CydezcuVN/1Pbs2bOTq5Pgp44O11CvWrVKX5g0adLIkSOdnTt06FCl1Jo1a0pKSoLB4Jo1a3JycjZt2tTyvb3tj1VRUaFTM91E9cILL2ztWBo6dGhBQUFNTc3atWvLysrKy8s3bNjQTa36GGOMsbOJRMSyXv3Dnz7673FlJEsUSA0DLvV98+YxyRJB2YBgKzBssEGEpXj5tXU/nTf/O5NvOR6sm79o6bwH77/5prGpbkMQEhEhDB36leTklMZGgUJY4UiKYQrh2r3v42efX3PP9EnJhgI7Io2k2MF9CECklP3DGTPe37VLANm2QiEJsc+5Gb9ctNDT8wtEyuvx3PODe/aUl7/5xh+bu9RDKNTw43vvvaT/lwZdNgSFsNXJ4MxZvuly2UREZJomAFh6HkyAtgzMjPtXjyckgMOHDn3o/1BfRkQUKITwejy9+/SJc0fAcCRsGsaf33xTD/ZEBKWUaZphy77vvvuI6KVVL71a9LKyI4ZhOHOMSgRnmKczx0JzkVTTiqCeDdJZ8ea100NLLcsWAlEhEOjvPwSI0FzaJgRR7KwIei4DANKTbyIJ21YGCj3jQdMMmfEmB1B6wgjbXrNmzcGDB/VNsanNHYwePfq8889HcbIuLHa9Tt13UsgP9+2zbVtI6Xa5QuFwcnKycwMpJQJWBSoXLPilnk40EomYphkOh3983/0jRl6nFzLy+jFPPvXrKd+ZotdM3/f555+/7PLLb/7mLU1zMTQfOc5TPUPBWUVFhY57YqKKrKysgoKCysrKJUuW6Oxs8ODBHTiNqays1KlZ3Moyv9+/fPnyziy/k2eD+nR98uTJnVnOm2++6XzLHzlyJACUlpbqlaqvr+++L/HdfbLXSdXV1QDg5KRt0djYqC/oWobPQODY5ct0u92fqHqKmpqadevWOf9cunTpzJkz25uYtLFYUvdH71qtPbQeEtslM5Oc9uVWWVmpL2RnZzs91GNeR+3l5BS1tbWdf713d1EeACilli5dGjMu74xNXdKxiPy0eWi7XrabN292MsetW7d28p2na998dCcHAJg2bVrLHx6EEAUFBbrurKSkpKqqqo3jK1vjZPEPP/xwW97u0tPTp0+fruvHS0tL2zJilDHGGPt0QUDbwld+9ycyUiwSRFayVI/87F4JRJYFoEAYhGDJpG3vf/jo0hf//n//crl7Epq1YXEkkjzrp4v/tP7vP7pn6pABF0kEiSr74vNm3TNt/mPPolKpyS7VYIcIhZGyvLDolm+M79fbo+ekjK0zIlBK/XXTX7du3Sr0aEogIaWlrHvvv6+Hx6NIIQqlbFT00EMPbVz/VrihERFtZQtC21bLn3nm6Wefs20l5ckP65MVZ6HwkmVL8772NcMwlG0bphkOh6DTFWdHjhyZ//Ofk6JwJGxKQUTKtk3DuPbaaz09esRpma8UIobD4ddee815hkKIcDh8+VdyBl52GQF885vf/OPaNdvf2QGItmUZhgkI4mSRWbsrzjSXy6Sm/mGglNKFhIBIUbdvmao6X8lsZbukQACyT19xhghKwZEjR5Y++aTzPJ27fPkrX5ZSWpbdlN+druLsRKQxLS1Nh54NDQ0yyZXk6eHcAIWgiD3vpz9taGjQCZ1Sioj69u07/qabdKsyIrBtGnHNyMu//OXyd95x7vceiDIAACAASURBVCulXPX881/7+v+gyxUdlJ3pijNnNMTXv/71lv+bmZmZn5+vx5js3LmzA4UeK1eu1BfijsfMysq68847Fy1aBABr1649w12Q9E/oXq+3MzGN3+/X2zC6S9rEiRN1mlZcXHzBBRd0U1fv7j7Z6yTda7xdYzyjE4RP7webak7Bu6TjUruGMUY7A68mv9+vX7zZ2dlTpkyZM2dOeXl5x7KzT5r6+noAqKqqOgOPtX37dn1hzJgxTg/1TnKSi7M1Z0K7hEKhZ555xnnO+uVfXl4eCATmz59/BuZL7disBV1Y41lZWambBowePVoI0d5jwJluuL3a2AJPJ1lerzcnJ6e120yePFm/G1x88cVTpkyJ+d+qqqply5a1/U1PX6irq2vj7wRKKX2QRNd9M8YYY58lbxT/vwMHj5C7l20roNDllw244rIvmWAbCEQYsVTIVoUv/fGRpSsbVRK50yB8QoGwRVKj9JgyueSfO//+jzvun3nH7VO/kUqWstV3CvI2v/3e+r9tRgICiWiGw7ZS1voNm7//7QkCnfqj6Bol2zBN3fYLEBBRSKGQ3MnJE7+ah1IgomVboJSQslfv3pdffvk//7FFohBCKGUnJyeXlpY2NDQYhmlEzQ55smpJinA4bBoGIErTJKUM04ROV5y9/957paWllmWZhglk6zovy7Km3z5dz+0Y9+6v/e53FRX/MWVzpRhiOBzevWvX0089dcc9P+jh6fHwIw/fcP11QgghRCTcmJycHLEUotGxijMEJFLJycm6R11TpRgiEVmRCBAQkFIEouVT1RVlFIlEBKJlWVIIfX3iijNSJIR45ZVXjhw5YgpomuiguYxr4cKFSSk9Jk+ZgogtJwdoue/M5KTfrn7psssuE0JIIQnBikScGyilDh8+9NZbb0nZVDfmcrls277pppvcScn6oQERAKWUI66+pvyd7briTE8OsH379qqqqnP79YvOyc5oxVltba0+V8nLy2vt62lOTo7+Eu/3+zsQnOmTAa/X29oP4E5otWfPnjP51rNp0ya97rfeemuHT/JDoZA+VcjNzY2pLJs4cWJ9fX1JScmyZcuWLl3aHVVCn5BOQ63RoUNKSkrb7+IU15yZmrhu0oFm8wm0dxjjmQnOlFLbtm3T7wxer1f3FZo9e/aiRYt0djZlypQzXEDa5Zmg8/bVrZRSpaWl+vIll1wSDodjOjPW1dW1t37HyR30inR+R3T3W82GDRv0Onq93ltvvVX/0qBj2WAwuGTJkgcffLBbo9izfqz++c9/dj5w9QdKzA0Svwno6YY78LhxK8ha2rt3LwD0798/wV7Iysryer3BYPDgwYOd3J7Dhg3T67tgwYI2xqYrV67Uh5BOHvnkijHG2GeMstXLq39vg8siCRSWqu6mMTkiXAeGq5FkRIl/7dy3eMlzW9/ZackkME1SylJhixRKQLAjERAiOWLRw0ueLXn7n/ffc9uVVwxMRlr0s7s+nLJr/5H6ExiW0gbTDIdkyd92T/32RAFktKifQkQrEvnoo/36WRERCkSEczP6uk0XAAIJgaZNNoK0bfvcczNdLlck3AgIQgjLskKRug/37RswcFD8PlnCEMJEaep5NsGQAKjAVrbSGRBG1W+delmg0qVVJ/uFKbR0ZnTNqGvKdmzbuGFjUdHqf27ZEgqFhDS+f+f3c4YOtWxLoGgeLOlMAkCHa6ofefQXLrepIhFUgIhKkdudHI5EFi5cEDhY+eDcef0HZm99d0djY4hIGdL4d8W/b53yXaE62uOMFAq8avjVq1evtpRNIA1EIRUQbPzL+pFXX6lOV2JlGgYpWwoBgCAkAiCibVkSFNkRMIyTe1MRESlQBw4EXl69SodsghBIWAIJQSDalvXQgw/493xw7+zZPb7Qo+n/CQkAo+Kqk8cGYWqKxzCTdKxGQMJlKADU5WRC7P6gXJiGIUApSw8/JcTLv/zlk5uISBqSiM4//zw92wQR2bbldrsiEesf/9ic36/fWas483g8+pvu9u3bWxtR6KQALacwOy2nM44ewBiXECIvL6+4uDgYDIZCoTMzDM3v9+tuMrm5uYnLwerq6qL7+8T8Pv/666/rk72pU6e2vG9+fr7uE7dq1apP5pSC3RoH6NAhIyOj7fdySm861irrE5UYQkcH2cVIS0vrWDlMt0Zma9as0ZUd2dnZTjfurKwsJzubM2dOTC+kT++R3K2r4GzJSZMm6QF9Me8V7ZoduOWB1yUHYcs3dh0sVldX6w79mZmZmZmZHVtaKBTSRbu5ublTp051tnZWVtaMGTOWLVsWCAS2bdt2xiZM1KNld+7c6Uwdo59b3759r7jiig6vZuLt6UxmrX9havl50flpbTujjQnyyJEjozv6d9gll1zi8/kCgUAwGCwsLBwzZky/fv3ixmdKKT0/gN4+urUon1wxxhj77DlWW/febr9w9SayBURSTPvaq77iciVFlIwQPLbs+RWr/lDXYBtmCpEkWyFZSRIk2KZqdEVOSJlCSiojRQljyzsf3PK9mbN/8P27vvc/56R5J+VPnP/4c8LdQ2GESLkMzzvbP6htIE+KBIqtUbKVTUQnTpzQHbkQUZECRakpyUIIAoEoBBAIVEpJYbjdLtu2mgcBNnW4DzcXIjlrd0rxFCCiJCAUQunBlpYlhXDqtE6pOYpKUZr6l52c5hJEU1wFSinTZUy46caxY0Z//PHHjy1cdOWVV0757nexqX4LnNSsOY5RKwufO37sqAA0EFEaoJR+eEMaaNCLL76w470dL7+8uk9GhhWx3G43AdlESilE2bGKM12HdcONN469Ydwbb7yRkpICaFtWBADq6mrr6+vaUmEnmtYFdPCkH9WQwoqEpZQ6FtQbiiIRBer+2fcFPt6fmpwSaWi0FZhSngg3ut3upKSkSGOjHbZeXLny/fd3PvfC8z08PaRhgA4W8dRVaCruQ2WTQIlCh2sEpz632ro6FGjZll5TWymlVPo55+jSRadCEABSe6Q27VNERBEOh4UQx4PHY/f+Ge5xNmHChKKiokAgUFNTE/dX4rfffltf6MDoOacPsR731Bo9pg8AdBfA7lZZWemML4sbeEXTEYDzz+jf52tra3X7tvz8/Lin1kIIfSJRVlbW3Z3F9PnDRx99pE9onTPP888//6xM7NiBqqtQKOScnh09evTTW6+0a9eumAO7M4QQMZtCKaU3r9/vT0lJ0dHkGdhcOi5Zv369s5talqtkZWUtXrx4/vz5usffunXr8vPzc3Jy2pU9+f1+3Vz85ptvbrleZ6Ya0ckpqqqquiMrcdbUaQGZ4NeF9ooOL4qLi8eOHdtVP0hUVlauXLkybozi9Xrz8/M7EG9t2LBBX5gyZUrMcTJo0CD9087OnTvPTHCme9tFrxQABINBfTwUFxdnZ2fPmjWrax907dq1zguqY0sYOnRot24fHWOd9ma6drLzr1C32/3ggw/qnnda9P/qcryWSeLo0aNb+yxmjDHGPu1qjtU12FIKQVbYoHCqy8jomxEGs+rw0dlzF27829YwmYYr1SYDAAxlkxVCVXdery/27vnFjdYmQ5gnIpYw3Ta6Q7ZAgb98/Kk95bt/+fBPrh81auETz9lIEVIIqFT4+PH6A5VV/S/u1bKcR0oJQng8HpfLpawIACAgClF/4oStVPSHsBACEIPBWsuyBIIQQjVHLX369NEjH9uy4ghQvPaN119/3eUyKVFMggTy1GsIQUFzw/uGhga3220KaUUsBNj29v/982+biQgETpl+x4hrRliWpb9FIGJdXf1rv1vjcrlAKQmClFIAGZmZFfv/40a0kVyGueOdd2fNmrVixQrTNCNWxDCMzu9lInK73Y8tXpyWllZcXBwMHlW2DadW/CX4K4RoqvZqrixDRKVUYzhkuF2nPpJCKUv/UvKP0r8b0mhsbJQA0pCN4XD2l75UfejQ4epDPZKTTdMkW20rK/vRzJnPPPcbKSUCYAeqvAAQsVd6OhFQVFECIh6tqYGoI0GXLJyoPxG9TfTanec7r0teSh3fT8OHD9e1V6tWrYqZx10P5NTnYNnZ2R1oBOZ2u/VpT0lJSWvfaEOhkP4G7PP5zsBXXue8SI8v68wj7t/fVKSaoO3LVVddpTdgeXl5953YOHMs6H9mZ2f36NGjrq5O71mv1ztr1qzuO/lv7SnpC22fxC2mJ3r3BSLdWruhlHLmkO3y0cdKqXXr1umpJ1qe2d58883d0U1PKbVy5cqYjZaXl9daHOPxeBYuXFhaWlpUVKQLRgoLC/Ux2ca6S6cAJ+7Mqmdg4ojo9Hn79u3d9NoJhULLly93XqFd9e4XCoWcYY/6ONmyZUuXzEPqtLTT4cXgwYOzsrL8fr8u+dH7Wk+FuWnTpuhtmLhVnK4zzc7Ojns46Z92ysrKzkDRrp4dUkcwOTk5vXv31hlQKBQ6fPjw3r17i4qKysvL/X5/a79GxMxf0ZaBkG+++aY+2mfPnv2JHaJ+xRVXBAKBPXv2JCjA9Pv9+njbu3dvy4lr2tuCTQgxc+bMioqK8vLymHe8mPciXWU2fPjwT9SsKYwxxljXOnyklowUW0WECrlN+6sTxkkz6aU/lDz19Mr9B/5LLg+QtIUhwQV2KEmoC/v1/cmsqTdcdxWAHHhRv0VLnvt3ZU2DpdBMFjLZQmm44Y8bNpe98+2Zs2b8eukvf/XrVbv3lQspESQpe2vZO1+6eDy0aAlPROFQKDd36N//uinF7SKlbGUbIPb/Z39lIHDeBRcqpQhASFS2rWzrg/JyRCRSUghEqG8IfWnAQB2cKVtFhyNNy8fmh8OT4xxzc3IXPfJo5YHKhN+WkVAoUoaUer5OBCDLcrlckUhESomItm2DUhKFkBKIlJ46AGHE6DHDrhompdSTY1qWNfOee44cOiwE2rYCSQRwSf9LVhQWzvrhD999912JAoAMxL/+5S+3fPObS5Y82e+CfkiAoGvJ2j1UUykFiKQUIpJSXq934aJFP5s/v76+lsjucArXtF2ESElOAQAFJKLa/x+pOfzI/F9IRIECDUFKhSLhiy+95MWXXnrjj288+vAjTWNjEV3S9deSksm3FDz+5JP9LrxANHWOi913GDUFgXMBm/8CUfaAAaZp2mQTKSml/la5ffv2CV+/2ZmTQd9rf9RYYD3bgGEYQ68cenKtTj70GZwcwO125+bm6nncZ86cqU+Hqqurt2/f7vzC3JmMKScnR+cIu3fvjntW78QlI0aM6Na3m5qamlWrVulTytzc3ClTprTle3aCafVOnDhx2ryvC7tHt+b999/XTZf1yd6FF17oPB9nlVeuXDl37twEYWL0P+Oe+raXc6qsZ2BwJKi8W79+ffTddamRU3zUljPwT4KKigrncjAYbK2Qs2PWrVvnFBPl5uZmZWWlpqbu3LmzrKwsEAgsW7YsZrBbl9BT5ulOW9nZ2cOHDx8yZEji144QYtSoUYMHD964caN++ZeXl8+ePbu9Dx19qDh9u85ABBx9yHXTJH1KqWeeeSYYDHq93q5tfr9v3z59YdasWXpO5HXr1nV+zKxSSqdmXq83eq7D9PT0oUOHFhQUrFixoqysTM/x4vf72x5P6w+a4cOHx/3fwYMH6x8AzgAd/+nSuejN5Xa79VjU+vr64uLi1atXJ3g7bRdnRubZs2d3eWmwbjKgm9z17NnT5XJ1+DC74oordDuF0tLS1kLY1atX6wsZGRld8uOEEEJPDzpx4sTo2Q/8fn9mZmZSUpL+hOUSM8YYY58HtXUnTNOlKEzQMOcn9391/HXT75676R/bXUlJJFMU6TGGthU6mmJQ3vXX/PKhH6V5XKQACSaOu/a6667634cW/XF96QnLkjKFkAhdtsD/Ho/879yFV1457NdLfrHy+dWr1xQZ0mWQ2LfvI0IDWpY1AbmTkm6aMOGZp5ZGwiGXIUwhwpEICuPVoqL7fvKADk1CobBhyD0f7PnP/v8IIYDIMIxgXW1SUspNN000TZMIRNSsmlEDG5vGMzrd6AGx77nnLn3615NuuaWuvr65hTwBYPRliSiEcLvdtm3J5gqmCEL9iROuJHddwwk9DFBA03QBzQM6gYCkNAzDcFKzF154YfPfNxuIQGi4XKFIOL1Xr5deLeqVnv70b5695uqr7XAECAyUQhrvvrP9u9/+9u9+//s+fftGGkNAhALbN1STSAip1xSa+vkDICYnJSUnJynoyJQIBAqBCJrWVCmySSEKy7IQUQDWBYOTCwoCH33kkjIUCgkpbaAUj+eJpU+e1+/873znO6//Ye3e8nIJwm26QqGQNI0d/3pnyrcmr/3jG960ni3GSzatKTZfA82VYkAnh8L2TEu7/fbbn1q6JMlthsNht9sdiUTeeuut++fMcSWn2rZtGAYROWVVEDWe99prr01L+yKc3aGaADB9+vRRo0atXr06EAjE1OPoU4j2jrSKNmHCBH3mvGzZskmTJkX/LBwKhTZs2OBUtHVJTURrp3y6/kX/s43tkE9LNw9K3MPL2W4VFRXdUXGmlHJSs5blOenp6XfdddfMmTMDgUCCKomYrtLTpk1LT09v16lvAjELaW1OT2dSOW3jxo06ZnWKjzqvoKCgYzOKtiv91JmLz+fzeDzl5eVdOFes0woq5gAeOnTo9OnTdX5aVlaWlZXV5S8lj8czc+bMSCTSrpqO9PT0goKC/Pz8ioqKhoaGTuYCzuyQ+oS5pZhGYB3uZ+8c+U6XpYqKiq4NNd5///0XXnghbmrWgY5mMTZu3KjfujMzM/VQ8WAw2PkeYU4inJ+fH/cwKCgo0B8fBQUFMa+1t99+u7XWV9EdJBOLLmLqpplkdHafYLjf2LFji4uLE3Q2iGlHmKDeNvqHnJapWUzlWntt3brV6Z0XzefzxZ3e+rQyMzNHjx5dUlKiP0ZjclhdqaffwKdNm5aVldVyMuXq6urOtD/T7f+cNxY+fWKMMfZ5E24M2Q31gy/vP3fuj97dsWvMhO8dPVbvTvJatgVIAhUC2bZ1yflpD/z4romjh7sNmygChgSSUoEn1Vz0y/tHXX/V4089/1HgcJhMAGGjK6xImsklb2+v+O6P7vj+N5YsfvTXT7/00b6Pqw8fVhRbOaXLf5RtX/ql/j++777FCxeEQo3SNAzDUIQrVqwYc+OEyy4bjEKgEMePH7/7rruUIl2d1NjYmJSUfF6/frdNvU0pJYSEeJMDtKw4IyISMCT3K//c/i8pZatf4PfunfyNb9q2hU25GADChK999eFHHkZdVCUQAJDiVCgJM4maG4N98MEHTz31VKQxZAIQkGVZHo9n+XO/ST+nFyCe06f3bVOn/ubpZyQKVKQilmHIj/d/NOkb31z+m9+43S7RVFPW7oozIhBOxNb8l8CJ0dr5FwSArbcDEejtpgiEEEAQiUR+/rOff/DBB6Yhrcawy3RFlJWRee7Ty5cPGHyZbdveL3zhkUce+d6U74YbGiORiMs0FRGgCHz88YTx41c+//yXvvSllvsuccUZAaBSt9/x/Y3r/7xnT7lOKgFg//79JX8pGTt+gpRS74Xt27e/8847wlkComGYd8+YAU1zDsCpD30GK860rKysuXPn6h91GxsbGxsbO/kDdfQpt+4XDgBFRUVxaweys7MT9HapqqqKKYlq+xmgzuacgR4+n2/WrFldVdyhO1i18SQkep67LuS0Evv617/e2vnGpEmTioqKiouLW2vNE7Pxne7UbUl8nKGvnZx3b/Pmzc7BoJva1NbWejyerKys6Kenq6s6fCh290eaE5CPGzcuPT29vLy8C9vb6VZQubm5cY//AQMG6KF5mzdv7o4MWv+G07E7dlXqpHsbuVyu7tuDSik9fNLn882ePXvmzJkAkOC104EjZNWqVU4j85a1Zi6XqzOzavr9fn3j/Px8HfTodz89WrYzx6GTV7Y224AT07hcrphDRU8g0ElnoDv+uHHjCgsL169f39pHjK6P9vl8rWU3bcl0Yn7IiVtr1t5ZNWMSRif5veKKK/TGr6ioKCkpCQQCixYtmjRpUoK3iJhPW6e8ND8/v7a2tqysrKioaPPmzRkZGTod27lz5549e/Tez8vL05uu5XaoqanpknkDGGOMsc8nywpfNSxn6ZNzpn1/1q4P/I22y+XyhBvC0jSAFAJJiYMvH/zKbx7xusCAEFLEJiBMAaUAlGVHklzG+BuuuXr4lQWT7vR/XGOhy0ZhoWEpMJKT/vvf6gW/fGzYyCtfefnJ+3646MiRo6K5XKhl/ZQidcc999Qcqi5c8RshpG3btqJwKDTtttueeGLJ8KtHVH780f3333fgQEApW9d/SWFknnd+0ZrXvpieDiiISEVFIFGlUnEqzmwEBPSmp+Mprf9P+fuFtC+GwyHTNJUi3VSeAIxk9xfSeyllS6nTEhKAeMp9AYCADAAypFF5oHLytyYfO3YsSUqwbUA4p/c5a/7w+8zzzwuFw26321Y0/fbbXyv63fGaI4aQFihSyjSMykDgjunTH1+ypLUtptcS4lWc2URSykOHa47XHAY6Zb0IhdJ3j6pHi7lN09+Y24ANaOv/FCgs2z733HN7pHoQsbGx8aG5c197bU1KSkq4sVGgiEQimf3O+01hYdall6BAvXe+8pWciXl5r6x62WWaQohwY6MwpBR4+NChO26//XevvdZy30HrFWdIhAKB8IvpvRY/8fh3Jn8rGAzq+jKl1GMLFw64bLDP5xNSfrR///Rp06xIxETQwZ/L7X5uZeFll18OzkY85aHb/VIyuuQFGf2jboITv7q6unb95JuVlfXMM8/s3r1748aNLc8ATzv1XiAQiCmJaktw5vf7i4uLnYfrfOlc3PUqKyvz+/1tySk6MCdpWzgVDTt27Ii7WZRSOpNqbSRUu4LI7subdFlibm7u+PHj58+fDwDbtm0bNWpUenp6zMF2dmeXS0zPsgrNbe90ydK6devi9uqKtmfPnpiuQC1TyzZONTBu3LguXKO2FwS166DtQAaXnp6eOMmdMWNGu6ZwjUsP1gOAm2++2e126yqb8vLy0w65janVbTnEOxQKbdmyxYlLcnNz4yaqHo+nw7Nq1tbWOk3T9BHodrtvvfVWXZRaWFjYmfgvMzNTJ7O6QX5M1lNbW7ty5UodnbRr57Y9Bp00aVJqqp5hB6JnqOhCOTk5unJq69atLd8Va2trdQe0yZMndziW3b1799q1a/WT9/l8U6dOjTv0uMOzajrZfUw6NnTo0AkTJixZskS/IyX4zIr5tH300Uf1DhVCTJ8+ffDgwYWFhYFAQNenR9+yk6NNO9kcoLXP6O6rZGeMMcbOKNPY/M72x3618qH/vW/VS3/4c8lGW9WDmRqRGEFEhUbI3rX9gwceeHj2D6dedF4fQjCktEggWmSHhXRbZHx04NCiJ1b6K48oJFtABCWBECps2GEpw2MnXH/Ltyf96snVZe++d+VXLrBImdA0y6FTVdQ8vlIS0Y8fnHvuRVnLnnjieHW1W0g7bB87UDV98mR3UlJYhSORsJQSwBKmqZQcc+NN/zvnp30yMpvzI5AYp+LMRqUQFanmkZUABFKe/rslggCUlq2LtJAIAJEsNIRJaIjEExHYChQdPnzox/fMPF59yGWalgJbiJzc3IULF/a76BIAMIwkAJAu6J3hu+8nc+bM/l8CgQKEQMuylFKDBg3S8wO0t+JMR1cI9MDse/+1rQwAmorjoqqrnISIlEJqkWYI0uVailT8r6C2Knq1KPfK4eFw5JGf/ewPrxZJUCdOBEHKiBQ33/w/c+fN69Pn1LBCwm3T73jttdfJsm0Cgaibt5FSl112WY+mWS9P2XctK86ASDqrjwgIBDTg8sGv/OG1uXPn/t+Wt6UQpml+uHfPN7+aN2bM9YZpbnjrrcbgMWFbtukOR8L9+/ef88CcYSOvUwQAQnwSKs5qa2v1SKjGxsbKykrn+vr6eue7bPS35MWLF7dr+UKIQYMGDRo0KBQKLVq0KBAI+Hy+u+++uy0BnNfr7d+/fwdO+HVq5vP5xo0b17WRmabP4hIPGnIKzbqk5iJu1qlb1K1ZsyY9PT26wZm2bt26QCDgnEh/Mjl90MaPH5+ZmanzpqKiosGDB3dmVI7f7++O3Ef3gGt5fWVlpY7/8vLy9F64++6758yZU1JSkpOTk/iU0pm2L8GZ85QpU3Q607dv35iuWzU1NW+//XYwGPT5fF0bg3Zy2GBcHR4rrd+mqqqqTpw4UVFRUVtbG51IZmRkdHIMl9Mb3uv1DhgwAKJGmndsyK3+mcHv90dXSiaISzr55HVHMwC48847ncNj0KBBThfLuHlQ282bN0/Pl6oriHVDzOiCIwAYO3Zsu5bpRIetFbIdO3ZMX4hOQHbu3NkdwZkQQueMzowWQ4YMgajRuwDQMjQ87X45evRoVVXVf/7zH6fkqsMzkJ7Wli1b9DHWMjDyeDyTJ09etGhRMBhMMHI/ptgtJtkcOnTokCFD9GDVnTt3QvPczT6fr5O9+buqOUAMDs4YY4x9RnIz00hKdr/++p83/vkvi3/18+tvGjtv7iNWmI421psuNxgS0DwRsd/Y+M+Sv/3j6cd/MWpEDlokTDxxwkpJSY0oen3d3+9/8JEG2yBwAaICKcgm1ZhqqhTDWrjgkYsuuWDaXfdWH2xUISszoy+RApQJGmlJKW+99Xt5N930/HO/+e3zLwRrDqWmpoYiVkN90OUyFVGooSElJSV7wMC58+Z+Zdhwau5NL4Q4WY11MhgiRNTxim4b79ysLX+jF9W0QNBBDeGpDxFzLyKybftA5YFbv/OdfR/uS05JCYfDwpCz7v3RrFmzdFOwmDveMmnSyy++VL5rl60UCIFCTCoo+MWjj3z80UfU4oGaMiMd7sWrOFNEpml+oWfP365aNfHGcVVVVQ0NDTFTjiqlDMOwLMs0DGhRZEWKbFRKKT0NQsuDJxKJCGnUdGJusAAAIABJREFU1tXdO/OH699ab0hDkbKV7fP55v9ywfXXX69HTTolfroN3JcGDPj2t79d9PLqcDgkEA3TaIyE75k544c/+pE0jTj7rkXFGcQrWiSiAQMHvPTSS2tefXX5r58+WHnA5XbXHD702po1Sik9WhMBXO6k++6//7bbbktKSgJARcqQAoDOdMVZZWWlLurpsOrq6p49e3Ys6MnIyAgEAm0/y+3fv38HTlmHDh2akpLSmXNpPUgwwd31fwWDwVAo1No5g3M+mZKS0k1vo1OnTtWDuZyz2WHDhqWlpVVWVjp1GQm69px1lZWV+nwpNzdXpwlTp07Vx+eCBQsWLlzY4We+adOm7jgTi3tUhEKhJUuW6FNiJztIT0/X42QXLVo0b968BFlJdnb2lClTTvvacUbdlpaWOmly9Drefffdn64vAa+++qozCWlLp+301LGmda1x2kI5c1x6PJ4ZM2bo5nHDhg1LMGlpzB7UcUN0iZk+Nm699dZumvl06dKl+sWel5cXk4lMnTpVZ1uFhYUpKSkdfgIej+fhhx92GlO2LLLTZXrtXawenV1aWjpx4sSW/7tt2za96c7MATlo0KClS5fu27fvn//8JwDo3efz+XJzc/v27Tty5Mj2DnetqqqK+bTNy8vrjukmtHXr1iV4XVx44YW6bHDTpk2tBWen/bR1u926Z3/XBn8d7kGZQLcO62aMMcbOJE9qirLCEcv+/+3de3RU1dk/8OfZ+5yZJCQhEG4xvAgG1CBCVaC4xKbxUmtKVlWkgpRSLirYqgEtUG1p1RZxeSmvaNFaby/Vaq2iAiLahWBVfC2WH4hGLinWBoOvREgCJDNzzt6/P3bmZJjMTGaSSbj4/ayuWVMzlzNnzgw53zz7ebR2fjp3Ydm4Cx966L6X/vz86r+tO+Q2KMogkRmSdkhLV+tJ1/18QvmF8+de269PvszI/PjTvfc/8MfX/vaOY2WGFGuSUtusXZuafPLwFZeWzvnptHc2fXLZhOmNgQCrbFvIAYUF3Jx7xOh0Zi5NgVXPXr3mLJh3zU+v/3+bN+/YsaN6z55QMCiZ+/TuUzR48ClFp5w65FQhZWTAcUQ11pH/RUppWZYQojnEaf6RTrAZ3m28h2oJgEibvvRm+WHM+5pEq7Gpccq0qVu3bt3+ySdjzz//8vHjTz39NMdxbNtufRcp5bQZ0+fccKMv0ybWt8z72bQZM6TPR0IoptR7nLHrulKIzMys/1760MqVKx3XiS6k0lpaUrnqq9raV15cEVVkNWjw4PPOP5+Zbdt23NZTOLXruH36FtTV1ZVccMGAQQM//vhjv893aVnZxZdc2r1HTyKKqpVjIrNUds7NN7+2+tW6uv2uGyTBv71r0cTJk4UltYoxETVmxVnrfS6EcEJORob/hz+ccuX4Kz/43/e3bdu2p7p63759RJTbvftJJ510xpnDzvnmeXk98phZKcXMZm6DZcmurjhLsKCpuLh4z549pnSloKAgJydn0KBBJvcx9/Ian3VGLU/aT4G861F9W9Kif//+5sobb7wR85SPiDZv3myunHzyyZ30MoUQFRUVXrvxqLPZdneD7hpKKbPCK/Jkr7Cw0NTI1NfXP/DAAzfeeGP7TjKTfNU1NTUmcSguLk7QzDsqMI2yfPlyk7lEtU4vKSnZsmVLZWXlkiVLEgxPzM7OTibhLS0tHTly5KZNm95+++2ozGLMmDFDhgzpYNFHa8m0rvPWEi5atCjVnNp8vSTQutlTZN/x7Oxsb9ZeB23bts1bLxwZcXoVW0uXLk3wAmO+g6WlpWYOY//+/S+//PKhQ4e240hu3fUsSlVV1cMPP2wOv+Li4rKystZfEV6x2NKlSy+44IJ2J+l+v3/cuHHjxo0z3/8HDhwwf0HpyHDDESNGVFZWxiyD8hZxd2XBrN/vN/XRyaRI3rsfr01nYWGh6fKZm5tbVlYWOR4nJck0+AsEAuYwiPdPvBCisLCwvr6+k6YrJP7aTPxl0gU9KAEAAI5f3XOy/ZbUPjtEMuS4L7z82uZNm9946cmLLxm78M5FX+w/GNSKrVyXMxpdZfl7PL/mrdVr33hi2X1aZl8/55f1Bw8FlSWE1ExKk3BDFgX+q2/2PYtuHztmuHZDTz717OEmV5O0haWagqPO/oZPCtLR9VNKKaWUGYAYzkFYCNm9e27Jt7899vzzTeMqZhlVZCRY6FaPpoksyzL1Zab9ltLaNDjyQitm2vv5Hq2UYCYhort9hS//74u9JtJqyc5Iq1Bw7+fVlmWFgkEppWY2azYtKTMyM7O6dSMi5SrL5zu1+PTThhZHzQ8Nv5bogimtdXl5+QP3/676i+plf3jkwgsvtGybtCYpTMSTUsUZcXNtnbB9w88+Z8Q5I2M+qUmJdu3Y8dJfX7DkEbt32JnD71h0l1aKw/MEWlfVMbPW6kfTf3zkw3Lrd4rDFWeadF5e3lWTJi576MEevXr98fHHRpx1lrCk1poi6tpSrTiTQlpSaK1ZUBZnnf/tb3+rtDSir1vzmAbpyzThnTk2mJkEH4WKMyGEGX1FsfoNmdbCl1xyyVFpfdWOHmrJiOrbktLpSrz8xe/3l5eXm/KfmBUESilTmlFeXt7ZZwXDhg275557amtrDxw4YM5p8/Pz8/LyOr4nzVKjeD/1FljFC1ITjJiILJOZN29e5KZ6NTKVlZXtzs5KS0uTWafjzTeYMmVKO3aXUurVV181MZbXGzvqs2YyizvuuKPjBUc5OTnmdXl1o8uWLTtmywmTCU2876LIGCL5cCEtwdmbb75paouKi4unT58e9dPp06ebdPXWW29tsydjlHHjxrWjTCnqHY8X3zQ0NDz33HORqwjjfVJycnIWLFiwePHi+vr6devW7dixo4NjUswnJcnPizfiI2YwPXLkSLPzn3nmmdtuuy1y+71F3BdddFEX/xtEqUxvtG07QUxfVFR07733dvCfgGQiPG/l/saNG2P+LaehocF0MCgpKUnX7vL++GEW2sf8cFVVVeXk5JSVlSEdAwAAaJ+ePbKV47jap6RP65Ak59P/VG/56F/fufC8IUMerfjZrZ/s2nsw1CgtJmJFVlBZ3TLsVa+t++LLw/vrmkhYUgrHcTVrn7SkPnh6UeFD9y8cMqi/JN5/qHHP3n2aLM2u47jdMzJPHVwkKG45T2Nj4+7du7Ozs4UQoWBAstakmVgKIS05YOAgIg7/L6qT/RGcUIiZXdf1+XxNTU1ZWVmuEGeccYZSKnLJ4aqXX7777sW2bSdYqml+fXRd1xvOSERrVq/++1sbhBCO41BEiZnP5/P5fGPHjp2/YEF+r17C9lFL6hO+jJ/IaKV8GRkzZ84kv7j4ku80B2FMFJXrpEzEG31ApE3WFmsoKGlmIqGjt/7IAQjERCqlrdFKsRDf//5ljz76yJKlDwwbPpwFayLVxu5JVigY+tvrrz//5+ds2/Lex1AoxMyjx3zz2p/c1EkfpZR7nHV2KLZnz57IXmmRampqzGVkM+DILjlE1PHTjJjKy8tT7TWW+Nzp4osvXrlyZczCKJMKeTfrmq9U00o/vfVl+/fvT6bRVbzbtO6SHrl/zFncxIkTo7bZlNGZnk0mO0vXWMP0inwV5eXlMU9Wc3JyZs2aZVoLdbDeJ5I35fD4Tc3Mqf7RnU3R0NDw2GOPmXcwXvBkjkaTfpqRgkn2Z/QOAHMlav5Dx6MTr1k+Ec2YMSNxJ8f8/Hyv7qygoCDyvl3zvZRg/5jVmtXV1c8//7z36Vi1apW3iDvtf0pJYMuWLalOCva+JOPdxTsGOtgCv80RvaWlpf/4xz9WrlwZ8285GzZsMFfSGJzV1NSYt2nMmDExgzOveZmZ9JqMjrSnPOqzbgAAADpDn949e+R1P/xVKOCSlBZr4WixYOFdL/3lwaIB/Z55/KGn/7Ly0SdXfHngsMu2wxZbGQ1Nh8nO8mdKwRYL6bhBUiHb4h45mTfdOO1HE7+faQlbsEP87vsf7q9rUtIiImbr9NOKe3b3s1YUZ21jKBTavn377bffXldXx8q1wssDLSkHDhy4+rXX/N3zqI2VlaS1PqWo6PPPPyci0zGtT58+V0+b5jXo8G72g6smrFn9ygcffJAw5SGf7XMcx0vNiIhJNR5q8Bp4efViTYdZKfXyihe3bP5g9WuvWf6s8CJKSuZSSKkcd/LUqWRpM8TTFEU1Z1spL9VM6knN/fWReyZ8yZGLFmPft/lmKtYdo+9ilmoSEQtRNGTIujfXF/xXAQlWpL07tOz5FJdqepeWz77o4otJ6dnXXefdw7Is13Wzc3Nb70xqjg7pyKfu8uEAadfU1JS4yMt0f4/6j94cADOpIO3OPffc9J6A+f1+swzHhDteyVJtbe3y5cvN2fi8efPSvoCuNXNO3hlDxBKsQkos8eS7DRs2eHlTzG0uLCz8zW9+s2zZsuzs7Db7fx2zqZlRVFRkjhNznnno0KGO58ImgKZwrZ9pmW/adVO48VnixmrHIHMYDx8+vGvOfquqqsybYtKZ6dOnxwuecnJyvCTXlJ61Y11qBzvutQ7OzKDDMWPGnHzyyckcUaZJ2c6dOztS9thm47kE4u202bNnL1u2rLKyct26devWrRs1apT3p5SYNYDHrw62wG+zC1hRUZHpYjZ//vySkpKzzjrLfAMEAgGvOV1xcXEa/y61Y8cOcyXe+lBvWWjyEX9H2lMiOAMAgBOSLcXE8d+9b9kzPn9P12VNPkfrz/bu+5+nV/5k+vhe2VkV10wqv6jkZ7f99t1/fhzQmf7s3OBBxUxNIR1QLHTQFo5PBs/5xhlL7vvVKX17SFIqFHJc7RI9/qdXlBAshetqRcExYwazJuW40hJRhV2uUpZl9eqVP2HClQ//fmnjwTqtyWKhybTiJ5bS361bc01SqzWVUY/2izvvFEJ4N2Ai11U63N3fu1m33LxHn/ifBQsWNDU1xT0vc5VtWa7pveU1OBPCcRxLSjfkCBYfbt1ad+ArwcTMwrJCTmjX7t2f/af61KE9SVObWxu5VFP6bO0qLbSUQikVbuUviUSqSzX1kV35415GVJDFfoqWlm1H3tfbIZqJZUsFGzNpjj0zQWsmJimYWPis/gMHanabSwiZWGvBzOHEqq2lmiri6SKfWhMRS3nasKFB5WZIK/w+uqR1y1hRDmeC2rSrU9ySozGT0KmXvh1zwZn363tk3yivY1rkzcyVriwoSPsrnTFjhilaaV111bqWqpOY04zI9k9tarN3khcOtu9UJPHku9LS0gEDBnz22WcJkj6/339sFpoZu3fvNqnZDTfc0GYSUVRUtGjRoo0bN6bUF3zPnj1r1qyJOguNrM2khIMvE/zrcmwyh/HBgwe75uy3T58+ZmlbMoM+TZK7fPny7du3z5o1qx1fWclXMEXyWsjFk1IKZhp4dXzXmSaYSd7YayOYYKtuvPHGxx9/3BwAXmiSOI/ubMl3xow3ErS1mTNntmPWDaWSV86aNcv0vFu5cqU3xzPyjUvv3yG2bNlirhw4cKD1h0IpFfV9lTwztjX5t6D1iwUAADhhCKLJP/je8ude2LO/TshuRELaWYdDoUefeKb03OFnDx1Mbmjwyb3/9Ojdf3phzZLH/1rzZUOWbVlKW5JYaqFChb1zfnLtNePLv5PbLUMSkSYhfVLwP7bs+GBzpSJWymUm23bLvvctrVzBMSrOpDBd9lkIsoUQKqS1JpbMpJgUkyNIsRIUUWkVcXnko5Gwws1bTbxDJKyWFZotN5O+vPw+Dy77Q6rrbEynLpP3KFf9+OrJ77y9gVkr0lqQZiYWh5qaKBzNJNzaiIozSxIRW4LNbmQZrixj6kDFGSW+bF4GGmcwQvN4BI5zXwq/xvCGhK/H29rwylAdvmH4fdEkiJOuOFNEKrwlFH1JJKQIuY7mlu3USlmWpVxFRxxCKnw3lyi8Lpe4XQVnx15wRkQVFRW9evXqgmKr5C1fvjyZ7u9ReUebNVyjR48+dOjQ22+/HXly2L9//7Fjx6a9/qvNrU3+xgl6J3XZ1h6zUwuS3P5FixY1NTUlWdWVn5+fagpQUFAQr/LCSy769esXuQDZ7NLjN4mmOJ2wEtw4Qf+sZD4CU6ZMSfJryu/3z5w5M8EU3a+PlJpgem0EE/06KIR5L3bu3Hn48OHCwsKCgoKjuwy53Z0xj/r30t13371p06atW7d6kaX5G0lpaWl6v3Jra2vNHw/M9dYP/vHHH0eGaCm9oSlVntbW1iI4AwCAE5nWBX16lZw3+uXX3w26DpFULmvbt6++/sfXVqx96em+vfKIVLcM37Srx1867tKb5v3m3fUbpNuUbYf8bt35555zz10/L+yVZ7NicohsZqlZBwL0/Io1IaWkyAg1BSzplo27sPi0ASLUJHymkkjEbisWkViYVYrM7EVCCZqRJb6kiLGYR7TGJ7JtO95P412SVzyltZTScRzLspQbMnVezeVf4R7z7d7mqO1vd8VZG6+lJWCkeE9KcX7a8dcV85VGPR3Fqjgz4x3C0yGi3h1TUsZRDxJ+2HAZYrhuLhQKSCm0Uo5jyt+0tzz2uA/OjsE1Yt6v+ClJJvwy/doDgYAZpHqsJYbQSTo7nxJCTJw4kYi6detWWFiYkZGRYNjC11PHu6Sl+lHFR7tT3820FMSlRfJL1I+1cichxOjRo7ugbHPFihXe9d27d7d+xsgbbNq0CesoAQAA2pubaUvwtVMnrl27QSli2a2RWWlhC3t/3YG/vrTqupk/lCzIDdnsntSj2xMP3PHq6rUNtfu+PFB3751zJ1xR5hMktdauQ6SJtUsU0vTR7ppX1qwT0iLNPqKTeuXdWjHNR1papLVLCRpvhecfMrNWzWVTmkkrrZPrFJaomVes/0gRoUySlzp8nYippZSpuc6ruTRKJ+r2lZbLdPU4o7g9zo68TXK7NA2v68hHjtnj7Mu9X+zatZOIlIoeTcDMzOLf//63xaLlQZiVUrW1+97esN5xXcdxHCcUCAQDgYBSquFgfe3/ffl5zectlXcnRsXZMSjtwwFan/UdXy2l4NjXxUWLAGCg3KnNVx1ZD7tu3bqampoZM2Z4yf62bdtMvZsZ/vDYY4+NGDHiqOfO3qLX9i2dBgAAODqYLKIzTx809/pp9y59cv/Buoy8PocCAccNDDxlwFUTLtPK1SSEtDQLydw9075q/PdIuUFH2X6fIGKtWDCRZGJHqcMO1zcFfnrzwrrGoBB2KHAoy0fTr75sYL/eNikWkkjE64FlKs6kFKZ+yqs489mW1lorxVaaK86EEO18QG3Wa2rTNM2rclIm3dHa/AgVZ51UcaaUmjL5h02NjUKIqFmhWikisixLCsG6eSOFEEqpv7/197feeUc3r7XVpElIoYmCjuOTljC91k6kirNjUNqHAwAAAHzdNDQ0LF682IRi3myHysrKW265xXQMrKqqWrp0KRFNnDixpKRk/vz59fX1y5Ytizm4FgAAAJLgWsTXTpv44kuvf/Kf/Y7rSFa9e+b+97135Odli+ZSJsuEEkyKSJElJCulQoIFCxM4SCIWrIXFTz27+l//qQkptrTK8FFh3+6Txl/qEyYAsRP3j3KdEDFbluU6LZVEgUCATP8zACIm6tevYE7FnPvvu1cpRUcmZ8K2tNZKK5MdmruYkFQ5jhSklNZaCWYWLJhYWK7WwWCwW2amUm67twrBGRC1q4mbcXSbnSXPjGJA+nli2759uxmveaIexieAtWvXeiNc2+RNgD2+mHm1J/AL7MieWbx4cX19fW5urgnCZsyYsWTJElNftnbt2qysLJOa5ebmlpSUCCGmTp26dOnSysrKV199NclWjykdYwcPHsSnEgAATuwMwnUdybaPxb2Lfzlp5vyGoCtZL5g7+8ziQRYRaUdr1dy6nUhpRUKElJbSZnKJWBM3N4XXOujSC6+8/tAjTza5LG2/DgX79e2+bOldffJzSCuTmCkiGX+ZHkuZ3S3bVUpHtJ+XUtbW7mtqbOyW7ae0LtVs9yW39LlvqU3ylmqaRZNdsVTTPJ3Xy5/N28E66dfbvOUJbx9v71HXLNXk1ks1STnu7Nmzq3bujDlKy5tS6kWtynUty/L5fFpSRoY/MzMzIyMzOzu7W3Y325/Zu2/fPr163/6rX+3euYuOhaWaJ0Bz8Xg2btyY6lJNs0OOl73RviZux1HikJ+fj9TshFdfXx9vJMKJcRifAKqrqxMPyuxU7Z5NmZLEw0y/nmpra1esWGE+nrm5uQsXLjTlYzk5ObfddtuGDRueffbZ+vp6LzVbsGCBucGwYcPKy8vNoM/NmzdfffXVbY4p6KRjDCs0AQDgeMQsLMuvNUlBI4YOfPaRhVOvuXl/sKfP9gccJqFtUiSCjpJSWJo1C0swC6GJtdKkiFgTCXZdrYnve+Qv9z30eEhkWD6/CDVm+XjpXb8ceUaRUspbPCiJKP5iPSHsotOK3/tgs80608fBYEgys6sO1tb+duHCOXNvye/Tt3n6pHlAomQuXaWVJsuyXNe1LKuDKwqFd520FuRIcgUJrYiZlMqwfcFQgLVK71JNwbplfaXWflswB5mCghxBklkLzS4Ll60QSU2yea1r0ks1mZQIL19VSpnhS+aNS2n1awcvw2NU2Xu9Ia1YCqWVYCG84Qw+PxP97vcPt/HWc9sbSVoRada6R273TzULrYnJFeRq56gFZ6bP/Qn5jdO+NjTHRYnTokWL8C8KHO9wGB8vRo0aNXz48CRvvHXr1vYlocfL0VhTU2OiouOXKeZNfJtt27Z5L7N///4VFRWRg0qEEKeeeioR1dfXe7Fa5A3Kysp27dpVWVlZXV398MMP33333YnXbKZ0jB1r8xkAAADSLly9pAXrbwwf+odl986++Z7bbv3VxrcvnDntqjOKB5KypVZKOdLUNwnNWpNWrImF5SjtKLFl68dLf//Y2ve2u2xJJgoeOu3kgvsX3zrqzIF0ZH93irgS8/IHV018+ZWVh+oOuM1NuwSRtm372aefefrpP1u2zUzMqS3b1NKaed2siooK27bTXh6liZRpj6WJiENOiDRJIdNdcUZErDUJIZVW3fN6ataaSLFW4fZmShFbMi+vRzAY9Pv9KVacsdakw0/k8/l75PUQQriu29JcrCsqztiEsd7rlZY86aSTzG93kVMRdMuWx78MP0iCSyJTL0maSXO4MJKZSKTUBoSj5k1AlPfff78jZxSocoJOUltbW1VVlZ+f32b9xTErEAhs2bKFiI6Fzt/QNd+lKX0rmoP8eDlCvK1NfjiA9xE44adGrlq1asOGDRMmTBg5cmTM31HuvPPO6urq8vLysrKymDfYtm3bU089NXXq1ATjU6uqqmpra1M6xr4+bwEAAHydeaf8juO4LPZ+dahi7s83fbBZkfxWSel11/141IhTJGlBbLESpEkrYnaJm0L00faqJQ8+uv7vGx0lXKu74zoWqTFnn/GH3/26b49s0sqyZUu4kESlUigUevfdd39289yaT3dnZmY2Njbatu26LjGzJV3XtWzbdd0ka83MZdBRN1TMmTdvHhF1vOIs8lJrPWnSpI3vvMVKEZPjOH6/v2ePnm9uWJ+Tl9/BijOzr3bv3n3+eedmhNt1mVqwPz/33Kix565fv37K1ZN90mLVvND1YMhdvHjxlClTpJRJbj8R7dyx/Tsl55uwTwghpayrq3vimWe+WzbOcRyfz9dVFWd047XXrF61KvKYPH3EiNVr1rqum+QrSn0nKyJFWo///mWbP/gna83EDisi/ufWj/J79UJwBgAAAMcE81tgvJ82NDQEg8HEgVfiRwAAAICYoquHSCvmQ4HQcy+8+tTTL+6s+pxtf35B3yGDTyka2L9Htj8nK1O7oX0HGnZ+WrOj6l+fVdcEFCkSfn+GOlx/+uCB1025YtIV380UJrfSLFLoF+WtEDxYX7/pvfc+3Lpl794vvvrqq0CgKeQ4jnYjplWm8BodV19+xZWTJ0+mcHiXrl2ntb7++uvfe28ja0VEfr9v9OjRN91UUTR4MLFMy+NXV1f/4MorpW6elpCZkXlp2aU3zZ1Llnjvvffm3XKLdlxBTERCyDHf+tavf/3rzMzMZH4p8sKjXTt3/mjSRLNnbNsmTWXfK5szb77t86V3j7Vp4YL569evd13XLKrt07vP/F/8YtQ3v9k8vbRTjn9Xk9Jazb7muo8+/ND0p1NC9O3X7/m/vmj2QDIQnAEAAAAAAACcmCJrcFzlCKGbHGJp1x8Mrlq74cGH/rjri3pHkxRS2rbWWimltGRhW5KDoYAU2nWCAwr6Vsz+0aTLL/BrlSGaO5qFc67UK5WU9haRNnfaEqzIpebG+5TSJZPUmk3xVBrrlVzXNXtDCCGECLdpExROANPyFEKIYDDo9/nNf3GCQU0kpXTM+kKtJUspZfOOFew4jvm/yVecKaWkkBweNKCUMm3VhJQJ2q6lv+KM2AkGWQittWVZynVZCBLcqU+qWQedgGRmTZZsrkZUWpinSz6tQ3AGAAAAAAAAcAJqdb6vlVbN7Z+YQ65qagps+ahqy4fbt23/167PPq+tO3ywKWhLf5bPl989a9CA3mecNmDU2cPOHDqELctSKkMoEkQkUys2i94s8rISb0NJqIghlim9Rta6OdVKe8WZ6QJmWZbZRmZyXFem6YmaW4zpyLdHmTzLFay1Cc6YwnMgNVOqiY9Siig8iZPIdZWQQrDQrLuy1qz52R1XSqmUckKOlFJakjp5E1xyHeWQ1raQph8faXY1sxCWTKFmEMEZAAAAAAAAAABADGgXAgAAAAAAAAAAEAOCMwAAAAAAAAAAgBgQnAEAAAAAAAAAAMSA4AwAAAAAAAAAACAGBGcAAAAAAAAAAAAxIDgDAAAAAAAAAACIAcEZAAAAAAAAAABADAjOAAAAAAAAAAAAYkBwBgAAAAAAAAAAEAOCMwAAAAAAAAAAgBgQnAFDS4NcAAAA7klEQVQAAAAAAAAAAMSA4AwAAAAAAAAAACAGBGcAAAAAAAAAAAAxIDgDAAAAAAAAAACIAcEZAAAAAAAAAABADAjOAAAAAAAAAAAAYkBwBgAAAAAAAAAAEAOCMwAAAAAAAAAAgBgQnAEAAAAAAAAAAMSA4AwAAAAAAAAAACAGBGcAAAAAAAAAAAAxIDgDAAAAAAAAAACIAcEZAAAAAAAAAABADAjOAAAAAAAAAAAAYkBwBgAAAAAAAAAAEAOCMwAAAAAAAAAAgBgQnAEAAAAAAAAAAMSA4AwAAAAAAAAAACAGBGcAAAAAAAAAAAAx/H8SEXyEUw/UiwAAAABJRU5ErkJggg=='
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
