declare global {
  interface Window {
    botpress?: { initialized: boolean; open: () => Promise<void>; state: string };
  }
}
export function hideMobileWebchatLauncher() {
  let style: HTMLStyleElement | undefined;
  let retry: number | undefined;
  const observer = new MutationObserver(installStyle);

  function installStyle() {
    window.clearTimeout(retry);
    const launcherRoot = document.getElementById("fab-root");
    if (!launcherRoot) return;
    if (!launcherRoot.shadowRoot) {
      // Attaching a shadow root does not notify the document observer.
      retry = window.setTimeout(installStyle, 100);
      return;
    }

    observer.disconnect();
    style = document.createElement("style");
    style.textContent = `
      .bpFabContainer {
        border-color: var(--primary-edge) !important;
        background: var(--primary-gloss), var(--neon) !important;
        box-shadow: var(--primary-shadow) !important;
      }

      .bpFabContainer:hover {
        background: var(--primary-gloss), var(--primary-active-background) !important;
      }

      .bpFabIcon {
        background-color: #fff !important;
      }

      @media (max-width: 767.98px) {
        .bpFabWrapper, [data-name='fab'], .bpUnreadMessage {
          display: none !important;
        }
      }
    `;
    launcherRoot.shadowRoot.append(style);
  }

  observer.observe(document.body, { childList: true, subtree: true });
  installStyle();
  return () => {
    observer.disconnect();
    window.clearTimeout(retry);
    style?.remove();
  };
}

async function waitForChat<T>(check: () => T | null, deadline: number) {
  do {
    const result = check();
    if (result) return result;
    await new Promise((resolve) => window.setTimeout(resolve, 100));
  } while (Date.now() < deadline);
  throw new Error("The Botpress assistant did not open");
}

export async function openWebchat() {
  const deadline = Date.now() + 10000;
  const chat = await waitForChat(() => {
    const widget = window.botpress;
    return widget?.initialized && typeof widget.open === "function" ? widget : null;
  }, deadline);

  if (chat.state !== "opened") await chat.open();
  await waitForChat(() => chat.state === "opened", deadline);
}
