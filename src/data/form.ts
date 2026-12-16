import { isAccessKey, WEB3FORMS_ENDPOINT } from '../lib/web3forms';

/**
 * Contact form settings. PUBLIC_FORM_KEY is the Web3Forms access key; empty = the form
 * tells visitors to call or e-mail instead. A malformed key stops the build.
 */
const rawKey = (import.meta.env.PUBLIC_FORM_KEY ?? '').trim();
if (rawKey && !isAccessKey(rawKey)) {
  throw new Error(`PUBLIC_FORM_KEY "${rawKey}" is not a Web3Forms access key (expected a UUID).`);
}
export const formKey: string = rawKey;
export const formEndpoint: string = formKey ? (import.meta.env.PUBLIC_FORM_ENDPOINT || WEB3FORMS_ENDPOINT) : '';
