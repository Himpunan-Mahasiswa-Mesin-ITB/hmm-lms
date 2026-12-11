'use client';

import Autoplay from 'embla-carousel-autoplay';
import { Calendar, ExternalLink, Images, Newspaper, Trophy } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '~/components/ui/carousel';

export type HighlightKind = 'achievement' | 'news' | 'gallery';

export type HighlightItem = {
  id: string;
  kind: HighlightKind;
  title: string;
  excerpt?: string | null;
  imageUrl?: string | null;
  badge?: string | null;
  dateLabel?: string | null;
  href: string;
  external?: boolean;
};

const kindIcons: Record<HighlightKind, typeof Trophy> = {
  achievement: Trophy,
  news: Newspaper,
  gallery: Images,
};

const kindLabels: Record<HighlightKind, string> = {
  achievement: 'Prestasi',
  news: 'Berita',
  gallery: 'Galeri',
};

function HighlightCard({ item }: { item: HighlightItem }) {
  const KindIcon = kindIcons[item.kind];
  const isAchievement = item.kind === 'achievement';

  const card = (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_srgb,var(--color-hmm-navy-deep)_55%,var(--color-hmm-navy))] shadow-[0_6px_28px_color-mix(in_srgb,var(--color-hmm-black)_28%,transparent)] transition duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-white/30">
      <div className="relative aspect-video w-full overflow-hidden bg-black/30">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="absolute inset-0 hmm-grad-hero-burst" aria-hidden />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span
            className={
              isAchievement
                ? 'hmm-sans inline-flex w-fit items-center gap-1 rounded-full border border-[var(--color-hmm-yellow)]/50 bg-[color-mix(in_srgb,var(--color-hmm-yellow)_18%,transparent)] px-2.5 py-0.5 text-[0.62rem] font-bold tracking-[0.1em] text-[color-mix(in_srgb,var(--color-hmm-yellow)_78%,var(--color-hmm-cream))] uppercase'
                : 'hmm-sans inline-flex w-fit items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[0.62rem] font-bold tracking-[0.1em] text-white/80 uppercase'
            }
          >
            <KindIcon className="h-3 w-3" />
            {item.badge || kindLabels[item.kind]}
          </span>
          {item.dateLabel && (
            <span className="hmm-sans inline-flex items-center gap-1.5 text-[0.65rem] font-bold tracking-[0.12em] text-white/55 uppercase">
              <Calendar className="h-3.5 w-3.5" />
              {item.dateLabel}
            </span>
          )}
        </div>

        <h3 className="hmm-type-subsection line-clamp-2 text-white">{item.title}</h3>

        {item.excerpt && (
          <p className="hmm-type-prose line-clamp-2 text-white/70">{item.excerpt}</p>
        )}

        {item.external && (
          <span className="hmm-sans mt-auto inline-flex items-center gap-1.5 border-t border-white/10 pt-3 text-[0.7rem] font-bold tracking-[0.14em] text-amber-300/90 uppercase">
            Lihat Album
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </div>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
        aria-label={item.title}
      >
        {card}
      </a>
    );
  }

  return (
    <Link href={item.href} className="block h-full w-full" aria-label={item.title}>
      {card}
    </Link>
  );
}

export function ExternalHighlightsCarouselClient({ items }: { items: HighlightItem[] }) {
  if (items.length === 0) return null;

  return (
    <Carousel
      opts={{ align: 'start', loop: items.length > 3 }}
      plugins={[Autoplay({ delay: 5000, stopOnMouseEnter: true, stopOnInteraction: false })]}
      className="w-full"
    >
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={`${item.kind}-${item.id}`} className="sm:basis-1/2 lg:basis-1/3">
            <HighlightCard item={item} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="top-[38%] -left-2 border-white/20 bg-[color-mix(in_srgb,var(--color-hmm-navy-deep)_80%,transparent)] text-white backdrop-blur-sm hover:bg-white/15 hover:text-white sm:-left-4" />
      <CarouselNext className="top-[38%] -right-2 border-white/20 bg-[color-mix(in_srgb,var(--color-hmm-navy-deep)_80%,transparent)] text-white backdrop-blur-sm hover:bg-white/15 hover:text-white sm:-right-4" />
    </Carousel>
  );
}
