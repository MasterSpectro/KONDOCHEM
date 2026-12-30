use std::error::Error;
use std::fs::{self, File};
use std::path::Path;

fn set_pixel(pixels: &mut [u8], x: i32, y: i32, color: [u8; 4]) {
    if (0..512).contains(&x) && (0..512).contains(&y) {
        let offset = ((y * 512 + x) * 4) as usize;
        pixels[offset..offset + 4].copy_from_slice(&color);
    }
}

fn draw_line(
    pixels: &mut [u8],
    start: (i32, i32),
    end: (i32, i32),
    color: [u8; 4],
    thickness: i32,
) {
    let (mut x0, mut y0) = start;
    let (x1, y1) = end;
    let dx = (x1 - x0).abs();
    let sx = if x0 < x1 { 1 } else { -1 };
    let dy = -(y1 - y0).abs();
    let sy = if y0 < y1 { 1 } else { -1 };
    let mut error = dx + dy;

    loop {
        for ox in -thickness..=thickness {
            for oy in -thickness..=thickness {
                if ox * ox + oy * oy <= thickness * thickness {
                    set_pixel(pixels, x0 + ox, y0 + oy, color);
                }
            }
        }
        if x0 == x1 && y0 == y1 {
            break;
        }
        let doubled = 2 * error;
        if doubled >= dy {
            error += dy;
            x0 += sx;
        }
        if doubled <= dx {
            error += dx;
            y0 += sy;
        }
    }
}

fn draw_circle(
    pixels: &mut [u8],
    cx: i32,
    cy: i32,
    radius: i32,
    color: [u8; 4],
) {
    for y in -radius..=radius {
        for x in -radius..=radius {
            if x * x + y * y <= radius * radius {
                set_pixel(pixels, cx + x, cy + y, color);
            }
        }
    }
}

fn generate_icon() -> Result<(), Box<dyn Error>> {
    let icon_path = Path::new("icons/icon.png");
    if icon_path.exists() {
        return Ok(());
    }

    fs::create_dir_all("icons")?;
    let mut pixels = vec![0_u8; 512 * 512 * 4];
    for pixel in pixels.chunks_exact_mut(4) {
        pixel.copy_from_slice(&[13, 34, 44, 255]);
    }

    let orbit = [119, 190, 178, 255];
    for angle in [0.0_f64, 1.0472, 2.0944] {
        let (sin_a, cos_a) = angle.sin_cos();
        let mut previous = None;
        for step in 0..=720 {
            let theta = step as f64 * std::f64::consts::TAU / 720.0;
            let x = 256.0 + 174.0 * theta.cos() * cos_a - 92.0 * theta.sin() * sin_a;
            let y = 256.0 + 174.0 * theta.cos() * sin_a + 92.0 * theta.sin() * cos_a;
            let point = (x.round() as i32, y.round() as i32);
            if let Some(last) = previous {
                draw_line(&mut pixels, last, point, orbit, 3);
            }
            previous = Some(point);
        }
    }

    draw_circle(&mut pixels, 256, 256, 29, [218, 240, 230, 255]);
    draw_circle(&mut pixels, 256, 256, 13, [36, 112, 105, 255]);
    draw_circle(&mut pixels, 430, 256, 10, [218, 240, 230, 255]);
    draw_circle(&mut pixels, 169, 105, 8, [218, 240, 230, 255]);
    draw_circle(&mut pixels, 169, 407, 8, [218, 240, 230, 255]);

    let file = File::create(icon_path)?;
    let mut encoder = png::Encoder::new(file, 512, 512);
    encoder.set_color(png::ColorType::Rgba);
    encoder.set_depth(png::BitDepth::Eight);
    encoder.write_header()?.write_image_data(&pixels)?;
    Ok(())
}

fn main() -> Result<(), Box<dyn Error>> {
    println!("cargo:rerun-if-changed=build.rs");
    generate_icon()?;
    tauri_build::build();
    Ok(())
}
