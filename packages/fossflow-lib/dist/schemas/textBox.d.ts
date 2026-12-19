import { z } from 'zod';
export declare const textBoxSchema: z.ZodObject<{
    id: z.ZodString;
    tile: z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>;
    content: z.ZodString;
    fontSize: z.ZodOptional<z.ZodNumber>;
    orientation: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"X">, z.ZodLiteral<"Y">]>>;
}, z.core.$strip>;
