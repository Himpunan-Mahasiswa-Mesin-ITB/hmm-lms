import type { CollectionConfig } from 'payload';

import { authenticated } from '../access/authenticated';
import { authenticatedOrPublished } from '../access/authenticatedOrPublished';
import { createRevalidateHooks } from '~/payload/hooks/revalidateCollections';

const { afterChange, afterDelete } = createRevalidateHooks(() => [
  '/',
]);

export const ExternalHighlight: CollectionConfig<'external-highlight'> = {
  slug: 'external-highlight',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    group: 'External Home Page Contents',
    defaultColumns: ['tag', 'caption', 'bento', 'updatedAt'],
    useAsTitle: 'caption',
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
      required: true,
    },
    {
      name: 'tag',
      type: 'select',
      required: true,
      label: 'Tag',

      options: [
        { label: 'Study', value: 'Study' },
        { label: 'Society', value: 'Society' },
        { label: 'Solidarity', value: 'Solidarity' },
      ],
    },
    {
      name: 'caption',
      type: 'text',
      required: true,
      label: 'Caption',
    },
    {
      name: 'href',
      type: 'text',
      label: 'Link URL',
      admin: {
        description: 'Optional link for the editorial spot',
      },
    },
    {
      name: 'bento',
      type: 'select',
      required: true,
      label: 'Layout',
      options: [
        { label: 'Feature (2×2 on large screens)', value: 'feature' },
        { label: 'Default', value: 'default' },
      ],
      defaultValue: 'default',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Active',
      defaultValue: true,
      admin: {
        description: 'Only active spots will be displayed',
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
