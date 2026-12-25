/** Resolve after window load + an idle slot, so motion code never competes with first paint. */
export function afterLoadIdle(): Promise<void> {
  return new Promise((resolve) => {
    const idle = () => {
      const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: object) => number }).requestIdleCallback;
      if (ric) ric(() => resolve(), { timeout: 2000 });
      else setTimeout(resolve, 300);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  });
}
