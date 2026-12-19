import { z } from 'zod';
export declare const connectorStyleOptions: readonly ["SOLID", "DOTTED", "DASHED"];
export declare const connectorLineTypeOptions: readonly ["SINGLE", "DOUBLE", "DOUBLE_WITH_CIRCLE"];
export declare const connectorLabelSchema: z.ZodObject<{
    id: z.ZodString;
    text: z.ZodString;
    position: z.ZodNumber;
    height: z.ZodOptional<z.ZodNumber>;
    line: z.ZodOptional<z.ZodEnum<{
        1: "1";
        2: "2";
    }>>;
    showLine: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const anchorSchema: z.ZodObject<{
    id: z.ZodString;
    ref: z.ZodObject<{
        item: z.ZodOptional<z.ZodString>;
        anchor: z.ZodOptional<z.ZodString>;
        tile: z.ZodOptional<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const connectorSchema: z.ZodObject<{
    id: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    startLabel: z.ZodOptional<z.ZodString>;
    endLabel: z.ZodOptional<z.ZodString>;
    startLabelHeight: z.ZodOptional<z.ZodNumber>;
    centerLabelHeight: z.ZodOptional<z.ZodNumber>;
    endLabelHeight: z.ZodOptional<z.ZodNumber>;
    labels: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        text: z.ZodString;
        position: z.ZodNumber;
        height: z.ZodOptional<z.ZodNumber>;
        line: z.ZodOptional<z.ZodEnum<{
            1: "1";
            2: "2";
        }>>;
        showLine: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    color: z.ZodOptional<z.ZodString>;
    customColor: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodNumber>;
    style: z.ZodOptional<z.ZodEnum<{
        SOLID: "SOLID";
        DOTTED: "DOTTED";
        DASHED: "DASHED";
    }>>;
    lineType: z.ZodOptional<z.ZodEnum<{
        SINGLE: "SINGLE";
        DOUBLE: "DOUBLE";
        DOUBLE_WITH_CIRCLE: "DOUBLE_WITH_CIRCLE";
    }>>;
    showArrow: z.ZodOptional<z.ZodBoolean>;
    anchors: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        ref: z.ZodObject<{
            item: z.ZodOptional<z.ZodString>;
            anchor: z.ZodOptional<z.ZodString>;
            tile: z.ZodOptional<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
}, z.core.$strip>;
