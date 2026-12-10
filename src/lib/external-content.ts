import { getPayload } from 'payload';

import config from '../payload.config';

export async function getActiveManifesto() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-manifesto',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 1,
  });
  return result.docs[0] || null;
}

export async function getActiveAbout() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-about',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 1,
  });
  return result.docs[0] || null;
}

export async function getActiveVisi() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-visi',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 1,
  });
  return result.docs[0] || null;
}

export async function getActiveEditorialSpots() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-highlight',
    where: {
      isActive: {
        equals: true,
      },
    },
    sort: 'id',
    limit: 0,
  });
  return result.docs;
}

export async function getActiveSpotlight() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-spotlight',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 1,
  });
  return result.docs[0] || null;
}

export async function getActiveMisi() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-misi',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 1,
  });
  return result.docs[0] || null;
}

export async function getActiveOrganogram() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-organogram',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 0,
    sort: 'order',
  });

  const sortedDocs = result.docs.sort((a, b) => {
    if (a.isPrince && !b.isPrince) return -1;
    if (!a.isPrince && b.isPrince) return 1;
    return (a.order || 0) - (b.order || 0);
  });

  return sortedDocs;
}

export async function getActiveHeritageTimeline() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-heritage-timeline',
    where: {
      isActive: {
        equals: true,
      },
    },
    sort: 'order',
    limit: 0,
  });
  return result.docs;
}

export async function getActivePillars() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-pillar',
    where: {
      isActive: {
        equals: true,
      },
    },
    sort: 'order',
    limit: 0,
  });
  return result.docs;
}

export async function getActiveContact() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-contact',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 1,
  });
  return result.docs[0] || null;
}

export async function getExternalAchievements() {
  const payload = await getPayload({ config });

  const achievements = await payload.find({
    collection: 'achievements',
    where: {
      status: {
        equals: 'published',
      },
    },
    sort: '-achievementDate',
    limit: 0,
  });

  return achievements;
}

export async function getExternalEvents() {
  const payload = await getPayload({ config });

  const events = await payload.find({
    collection: 'events',
    where: {
      status: {
        equals: 'published',
      },
    },
    sort: 'eventDate',
    limit: 0,
  });

  return events;
}

export async function getExternalGallery() {
  const payload = await getPayload({ config });

  const gallery = await payload.find({
    collection: 'gallery',
    where: {
      status: {
        equals: 'published',
      },
    },
    sort: '-publishedAt',
    limit: 0,
  });

  return gallery;
}

export async function getExternalNews() {
  const payload = await getPayload({ config });
  const news = await payload.find({
    collection: 'news',
    where: {
      status: {
        equals: 'published',
      },
    },
    sort: '-publishedAt',
    limit: 0,
  });

  return news;
}

export async function getExternalImageByKey(key: string) {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-image',
    where: {
      and: [
        {
          key: {
            equals: key,
          },
        },
        {
          isActive: {
            equals: true,
          },
        },
      ],
    },
    limit: 1,
  });
  return result.docs[0] || null;
}

export async function getAllExternalImages() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-image',
    where: {
      isActive: {
        equals: true,
      },
    },
    limit: 0,
  });
  return result.docs;
}

export async function getActiveLogoMeanings() {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'external-logo-meaning',
    where: {
      isActive: {
        equals: true,
      },
    },
    sort: 'order',
    limit: 0,
  });
  return result.docs;
}
