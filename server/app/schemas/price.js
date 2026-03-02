import { z } from "zod";

export const priceSchema = z.object({
    price: z.coerce.number().positive(),
    date: z.coerce.number().int()
});

