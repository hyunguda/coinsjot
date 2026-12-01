import { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/lib/insights";

export const metadata: Metadata = {
  title: "코인 손실, 3년간 이월해 공제받는다 — 2029년 과세와 함께 도입되는 손실 이월공제 | 코인 인사이트",
  description:
    "2026년 11월 30일 국회 재경위가 의결한 소득세법 개정안에는 가상자산 손실을 최대 3년간 이월해 공제하는 제도가 담겼습니다. 적용 시점, 신고 방법, 연내 손익통산과의 차이를 정리했습니다.",
  keywords:
    "코인 이월공제, 가상자산 손실 이월, 코인 손익통산, 가상자산 결손금, 코인 손실 처리",
  openGraph: {
    title: "코인 손실, 3년간 이월해 공제받는다 — 2029년 과세와 함께 도입되는 손실 이월공제",
    description:
      "가상자산 손실을 최대 3년간 이월해 공제하는 제도가 소득세법 개정안에 담겼습니다. 적용 시점과 신고 방법, 연내 손익통산과의 차이를 정리했습니다.",
    type: "article",
  },
  alternates: {
    canonical: "https://coinsjot.com/insights/crypto-loss-carryforward",
  },
};

const ARTICLE = {
  title: "코인 손실, 3년간 이월해 공제받는다 — 2029년 과세와 함께 도입되는 손실 이월공제",
  date: "2026-09-18",
  category: "세금",
};

export default function ArticleCryptoLossCarryforward() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* 브레드크럼 */}
      <nav className="text-sm text-gray-400 mb-8">
        <Link href="/insights" className="hover:text-blue-600 transition">
          코인 인사이트
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">{ARTICLE.category}</span>
      </nav>

      {/* 헤더 */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-700">
            {ARTICLE.category}
          </span>
          <span className="text-sm text-gray-400">{formatDate(ARTICLE.date)}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
          {ARTICLE.title}
        </h1>
        <p className="text-gray-500 text-lg leading-relaxed">
          이 글은 2026년 9월 처음 작성될 때 가상자산에는 이월공제가 없다고 정리했습니다.
          2026년 11월 정부가 과세를 2029년으로 미루면서 손실 이월공제 3년을 함께 도입하기로 했고,
          11월 30일 국회 재경위가 이를 담은 소득세법 개정안을 의결했습니다. 본회의 통과 전의 내용이므로
          확정되면 다시 갱신합니다.
        </p>
      </header>

      {/* 본문 */}
      <article className="space-y-10 text-gray-800">

        <section className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 text-sm leading-relaxed">
          <p className="font-bold text-yellow-900 mb-2">수정 안내 (2026년 12월 1일 기준)</p>
          <p className="text-yellow-900">
            기존 글은 이월공제가 없다는 전제였으나, 재경위 의결안에는 가상자산 결손금을 3년간 이월해
            공제하는 내용이 포함되었습니다. 본회의 의결과 공포 전까지는 확정이 아니므로, 계획을 세우실 때는
            최종 확정 여부를 확인하세요.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">이월공제란 무엇인가</h2>
          <p className="leading-relaxed mb-4">
            이월공제(결손금 이월)는 <strong>그해 발생한 손실을 다음 해 이후 수익에서
            빼줄 수 있는 제도</strong>입니다. 예를 들어 올해 2,000만원 손실을 봤다면,
            내년에 3,000만원 수익이 생겼을 때 그 손실분을 공제해 1,000만원에만
            세금을 매기는 방식입니다.
          </p>
          <p className="leading-relaxed">
            재경위 의결안에 따르면 가상자산 소득에서 <strong>필요경비가 총수입금액을 넘는 금액을
            결손금</strong>으로 보고, 발생한 과세기간 종료일부터 <strong>3년 이내에 끝나는
            과세기간</strong>의 소득금액을 계산할 때 먼저 발생한 결손금부터 공제합니다.
            결손금은 신고해야 하며, 과세표준 없이 결손금만 있는 경우에도 신고할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">구체적으로 어떤 의미인가</h2>
          <p className="leading-relaxed mb-6">
            의결안의 이월공제는 <strong>2029년 1월 1일이 속하는 과세기간의 결손금 발생분부터</strong> 적용됩니다.
            2028년까지는 과세 자체가 없으므로 그 기간의 손실은 공제받을 수 없습니다. 아래 두 상황을 비교하면
            차이가 분명해집니다. (예시이며 수수료 등은 생략했습니다.)
          </p>

          <div className="space-y-4">
            <div className="rounded-xl border border-blue-200 overflow-hidden">
              <div className="bg-blue-50 px-5 py-3 border-b border-blue-200">
                <p className="font-bold text-blue-800">상황 A — 의결안대로 이월공제가 적용될 때</p>
              </div>
              <div className="px-5 py-4 text-sm text-gray-700 space-y-2">
                <p>2029년: 비트코인 −2,000만원 손실 (결손금으로 신고)</p>
                <p>2030년: 이더리움 +5,000만원 수익</p>
                <p>→ 2030년 과세 기준: 5,000 − 2,000 = 3,000만원</p>
                <p className="text-blue-700 font-semibold">→ 세액: (3,000 − 250) × 22% = 약 605만원</p>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-5 py-3 border-b border-gray-200">
                <p className="font-bold text-gray-800">상황 B — 이월공제가 없었다면 (비교용)</p>
              </div>
              <div className="px-5 py-4 text-sm text-gray-700 space-y-2">
                <p>2029년: 비트코인 −2,000만원 손실 → <span className="text-red-600 font-semibold">과세 소득 없음, 손실도 소멸</span></p>
                <p>2030년: 이더리움 +5,000만원 수익</p>
                <p>→ 2030년 과세 기준: 5,000만원 전액</p>
                <p className="text-red-700 font-semibold">→ 세액: (5,000 − 250) × 22% = 약 1,045만원</p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm text-gray-600 leading-relaxed bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            두 상황의 세액 차이는 <strong>약 440만원</strong>입니다. 다만 이월공제는 <strong>손실이 난 해로부터
            3년 안에 수익이 나야</strong> 쓸 수 있고, 결손금을 신고하지 않으면 공제받기 어려울 수 있으니
            세부 신고 방식은 시행령과 국세청 안내를 확인하세요.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">기본공제 250만원은 달라지지 않았다</h2>
          <p className="leading-relaxed mb-4">
            재경위 의결안은 기본공제를 현행 <strong>연 250만원</strong>으로 유지했습니다. 상향안은 반영되지 않았습니다.
            이월공제가 생겼어도 기본공제 자체는 이월되지 않습니다.
          </p>
          <p className="leading-relaxed">
            올해 코인 수익이 100만원이라면 기본공제 250만원을 다 쓰지 못합니다.
            그렇다고 남은 150만원 공제가 다음 해로 넘어가지 않습니다.
            <strong> 공제는 매년 250만원이 주어지고, 그 해 안에 쓰지 않으면 사라집니다.</strong>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">연내 손익통산은 그대로 중요하다</h2>
          <p className="leading-relaxed mb-4">
            이월공제가 생겨도 <strong>같은 과세연도 내 손익통산</strong>이 먼저입니다.
            여러 코인의 수익과 손실을 같은 해에 합산해 과세 기준을 줄이고, 그래도 남는 손실만
            이월결손금이 됩니다.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <p className="font-bold text-blue-900 mb-3">연내 손익통산 예시 (2029년)</p>
            <div className="text-sm text-blue-800 space-y-1">
              <p>비트코인 매도 수익: +4,000만원</p>
              <p>이더리움 매도 손실: −1,500만원</p>
              <p>리플 매도 손실: −500만원</p>
              <div className="border-t border-blue-200 my-2"></div>
              <p className="font-semibold">합산 수익: 4,000 − 1,500 − 500 = 2,000만원</p>
              <p className="font-semibold">과세표준: 2,000 − 250(기본공제) = 1,750만원</p>
              <p className="font-semibold text-blue-900">예상 세액: 1,750 × 22% = 385만원</p>
            </div>
          </div>

          <p className="mt-4 leading-relaxed text-sm text-gray-600">
            손실이 세금 계산에 반영되려면 <strong>실제로 매도해 실현</strong>되어야 합니다.
            평가 손실(미실현 손실)은 아무리 커도 공제 대상이 아닙니다.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">지금 해둘 것</h2>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <ul className="space-y-3 text-sm text-blue-900">
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">✓</span>
                <span>
                  <strong>2028년까지는 과세 전 기간</strong> — 이 기간의 손익은 세금 계산에 들어가지 않고,
                  이월결손금으로도 쓸 수 없습니다. 이월공제는 2029년 발생분부터입니다.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">✓</span>
                <span>
                  <strong>2029년부터 손익 기록</strong> — 종목별 실현 수익과 손실, 수수료를 기록해
                  결손금 신고와 손익통산에 대비하세요.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">✓</span>
                <span>
                  <strong>3년 기한 확인</strong> — 이월결손금은 발생 후 3년 이내 과세기간에만 공제됩니다.
                  기한을 넘기면 소멸합니다.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">✓</span>
                <span>
                  <strong>본회의 통과 여부 확인</strong> — 재경위 의결 후 법사위와 본회의를 거쳐 공포되어야 확정됩니다.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* 면책 고지 */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-sm text-gray-500 leading-relaxed">
          본 글은 일반적인 정보 제공을 목적으로 작성되었으며 세무 조언이 아닙니다.
          2026년 11월 30일 국회 재정경제기획위원회가 의결한 소득세법 개정안을 기준으로 작성했으며,
          국회 본회의 의결과 공포 전까지 내용이 바뀔 수 있습니다.
          정확한 세금 처리는 세무 전문가에게 확인하시기 바랍니다.
        </div>
      </article>

      {/* 관련 계산기 CTA */}
      <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-xl">
        <p className="font-bold text-blue-900 mb-1">관련 계산기</p>
        <p className="text-sm text-blue-700 mb-4">
          수익·손실을 입력해 실제 납부 세액과 손익통산 효과를 계산해보세요.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/calculators/profit-loss-simulator"
            className="inline-block bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition text-center"
          >
            코인 손익통산 시뮬레이터 →
          </Link>
          <Link
            href="/calculators/deemed-acquisition-price"
            className="inline-block bg-white border border-blue-300 text-blue-700 text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-50 transition text-center"
          >
            가상화폐 세금 계산기 →
          </Link>
        </div>
      </div>

      {/* 목록으로 */}
      <div className="mt-8">
        <Link
          href="/insights"
          className="text-sm text-gray-500 hover:text-blue-600 transition"
        >
          ← 코인 인사이트 목록으로
        </Link>
      </div>
    </div>
  );
}
