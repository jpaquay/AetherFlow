import { z } from 'zod';
export declare const colorSchema: z.ZodObject<{
    id: z.ZodString;
    value: z.ZodString;
}, z.core.$strip>;
export declare const colorsSchema: z.ZodArray<z.ZodObject<{
    id: z.ZodString;
    value: z.ZodString;
}, z.core.$strip>>;
