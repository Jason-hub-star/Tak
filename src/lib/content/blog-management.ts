import type { BlogManagementCase } from "@/types";

export const BLOG_MANAGEMENT_PAGE_COPY = {
  eyebrow: "BLOG MANAGEMENT",
  title: "검색되는 콘텐츠로 브랜드를 꾸준히 운영합니다",
  sub: "블로그 운영은 단발 포스팅이 아니라 고객이 찾아오는 경로를 쌓는 일입니다. 콘텐츠 기획, 포스팅 운영, 검색 노출 관리를 한 흐름으로 관리합니다.",
} as const;

export const BLOG_MANAGEMENT_CASES: BlogManagementCase[] = [
  {
    slug: "artdoorstore",
    title: "금강이지스 현관중문 · 블로그 운영",
    clientType: "현관중문 브랜드",
    industry: "인테리어 · 홈",
    summary:
      "시공 사례와 제품 정보를 검색 의도에 맞춰 정리해 잠재 고객이 브랜드를 발견하고 비교할 수 있는 운영 채널로 관리했습니다.",
    deliverables: ["콘텐츠 기획", "포스팅 운영", "검색 노출 관리"],
    kpi: "누적 48,000+ 방문 · 이웃 1,800명+",
    publishedAt: "2026-06-10",
    featured: true,
    tags: ["블로그운영", "콘텐츠마케팅", "검색노출"],
    externalUrl: "https://blog.naver.com/artdoorstore",
    externalLabel: "블로그 바로가기",
  },
  {
    slug: "autodoorshop",
    title: "KB자동중문 · 블로그 운영",
    clientType: "자동중문 시공 전문",
    industry: "인테리어 · 홈",
    summary:
      "현관 구조에 맞춘 자동중문 시공 사례를 소개하고, 설치 조건과 정전 시 수동 개폐처럼 상담 전에 궁금한 점을 글로 정리했습니다.",
    deliverables: ["시공 사례", "설치 안내", "상담 가이드"],
    publishedAt: "2026-12-01",
    featured: false,
    tags: ["자동중문", "시공 콘텐츠"],
    externalUrl: "https://blog.naver.com/autodoorshop",
    externalLabel: "블로그 바로가기",
  },
  {
    slug: "doormanager",
    title: "중문 매니저 · 블로그 운영",
    clientType: "현관중문 시공 전문",
    industry: "인테리어 · 홈",
    summary:
      "스윙도어·3연동·원슬라이딩 중문의 시공 사례를 소개하고, 집 구조에 맞는 중문을 고르는 기준과 설치 후 관리 방법을 정리했습니다.",
    deliverables: ["시공 사례", "중문 선택", "사후관리"],
    publishedAt: "2026-12-01",
    featured: false,
    tags: ["현관중문", "시공 콘텐츠"],
    externalUrl: "https://blog.naver.com/doormanager",
    externalLabel: "블로그 바로가기",
  },
];

export function getBlogManagementCases(): BlogManagementCase[] {
  return [...BLOG_MANAGEMENT_CASES].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}
