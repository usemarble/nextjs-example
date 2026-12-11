export type MarbleWebhookType =
  | "post.published"
  | "post.unpublished"
  | "post.updated"
  | "post.deleted"
  | "category.created"
  | "category.updated"
  | "category.deleted"
  | "tag.created"
  | "tag.updated"
  | "tag.deleted"
  | "media.uploaded"
  | "media.updated"
  | "media.deleted"
  | "author.created"
  | "author.updated"
  | "author.deleted";

export type MarbleResourceType =
  | "post"
  | "category"
  | "tag"
  | "media"
  | "author";

export type MarbleWebhookPayload = {
  id: string;
  type: MarbleWebhookType;
  createdAt: string;
  workspaceId: string;
  resource: {
    type: MarbleResourceType;
    id: string;
  } | null;
  actor: {
    type: string;
    id: string | null;
  } | null;
  data: MarbleWebhookData;
};

export type MarbleWebhookData = {
  id?: string;
  slug?: string;
  title?: string;
  description?: string;
  coverImage?: string | null;
  status?: string;
  featured?: boolean;
  categoryId?: string | null;
  primaryAuthorId?: string | null;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
};

const MARBLE_WEBHOOK_TYPES = [
  "post.published",
  "post.unpublished",
  "post.updated",
  "post.deleted",
  "category.created",
  "category.updated",
  "category.deleted",
  "tag.created",
  "tag.updated",
  "tag.deleted",
  "media.uploaded",
  "media.updated",
  "media.deleted",
  "author.created",
  "author.updated",
  "author.deleted",
] as const satisfies MarbleWebhookType[];

/** Gets the resource type from the event name, e.g. "post.published" -> "post". */
export function getResourceType(type: MarbleWebhookType): MarbleResourceType {
  return type.split(".")[0] as MarbleResourceType;
}

export function isMarbleWebhookPayload(
  value: unknown,
): value is MarbleWebhookPayload {
  if (!value || typeof value !== "object") {
    return false;
  }

  const payload = value as {
    id?: unknown;
    type?: unknown;
    createdAt?: unknown;
    workspaceId?: unknown;
    data?: unknown;
  };

  return (
    typeof payload.id === "string" &&
    typeof payload.type === "string" &&
    MARBLE_WEBHOOK_TYPES.includes(payload.type as MarbleWebhookType) &&
    typeof payload.createdAt === "string" &&
    typeof payload.workspaceId === "string" &&
    !!payload.data &&
    typeof payload.data === "object"
  );
}
