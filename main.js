/* ==========================================================================
   Jungun Park — Portfolio Data & Interactive UI
   ========================================================================== */

const I18N = {
  ko: {
    nav_spotlight: "주요 성과",
    nav_method: "검증 방식",
    nav_repos: "저장소",
    nav_journey: "경험·기획서",
    nav_notes: "기록",
    nav_contact: "연락하기",
    hero_status: "2026.11 – 12 · iM뱅크 일경험 웹 MVP 2개 개발 참여",
    hero_headline: "금융 규칙을 컨트랙트로 옮기고,<br>깨지는 지점을 테스트로 남깁니다.",
    hero_bio: "블록체인 및 금융IT 백엔드와 스마트컨트랙트 개발을 목표로 준비하는 <strong>박정언</strong>입니다(보조 역량: 요구사항 정리와 서비스 기획, 순천향대 컴퓨터소프트웨어공학과 3학년). 2026 한국디지털산업학회 추계학술대회에서 스테이블코인 동결 절차 논문으로 <strong>우수논문상(1저자)</strong>, 영지식 증명 기반 직원 확인 서비스로 <strong>아이디어 공모전 최우수상</strong>을 받았고, 금융 규칙을 컨트랙트, ZK 회로, 백오피스로 구현하고 검증합니다.",
    cta_repos: "저장소 11개 보기",
    cta_method: "4단계 검증 방식",
    meta_focus_k: "연구·개발 분야",
    meta_paper_k: "논문 수상",
    meta_paper_v: "KSDI 2026 우수논문상 (1저자·구두)",
    meta_award_k: "공모전 수상",
    meta_award_v: "KSDI 2026 아이디어 공모전 최우수상",
    meta_ship_k: "운영 서비스",
    meta_stack_k: "주력 스택",
    stat_repos: "공개 저장소",
    stat_tests: "통과 테스트",
    stat_notes: "학습 기록",
    sec1_title: "대표 연구와 프로덕트",
    sec1_sub: "1저자 우수논문상 수상 연구, 최우수상 수상 ZK 서비스 설계, 9단계 스테이블코인 랩과 운영 중인 프로덕트를 모았습니다.",
    spot1_title: "커밋-리빌과 영지식 증명을 이용한 스테이블코인 동결 절차의 보안성 및 비용 비교",
    spot1_desc: "온체인 멀티시그 동결의 대상 사전 노출과 사유 미검증 공백을 4가지 설계로 구현해 비교했습니다. 솔트 커밋-리빌은 1.4% 추가 가스로 승인 대기 중 노출을 막았고, 대상 주소를 공개 입력에 결속한 Groth16 증명은 증명 복사 공격을 차단하며 사유 4,096개에서도 증명 중앙값 0.3초 이내를 유지했습니다. 제1저자로 설계, Solidity·Circom 구현, 가스·증명 시간 측정, 논문 작성과 발표를 담당했습니다.",
    spot1_chart_title: "동결 멀티시그 실험 결과 요약",
    spot_vtc_title: "Verify the Caller — 영지식 증명 기반 금융회사 직원 사칭 예방",
    spot_vtc_desc: "명함과 영상통화까지 복제하는 투자사기를 막기 위해, 재직 명단은 각 금융사 내부에 두고 요약값(Merkle Root)만 공동 체인에 하루 1회 게시하는 구조를 설계했습니다. 팀장으로서 서비스 기획, Circom 회로와 검증 컨트랙트 설계, 8,192명부터 104만 명까지 증명 시간(412~467ms) 측정, 발표자료 작성과 발표를 담당했습니다.",
    spot_vtc_badge: "확인 1건당 체인 기록 0건",
    spot_vtc_link: "기획서 상세 ↓",
    spot2_desc: "발행사 관점에서 원화 스테이블코인을 9단계로 나눠 구현 중입니다 (7단계 완료, 8단계 진행 중). 양측 KYC, 동결 후 7일 대기 소각, 하루 발행 한도와 긴급 정지, 3명 중 2명이 승인하는 멀티시그까지 테스트로 확인했고, 준비금과 발행량을 보여 주는 웹 화면을 만들어 Sepolia 에 배포했습니다. 8단계는 기관별 서버(Spring Boot)로 지급준비 검증과 여러 기관의 발행 승인까지 만들었습니다.",
    spot2_prog: "진행률 · Stage 7 웹 화면과 Sepolia 배포 완료",
    spot3_title: "과방 (Gwabang) — 전국 대학생 커뮤니티",
    spot3_desc: "재학생 인증을 통과한 학생만 글을 쓸 수 있는 커뮤니티를 1인으로 기획·개발·마케팅해 웹과 iOS 앱스토어에 출시·운영 중입니다. 2026.11.23부터 12.15까지 누적 방문 1,297회, 인증 재학생 25명이며 정기 운영 점검을 자동화해 대기 인증·미처리 신고 0건을 유지하고 있습니다.",
    sec2_title: "저장소마다 같은 4단계로 검증합니다",
    step1_t: "규칙 고르기",
    step1_s: "기사·기획서에서 1문장 추출",
    step2_t: "그대로 옮기기",
    step2_s: "초기 컨트랙트 구현",
    step3_t: "깨뜨려 보기",
    step4_t: "고치고 한계 적기",
    sec3_title: "프로젝트 저장소 (11)",
    sec3_note: "카드를 클릭하면 발견한 취약점과 수정 내용을 바로 확인할 수 있습니다.",
    f_all: "전체 (11)",
    f_topic: "직접 주제 (7)",
    f_meetup: "밋업데이 실습 (4)",
    repo_disclaimer: "* GitHub 공개 저장소 15개 중 핵심 실습 11개를 모았습니다(나머지 4개는 앱체인 실험, 시연, 프로필용). 2026.12.27 실행 기준 테스트 총 361개(Foundry 257 + JUnit 104)이며, 규칙 추출, 반례 설계, 검사 삭제 역검증과 한계 판단은 직접 수행하고 초안 작성에 Claude를 협업했습니다.",
    sec4_title: "경험과 직접 쓴 기획서",
    prop_title: "직접 쓴 기획서 (5)",
    sec5_title: "링크드인 학습 기록",
    notes_all: "전체 32편 보기",
    footer_title: "이야기 나눠요",
    footer_desc: "블록체인, 토큰증권, 스테이블코인, 금융IT 이야기라면 언제든 환영합니다. 링크드인 메시지로 편하게 연락 주세요."
  },
  en: {
    nav_spotlight: "Highlights",
    nav_method: "Protocol",
    nav_repos: "Repositories",
    nav_journey: "Journey",
    nav_notes: "Notes",
    nav_contact: "Contact",
    hero_status: "Nov – Dec 2026 · Co-built 2 web MVPs at iM Bank",
    hero_headline: "Translating financial rules into contracts,<br>and proving where they break.",
    hero_bio: "I'm <strong>Jungun (Andrew) Park</strong>, an aspiring Blockchain &amp; Financial IT Backend / Smart Contract Developer (secondary: requirements &amp; product planning; 3rd-year CS student &amp; Fintech Lab researcher at Soonchunhyang Univ.). Awarded the <strong>Excellent Paper Award (1st Author)</strong> and <strong>Idea Contest Top Excellence Award</strong> at KSDI 2026 Fall.",
    cta_repos: "Explore 11 Repos",
    cta_method: "4-Step Protocol",
    meta_focus_k: "Focus",
    meta_paper_k: "Paper Award",
    meta_paper_v: "KSDI 2026 Excellent Paper (1st Author)",
    meta_award_k: "Contest Award",
    meta_award_v: "KSDI 2026 Idea Contest Top Award",
    meta_ship_k: "Shipped",
    meta_stack_k: "Core Stack",
    stat_repos: "Public Repos",
    stat_tests: "Passing Tests",
    stat_notes: "Study Notes",
    sec1_title: "Selected Research & Products",
    sec1_sub: "Featuring the Excellent Paper Award study, Top Award ZK caller verification design, 9-stage KRWS lab, and live App Store product.",
    spot1_title: "Security & Cost Comparison of Stablecoin Freeze Procedures Using Commit-Reveal and Zero-Knowledge Proofs",
    spot1_desc: "Implemented and benchmarked 4 multisig freeze designs. Salted Commit-Reveal prevented pending-approval leaks with +1.4% gas, while target-bound Groth16 proofs stopped proof-replay attacks and kept <0.3s median proving time across 4,096 reasons. Led design, Solidity/Circom implementation, gas and proof benchmarks, and paper writing as 1st author.",
    spot1_chart_title: "Multisig Freeze Benchmark Summary",
    spot_vtc_title: "Verify the Caller — ZK Staff Verification Against Impersonation Fraud",
    spot_vtc_desc: "Keeps employee rosters inside each financial firm while posting only daily Merkle roots to a permissioned consortium chain. As team lead, handled service design, Circom circuit and verifier architecture, proving-time benchmarks from 8,192 to 1.04M staff (412–467ms), and final presentation.",
    spot_vtc_badge: "0 On-chain Writes / Check",
    spot_vtc_link: "Proposal Specs ↓",
    spot2_desc: "Building a KRW stablecoin from the issuer's side in 9 stages (Stage 7 complete, Stage 8 in progress). Covers two-sided KYC, 7-day freeze-before-burn, a daily issue cap with emergency pause, a 2-of-3 multisig issuer, and a web dashboard for reserves and supply deployed on Sepolia. In Stage 8 each institution runs its own Spring Boot server. The bank's server reports reserves on-chain, and issuance needs approval from both the bank and the issuer.",
    spot2_prog: "Progress · Stage 7 Dashboard and Sepolia Complete",
    spot3_title: "Gwabang — Verified University Community",
    spot3_desc: "Solo-founded nationwide university community gated by student verification across Web and iOS App Store. From Nov 23 to Dec 15, 2026: 1,297 visits, 25 verified students, with automated ops monitoring keeping pending verifications and reports at 0.",
    sec2_title: "Every repo follows the same four steps",
    step1_t: "Pick a rule",
    step1_s: "1 sentence from news or spec",
    step2_t: "Write it as is",
    step2_s: "First-pass implementation",
    step3_t: "Break it",
    step4_t: "Fix & note limits",
    sec3_title: "Repository Directory (11)",
    sec3_note: "Click any repository card to inspect the exploit found and engineering fix.",
    f_all: "All (11)",
    f_topic: "My Topics (7)",
    f_meetup: "Meetup Labs (4)",
    repo_disclaimer: "* 11 core lab repos out of 15 public repos (others are appchain experiments, demos, and profile). 361 passing tests (Foundry 257 + JUnit 104) verified on 2026-12-27; rule extraction, exploits, mutation checks, and limits were done directly with Claude assisting initial drafts.",
    sec4_title: "Journey & Technical Proposals",
    prop_title: "Proposals Written (5)",
    sec5_title: "Study Notes on LinkedIn",
    notes_all: "View all 32 posts",
    footer_title: "Let's talk",
    footer_desc: "Always open to discussing blockchain, tokenized securities, stablecoins, and financial IT. Reach out anytime via LinkedIn DM."
  }
};

const CASES = {
  krws: {
    repo: "krw-stablecoin-lab · 219 tests",
    steps: [
      {
        badge: "STEP 01 · RULE", badgeClass: "badge-blue",
        title_ko: "규칙: 발행사 키 하나를 훔쳐서는 발행도 동결도 못 한다",
        title_en: "Rule: One stolen issuer key cannot mint or freeze anything",
        body_ko: "5단계까지 발행사는 지갑 하나였습니다. 6단계에서는 발행사 키를 대표, 준법감시인, 리스크 담당 세 명이 나눠 갖고, 2명이 승인해야 발행, KYC, 동결, 소각이 실행되게 했습니다.",
        body_en: "Until Stage 5 the issuer was a single wallet. In Stage 6 the issuer key is split across three people (CEO, compliance, risk) and minting, KYC, freezing and burning need two approvals.",
        file: "06_MultiSig.md", status: "STAGE 6 RULE", statusClass: "badge-blue",
        code: `// Stage 6: issuer = KRWSMultiSig (2 of 3)
// 1. propose() -> approve() -> execute()
// 2. A signer wallet calling KRWS directly is not the owner`
      },
      {
        badge: "STEP 02 · NAIVE CODE", badgeClass: "badge-neutral",
        title_ko: "처음 버전: 승인 수만 숫자로 셌다",
        title_en: "First Version: Only counted the number of approvals",
        body_ko: "NaiveMultiSig는 서명자인지만 확인하고 approvals를 1 올렸습니다. 누가 승인했는지는 적지 않았습니다.",
        body_en: "NaiveMultiSig only checked that the caller was a signer and added 1 to approvals. It never recorded who approved.",
        file: "test/naive/NaiveMultiSig.sol", status: "VULNERABLE", statusClass: "badge-amber",
        code: `function approve(uint256 id) external {
    require(isSigner[msg.sender], "NOT_SIGNER");
    proposals[id].approvals++;
}
// The same signer can call this twice!`
      },
      {
        badge: "STEP 03 · EXPLOIT", badgeClass: "badge-red",
        title_ko: "깨뜨려 보기: 대표 키 하나로 두 번 승인해서 1억 원 발행",
        title_en: "Break It: One key approves twice and mints 100M KRWS",
        body_ko: "대표 키를 훔친 사람 혼자 제안을 올리고 approve를 두 번 불러 \"2명 승인\"을 만들었고, 하루 한도 1억 원을 다 찍었습니다.",
        body_en: "A thief holding only the CEO key proposed, approved twice to reach \"2 approvals\", and minted the full 100M daily cap alone.",
        file: "test/06_MultiSig.t.sol", status: "test_Exploit_ PASS", statusClass: "badge-red",
        code: `function test_Exploit_OneKeyApprovesTwice() public {
    vm.startPrank(ceo);
    uint256 id = naive.propose(address(k), issueCall);
    naive.approve(id);
    naive.approve(id);
    naive.execute(id);
    assertEq(k.balanceOf(ceo), 100_000_000);
}`
      },
      {
        badge: "STEP 04 · FIX & LIMIT", badgeClass: "badge-green",
        title_ko: "수정과 한계: 승인한 사람을 기록, 두 명이 짜면 여전히 가능",
        title_en: "Fix & Limits: Record who approved, two colluding signers still win",
        body_ko: "approved[제안][서명자]를 남겨 같은 사람의 두 번째 승인을 ALREADY_APPROVED로 막았습니다. 5단계에서 남긴 감사인이 정지를 안 푸는 문제도 3일 뒤 멀티시그가 풀 수 있게 고쳤습니다. 서명자 두 명이 짜는 경우와 만료 없는 제안은 test_Limit_로 남겼습니다.",
        body_en: "Stored approved[proposal][signer] so a second approval from the same person reverts with ALREADY_APPROVED. Also let the multisig unpause after 3 days if the auditor never does. Two colluding signers and proposals with no expiry are kept as test_Limit_ cases.",
        file: "src/KRWSMultiSig.sol", status: "76/76 TESTS PASS", statusClass: "badge-green",
        code: `require(!approved[id][msg.sender], "ALREADY_APPROVED");
approved[id][msg.sender] = true;
p.approvals++;
// + test_Limit_TwoSignersCanCollude & test_Limit_OldProposalStillExecutes`
      }
    ]
  },
  escrow: {
    repo: "kgold-trade-escrow-lab · 20 tests",
    steps: [
      {
        badge: "STEP 01 · RULE", badgeClass: "badge-blue",
        title_ko: "규칙: 수입사 결재선 3명 중 2명 서명 시 수출사 정산",
        title_en: "Rule: Release escrow when 2-of-3 importer signers approve",
        body_ko: "B2B 금 무역 에스크로 기획서에서 다중 결재 승인 규칙을 가져와 EIP-712 오프체인 서명 기반 정산으로 옮겼습니다.",
        body_en: "Translated a B2B gold trade 2-of-3 approval rule into an EIP-712 off-chain signature settlement contract.",
        file: "SPEC_TRADE_ESCROW.md", status: "RULE DEFINED", statusClass: "badge-blue",
        code: `// B2B Trade Escrow Rule
// Settlement releases K-Gold to exporter only after
// 2 of 3 importer approvers sign the verified shipment.`
      },
      {
        badge: "STEP 02 · NAIVE CODE", badgeClass: "badge-neutral",
        title_ko: "초기 구현: tradeId와 금액만 서명 페이로드에 포함",
        title_en: "Initial Version: Sign only tradeId and amount",
        body_ko: "서명 메시지에 거래 ID와 정산 금액만 담아 2명의 유효 서명을 검증하도록 구현했습니다.",
        body_en: "Included only tradeId and settlement amount in the EIP-712 struct.",
        file: "src/TradeEscrow_v1.sol", status: "VULNERABLE", statusClass: "badge-amber",
        code: `// Missing binding to shipping document hash!
bytes32 constant APPROVAL_TYPEHASH =
    keccak256("Approval(uint256 tradeId,uint256 amount)");`
      },
      {
        badge: "STEP 03 · EXPLOIT", badgeClass: "badge-red",
        title_ko: "깨뜨려 보기: 서명 수집 후 선적 서류 해시 교체 정산",
        title_en: "Break It: Swap shipping docs after collecting 2 signatures",
        body_ko: "서명에 선적 서류 해시가 묶여 있지 않아, 결재자 2명의 서명을 받은 뒤 서류를 교체해도 그대로 정산되는 취약점을 재현했습니다.",
        body_en: "Reproduced an exploit where shipping documents are swapped post-approval without invalidating collected signatures.",
        file: "test/TradeEscrow.t.sol", status: "test_Exploit_ PASS", statusClass: "badge-red",
        code: `function test_Exploit_SwapDocsAfterApproval() public {
    bytes[] memory sigs = collectTwoApprovals(tradeId, amount);
    escrowV1.updateShippingDocHash(tradeId, forgedDocHash);
    // Settlement still succeeds with forged shipping docs!
    escrowV1.settle(tradeId, sigs);
}`
      },
      {
        badge: "STEP 04 · FIX & LIMIT", badgeClass: "badge-green",
        title_ko: "수정: EIP-712 서명 구조체에 docHash와 deadline 바인딩",
        title_en: "Fix: Bind docHash & deadline into EIP-712 typed data",
        body_ko: "선적 서류 해시(docHash)와 거래 기한을 EIP-712 서명 데이터에 포함시켜 서류 변경 시 기존 서명이 즉시 무효화되도록 수정했습니다.",
        body_en: "Bound docHash and deadline directly into the EIP-712 digest so any document modification invalidates prior signatures.",
        file: "src/TradeEscrow_v2.sol", status: "20/20 TESTS PASS", statusClass: "badge-green",
        code: `bytes32 constant APPROVAL_TYPEHASH = keccak256(
    "Approval(uint256 tradeId,uint256 amount,bytes32 docHash,uint256 deadline)"
);`
      }
    ]
  },
  sec: {
    repo: "sec-tsv-tokenized-stock-lab · 13 tests",
    steps: [
      {
        badge: "STEP 01 · RULE", badgeClass: "badge-blue",
        title_ko: "규칙: SEC 토큰화 주식 면제 조건의 일일 거래 한도 준수",
        title_en: "Rule: Enforce daily transfer cap from SEC TSV exemption",
        body_ko: "기사에서 다룬 SEC 토큰화 주식 면제 조건 4가지 중 '계정당 일일 전송 한도' 규칙을 컨트랙트로 옮겼습니다.",
        body_en: "Translated 4 SEC tokenized stock exemption rules from news coverage, focusing on per-account daily transfer caps.",
        file: "SPEC_SEC_TSV.md", status: "RULE DEFINED", statusClass: "badge-blue",
        code: `// SEC TSV Exemption Condition
// Daily outgoing volume per investor <= DAILY_LIMIT`
      },
      {
        badge: "STEP 02 · NAIVE CODE", badgeClass: "badge-neutral",
        title_ko: "초기 구현: transfer()에만 일일 한도 체크 작성",
        title_en: "Initial Version: Enforce daily cap only in transfer()",
        body_ko: "직접 전송 경로인 transfer() 함수만 오버라이드해 일일 누적 전송량을 체크했습니다.",
        body_en: "Overrode only transfer() to track and cap daily outgoing volume.",
        file: "src/TSVStock_v1.sol", status: "VULNERABLE", statusClass: "badge-amber",
        code: `function transfer(address to, uint256 amount) public override returns (bool) {
    _checkDailyLimit(msg.sender, amount);
    return super.transfer(to, amount);
}
// transferFrom() left untouched!`
      },
      {
        badge: "STEP 03 · EXPLOIT", badgeClass: "badge-red",
        title_ko: "깨뜨려 보기: transferFrom() 경로로 일일 한도의 40배 체결",
        title_en: "Break It: Bypass cap by 40x via transferFrom()",
        body_ko: "approve() 후 transferFrom()을 호출하면 transfer()의 한도 검사를 완전히 우회해 하루 한도의 40배가 한 번에 체결되는 것을 테스트로 증명했습니다.",
        body_en: "Demonstrated that approve + transferFrom bypasses the transfer() cap completely, settling 40x the daily limit.",
        file: "test/TSVStock.t.sol", status: "test_Exploit_ PASS", statusClass: "badge-red",
        code: `function test_Exploit_TransferFromBypassesCap40x() public {
    vm.prank(investor);
    stockV1.approve(spender, DAILY_LIMIT * 40);

    vm.prank(spender);
    stockV1.transferFrom(investor, counterparty, DAILY_LIMIT * 40);
    assertEq(stockV1.balanceOf(counterparty), DAILY_LIMIT * 40);
}`
      },
      {
        badge: "STEP 04 · FIX & LIMIT", badgeClass: "badge-green",
        title_ko: "수정: 공통 내부 훅에서 모든 전송 경로 일괄 통제",
        title_en: "Fix: Centralize daily cap enforcement in _update()",
        body_ko: "transfer와 transferFrom 모두 거치는 내부 훅에서 일일 한도를 강제하고, 다계정 분할 우회(Sybil) 한계를 test_Limit_으로 기록했습니다.",
        body_en: "Moved cap enforcement into the unified _update() hook and documented multi-wallet Sybil splitting in test_Limit_.",
        file: "src/TSVStock_v2.sol", status: "13/13 TESTS PASS", statusClass: "badge-green",
        code: `function _update(address from, address to, uint256 value) internal override {
    if (from != address(0) && to != address(0)) {
        _checkDailyLimit(from, value);
    }
    super._update(from, to, value);
}`
      }
    ]
  }
};

const REPOS = [
  {
    id: "stock-order", category: "topic", domain: "BROKERAGE · ORDER", date: "2026.12",
    title: "Stock Order & Settlement Lab",
    summary_ko: "증권사 주문 시스템을 Spring Boot로 만든 저장소. 주문 접수, 호가창 매칭(가격 우선, 시간 우선), 정정과 취소, T+2 결제까지.",
    summary_en: "A brokerage order system in Spring Boot: order entry, price-time priority matching, modify and cancel, and T+2 settlement.",
    exploit_ko: "계좌 잠금을 빼면 50만 원 계좌에서 10만 원 매수 10개가 전부 접수됨. 처음 테스트는 같은 종목이라 종목 잠금이 대신 막아 줘서 잠금을 빼도 통과했음.",
    exploit_en: "Without the account lock, ten 100,000 KRW buys all pass on a 500,000 KRW account. The first test used one stock, so the stock lock hid the missing account lock.",
    fix_ko: "계좌 행 FOR UPDATE 잠금, 체결 때는 돈과 주식을 묶어 두고 결제일에 이동. Redis 현재가·중복 주문키, OutboxEvent 저장 및 미발행 행 재전송(publishPending)으로 Kafka 체결 통보 유실 방지.",
    fix_en: "Row lock on the account, hold cash and shares until T+2 settlement, Redis for price and idempotency keys, and transactional OutboxEvent with crash-recovery republishing to Kafka.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Kafka"], tests: "✓ 27 tests",
    url: "https://github.com/Andrewpark-hub/stock-order-settlement-lab"
  },
  {
    id: "krws", category: "topic", domain: "STABLECOIN", date: "2026.11 ~",
    title: "KRW Stablecoin Lab (KRWS)",
    summary_ko: "원화 스테이블코인을 발행사 입장에서 9단계로 나눠 구현 중 (7단계 웹 화면과 Sepolia 배포 완료, 8단계는 지급준비 검증과 여러 기관의 발행 승인까지).",
    summary_en: "Implementing a KRW stablecoin from the issuer's side in 9 stages (Stage 7 web dashboard and Sepolia deployment complete, Stage 8 so far covers reserve checks and issuance approval by the bank and the issuer).",
    exploit_ko: "미인증 주소 2차 전송(3단계), 비동결 지갑 즉시 소각(4단계), 키 탈취범의 발행 한도 상향(5단계), 한 사람이 두 번 승인하는 멀티시그(6단계) 취약점 등을 단계별로 재현.",
    exploit_en: "Reproduced unverified secondary transfers (S3), unfrozen burn (S4), stolen-key cap escalation (S5), and double approval by one signer (S6).",
    fix_ko: "_update 양측 KYC·동결 검사, 7일 대기 후 소각, 상수 한도(1억) 및 감사인 전용 unpause 분리, 승인자 기록하는 3명 중 2명 멀티시그.",
    fix_en: "Enforced _update KYC/freeze hooks, 7-day burn timelock, constant 100M cap, auditor-only unpause, and a 2-of-3 multisig that records each approver.",
    tech: ["Solidity", "Foundry", "OpenZeppelin", "Spring Boot"], tests: "✓ 219 tests",
    url: "https://github.com/Andrewpark-hub/krw-stablecoin-lab"
  },
  {
    id: "sto-backoffice", category: "topic", domain: "STO BACKOFFICE", date: "2026.11",
    title: "Tokenized Stock Backoffice",
    summary_ko: "Spring Boot 서버가 web3j로 토큰증권 컨트랙트를 호출하는 발행사 백오피스. 투자자 명부는 DB에, 잔고는 온체인에 두고 배당 지급 명세 생성.",
    summary_en: "Issuer backoffice where Spring Boot calls STO contracts via web3j, reconciling off-chain registry DB with on-chain balances for dividends.",
    exploit_ko: "온체인 잔고 스냅샷 시점과 오프체인 투자자 명부 동기화 불일치 시 배당 오지급 리스크 점검.",
    exploit_en: "Checked dividend misallocation risk between off-chain investor registry and on-chain balance snapshots.",
    fix_ko: "배당 기준일 블록 기준으로 온체인 잔고와 DB 명부를 결합하고, 마지막 동기화 블록 커서(EventSyncCursor)를 저장해 새 Transfer 이벤트만 증분 이어 읽기 구현.",
    fix_en: "Deterministic record-date dividend reconciliation in Spring Boot + web3j + Anvil, with persisted EventSyncCursor for incremental Transfer log syncing.",
    tech: ["Java", "Spring Boot", "web3j", "Anvil"], tests: "✓ 10 tests",
    url: "https://github.com/Andrewpark-hub/tokenized-stock-backoffice-lab"
  },
  {
    id: "kgold-escrow", category: "topic", domain: "TRADE ESCROW", date: "2026.10",
    title: "K-Gold Trade Escrow Lab",
    summary_ko: "수입사 결재선 3명 중 2명 서명 시 수출사에게 정산되는 B2B 무역 에스크로.",
    summary_en: "2-of-3 multisig importer approval trade escrow settling K-Gold to the exporter.",
    exploit_ko: "서명 수집 후 선적 서류를 교체해도 기존 서명으로 그대로 정산되는 취약점 발견.",
    exploit_en: "Swapping shipping documents after collecting signatures still permitted settlement.",
    fix_ko: "EIP-712 서명 구조체에 선적 서류 해시를 포함시켜 서류 변조 시 서명을 즉시 무효화.",
    fix_en: "Bound shipping document hash directly into EIP-712 typed signature payloads.",
    tech: ["Solidity", "Foundry", "EIP-712"], tests: "✓ 20 tests",
    url: "https://github.com/Andrewpark-hub/kgold-trade-escrow-lab"
  },
  {
    id: "kgold-breaker", category: "topic", domain: "RWA · RESERVE", date: "2026.10",
    title: "K-Gold Reserve Breaker Lab",
    summary_ko: "금 담보 토큰의 발행 한도, 보유고 증명(Proof of Reserve), 회로차단기(Circuit Breaker) 구현.",
    summary_en: "Mint caps, Proof of Reserve verification, and Circuit Breaker for a gold-backed B2B token.",
    exploit_ko: "오래된(Stale) 보유고 증명 데이터를 기반으로 초과 발행이 가능한 시나리오 검증.",
    exploit_en: "Tested over-minting risks when Proof of Reserve attestations become stale.",
    fix_ko: "보유고 증명이 24시간 초과 미갱신 시 발행을 자동 중단하는 회로차단기 적용.",
    fix_en: "Implemented an automatic circuit breaker halting minting if reserve proof is older than 24h.",
    tech: ["Solidity", "Foundry"], tests: "✓ 25 tests",
    url: "https://github.com/Andrewpark-hub/kgold-reserve-breaker-lab"
  },
  {
    id: "zk-freeze", category: "topic", domain: "ZK · RESEARCH", date: "2026.10",
    title: "Stablecoin Freeze ZK Lab",
    summary_ko: "논문 주제인 스테이블코인 동결 절차에 커밋-리빌과 Groth16 영지식 증명을 적용한 실험 저장소.",
    summary_en: "Commit-Reveal and Groth16 ZK proof implementation backing the KSDI 2026 stablecoin freeze paper.",
    exploit_ko: "초기 회로에서 유효한 증명을 복사해 다른 주소를 동결할 수 있는 취약점 발견.",
    exploit_en: "Initial circuit allowed replaying a valid proof to freeze an unrelated target address.",
    fix_ko: "대상 주소 바인딩 및 널러파이어 제약 조건을 회로에 추가해 15개 테스트 통과.",
    fix_en: "Bound target address and nullifier constraints in Circom circuit; 15 tests passing.",
    tech: ["Circom", "snarkjs", "Solidity"], tests: "✓ 15 tests",
    url: "https://github.com/Andrewpark-hub/stablecoin-freeze-zk-lab"
  },
  {
    id: "sec-tsv", category: "topic", domain: "REGULATION · STO", date: "2026.09",
    title: "SEC TSV Tokenized Stock Lab",
    summary_ko: "SEC 토큰화 주식 면제 조건 4개를 문장 그대로 옮긴 버전과 취약점 수정 버전을 비교.",
    summary_en: "Comparing naive vs. hardened implementations of 4 SEC tokenized stock exemption rules.",
    exploit_ko: "transferFrom 경로를 통해 일일 거래 한도의 40배가 한 번에 체결되는 우회 확인.",
    exploit_en: "transferFrom path bypassed daily transfer limits by 40x.",
    fix_ko: "모든 토큰 이동이 거치는 공통 훅에서 일일 한도를 강제하도록 리팩토링.",
    fix_en: "Centralized daily cap checks inside the unified transfer hook.",
    tech: ["Solidity", "Foundry"], tests: "✓ 13 tests",
    url: "https://github.com/Andrewpark-hub/sec-tsv-tokenized-stock-lab"
  },
  {
    id: "kgold-nft", category: "meetup", domain: "KISA #30 · NFT", date: "2026.11",
    title: "K-Gold Bar Receipt NFT",
    summary_ko: "수업 NFT 구조를 실물 금괴 보관증으로 확장하고 Sepolia 테스트넷에 배포.",
    summary_en: "Extended a class NFT into a physical gold bar receipt with KYC & redemption, deployed to Sepolia.",
    exploit_ko: "동일 일련번호의 금괴에 보관증 NFT가 중복 발급되는 문제 발견.",
    exploit_en: "Discovered duplicate receipt NFT minting for the same physical gold bar serial number.",
    fix_ko: "일련번호 유니크 매핑, KYC 검증, 실물 인출(소각) 로직을 추가하고 22개 테스트 검증.",
    fix_en: "Added serial uniqueness mapping, KYC gating, and burn-on-redemption with 22 tests.",
    tech: ["Solidity", "Foundry", "React"], tests: "✓ 22 tests · Sepolia",
    url: "https://github.com/Andrewpark-hub/kgold-bar-receipt-nft"
  },
  {
    id: "audit-lab", category: "meetup", domain: "KISA #22 · AUDIT", date: "2026.09",
    title: "Smart Contract Audit Lab",
    summary_ko: "취약점 5종을 공격 컨트랙트와 수정 컨트랙트 쌍으로 구현하고 Slither 탐지 범위를 비교.",
    summary_en: "Paired exploit and patched contracts for 5 vulnerability classes, benchmarking Slither's blind spots.",
    exploit_ko: "정적 분석기(Slither)가 비즈니스 로직 기반 취약점을 놓치는 케이스를 표로 정리.",
    exploit_en: "Documented specific business-logic flaws missed by Slither static analysis.",
    fix_ko: "각 취약점별 공격 재현 테스트와 패치 버전 검증 테스트 10건 작성.",
    fix_en: "Authored 10 paired exploit reproduction and patch verification tests.",
    tech: ["Solidity", "Slither"], tests: "✓ 10 tests",
    url: "https://github.com/Andrewpark-hub/smart-contract-audit-lab"
  },
  {
    id: "wallet-lab", category: "meetup", domain: "KISA #21 · WALLET", date: "2026.09",
    title: "Multichain Wallet Lab",
    summary_ko: "니모닉에서 EVM 주소 도출까지 라이브러리 없이 직접 구현하고 EIP-1559 트랜잭션을 단계별로 조립·서명.",
    summary_en: "Derived EVM addresses from mnemonics without high-level libraries and manually assembled EIP-1559 transactions.",
    exploit_ko: "서명 직렬화(RLP)와 체인 ID(EIP-155) 누락 시 리플레이 위험 학습.",
    exploit_en: "Studied RLP serialization and replay protection via chain ID binding.",
    fix_ko: "키 파생부터 원시 트랜잭션 서명까지 독립 스크립트로 검증 완료.",
    fix_en: "Verified end-to-end key derivation and raw EIP-1559 signing via standalone scripts.",
    tech: ["Node.js", "ethers.js"], tests: "scripts",
    url: "https://github.com/Andrewpark-hub/multichain-wallet-lab"
  },
  {
    id: "indy-did", category: "meetup", domain: "KISA #20 · DID", date: "2026.09",
    title: "Indy DID Credential Demo",
    summary_ko: "로컬 Hyperledger Indy 네트워크를 Docker로 구동해 DID 등록, 증명서 발급, 검증 흐름 실습.",
    summary_en: "Ran a local Hyperledger Indy network in Docker to practice DID registration, issuance, and verification.",
    exploit_ko: "발급자-보유자-검증자 간 신뢰 트라이앵글과 스키마/정의 불일치 오류 점검.",
    exploit_en: "Verified issuer-holder-verifier trust triangle and schema mismatch handling.",
    fix_ko: "Docker 기반 재현 가능한 로컬 DID 검증 파이프라인 스크립트 구성.",
    fix_en: "Packaged reproducible Docker-based DID issuance and proof verification scripts.",
    tech: ["Python", "Hyperledger Indy", "Docker"], tests: "scripts",
    url: "https://github.com/Andrewpark-hub/indy-did-credential-demo"
  }
];

const TIMELINE = [
  { period: "2026.12 – 2027.03", active: true, title_ko: "SeSAC 영등포 AI 핀테크 서비스 기획자 양성과정 3기", title_en: "SeSAC Yeongdeungpo · AI Fintech Service Planner (3rd)", desc_ko: "서울시 청년취업사관학교 420시간 과정. 핀테크 서비스 기획, 데이터 분석, 피그마 및 기업 연계 프로젝트.", desc_en: "420-hour Seoul Metropolitan program covering fintech product planning, data analysis, Figma, and industry projects." },
  { period: "2026.11 – 현재", active: true, title_ko: "과방 (Gwabang) 창업 · 운영", title_en: "Founder & Builder · Gwabang", desc_ko: "재학생 인증 전국 대학생 커뮤니티 1인 기획·개발·마케팅. 웹 & iOS App Store 출시.", desc_en: "Solo-founded student-verified university community live on Web and iOS App Store." },
  { period: "2026.11 – 12", active: false, title_ko: "iM뱅크 미래내일 일경험 프로젝트형 1기", title_en: "iM Bank Work Experience Program (Project Track)", desc_ko: "AI 트렌드세터(8주, 4인 팀). 청년 혜택 기능 기획, '오늘 내 돈' 웹 MVP 개발, 'AI 카드 꾸미기' 웹 MVP 개발 참여.", desc_en: "AI Trendsetter, 8 weeks, team of four. Planned the youth-benefit feature, built the 'Today's Money' web MVP, and helped build an AI card design MVP." },
  { period: "2026.07 – 현재", active: true, title_ko: "순천향대 핀테크랩 학부연구생", title_en: "Undergraduate Researcher · SCH Fintech Lab", desc_ko: "KSDI 2026 추계학술대회 우수논문상 수상(1저자, 스테이블코인 동결 절차) 및 대학(원)생 아이디어 공모전 최우수상 수상(Verify the Caller). 블록체인·STO 세미나 참여.", desc_en: "Won both the Excellent Paper Award (1st Author, stablecoin freeze security) and Student Idea Contest Top Excellence Award (Verify the Caller) at KSDI 2026 Fall." },
  { period: "2026.09, 11", active: false, title_ko: "KISA 블록체인 밋업데이 #20–22, #30 수료", title_en: "KISA Blockchain Meetup Day #20–22, #30", desc_ko: "한국인터넷진흥원 DID / Wallet / 스마트 컨트랙트 보안 / NFT 과정 수료.", desc_en: "Completed KISA intensive tracks on DID, Wallet internals, Security Auditing, and NFTs." },
  { period: "2025.02 – 2026.08", active: false, title_ko: "육군 병장 만기 전역", title_en: "Republic of Korea Army · Sergeant", desc_ko: "모범분대장 표창, 화랑훈련 유공 표창.", desc_en: "Awarded Model Squad Leader and Hwarang Exercise Commendations." },
  { period: "2025.03 –", active: false, title_ko: "순천향대학교 컴퓨터소프트웨어공학과", title_en: "Soonchunhyang University · Computer Software Eng.", desc_ko: "3학년 재학, 경제금융학과 복수전공.", desc_en: "3rd year; double majoring in Economics & Finance." },
  { period: "2023.03 – 2025.02", active: false, title_ko: "평택대학교 융합소프트웨어학과 (편입 전)", title_en: "Pyeongtaek University · Convergence Software", desc_ko: "학점 4.08 / 4.5, CT경진대회 3등 (신입생용 AI 챗봇).", desc_en: "GPA 4.08 / 4.5; 3rd Place at CT Competition (AI chatbot for freshmen)." }
];

const PROPOSALS = [
  { title_ko: "Verify the Caller — 금융회사 직원 확인 서비스 (ZK)", title_en: "Verify the Caller — ZK Staff Verification for Financial Firms", meta: "2026.12 · KSDI 아이디어 공모전 최우수상 (디지털 보안·블록체인)", desc_ko: "명단은 각 금융사에 두고 요약값(Merkle Root, 8,192명 깊이 13)만 공동 체인에 게시. 6자리 일회용 숫자와 Poseidon 영지식 증명으로 사칭·릴레이 투자사기를 막는 구조 설계(확인 1건당 체인 기록 0건).", desc_en: "KSDI 2026 Top Excellence Award. Uses consortium Merkle roots (8,192 staff, depth 13), 6-digit challenges, and Poseidon ZK proofs to stop impersonation scams with zero on-chain writes per check." },
  { title_ko: "Local-Link (지역 상가 STO)", title_en: "Local-Link (Commercial Real Estate STO)", meta: "2026.09 ~ · 캡스톤 단독 · 28p", desc_ko: "대구 동성로 공실 상가를 토큰증권으로 분할 투자하는 신탁 구조와 배당 검증 방식 설계.", desc_en: "Trust structure and dividend verification design for fractional STO investment in vacant commercial real estate." },
  { title_ko: "K-Gold B2B 정산 시스템 설계", title_en: "K-Gold B2B Settlement Design", meta: "2026.09 · 핀테크 아이디어 공모전", desc_ko: "금 1g 담보 토큰의 보유고 증명·회로차단기·무역 에스크로 설계. 이후 2개 랩으로 직접 코드 구현.", desc_en: "End-to-end spec for 1g gold-backed B2B settlement, later implemented in two Solidity labs." },
  { title_ko: "전세지킴체인", title_en: "Jeonse Guard Chain", meta: "2026.10 · 사회문제 해결 챌린지", desc_ko: "보증금 에스크로와 등기 권리 변동 감시를 결합한 전세사기 예방 플랫폼 및 앱 프로토타입 4종.", desc_en: "Deposit escrow and registry-change monitoring platform with 4 app UI prototypes." },
  { title_ko: "위험지갑 인텔리전스", title_en: "Risky Wallet Intelligence", meta: "2026.09–10 · KISA 정책 제안", desc_ko: "피싱 지갑 온체인 분석 결과를 거래소·금융권·수사기관과 조기 공유하는 협력 체계 제안.", desc_en: "Cross-institution on-chain intelligence sharing framework for early phishing wallet detection." }
];

const NOTES = [
  { date: "12.08", tag: "Order System", ko: "스테이블코인만 만들다가 증권사 주문 시스템을 짜 보면 어디서 막힐까", en: "What happens when someone who only built stablecoins writes a brokerage order system" },
  { date: "11.29", tag: "ZK & Gas", ko: "스테이블코인 동결 절차를 네 가지로 만들어 보면 가스는 얼마나 더 들까", en: "How much more gas a safer stablecoin freeze costs, built four ways" },
  { date: "11.25", tag: "KRWS", ko: "원화 스테이블코인을 발행사 입장에서 직접 만들어 보면 어디서 막힐까", en: "Where it gets stuck when you build a KRW stablecoin as the issuer" },
  { date: "11.07", tag: "RWA NFT", ko: "수업에서 만든 NFT를 금괴 보관증으로 바꾸면 어디가 깨질까", en: "What breaks when you turn a class NFT into a gold bar receipt" },
  { date: "11.01", tag: "STO Server", ko: "컨트랙트가 끝났는데 발행사에게 서버가 왜 필요할까", en: "Why an issuer still needs a server after the contract is done" },
  { date: "10.28", tag: "Escrow", ko: "무역 에스크로를 만들며 본 \"기한 규칙이 누구에게 유리한가\"", en: "Who a deadline rule favors, from building a trade escrow" }
];

// State
let lang = "ko";
try {
  if (localStorage.getItem("lang") === "en") lang = "en";
} catch (e) {}

let activeCase = "krws";
let activeStep = 0;
let activeFilter = "all";
let searchQuery = "";

function isDarkTheme() {
  const attr = document.documentElement.dataset.theme;
  if (attr === "dark") return true;
  if (attr === "light") return false;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function syncThemeIcons() {
  const dark = isDarkTheme();
  document.getElementById("iconSun").classList.toggle("hidden", !dark);
  document.getElementById("iconMoon").classList.toggle("hidden", dark);
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
  });
  document.getElementById("langToggle").textContent = lang === "ko" ? "EN" : "KO";
  renderStep();
  renderRepos();
  renderTimeline();
  renderProposals();
  renderNotes();
}

function renderStep() {
  const c = CASES[activeCase];
  const s = c.steps[activeStep];
  const badge = document.getElementById("stepBadge");
  badge.textContent = s.badge;
  badge.className = "badge mono " + s.badgeClass;

  document.getElementById("stepTitle").textContent = lang === "ko" ? s.title_ko : s.title_en;
  document.getElementById("stepBody").textContent = lang === "ko" ? s.body_ko : s.body_en;
  document.getElementById("stepRepoLabel").textContent = c.repo;
  document.getElementById("codeFilename").textContent = s.file;

  const status = document.getElementById("codeStatus");
  status.textContent = s.status;
  status.className = "badge mono " + s.statusClass;
  document.getElementById("codeBlock").textContent = s.code;

  const borderColors = ["var(--blue)", "var(--text-2)", "var(--red)", "var(--green)"];
  document.querySelectorAll(".step-tab").forEach((btn, idx) => {
    const active = idx === activeStep;
    btn.classList.toggle("active", active);
    btn.style.borderBottomColor = active ? borderColors[idx] : "transparent";
  });
}

function renderRepos() {
  const grid = document.getElementById("repoGrid");
  const q = searchQuery.trim().toLowerCase();
  const filtered = REPOS.filter((r) => {
    const matchCat = activeFilter === "all" || r.category === activeFilter;
    const matchQ =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.domain.toLowerCase().includes(q) ||
      r.tech.some((t) => t.toLowerCase().includes(q)) ||
      r.summary_ko.toLowerCase().includes(q) ||
      r.summary_en.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1; padding:48px 0; text-align:center; color:var(--text-3); font-size:14px;">No matching repositories found.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (r) => `
    <article data-repo="${r.id}" class="card card-interactive repo-card">
      <div>
        <div class="card-top-row">
          <span class="mono" style="font-size:11px; font-weight:500; color:var(--blue-text);">${r.domain}</span>
          <span class="mono" style="font-size:11px; color:var(--text-3);">${r.date}</span>
        </div>
        <div class="repo-title-row">
          <h3 class="repo-title">${r.title}</h3>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity:0.45; flex-shrink:0; margin-top:3px;"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </div>
        <p class="card-desc" style="font-size:13.5px;">${lang === "ko" ? r.summary_ko : r.summary_en}</p>
      </div>
      <div class="card-footer">
        <div class="tag-list">
          ${r.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
        <span class="badge mono ${r.tests.startsWith("✓") ? "badge-green" : "badge-neutral"}">${r.tests}</span>
      </div>
    </article>`
    )
    .join("");

  grid.querySelectorAll(".repo-card").forEach((card) => {
    card.addEventListener("click", () => openRepoModal(card.getAttribute("data-repo")));
  });
}

function openRepoModal(id) {
  const r = REPOS.find((x) => x.id === id);
  if (!r) return;
  document.getElementById("mCategory").textContent = `${r.domain} · ${r.date} · ${r.tests}`;
  document.getElementById("mTitle").textContent = r.title;
  document.getElementById("mSummary").textContent = lang === "ko" ? r.summary_ko : r.summary_en;
  document.getElementById("mExploit").textContent = lang === "ko" ? r.exploit_ko : r.exploit_en;
  document.getElementById("mFix").textContent = lang === "ko" ? r.fix_ko : r.fix_en;
  document.getElementById("mTags").innerHTML = r.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("");
  document.getElementById("mLink").href = r.url;
  document.getElementById("repoModal").classList.add("open");
}

function closeRepoModal() {
  document.getElementById("repoModal").classList.remove("open");
}

function renderTimeline() {
  document.getElementById("timelineList").innerHTML = TIMELINE.map(
    (item) => `
    <div class="timeline-item">
      <div class="timeline-period">
        <span class="tl-dot ${item.active ? "active" : "past"}"></span>
        <span>${item.period}</span>
      </div>
      <div>
        <div class="timeline-title">${lang === "ko" ? item.title_ko : item.title_en}</div>
        <p class="timeline-desc">${lang === "ko" ? item.desc_ko : item.desc_en}</p>
      </div>
    </div>`
  ).join("");
}

function renderProposals() {
  document.getElementById("proposalList").innerHTML = PROPOSALS.map(
    (p) => `
    <div class="proposal-item">
      <div class="proposal-title">${lang === "ko" ? p.title_ko : p.title_en}</div>
      <p class="proposal-desc">${lang === "ko" ? p.desc_ko : p.desc_en}</p>
      <div class="proposal-meta">${p.meta}</div>
    </div>`
  ).join("");
}

function renderNotes() {
  document.getElementById("notesList").innerHTML = NOTES.map(
    (n) => `
    <a href="https://www.linkedin.com/in/jungun-park-975ab1323/recent-activity/all/" target="_blank" rel="noopener" class="note-row">
      <div class="note-left">
        <span class="note-date">2026.${n.date}</span>
        <span class="note-title">${lang === "ko" ? n.ko : n.en}</span>
      </div>
      <div class="note-right">
        <span class="badge badge-neutral mono">${n.tag}</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity:0.45;"><path d="M7 17 17 7M7 7h10v10"/></svg>
      </div>
    </a>`
  ).join("");
}

// Event Listeners
document.getElementById("langToggle").addEventListener("click", () => {
  lang = lang === "ko" ? "en" : "ko";
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {}
  applyI18n();
});

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = isDarkTheme() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
  syncThemeIcons();
});

document.querySelectorAll("#caseSwitcher button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#caseSwitcher button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCase = btn.getAttribute("data-case");
    activeStep = 0;
    renderStep();
  });
});

document.querySelectorAll(".step-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeStep = Number(btn.getAttribute("data-step"));
    renderStep();
  });
});

document.getElementById("prevStep").addEventListener("click", () => {
  activeStep = (activeStep + 3) % 4;
  renderStep();
});

document.getElementById("nextStep").addEventListener("click", () => {
  activeStep = (activeStep + 1) % 4;
  renderStep();
});

document.querySelectorAll("#repoFilters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#repoFilters button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.getAttribute("data-filter");
    renderRepos();
  });
});

document.getElementById("repoSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderRepos();
});

document.getElementById("mClose").addEventListener("click", closeRepoModal);
document.getElementById("repoModal").addEventListener("click", (e) => {
  if (e.target.id === "repoModal") closeRepoModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeRepoModal();
});

// Init
syncThemeIcons();
applyI18n();
