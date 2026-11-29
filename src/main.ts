import "./style.css";
import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";

const character = document.querySelector<HTMLButtonElement>("#character");
const speech = document.querySelector<HTMLDivElement>("#speech");
const dismiss = document.querySelector<HTMLButtonElement>("#dismiss");
const actionButtons = document.querySelectorAll<HTMLButtonElement>("[data-message]");

character?.addEventListener("click", () => {
  if (speech) speech.textContent = "Hehe, kamu memanggilku! ✨";
});

actionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (speech) speech.textContent = button.dataset.message ?? "Halo!";
  });
});

dismiss?.addEventListener("click", async () => {
  try {
    await invoke("hide_companion");
  } catch {
    document.body.classList.add("is-hidden");
  }
});

// Drag from the small handle so clicking the character remains an interaction.
document.querySelector<HTMLElement>(".drag-handle")?.addEventListener("pointerdown", async () => {
  try {
    await getCurrentWindow().startDragging();
  } catch {
    // Browser preview does not expose native window dragging.
  }
});

// The sprite is animated only while the companion window is visible.
const visibilityObserver = new MutationObserver(() => {
  document.body.classList.toggle("is-hidden", document.body.classList.contains("is-hidden"));
});
visibilityObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
