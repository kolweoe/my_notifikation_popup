mod tray;
mod window_manager;

use tauri::Manager;

#[tauri::command]
fn hide_companion(app: tauri::AppHandle) -> Result<(), String> {
    window_manager::hide(&app)
}

#[tauri::command]
fn show_companion(app: tauri::AppHandle) -> Result<(), String> {
    window_manager::show(&app)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![hide_companion, show_companion])
        .setup(|app| {
            tray::install(app)?;
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.set_always_on_top(true);
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running desktop companion");
}
