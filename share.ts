// Never forward search parameters, an incoming invitation or a private hand.
// A challenge hash is supplied only for an intentional invitation or Daily Boom.
export async function share(text: string, hash = "") {
  const url = location.origin + location.pathname + hash;
  const status = document.querySelector<HTMLElement>("#share-status")!;
  status.replaceChildren();
  if (navigator.share) {
    try {
      await navigator.share({ title: "Tic Tac Boom", text, url });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  const message = `${text}\n${url}`;
  try {
    await navigator.clipboard.writeText(message);
    status.textContent = hash ? "Challenge copied!" : "Result copied!";
  } catch {
    const field = document.createElement("textarea");
    field.readOnly = true;
    field.value = message;
    field.setAttribute("aria-label", "Copy this message");
    status.replaceChildren("Select and copy:", field);
    field.focus();
    field.select();
  }
}
