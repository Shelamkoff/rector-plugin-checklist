import type {} from './locale/keys.js'
/**
 * Create the immutable Checklist v2 definition with stable item identities.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{items:Array<{id:string,text:string,checked:boolean}>}>}
 */
export function createChecklistPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    items: Array<{
        id: string;
        text: string;
        checked: boolean;
    }>;
}>;
