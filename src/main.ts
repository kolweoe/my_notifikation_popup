import "./style.css";
import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";

const dismiss = document.querySelector<HTMLButtonElement>("#dismiss");
const dragHandle = document.querySelector<HTMLDivElement>("#drag-handle");

dismiss?.addEventListener("click", async (event) => {
  event.stopPropagation();
  try {
    await invoke("hide_companion");
  } catch (error) {
    console.error("Unable to hide companion window:", error);
  }
});

dragHandle?.addEventListener("pointerdown", async (event) => {
  if (event.button !== 0) return;
  try {
    await getCurrentWindow().startDragging();
  } catch (error) {
    console.error("Unable to drag companion window:", error);
  }
});
