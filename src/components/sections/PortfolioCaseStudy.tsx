import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { DetailMedia } from "@/components/ui/DetailMedia";
import type { PortfolioCaseStudy as CaseStudy, PortfolioItem } from "@/types";

export function PortfolioCaseStudy({
  item,
  study,
}: {
  item: PortfolioItem;
  study: CaseStudy;
}) {
  function renderPhoto(
    photo: CaseStudy["photos"][keyof CaseStudy["photos"]],
    sizes = "(max-width: 1024px) 45vw, 500px",
  ) {
    const asset = item.detailImages.find(({ src }) => src.endsWith(`/${photo.file}`));
    if (!asset) return null;

    return (
      <figure className="overflow-hidden rounded-card border border-border bg-white">
        <DetailMedia asset={asset} alt={photo.alt} sizes={sizes} />
        <figcaption className="px-3 py-3 text-sm font-medium text-muted-foreground sm:px-5">
          {photo.caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <>
      <header className="grid overflow-hidden rounded-card-lg border border-border bg-secondary-50 md:grid-cols-2">
        <div className="flex flex-col items-start justify-center px-6 py-9 sm:px-10 md:py-12 lg:px-14">
          <p className="mb-4 text-sm font-semibold text-primary-700">
            시공 금강이지스 · 브랜딩 스타트업 깔쌈 인테리어
          </p>
          <h1 className="text-display-sm font-bold leading-tight text-foreground break-keep text-balance lg:text-display-md">
            {item.title}
          </h1>
          <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground break-keep">
            {study.summary}
          </p>
          <a
            href="#installation"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-700 underline-offset-4 hover:underline"
          >
            시공 전후 보기
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <figure className="relative aspect-[4/5] bg-muted md:aspect-auto md:min-h-[520px]">
          <Image
            src={item.thumbnail}
            alt={study.heroAlt}
            fill
            priority
            sizes="(max-width: 767px) 100vw, (max-width: 1152px) 50vw, 576px"
            className="object-cover object-[50%_48%]"
          />
        </figure>
      </header>

      <section id="installation" aria-labelledby="installation-title" className="mx-auto mt-14 max-w-4xl scroll-mt-24 sm:mt-20">
        <h2 id="installation-title" className="text-display-sm font-bold tracking-tight text-foreground">
          같은 현관, 시공 전과 후
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground break-keep">
          {study.installation}
        </p>
        <div className="mt-6 grid grid-cols-2 items-start gap-3 sm:gap-5">
          {renderPhoto(study.photos.before)}
          {renderPhoto(study.photos.after)}
        </div>
      </section>

      <section aria-labelledby="branding-title" className="mx-auto mt-14 grid max-w-4xl items-center gap-6 sm:mt-20 sm:grid-cols-2 sm:gap-10">
        <div>
          <h2 id="branding-title" className="text-display-sm font-bold tracking-tight text-foreground">
            깔쌈 인테리어가 맡은 브랜딩
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground break-keep">
            {study.branding}
          </p>
          <a href={study.source.href} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-700 underline-offset-4 hover:underline">
            {study.source.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        {renderPhoto(study.photos.cover, "(max-width: 639px) 95vw, (max-width: 1024px) 45vw, 500px")}
      </section>

      <aside aria-labelledby="development-title" className="mx-auto my-12 max-w-4xl rounded-card border border-border bg-secondary-50 p-5 sm:p-7">
        <h2 id="development-title" className="font-bold text-foreground">
          깔쌈 인테리어 기술 개발 이야기
        </h2>
        <p className="mt-2 leading-relaxed text-muted-foreground break-keep">
          깔쌈 인테리어가 개발 중인 중문 교체 미리보기를 20초 시연으로 볼 수 있습니다.
        </p>
        <a href={study.development.href} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-700 underline-offset-4 hover:underline">
          {study.development.label}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </aside>
    </>
  );
}
