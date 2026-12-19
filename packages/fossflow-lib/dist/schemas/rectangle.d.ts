import { z } from 'zod';
export declare const rectangleSchema: z.ZodObject<{
    id: z.ZodString;
    color: z.ZodOptional<z.ZodString>;
    customColor: z.ZodOptional<z.ZodString>;
    from: z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>;
    to: z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
