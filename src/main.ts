import "./style.css";
import { invoke } from "@tauri-apps/api/core";

const dismiss = document.querySelector<HTMLButtonElement>("#dismiss");
dismiss?.addEventListener("click", async () => {
  try {
    await invoke("hide_companion");
  } catch (error) {
    console.error("Unable to hide companion window:", error);
  }
});
