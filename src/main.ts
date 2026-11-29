import "./style.css";
import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";

const dismiss = document.querySelector<HTMLButtonElement>("#dismiss");
const companion = document.querySelector<HTMLElement>("#companion");
dismiss?.addEventListener("click", async (event) => {
  event.stopPropagation();
  try { await invoke("hide_companion"); }
  catch (error) { console.error("Unable to hide companion window:", error); }
});
companion?.addEventListener("pointerdown", async (event) => {
  if (event.button !== 0 || (event.target as HTMLElement).closest("#dismiss")) return;
  try { await getCurrentWindow().startDragging(); }
  catch (error) { console.error("Unable to drag companion window:", error); }
});
