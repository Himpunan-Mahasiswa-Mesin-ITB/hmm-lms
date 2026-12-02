import type { CollectionConfig } from 'payload';

import { authenticated } from '../access/authenticated';
import { authenticatedOrPublished } from '../access/authenticatedOrPublished';
import { createRevalidateHooks } from '~/payload/hooks/revalidateCollections';

const { afterChange, afterDelete } = createRevalidateHooks(() => [
  '/',
]);


export const ExternalSpotlight: CollectionConfig<'external-spotlight'> = {
  slug: 'external-spotlight',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    group: 'External Home Page Contents',
    defaultColumns: ['title', 'caption', 'updatedAt'],
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
    },
    {
      name: 'caption',
      type: 'text',
      required: true,
      label: 'Caption',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Active',
      defaultValue: true,
      admin: {
        description: 'Only active spotlight will be displayed',
      },
    },
  ],
  hooks: {
    afterChange: [...afterChange],
    afterDelete: [...afterDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
};
