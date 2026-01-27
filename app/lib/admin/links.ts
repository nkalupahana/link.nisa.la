import { z } from "zod";
import orm from "~/db";
import { Link } from "~/entities/link";
import { UniqueConstraintViolationException } from "@mikro-orm/sqlite";

const createLinkSchema = z.object({
    intent: z.literal("create"),
    slug: z.string().min(1),
    url: z.url()
});

const updateLinkSchema = z.object({
    intent: z.literal("update"),
    id: z.coerce.number().int().positive(),
    slug: z.string().min(1),
    url: z.url()
});

const deleteLinkSchema = z.object({
    intent: z.literal("delete"),
    id: z.coerce.number().int().positive()
});

const linkSchema = z.discriminatedUnion("intent", [createLinkSchema, updateLinkSchema, deleteLinkSchema]);

const handleError = (error: unknown) => {
    if (error instanceof UniqueConstraintViolationException) {
        return { error: "Slug already exists" };
    } else if (error instanceof Error) {
        return { error: error.message };
    }
    throw error;
}

async function createLink(data: z.infer<typeof createLinkSchema>) {
    const { slug, url } = data;
    const link = new Link(slug, url);
    try {
        await orm.em.persistAndFlush(link);
        return { error: null };
    } catch (error) {
        return handleError(error);
    }
}

async function updateLink(data: z.infer<typeof updateLinkSchema>) {
    const { id, slug, url } = data;
    const link = await orm.em.findOneOrFail(Link, id);
    link.slug = slug;
    link.url = url;

    try {
        await orm.em.flush();
        return { error: null };
    } catch (error) {
        return handleError(error);
    }
}

async function deleteLink(data: z.infer<typeof deleteLinkSchema>) {
    const { id } = data;
    await orm.em.removeAndFlush(orm.em.getReference(Link, id));
    return { error: null };
}

export const performAction = async (data: FormData) => {
    const result = linkSchema.safeParse(Object.fromEntries(data.entries()));
    if (!result.success) {
        return { error: result.error.message };
    }

    switch (result.data.intent) {
        case "create":
            return createLink(result.data);
        case "update":
            return updateLink(result.data);
        case "delete":
            return deleteLink(result.data);
        default: {
            const _exhaustive: never = result.data;
            throw new Error(`Invalid data: ${_exhaustive}`);
        }
    }
}
