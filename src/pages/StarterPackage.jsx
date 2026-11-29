import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheckBig, Sparkles } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import Seo from '../components/Seo';

const inclusions = [
  '기본 3페이지까지 제작 가능',
  '휴대폰에서도 잘 보이게',
  '문의 버튼 또는 문의폼 연결',
  'Google Business Profile 연결 확인',
  '홈페이지 방문 확인 연결',
  '구글 검색 확인 연결',
  '초기 3개월 안심 유지보수',
];

const support = [
  '처음 홈페이지가 필요한 가게',
  '기존 사이트가 너무 오래된 업체',
  '구글에서 잘 안 보이는 업종',
  '복잡한 기능 없이 가볍게 시작하고 싶은 경우',
];

const stats = [
  { label: '제작비', value: '$1,490 일시불' },
  { label: '구성', value: '기본 3페이지' },
  { label: '유지보수', value: '3개월 포함' },
  { label: '호스팅', value: '기본 연결 상담 포함' },
];

const extras = [
  {
    title: 'Google Business Profile 세팅',
    price: '+$490',
    desc: '구글에서 보이는 업체 정보, 카테고리, 링크, 기본 사진 구성을 정리합니다.',
  },
  {
    title: 'On-page SEO 기본 세팅',
    price: '별도 문의',
    desc: '페이지 제목, 설명, heading, 이미지 alt 등 검색 기본 요소를 정리합니다.',
  },
  {
    title: '문의 흐름 점검',
    price: '별도 문의',
    desc: '전화, 이메일, 문의폼, 지도 연결이 고객 입장에서 자연스러운지 확인합니다.',
  },
  {
    title: '운영 노하우 가이드',
    price: '별도 안내',
    desc: '직접 운영하실 수 있도록 예산과 운영 순서를 쉽게 설명해드립니다.',
  },
  {
    title: '로컬 비즈니스 디렉토리 등록 5개',
    price: '$90',
    desc: '비즈니스 정보를 5개 로컬 디렉토리에 등록해 기본 노출 기반을 넓혀드립니다.',
  },
  {
    title: '로컬 비즈니스 디렉토리 등록 10개',
    price: '$150',
    desc: '비즈니스 정보를 10개 로컬 디렉토리에 등록해 더 넓게 노출될 수 있게 도와드립니다.',
  },
];

const StarterPackage = () => {
  return (
    <div className="pt-32 pb-24">
      <Seo
        title="홈페이지 제작"
        description="Goodman SEO의 기본 홈페이지 안내 페이지입니다. Google Business Profile 연결 확인, 홈페이지 방문 확인 연결, 3개월 안심 유지보수가 포함됩니다."
        path="/starter-package"
        keywords={['호주 홈페이지 제작', '브리즈번 홈페이지 제작', '호주 비즈니스 홈페이지', '구글 지도 등록 포함 홈페이지', '호주 홈페이지 상담']}
      />
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="section-heading mb-0 max-w-4xl">
            <span className="font-serif italic text-[var(--accent-secondary)] text-base block mb-3">Starter Website</span>
            <h1 className="section-title max-w-4xl">
              기본 홈페이지,
              <br />
              가볍게 시작하세요.
            </h1>
            <p className="section-copy max-w-2xl">
              처음에는 복잡할 필요 없습니다.
              <br />
              고객이 찾고 문의할 수 있는 기본부터 만듭니다.
            </p>
          </div>

          <div className="package-matrix">
            {stats.map((stat) => (
              <div key={stat.label} className="package-stat">
                <span className="text-sm font-semibold uppercase tracking-[0.22em] text-text-soft">{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="showcase-panel mt-10"
        >
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
            <aside className="pricing-spotlight">
              <span className="font-serif italic text-[var(--accent-secondary)] text-sm uppercase tracking-wider block mb-4">
                Goodman SEO 기본 홈페이지
              </span>
              <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">기본 홈페이지</h2>
              <div className="mt-10 flex items-end gap-2">
                <span className="text-7xl font-black tracking-[-0.08em]">$1,490</span>
                <span className="pb-3 text-xl text-text-muted">일시불</span>
              </div>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.24em] text-accent-primary">
                3개월 안심 유지보수 포함
              </p>
              <p className="mt-8 text-base leading-relaxed text-text-muted">
                작은 비즈니스는 이 정도 기본만 잘 잡아도
                <br />
                고객이 찾고 문의할 수 있는 출발점이 됩니다.
              </p>
              <div className="package-note mt-8">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-text-soft">오픈 후에도 안심</p>
                <p className="mt-3 text-base leading-relaxed text-text-muted">
                  초기 3개월은 안심하고 운영하실 수 있게 도와드리고,
                  <br />
                  이후 유지보수는 필요할 때만 선택하실 수 있습니다.
                </p>
              </div>
              <Link to="/contact" className="primary-button mt-8 inline-flex">
                무료 상담하기
                <ArrowRight size={18} />
              </Link>
            </aside>

            <div className="grid gap-10">
              <div>
                <h3 className="text-2xl font-black tracking-[-0.04em]">포함 내역</h3>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {inclusions.map((item) => (
                    <div key={item} className="benefit-row">
                      <CircleCheckBig size={18} className="text-accent-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="soft-panel">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-text-soft">이런 분께 맞습니다</p>
                  <div className="mt-5 space-y-3">
                    {support.map((item) => (
                      <div key={item} className="mini-feature">
                        <CircleCheckBig size={16} className="text-accent-primary" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="soft-panel">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-text-soft">왜 이 구성이 좋을까요</p>
                  <p className="mt-5 text-base leading-relaxed text-text-muted">
                    먼저 보이게 하고,
                    <br />
                    찾기 쉽게 하고,
                    <br />
                    문의가 들어오게 만드는 기본입니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Motion.div>

        <div className="section-heading mt-24">
          <span className="font-serif italic text-[var(--accent-secondary)] text-base block mb-3">Add-on Services</span>
          <h2 className="section-title">원하시면 여기까지 도와드립니다</h2>
          <p className="section-copy">
            홈페이지를 만든 뒤에도
            <br />
            구글 비즈니스와 기본 SEO 세팅까지 이어갈 수 있습니다.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {extras.map((item) => (
            <div key={item.title} className="soft-panel">
              <p className="text-sm font-semibold tracking-[0.04em] text-text-soft">{item.title}</p>
              <h3 className="mt-4 text-3xl font-black tracking-[-0.04em]">{item.price}</h3>
              <p className="mt-4 text-base leading-relaxed text-text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StarterPackage;
