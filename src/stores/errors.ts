import { readonly, ref } from 'vue';
import type { Ref } from 'vue';

const error: Ref<Error | null> = ref(null);

export const errorCurrent = readonly(error);

export function setError(errorObject: Error) {
  error.value = errorObject;
}
