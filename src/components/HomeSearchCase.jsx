import chart from '../../img/case-search-console-2026-08.webp';

const copy = {
  ko: {
    label: '실제 운영 사례 · 브리즈번 북부',
    title: '하루 검색 노출이 0회였던 업체, 8월에는 약 170회까지.',
    body: '굳맨이 직접 관리한 지역 업체 한 곳의 기록입니다. 3개월 동안 구글 검색 결과에 약 4,450회 노출됐고, 검색 결과에서 홈페이지로 이어진 클릭은 131회였습니다.',
    alt: '구글 서치콘솔의 일별 노출과 클릭 그래프. 5월보다 8월에 노출이 늘었고 클릭도 더 자주 발생했습니다.',
    source: 'Google Search Console · 2026년 5월 19일–8월 18일',
    open: '그래프 크게 보기',
    rankTitle: '같은 업체를 나중에 다시 검색해 보니',
    rankBody: '2026년 11월 5일, 브리즈번에서 주요 검색어 하나로 직접 확인한 결과는 일반 검색 3위, 지도 1~2위였습니다.',
    note: '순위는 검색 위치와 시점에 따라 달라집니다. 클릭은 문의 건수가 아니며, 위 수치는 한 업체의 측정 결과입니다.',
  },
  en: {
    label: 'Field notes · North Brisbane',
    title: 'From days with no search impressions to around 170 in a day.',
    body: 'For one local business we manage, Google recorded about 4,450 search impressions and 131 clicks through to the website over three months.',
    alt: 'Daily impressions and clicks in Search Console. Impressions rose and clicks became more frequent towards August.',
    source: 'Google Search Console · 19 May–18 August 2026',
    open: 'View full-size chart',
    rankTitle: 'A later check on the same business',
    rankBody: 'On 5 November 2026, a manual check in Brisbane for one relevant query showed the business third in organic search and first or second on Maps.',
    note: 'Rankings vary by location and date. Clicks are not enquiries. These measurements describe one business.',
  },
};

export default function HomeSearchCase({ locale }) {
  const t = copy[locale] || copy.ko;
  return (
    <section id="search-results" aria-labelledby="search-case-title" className="!max-w-none bg-white py-12 text-[#102133] md:py-16">
      <div className="container px-6">
        <p className="text-sm font-semibold text-[#44515d]">{t.label}</p>
        <h2 id="search-case-title" className="mt-3 max-w-3xl break-keep text-2xl font-extrabold md:text-3xl">{t.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed">{t.body}</p>
        <figure className="my-6">
          <img src={chart} width="1513" height="493" loading="lazy" alt={t.alt} className="block h-auto w-full" />
          <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-sm text-[#44515d]">
            {t.source}<a href={chart} target="_blank" rel="noreferrer" className="underline underline-offset-4">{t.open}</a>
          </figcaption>
        </figure>
        <div className="border-t border-[#ded8cf] pt-5">
          <h3 className="font-bold">{t.rankTitle}</h3>
          <p className="mt-2 max-w-3xl leading-relaxed">{t.rankBody}</p>
          <p className="mt-3 max-w-3xl text-sm text-[#44515d]">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
