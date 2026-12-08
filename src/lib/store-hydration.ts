export type PersistApi = {
  hasHydrated: () => boolean;
  onFinishHydration: (fn: () => void) => () => void;
};

export function whenHydrated(persist: PersistApi) {
  return new Promise<void>((resolve) => {
    if (persist.hasHydrated()) return resolve();
    const unsubscribe = persist.onFinishHydration(() => {
      unsubscribe();
      resolve();
    });
  });
}
