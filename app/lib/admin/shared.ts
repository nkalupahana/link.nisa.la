import { UniqueConstraintViolationException } from "@mikro-orm/core";

export const handleError = (error: unknown) => {
    if (error instanceof UniqueConstraintViolationException) {
        return { error: "Slug already exists" };
    } else if (error instanceof Error) {
        return { error: error.message };
    }
    throw error;
}