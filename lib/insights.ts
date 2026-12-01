export type InsightArticle = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** 내용을 수정한 날짜(YYYY-MM-DD). 사이트맵 lastmod에 사용합니다. */
  updated?: string;
  category: string;
};

export const insights: InsightArticle[] = [
  {
    slug: "crypto-tax-scope-virtual-asset",
    title: "과세 대상 가상자산은 어디까지? — NFT·게임 아이템·스테이블코인·포인트 구분 정리",
    description:
      "2029년 과세 대상은 가상자산이용자보호법 제2조 제1호의 가상자산입니다. 법이 정한 정의와 제외 대상, NFT가 가상자산이 되는 기준, 스테이블코인·게임 아이템·포인트·토큰증권의 구분을 법령 기준으로 정리했습니다.",
    date: "2026-10-16",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "nts-crypto-tax-notice-november-2026",
    title: "국세청 \"가상자산 과세 고시 11월 준비\" — 국정감사에서 나온 과세 기준 발언 정리",
    description:
      "2026년 10월 13일 국세청 국정감사에서 국세청장은 가상자산 과세 기준을 담은 고시를 11월쯤 발표할 수 있도록 준비 중이라고 밝혔습니다. 스테이킹·에어드롭에 대한 입장과 투자자가 확인할 일정을 정리했습니다.",
    date: "2026-10-15",
    updated: "2026-12-01",
    category: "이슈",
  },
  {
    slug: "unregistered-exchange-block-2026",
    title: "쿠코인·MEXC 등 미신고 거래소 27곳 접속 차단 — 내 코인과 거래 기록은 어떻게 할까",
    description:
      "2026년 10월 13일 금융정보분석원은 미신고 가상자산사업자 웹사이트 27곳의 국내 접속 차단을 발표했습니다. 무엇이 바뀌었는지, 이용자가 지금 확인할 것과 2029년 세금 신고를 위해 챙겨둘 기록을 정리했습니다.",
    date: "2026-10-14",
    updated: "2026-12-01",
    category: "이슈",
  },
  {
    slug: "crypto-lending-income-tax",
    title: "코인 빌려주고 받은 이자(렌딩)도 세금 낼까? — 가상자산 대여소득 과세 정리",
    description:
      "2029년부터 과세되는 가상자산소득에는 코인을 양도한 소득뿐 아니라 대여해서 받은 소득도 포함됩니다. 대여소득의 계산 방법, 양도소득과 합산되는 구조, 아직 기준이 정해지지 않은 부분을 정리했습니다.",
    date: "2026-10-13",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-exchange-tax-reporting",
    title: "거래소는 국세청에 내 코인 거래를 어떻게 보고할까 — 거래명세서·거래집계표 제출 일정 정리",
    description:
      "2029년 1월 1일 거래분부터 국내 가상자산사업자는 거래명세서와 거래집계표를 국세청에 제출합니다. 누가, 무엇을, 언제 제출하는지와 투자자가 알아둘 점을 소득세법 제164조의4 기준으로 정리했습니다.",
    date: "2026-10-10",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-year-end-market-price",
    title: "2028년 12월 31일 '시가'는 어떻게 정해질까 — 의제취득가액 기준가격 계산법 정리",
    description:
      "의제취득가액 특례에 쓰이는 '2028년 12월 31일 당시의 시가'는 12월 31일 종가가 아니라 2029년 1월 1일 0시에 거래소가 공시한 가격입니다. 소득세법 시행령 제88조 기준으로 계산 방법과 지금 준비할 기록을 정리했습니다.",
    date: "2026-10-07",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-tax-calculation-examples",
    title: "코인 세금 계산 예시 5가지 — 소액 수익부터 손익통산·의제취득가액까지 상황별 정리",
    description:
      "코인 세금이 실제로 얼마나 나오는지 상황별 예시 5가지로 계산했습니다. 기본공제 이하 소액 수익, 수수료 반영, 여러 코인 손익통산, 의제취득가액 특례, 분할 매수 총평균법까지 단계별로 따라가 보세요.",
    date: "2026-10-01",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-tax-glossary",
    title: "코인 세금 용어 총정리 — 양도가액·취득가액·필요경비·과세표준 한 번에 이해하기",
    description:
      "코인 세금 계산에 나오는 용어를 계산 순서대로 정리했습니다. 양도가액, 취득가액, 필요경비, 소득금액, 기본공제, 과세표준, 세율까지 예시 계산과 함께 한 번에 이해할 수 있습니다.",
    date: "2026-09-30",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-inheritance-tax",
    title: "코인도 상속세 낸다 — 상속받은 코인, 세금 처리 방법 완벽 정리",
    description:
      "가상자산도 상속 재산에 포함되어 상속세 신고 대상입니다. 상속 후 매도 시 양도소득세도 발생하지만 이중과세는 아닙니다. 취득가액 처리, 신고 기한, 증여와의 차이를 정리했습니다.",
    date: "2026-09-29",
    updated: "2026-10-01",
    category: "세금",
  },
  {
    slug: "crypto-long-term-holding-tax",
    title: "코인은 오래 들고 있어도 세금 혜택 없다 — 장기보유와 세금의 관계",
    description:
      "부동산은 장기보유특별공제, 해외주식은 이월공제가 있지만 코인은 보유 기간이 아무리 길어도 세금 혜택이 없습니다. 소득세법 기준으로 명확히 정리했습니다.",
    date: "2026-09-28",
    category: "세금",
  },
  {
    slug: "crypto-wallet-transfer-tax",
    title: "내 지갑 간 코인 이전, 세금이 발생할까?",
    description:
      "거래소에서 개인 지갑으로 코인을 옮기거나, 내 지갑 두 개 사이에 전송해도 세금이 발생하지 않습니다. 세금이 생기는 시점은 '양도'뿐입니다. 지갑 이전과 양도의 차이, 주의사항을 정리했습니다.",
    date: "2026-09-27",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-no-acquisition-record",
    title: "취득가액 기록 없는 코인, 세금 어떻게 계산할까?",
    description:
      "코인 구매 기록이 없으면 취득가액을 0원으로 봐 세금이 폭탄이 될 수 있습니다. 거래소 내역 복구, 의제취득가액 특례 활용, 취득가 입증 방법을 단계별로 정리했습니다.",
    date: "2026-09-26",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-mining-tax",
    title: "코인 채굴(마이닝) 수익, 세금은 어떻게 낼까?",
    description:
      "채굴로 받은 코인은 채굴 시점 시가가 취득가액이 됩니다. 이후 매도할 때 그 차익에 22% 양도소득세가 붙습니다. 취득가액 기록 방법, 채굴 비용 공제, 전업 채굴자 사업소득 여부까지 정리했습니다.",
    date: "2026-09-25",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-spouse-tax-split",
    title: "코인 부부 명의 분산 — 기본공제 500만원으로 두 배 활용하는 방법",
    description:
      "기본공제 250만원은 '1인당' 적용됩니다. 배우자와 코인을 나눠 보유하면 공제를 500만원까지 활용할 수 있습니다. 계산 사례, 증여세 주의사항, 실행 조건을 정리했습니다.",
    date: "2026-09-24",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-vs-stock-tax",
    title: "코인과 주식 세금 차이 완벽 비교 — 세율·공제·이월공제까지",
    description:
      "코인과 주식은 같은 22% 세율이지만 세금 구조가 다릅니다. 국내 주식 소액주주는 양도세 면제, 해외주식은 3년 이월공제 가능, 코인은 이월공제 불가. 핵심 차이를 정리했습니다.",
    date: "2026-09-23",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-unrealized-gains",
    title: "코인 보유만 해도 세금이 붙을까? 미실현 수익 과세 여부 완벽 정리",
    description:
      "코인을 팔지 않고 보유만 하면 세금이 없습니다. 가상자산 양도소득세는 '실현주의'를 따라 매도·교환 시에만 과세됩니다. 미실현 수익의 과세 여부와 코인↔코인 스왑 주의사항을 정리했습니다.",
    date: "2026-09-22",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-basic-deduction",
    title: "코인 소액 투자자도 세금 내야 할까? 250만원 기본공제 완벽 정리",
    description:
      "가상자산 양도소득세에는 연 250만원 기본공제가 적용됩니다. 연간 수익이 250만원 이하라면 세금은 0원입니다. 기본공제 계산 방법, 손익통산과의 순서, 주의사항을 정리했습니다.",
    date: "2026-09-21",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-swap-tax",
    title: "코인을 다른 코인으로 바꾸면 세금이 발생할까?",
    description:
      "비트코인을 이더리움으로 교환하는 것도 세금 신고 대상입니다. 2029년부터 코인↔코인 스왑은 양도로 간주해 과세됩니다. 과세 기준, 계산 방법, DEX 처리까지 정리했습니다.",
    date: "2026-09-20",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-separate-taxation",
    title: "코인 소득은 분리과세다 — 연봉과 합산되지 않는 이유",
    description:
      "가상자산 양도소득세는 22% 분리과세입니다. 근로소득·사업소득과 합산되지 않아 연봉이 높아도 누진세가 적용되지 않습니다. 분리과세의 의미와 실제 절세 효과를 정리했습니다.",
    date: "2026-09-19",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-loss-carryforward",
    title: "코인 손실, 3년간 이월해 공제받는다 — 2029년 과세와 함께 도입되는 손실 이월공제",
    description:
      "2026년 11월 30일 국회 재경위가 의결한 소득세법 개정안에는 가상자산 손실을 최대 3년간 이월해 공제하는 제도가 담겼습니다. 적용 시점, 신고 방법, 연내 손익통산과의 차이를 정리했습니다.",
    date: "2026-09-18",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-health-insurance",
    title: "코인 수익이 많으면 건강보험료도 오른다",
    description:
      "2029년 코인 양도소득세 시행 후 지역가입자는 코인 수익이 건강보험료 산정에 포함될 수 있습니다. 직장가입자·지역가입자별 차이와 예상 추가 보험료를 정리했습니다.",
    date: "2026-09-17",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-tax-penalty",
    title: "코인 세금 신고 안 하면? 가산세·불이익 완벽 정리",
    description:
      "2029년부터 코인 세금을 신고하지 않으면 무신고 가산세(20%)와 납부지연 가산세가 붙습니다. 국세청이 거래 내역을 파악하는 방법과 미신고 시 불이익을 정리했습니다.",
    date: "2026-09-16",
    updated: "2026-12-01",
    category: "세금신고",
  },
  {
    slug: "coin-acquisition-cost-method",
    title: "코인 취득가액 계산법: 총평균법이란?",
    description:
      "같은 코인을 여러 번 나눠 샀다면 취득가액을 어떻게 계산할까요? 소득세법 시행령이 정한 총평균법의 계산 방식과 실제 사례를 정리했습니다.",
    date: "2026-09-15",
    category: "세금",
  },
  {
    slug: "overseas-exchange-tax",
    title: "바이낸스·바이비트 해외 거래소 코인도 세금 신고해야 할까?",
    description:
      "국내 거래소와 달리 해외 거래소는 거래 내역을 세무당국에 보고하지 않습니다. 그래도 세금 신고 의무는 있습니다. 신고 방법과 주의사항을 정리했습니다.",
    date: "2026-09-14",
    category: "세금신고",
  },
  {
    slug: "crypto-tax-filing-2027",
    title: "2029년 코인 세금 신고 방법 완벽 정리",
    description:
      "2029년부터 시작되는 가상자산 양도소득세, 어떻게 신고해야 할까요? 신고 방법, 기한, 필요 서류, 종합소득세와의 차이까지 정리했습니다.",
    date: "2026-09-13",
    updated: "2026-12-01",
    category: "세금신고",
  },
  {
    slug: "exchange-history-export",
    title: "업비트·빗썸 거래 내역 보관·추출 방법",
    description:
      "세금 신고를 위해 꼭 필요한 거래 내역, 언제 어떻게 내보내야 할까요? 업비트·빗썸 기준 CSV 추출 방법과 보관 요령을 정리했습니다.",
    date: "2026-09-12",
    updated: "2026-12-01",
    category: "신고 준비",
  },
  {
    slug: "transaction-fee-deduction",
    title: "거래 수수료, 세금에서 빼도 될까? 취득가 포함 방법 정리",
    description:
      "코인 매수·매도 시 발생하는 거래 수수료는 취득가액에 포함할 수 있습니다. 수수료 처리 방법, 취득가 계산 사례, 절세 포인트까지 정리했습니다.",
    date: "2026-09-11",
    category: "세금",
  },
  {
    slug: "staking-airdrop-tax",
    title: "스테이킹·에어드롭 수익, 세금 내야 할까?",
    description:
      "스테이킹 보상과 에어드롭으로 받은 코인도 2029년부터 세금 대상입니다. 과세 시점, 취득가액 계산법, 절세 포인트까지 정리했습니다.",
    date: "2026-09-10",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "loss-harvesting-timing",
    title: "연말 전에 일부러 손절해야 하는 이유",
    description:
      "손익통산 구조를 이해하면 연말 손절이 합법적인 절세 전략임을 알 수 있습니다. 손실 실현 타이밍, 재매수 방법, 사례 계산까지 정리했습니다.",
    date: "2026-09-09",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "crypto-gift-tax-strategy",
    title: "코인 증여 절세, 언제 얼마나 효과적인가",
    description:
      "증여 후 매도하면 수증자의 취득가액이 시가로 리셋되어 양도세를 줄일 수 있습니다. 관계별 공제 한도·증여세율·직접 매도와의 비교까지 사례 중심으로 정리했습니다.",
    date: "2026-09-08",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "deemed-acquisition-price-special",
    title: "의제취득가액 특례란? 계산 방법과 절세 전략",
    description:
      "2028년 12월 31일 시가를 취득가로 인정받는 의제취득가액 특례. 누가 혜택을 받고, 어떻게 계산하며, 어떤 증빙이 필요한지 사례 중심으로 정리했습니다.",
    date: "2026-09-07",
    updated: "2026-12-01",
    category: "세금",
  },
  {
    slug: "2027-capital-gains-tax",
    title: "2029년 가상자산 양도소득세 완벽 정리",
    description:
      "두 번의 연기 끝에 2029년 1월부터 시행되는 가상자산 양도소득세. 세율·기본공제·의제취득가액 특례까지 핵심만 정리했습니다.",
    date: "2026-09-06",
    updated: "2026-12-01",
    category: "세금",
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((a) => a.slug === slug);
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${year}년 ${parseInt(month)}월 ${parseInt(day)}일`;
}
