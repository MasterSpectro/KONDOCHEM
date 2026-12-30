#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running KONDOCHEM");
}

#[cfg(test)]
mod tests {
    #[test]
    fn application_package_has_expected_name() {
        assert_eq!(env!("CARGO_PKG_NAME"), "kondochem");
    }
}

