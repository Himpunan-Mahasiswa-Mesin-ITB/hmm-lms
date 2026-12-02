import type { CollectionConfig } from 'payload';

import { authenticated } from '../access/authenticated';
import { authenticatedOrPublished } from '../access/authenticatedOrPublished';
import { createRevalidateHooks } from '~/payload/hooks/revalidateCollections';


const { afterChange, afterDelete } = createRevalidateHooks(() => [
  '/about',
]);


export const ExternalVisi: CollectionConfig<'external-visi'> = {
  slug: 'external-visi',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    group: 'External About Page Contents',
    defaultColumns: ['heading', 'lead', 'updatedAt'],
    useAsTitle: 'heading',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      label: 'Heading',
      defaultValue: 'Visi HMM',
    },
    {
      name: 'lead',
      type: 'textarea',
      required: true,
      label: 'Lead Text',
      defaultValue: 'Pionir masa depan lewat karya & keprofesian.',
    },
    {
      name: 'tldr',
      type: 'textarea',
      required: true,
      label: 'TL;DR',
      admin: {
        description: 'Short summary of the vision',
      },
    },
    {
      name: 'coreValues',
      type: 'group',
      label: 'Core Values',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Title',
          defaultValue: 'Inkubator karya & keprofesian',
        },
        {
          name: 'values',
          type: 'array',
          label: 'Values',
          fields: [
            {
              name: 'subtitle',
              type: 'text',
              required: true,
              label: 'Subtitle',
              defaultValue: 'Inkubator karya',
            },
            {
              name: 'lead',
              type: 'textarea',
              required: true,
              label: 'Lead',
              defaultValue: 'Kajian, lomba, karya masyarakat, keilmuan yang hidup.',
            },
            {
              name: 'body',
              type: 'textarea',
              required: true,
              label: 'Body',
              admin: {
                description: 'Detailed description of the value',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Hero Image',
      admin: {
        description: 'Visi image (optional)',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Active',
      defaultValue: true,
      admin: {
        description: 'Only one vision section should be active at a time',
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
