import { format } from 'date-fns';

import type { Achievement, Gallery, News } from '~/payload-types';

import {
  ExternalHighlightsCarouselClient,
  type HighlightItem,
} from './external-highlights-carousel.client';
import { ExternalReveal } from './external-reveal';

const MAX_ITEMS = 9;

const awardLevelLabels: Record<string, string> = {
  juara_1: '1st Place',
  juara_2: '2nd Place',
  juara_3: '3rd Place',
  honorable_mention: 'Honorable Mention',
  finalist: 'Finalist',
  special_award: 'Special Award',
};

type ScoredItem = HighlightItem & { sortTime: number };

function mediaUrl(value: unknown): string | null {
  if (!value || typeof value !== 'object') return null;
  const url = (value as { url?: string | null }).url;
  return typeof url === 'string' && url.length > 0 ? url : null;
}

function dateParts(value?: string | null): { label: string | null; time: number } {
  if (!value) return { label: null, time: 0 };
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { label: null, time: 0 };
  return { label: format(date, 'MMM d, yyyy'), time: date.getTime() };
}

function buildItems(
  achievements: Achievement[],
  news: News[],
  gallery: Gallery[],
): HighlightItem[] {
  const items: ScoredItem[] = [];

  for (const achievement of achievements) {
    const { label, time } = dateParts(achievement.achievementDate);
    const awardLabel =
      awardLevelLabels[achievement.awardLevel] ||
      achievement.customAwardLevel ||
      achievement.awardLevel;
    items.push({
      id: `achievement-${achievement.id}`,
      kind: 'achievement',
      title: achievement.title,
      excerpt: achievement.competitionName || null,
      imageUrl: mediaUrl(achievement.featuredImage),
      badge: awardLabel || 'Prestasi',
      dateLabel: label,
      href: `/achievements/${achievement.slug}`,
      sortTime: time,
    });
  }

  for (const item of news) {
    const { label, time } = dateParts(item.publishedAt);
    items.push({
      id: `news-${item.id}`,
      kind: 'news',
      title: item.title,
      excerpt: item.summary || null,
      imageUrl: mediaUrl(item.featuredImage),
      badge: 'Berita',
      dateLabel: label,
      href: `/news/${item.slug}`,
      sortTime: time,
    });
  }

  for (const item of gallery) {
    const { label, time } = dateParts(item.eventDate ?? item.publishedAt);
    items.push({
      id: `gallery-${item.id}`,
      kind: 'gallery',
      title: item.title,
      excerpt: item.description || null,
      imageUrl: mediaUrl(item.albumImage),
      badge: 'Galeri',
      dateLabel: label,
      href: item.googleDriveLink,
      external: true,
      sortTime: time,
    });
  }

  return items
    .sort((a, b) => b.sortTime - a.sortTime)
    .slice(0, MAX_ITEMS)
    .map(({ sortTime: _sortTime, ...item }) => item);
}

type Props = {
  achievements?: Achievement[];
  news?: News[];
  gallery?: Gallery[];
  heading?: string;
  title?: string;
  description?: string;
};

export function ExternalHighlightsCarousel({
  achievements = [],
  news = [],
  gallery = [],
  heading,
  title,
  description,
}: Props) {
  const items = buildItems(achievements, news, gallery);

  if (items.length === 0) return null;

  return (
    <section className="hmm-chapter-dark border-t border-white/8 px-4 py-(--hmm-section-y-md) sm:px-8">
      <div className="mx-auto max-w-344">
        <div className="mb-6 sm:mb-8">
          <div className="hmm-eyebrow-rule text-white/85">
            <p className="hmm-type-eyebrow text-[color-mix(in_srgb,var(--color-hmm-yellow)_62%,var(--color-hmm-cream))]">
              {heading || 'Terbaru'}
            </p>
          </div>
          <h2 className="hmm-type-section mt-3 text-balance text-white">
            {title || 'Sorotan HMM'}
          </h2>
          <p className="hmm-type-lede mt-3 max-w-[46ch] text-white/85">
            {description || 'Prestasi, berita, dan galeri terbaru dari Himpunan Mahasiswa Mesin.'}
          </p>
        </div>

        <ExternalReveal>
          <ExternalHighlightsCarouselClient items={items} />
        </ExternalReveal>
      </div>
    </section>
  );
}
