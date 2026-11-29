import "./style.css";
import { invoke } from "@tauri-apps/api/core";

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
    // Keep the UI usable in a regular browser during frontend development.
    document.body.classList.add("is-hidden");
  }
});

// The popup is intentionally event-driven: no polling or animation loop runs while idle.
