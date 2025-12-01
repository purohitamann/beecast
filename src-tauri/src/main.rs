// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
// use tauri_plugin_dialog::Dialog;
// use tauri_plugin_fs::Fs;
fn main() {
    beecast_lib::run()
}
