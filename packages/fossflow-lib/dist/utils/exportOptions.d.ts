import { Model, Size, Icon } from '../types';
export declare const generateGenericFilename: (extension: string) => string;
export declare const base64ToBlob: (base64: string, contentType: string, sliceSize?: number) => Blob;
export declare const downloadFile: (data: Blob, filename: string) => void;
export declare const transformToCompactFormat: (model: Model) => {
    t: string;
    i: string[][];
    v: number[][][][];
    _: {
        f: string;
        v: string;
    };
};
/**
 * Rehydrate a compact-format model.
 *
 * `iconLibrary` supplies the icon metadata used to resolve the compact
 * `icon` references. It is injected rather than imported so that the
 * published bundle does not have to carry the example icon packs: importing
 * them here pulled all five isopacks (1,062 base64 SVGs, ~2.4MB) into the
 * library's main entry point. Callers pass whichever packs they have
 * actually loaded, which also resolves against the live icon set rather
 * than a frozen snapshot. Unresolved icons fall back to a blank url, exactly
 * as unknown icons always have.
 */
export declare const transformFromCompactFormat: (compactModel: any, iconLibrary?: Icon[]) => Model;
export declare const exportAsJSON: (model: Model) => void;
export declare const exportAsCompactJSON: (model: Model) => void;
export declare const exportAsImage: (el: HTMLDivElement, size?: Size, scale?: number, bgcolor?: string) => Promise<string>;
