import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload } from 'payload';
import { revalidatePath } from 'next/cache';

function safeRevalidatePath(path: string, payload: Payload, type?: "page" | "layout") {
  try {
    revalidatePath(path, type);
  } catch (err) {
    // ignore when triggered during RSC render
    payload.logger.debug(
      `Skipped revalidatePath("${path}"): ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

type PathResolver = (doc: Record<string, any>) => string[];

export function createRevalidateHooks(getPaths: PathResolver): {
  afterChange: CollectionAfterChangeHook[];
  afterDelete: CollectionAfterDeleteHook[];
} {
  const afterChange: CollectionAfterChangeHook = ({
    doc,
    previousDoc,
    collection,
    req: { payload, context },
  }) => {
    if (context.disableRevalidate) return doc;


    // collections without drafts don't have `_status`; treat them as published
    const isPublished = !('_status' in doc) || doc._status === 'published';
    const wasPublished = previousDoc && (!('_status' in previousDoc) || previousDoc._status === 'published');

    if (isPublished) {
      const paths = getPaths(doc);
      for (const path of paths) {
        payload.logger.info(`Revalidating ${collection.slug} at: ${path}`);
        safeRevalidatePath(path, payload);
      }
    }

    // purge old paths if a published doc was unpublished or its slug changed
    if (wasPublished) {
      const oldPaths = getPaths(previousDoc);
      const currentPaths = isPublished ? getPaths(doc) : [];

      for (const oldPath of oldPaths) {
        if (!currentPaths.includes(oldPath)) {
          payload.logger.info(`Revalidating old ${collection.slug} path: ${oldPath}`);
          safeRevalidatePath(oldPath, payload);
        }
      }
    }

    return doc;
  };

  const afterDelete: CollectionAfterDeleteHook = ({
    doc,
    collection,
    req: { payload, context },
  }) => {
    if (context.disableRevalidate || !doc) return doc;

    for (const path of getPaths(doc)) {
      payload.logger.info(`Revalidating deleted ${collection.slug} at: ${path}`);
      safeRevalidatePath(path, payload);
    }

    return doc;
  };

  return {
    afterChange: [afterChange],
    afterDelete: [afterDelete],
  };
}
