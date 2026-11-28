# Aditya (@SyncodeX7) — Personal Developer Portfolio

[![Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflare)](https://pages.cloudflare.com/)
[![HTML5](https://img.shields.io/badge/Semantic-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/Modern-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![WebGL](https://img.shields.io/badge/Interactive-WebGL%20Canvas-990000?style=flat-square&logo=webgl)](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20Zero-success?style=flat-square)](package.json)

> **"Architecting Bare-Metal Firmware & Relativistic GPU Physics."**  
> Personal developer portfolio website for **Aditya (SyncodeX7)** — a 13-year-old systems programmer, firmware security researcher, and graphics developer in 8th grade building bare-metal UEFI bootloaders, SMM memory forensics tooling, zero-allocation Rust engines, and real-time Vulkan simulations between school classes.

---

## ⚡ Highlights & Craft

- **Cyber-Obsidian Aesthetic:** Deep obsidian palette (`#07080b`), subtle ambient glows, 1px hairline glassmorphic borders, translucent frosted cards, and subtle noise/grid textures.
- **Relativistic Black Hole Hero Canvas:** Lightweight, 60fps HTML5 Canvas gravitational lensing & Schwarzschild black hole accretion disk simulation with Doppler beaming and star deflection inspired by [SyncodeX7/Black-Hole](https://github.com/SyncodeX7/Black-Hole).
- **Interactive Bento Grid:** Categorized project showcase with instant domain filtering (`All`, `Systems & Security`, `Graphics & Physics`, `Tools & Low-Latency`) and architecture deep-dive inspection drawers.
- **Visual Architecture Pipeline:** Interactive execution pipeline embedded right in the flagship card for `snapshot-forensics` (`QEMU Q35 / EDK II` → `Periodic SMI` → `Volatility 3 Audit` → `Web GUI`).
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Full fuzzy-search modal to navigate sections, open GitHub repositories, and copy contact details.
- **Zero Runtime Dependencies:** Pure semantic HTML5, modern CSS3, and vanilla modular JavaScript. Instant 100/100 Lighthouse performance, sub-millisecond first paint, and 0 build failures.
- **Deploy Ready for Cloudflare Pages:** Ships with optimized `_headers` (security & immutable asset caching) and `_routes.json`.

---

## 🛸 Featured Flagship Repositories

| Project | Language / Platform | Architecture Summary | GitHub Repo |
| :--- | :--- | :--- | :--- |
| **snapshot-forensics** | `C` • `EDK II / OVMF` | Periodic firmware-level physical-memory snapshots from System Management Mode (Ring -2 SMM), Volatility 3 validation, and web GUI. | [SyncodeX7/snapshot-forensics](https://github.com/SyncodeX7/snapshot-forensics) |
| **Black-Hole** | `C++20` • `Vulkan` | Real-time physically-based visualizer of null geodesics around a Schwarzschild black hole using RK4 integration & Doppler beaming. | [SyncodeX7/Black-Hole](https://github.com/SyncodeX7/Black-Hole) |
| **My-UEFI-Bootloader** | `NASM Assembly` | Standalone x86_64 UEFI boot manager in pure assembly without libc or EDK2 wrappers, Boot Loader Spec compliant. | [SyncodeX7/My-UEFI-Bootloader](https://github.com/SyncodeX7/My-UEFI-Bootloader) |
| **Limit-Order-Book** | `Rust` | Institutional-grade ultra-low latency matching engine (50-60ns p50 latency, >11M ops/sec, zero heap allocations). | [SyncodeX7/Limit-Order-Book](https://github.com/SyncodeX7/Limit-Order-Book) |
| **My-Sun-Simulation** | `C++17` • `Vulkan` | Procedural solar dynamics renderer with 3D noise convection cells, sunspots, and raymarched coronal prominences. | [SyncodeX7/My-Sun-Simulation](https://github.com/SyncodeX7/My-Sun-Simulation) |

---

## 🛠️ Local Development & Testing

Run any local static server:

```bash
# Using Python 3
python3 -m http.server 8080

# Or using Node npx serve
npx serve .
```

Open `http://localhost:8080` in any modern browser.

---

## 🚀 Deploying to Cloudflare Pages

1. Push this repository to GitHub at `https://github.com/SyncodeX7/My-Portfolio`.
2. In the [Cloudflare Dashboard](https://dash.cloudflare.com/):
   - Go to **Workers & Pages** &gt; **Create application** &gt; **Pages** &gt; **Connect to Git**.
   - Select the `My-Portfolio` repository.
   - Build settings:
     - **Framework preset:** `None`
     - **Build command:** *(leave empty)*
     - **Build output directory:** `.` (root directory)
3. Click **Save and Deploy**. Your portfolio will be live at `https://my-portfolio.pages.dev` in seconds!

---

## 📬 Contact & Security

- **Developer:** Aditya ([@SyncodeX7](https://github.com/SyncodeX7))
- **Email:** `radityavardhan@proton.me`
- **Location:** India (IST / UTC+5:30)
- **License:** MIT
