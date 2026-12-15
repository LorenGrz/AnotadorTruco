let lock: WakeLockSentinel | null = null;
let wanted = false;

async function request(): Promise<void> {
  if (!wanted || lock || document.visibilityState !== "visible") return;
  try {
    lock = await navigator.wakeLock.request("screen");
    lock.addEventListener("release", () => (lock = null));
  } catch {
    // denied (battery saver, no user gesture yet): the screen just may dim
  }
}

/** Keeps the screen on while `on`; the browser drops the lock when the tab hides, so it asks again on return. */
export function keepAwake(on: boolean): () => void {
  if (!("wakeLock" in navigator)) return () => {};
  wanted = on;
  if (on) void request();
  else void lock?.release();
  const again = () => void request();
  document.addEventListener("visibilitychange", again);
  return () => {
    document.removeEventListener("visibilitychange", again);
    wanted = false;
    void lock?.release();
  };
}
