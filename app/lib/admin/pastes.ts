import { z } from "zod";
import orm from "~/db";
import { Paste } from "~/entities/paste";
import { handleError } from "./shared";

const createPasteSchema = z.object({
    intent: z.literal("create"),
    slug: z.string().min(1),
    content: z.string().min(1)
});

const updatePasteSchema = z.object({
    intent: z.literal("update"),
    id: z.coerce.number().int().positive(),
    slug: z.string().min(1),
    content: z.string().min(1)
});

const deletePasteSchema = z.object({
    intent: z.literal("delete"),
    id: z.coerce.number().int().positive()
});

const pasteSchema = z.discriminatedUnion("intent", [createPasteSchema, updatePasteSchema, deletePasteSchema]);

async function createPaste(data: z.infer<typeof createPasteSchema>) {
    const { slug, content } = data;
    const paste = new Paste(slug, content);
    try {
        await orm.em.persistAndFlush(paste);
        return { error: null };
    } catch (error) {
        return handleError(error);
    }
}

async function updatePaste(data: z.infer<typeof updatePasteSchema>) {
    const { id, slug, content } = data;
    const paste = await orm.em.findOneOrFail(Paste, id);
    paste.slug = slug;
    paste.content = content;

    try {
        await orm.em.flush();
        return { error: null };
    } catch (error) {
        return handleError(error);
    }
}

async function deletePaste(data: z.infer<typeof deletePasteSchema>) {
    const { id } = data;
    await orm.em.removeAndFlush(orm.em.getReference(Paste, id));
    return { error: null };
}

export const performAction = async (data: FormData) => {
    const result = pasteSchema.safeParse(Object.fromEntries(data.entries()));
    if (!result.success) {
        return { error: result.error.message };
    }

    switch (result.data.intent) {
        case "create":
            return createPaste(result.data);
        case "update":
            return updatePaste(result.data);
        case "delete":
            return deletePaste(result.data);
        default: {
            const _exhaustive: never = result.data;
            throw new Error(`Invalid data: ${_exhaustive}`);
        }
    }
}
