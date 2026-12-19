import { z } from 'zod';
export declare const coords: z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
}, z.core.$strip>;
export declare const id: z.ZodString;
export declare const color: z.ZodString;
export declare const constrainedStrings: {
    name: z.ZodString;
    description: z.ZodString;
};
