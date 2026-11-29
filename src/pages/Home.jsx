import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  MapPin,
  Monitor,
} from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import Seo from '../components/Seo';
import HomeSearchCase from '../components/HomeSearchCase';
import { organizationJsonLd, websiteJsonLd } from '../data/siteSeo';
import { approachSeo } from '../data/serviceApproach';
import heroConsultant from '../../img/home-hero-consultant.png';

const ease = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0, y = 32) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.64, delay, ease },
  viewport: { once: true, amount: 0.15 },
});

const HeroWorkVisual = ({ locale }) => (
  <img
    src={heroConsultant}
    alt={locale === 'en' ? 'Woman holding a laptop' : '노트북을 들고 있는 여성'}
    className="block h-[430px] w-full self-end object-contain object-bottom sm:h-[548px] lg:h-[620px] lg:object-right-bottom"
    width="1024"
    height="1536"
  />
);

const servicesKo = [
  { icon: Search, title: '구글 검색', desc: '서비스와 지역에 맞춰 페이지 제목과 본문을 다듬습니다.' },
  { icon: MapPin, title: '구글 지도', desc: '업체 정보를 정리하고 지도에서 홈페이지로 연결합니다.' },
  { icon: Monitor, title: '홈페이지 문의', desc: '휴대폰에서 바로 전화하거나 견적을 요청할 수 있게 만듭니다.' },
];
const servicesEn = [
  { icon: Search, title: 'Google Search', desc: 'We tailor page titles and copy to your services and locations.' },
  { icon: MapPin, title: 'Google Maps', desc: 'We update your listing and link it to your website.' },
  { icon: Monitor, title: 'Website enquiries', desc: 'We make it easy to call or request a quote on mobile.' },
];

const sampleSitesKo = [
  {
    title: '상업 청소 업체',
    href: '/samples/north-lakes-commercial-cleaning/',
    image: '/samples/previews/north-lakes-commercial-cleaning.jpg',
  },
  {
    title: '브리즈번 청소 업체',
    href: '/samples/brisbane-commercial-cleaning/',
    image: '/samples/previews/brisbane-commercial-cleaning.jpg',
  },
  {
    title: '로컬 카페',
    href: '/samples/north-lakes-local-cafe/',
    image: '/samples/previews/north-lakes-local-cafe.jpg',
  },
  {
    title: '스시 매장',
    href: '/samples/north-lakes-sushi-shop/',
    image: '/samples/previews/north-lakes-sushi-shop.jpg',
  },
  {
    title: '이벤트 케이터링',
    href: '/samples/brisbane-event-catering/',
    image: '/samples/previews/brisbane-event-catering.jpg',
  },
  {
    title: '필라테스 스튜디오',
    href: '/samples/frame-pilates-studio/',
    image: '/samples/previews/frame-pilates-studio.jpg',
  },
  {
    title: '부동산 중개',
    href: '/samples/brisbane-real-estate-agency/',
    image: '/samples/previews/brisbane-real-estate-agency.jpg',
  },
  {
    title: '타일 시공',
    href: '/samples/brisbane-tile-studio/',
    image: '/samples/previews/brisbane-tile-studio.jpg',
  },
  {
    title: '모기지 브로커',
    href: '/samples/clearpath-mortgage-brokers/',
    image: '/samples/previews/clearpath-mortgage-brokers.jpg',
  },
  {
    title: '방역 서비스',
    href: '/samples/moreton-bay-pest-control/',
    image: '/samples/previews/moreton-bay-pest-control.jpg',
  },
  {
    title: '운전 학원',
    href: '/samples/northside-drive-academy/',
    image: '/samples/previews/northside-drive-academy.jpg',
  },
  {
    title: '휴대폰 수리',
    href: '/samples/northside-phone-repairs/',
    image: '/samples/previews/northside-phone-repairs.jpg',
  },
];

const sampleTitlesEn = [
  'Commercial Cleaning',
  'Brisbane Cleaning',
  'Local Cafe',
  'Sushi Shop',
  'Event Catering',
  'Pilates Studio',
  'Real Estate Agency',
  'Tiling Services',
  'Mortgage Broker',
  'Pest Control',
  'Driving School',
  'Phone Repairs',
];

const HOME_CONTENT = {
  ko: {
    headlines: [
      { text: 'SEO 없이 홈페이지만 만들어주는 업체는 많습니다.', highlight: '저희는 구글 상위노출 + 구글비즈니스 프로필까지 실제로 작동하게 만듭니다.' },
    ],
    seoKeywords: ['호주 홈페이지 제작', '브리즈번 SEO', '구글 비즈니스 프로필'],
    heroCopy: <>고객이 검색하는 서비스와 지역을 기준으로 홈페이지를 만들고, 구글 지도에 표시되는 업체 정보를 연결합니다. 휴대폰에서 전화 버튼과 문의 폼이 제대로 작동하는지도 확인합니다.</>,
    primaryCta: '무료 점검 신청하기',
    secondaryCta: '홈페이지 제작 예시 보기',
    contactPath: '/contact?type=free-check',
    pricingPath: '/#samples',
    solutionsTitle: '검색에서 문의까지',
    samplesLabel: 'Sample Websites',
    samplesTitle: '내 업종의 고객은 어떤 버튼을 누를까요?',
    samplesCopy: '청소 업체에서는 견적 요청을, 카페에서는 메뉴 보기를 눌러보세요. 아래 12곳은 고객이 원하는 정보를 어떻게 찾는지 직접 살펴볼 수 있는 제작 예시입니다.',
    sampleCta: '보기',
    sampleAlt: (title) => `${title} 샘플 홈페이지 미리보기`,
    sampleFooter: '내 업체는 어디부터 고치면 될까요? 홈페이지나 구글 지도 링크를 보내주시면 검색 기본 설정, 업체 정보, 모바일 문의 경로를 먼저 살펴봅니다. 아직 홈페이지가 없다면 업종과 서비스 지역만 알려주세요.',
    services: servicesKo,
    sampleSites: sampleSitesKo,
  },
  en: {
    headlines: [
      { text: 'Website design,', highlight: 'Google Search and Maps.' },
    ],
    seoKeywords: ['website design Brisbane', 'on-page SEO', 'Google Business Profile'],
    heroCopy: <>We build your website, set up on-page SEO and connect your Google Business Profile so customers can find your services and get in touch.</>,
    primaryCta: 'Request a free check',
    secondaryCta: 'See example websites',
    contactPath: '/en/contact?type=free-check',
    pricingPath: '/en#samples',
    solutionsTitle: 'From search to enquiry',
    samplesLabel: 'Sample Websites',
    samplesTitle: 'What would your next customer click?',
    samplesCopy: 'Request a quote on the cleaning demo or open the menu on the cafe demo. These twelve example sites let you try the customer journey for yourself.',
    sampleCta: 'View',
    sampleAlt: (title) => `${title} sample website preview`,
    sampleFooter: 'Send your website or Maps link for a first look at search basics, listing details and the mobile enquiry path. No site yet? Tell us what you do and where you work.',
    services: servicesEn,
    sampleSites: sampleSitesKo.map((site, index) => ({ ...site, title: sampleTitlesEn[index] })),
  },
};

const Home = ({ locale = 'ko' }) => {
  const content = HOME_CONTENT[locale] || HOME_CONTENT.ko;
  const { headlines } = content;

  return (
    <div className="overflow-hidden bg-[var(--bg-dark)] pt-20">
      <Seo
        title={approachSeo[locale]?.title || approachSeo.ko.title}
        description={approachSeo[locale]?.description || approachSeo.ko.description}
        path={locale === 'en' ? '/en' : '/'}
        imageAlt={locale === 'en'
          ? 'GoodmanSEO website, Google Business Profile and SEO basics'
          : 'GoodmanSEO 홈페이지, 구글 비즈니스, 기본 SEO 안내'}
        keywords={content.seoKeywords}
        jsonLd={[organizationJsonLd, websiteJsonLd]}
        locale={locale}
        alternates={[{ lang: 'ko', path: '/' }, { lang: 'en', path: '/en' }]}
      />

      {/* 1. Hero Section */}
      <section className="relative pt-6 pb-0 sm:pt-10 md:pt-12 lg:pt-12">
        <div className="container relative z-10 px-6">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">

            {/* Left Column: Typography & CTAs */}
            <Motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease }}
              className="flex flex-col text-left lg:pt-14"
            >
              <p className="mb-4 text-sm font-semibold text-[#44515d]">{locale === 'en' ? 'Website design & local SEO for Australian businesses' : '호주 로컬 비즈니스를 위한 굳맨 SEO'}</p>
              <h1 className={`font-sans font-extrabold leading-[1.25] tracking-[-0.03em] text-[#102133] ${locale === 'ko' ? 'break-keep text-balance text-[clamp(1.55rem,2.8vw,2.55rem)]' : 'text-[clamp(1.9rem,3.5vw,3.1rem)]'}`}>
                <span className="block">{headlines[0].text}</span>
                <span className="mt-2 block">{headlines[0].highlight}</span>
              </h1>

              <p className="mt-6 max-w-[42rem] text-[clamp(0.95rem,2vw,1.1rem)] leading-relaxed text-text-muted">{content.heroCopy}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to={content.contactPath} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.2rem] border border-[#102133] bg-[#102133] px-5 py-3 text-xs font-black text-white transition hover:-translate-y-0.5 hover:bg-[#172d42]">
                  {content.primaryCta}
                  <ArrowRight size={15} />
                </Link>
                <Link to={content.pricingPath} className="inline-flex min-h-11 items-center justify-center rounded-[0.2rem] border border-[#aeb6bc] bg-white/60 px-5 py-3 text-xs font-black text-[#102133] transition hover:-translate-y-0.5 hover:bg-white">
                  {content.secondaryCta}
                </Link>
              </div>
            </Motion.div>

            <HeroWorkVisual locale={locale} />

          </div>
        </div>
      </section>

      {/* 3. Service Section */}
      <section id="services" className="max-w-none scroll-mt-20 bg-[#102133] px-0 pt-12 pb-5 md:pt-14 md:pb-6 lg:pt-16 lg:pb-7">
        <div className="container px-6 text-center">
          <div className="max-w-3xl mx-auto mb-7 md:mb-8">
            <h2 className="mt-2.5 font-sans text-[clamp(1.45rem,2.05vw,2.15rem)] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#eef3f7]">
              {content.solutionsTitle}
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 md:gap-3.5">
            {content.services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <Motion.div
                  key={svc.title}
                  {...fadeUp(i * 0.08, 24)}
                  className="rounded-[0.45rem] border border-white/10 bg-white/[0.07] p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.1] sm:p-5 flex flex-col items-center justify-between"
                >
                  <div className="flex flex-col items-center">
                    <div className="mb-3 md:mb-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.35rem] border border-[#d8c8af]/30 bg-white/[0.06] text-[#d8c8af]">
                      <Icon size={18} className="block shrink-0" />
                    </div>
                    <h3 className="text-[0.82rem] md:text-sm font-bold tracking-[-0.02em] text-[#eef3f7]">{svc.title}</h3>
                    <p className="mt-2 text-[0.68rem] md:text-[0.74rem] leading-relaxed text-[#aab5bd]">{svc.desc}</p>
                  </div>
                </Motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <HomeSearchCase locale={locale} />

      {/* Website examples, separate from the measured case above. */}
      <section id="samples" className="max-w-none bg-[#102133] px-0 py-12 md:py-14 lg:py-16">
        <div className="container px-6">
          <div className="mb-7 grid gap-4 md:mb-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <span className="font-serif italic text-[#aab5bd] text-[0.82rem]">{content.samplesLabel}</span>
              <h2 className="mt-2.5 font-sans text-[clamp(1.45rem,2.05vw,2.15rem)] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#eef3f7]">
                {content.samplesTitle}
              </h2>
            </div>
            <p className="max-w-2xl text-[0.78rem] md:text-[0.86rem] leading-relaxed text-[#aeb8c1] md:justify-self-end">
              {content.samplesCopy}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:gap-3.5 lg:grid-cols-4">
            {content.sampleSites.map((site, i) => (
              <Motion.a
                key={site.href}
                href={site.href}
                target="_blank"
                rel="noreferrer"
                {...fadeUp(i * 0.05, 22)}
                className="group overflow-hidden rounded-[0.45rem] border border-white/10 bg-white/[0.07] p-2 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.1]"
              >
                <div className="aspect-[16/9] overflow-hidden rounded-[0.35rem] border border-white/10 bg-white/[0.06]">
                  <img
                    src={site.image}
                    alt={content.sampleAlt(site.title)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-1.5 py-2.5">
                  <h3 className="text-[0.82rem] md:text-sm font-bold leading-tight tracking-[-0.02em] text-[#eef3f7]">
                    {site.title}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[0.72rem] font-bold text-[#d8c8af]">
                    {content.sampleCta}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Motion.a>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[0.45rem] bg-[#f7f2ec] p-5 sm:flex-row sm:items-center md:p-6">
            <p className="text-[0.76rem] md:text-[0.82rem] leading-relaxed text-[#566471]">
              {content.sampleFooter}
            </p>
            <Link to={content.contactPath} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[0.25rem] bg-[#102133] px-5 py-3 text-[0.76rem] font-extrabold text-white transition hover:bg-[#1b3145]">
              {content.primaryCta}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
