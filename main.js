/**
 * ADITYA (SYNCODEX7) PORTFOLIO - CORE LOGIC & INTERACTION ENGINE
 */

// Project Architecture Data for Deep-Dive Modals
const PROJECT_SPECS = {
  snapshot: {
    title: 'snapshot-forensics',
    badge: 'RING -2 SMM FORENSICS',
    repoUrl: 'https://github.com/SyncodeX7/snapshot-forensics',
    html: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs font-mono text-cyan-200">
          <strong>Firmware Overview:</strong> Periodic physical-memory snapshots from System Management Mode (SMM). Operates at Ring -2 below the OS kernel, allowing uncheatable memory extraction for kernel rootkit detection and forensic analysis.
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Architecture Execution Pipeline</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <div class="flex items-center space-x-2 text-cyan-400 font-semibold">
            <span>[ QEMU Q35 / EDK II OVMF ]</span>
            <span>&rarr;</span>
            <span>[ Periodic SMI Trigger ]</span>
          </div>
          <div class="pl-4 text-slate-400">
            • Customized EDK II / OVMF firmware driver initializes periodic APIC/SMI timers.<br>
            • CPU transitions execution context into SMRAM (System Management RAM).
          </div>
          <div class="flex items-center space-x-2 text-amber-400 font-semibold pt-1">
            <span>[ SMM Snapshot Engine ]</span>
            <span>&rarr;</span>
            <span>[ Volatility 3 Memory Forensic Audit ]</span>
          </div>
          <div class="pl-4 text-slate-400">
            • Dumps physical DRAM pages via DMA-safe buffers without guest OS interruption.<br>
            • Automated Volatility 3 pipeline validates kernel struct integrity, detecting Direct Kernel Object Modification (DKOM) and hidden processes.
          </div>
          <div class="flex items-center space-x-2 text-emerald-400 font-semibold pt-1">
            <span>[ Web GUI Dashboard & GNOME Boxes Tooling ]</span>
          </div>
          <div class="pl-4 text-slate-400">
            • Real-time web visualization dashboard and benchmarking suite measuring SMI latency overhead down to the microsecond.
          </div>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Key Engineering Milestones</h4>
        <ul class="list-disc list-inside space-y-1.5 text-xs text-slate-300 font-sans">
          <li>Isolated SMM execution space immune to ring-0 rootkits and kernel memory tampering.</li>
          <li>Full integration with EDK II OVMF builds running on standard QEMU Q35 virtual chipsets.</li>
          <li>Benchmark suite profiling SMI execution jitter and host performance impact.</li>
          <li>Web GUI providing instant timeline visualization of memory alterations.</li>
        </ul>
      </div>
    `
  },
  paper: {
    title: 'Below the Operating System',
    badge: 'RESEARCH PAPER • FIRMWARE FORENSICS',
    repoUrl: 'https://github.com/SyncodeX7/snapshot-forensics/blob/main/paper%20with%20impl%20v2.pdf',
    linkLabel: 'Download Paper (PDF)',
    html: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-violet-950/30 border border-violet-500/20 text-xs font-mono text-violet-200">
          <strong>Abstract:</strong> Tools that diagnose crashed or compromised computers typically depend on the very operating system they are trying to diagnose. This paper presents a firmware-level alternative: using System Management Mode (SMM) to take periodic snapshots of physical memory from a chipset timer interrupt, independent of OS health. It defines a threat model, maps the design space, and evaluates a working EDK II/OVMF prototype on QEMU/KVM Q35 with a Linux 6.12.58 guest.
        </div>

        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-1.5">
          <div><span class="text-white/40">Author:</span> <span class="text-white">Aditya Vardhan</span></div>
          <div><span class="text-white/40">Published:</span> <span class="text-violet-300">November 2026</span> &bull; Independent Research Study</div>
          <div><span class="text-white/40">Keywords:</span> firmware, UEFI, System Management Mode, memory forensics, checkpointing, crash analysis, OVMF, OS-independent security</div>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Threat Model &amp; Design Goals</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <p>&bull; <strong>Adversary:</strong> Ring-0 kernel code execution attempting to hide processes, subvert in-OS acquisition tools, or wipe volatile artefacts &mdash; plus accidental kernel bugs, deadlocks, and panics.</p>
          <p>&bull; <strong>Trust assumptions:</strong> Authentic write-protected firmware, SMRAM locks (D_LCK / SMRR) engaged before bootloader execution, and chipset lock bits preventing the OS from reprogramming the periodic SMI timer.</p>
          <p>&bull; <strong>Goals:</strong> OS independence, snapshot integrity, bounded disruption, Volatility 3 forensic utility, and buffer confidentiality.</p>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Four Capture Strategies</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
          <div class="p-3 rounded-lg bg-black/50 border border-cyan-500/20">
            <span class="text-cyan-300 font-bold">Mode A &mdash; Full Copy</span>
            <p class="text-slate-400 mt-1">Copies every tracked page on every tick. Single-SMI atomic, but stall scales linearly with RAM.</p>
          </div>
          <div class="p-3 rounded-lg bg-black/50 border border-amber-500/20">
            <span class="text-amber-300 font-bold">Mode B &mdash; Hash Incremental</span>
            <p class="text-slate-400 mt-1">32-bit folded FNV-1a digest per 4 KiB page; copies only pages that differ from the baseline.</p>
          </div>
          <div class="p-3 rounded-lg bg-black/50 border border-emerald-500/20">
            <span class="text-emerald-300 font-bold">Mode C &mdash; Dirty-Bit Incremental</span>
            <p class="text-slate-400 mt-1">Walks 4-level x86-64 page tables from each core's CR3 and filters on the hardware Dirty bit without clearing it.</p>
          </div>
          <div class="p-3 rounded-lg bg-black/50 border border-violet-500/20">
            <span class="text-violet-300 font-bold">Mode D &mdash; Sliced Full</span>
            <p class="text-slate-400 mt-1">Copies at most Pmax pages per SMI using a persistent cursor, bounding worst-case latency.</p>
          </div>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Empirical Results &bull; 8 s SMI Period</h4>
        <div class="overflow-x-auto rounded-xl border border-white/10 bg-black/60">
          <table class="w-full text-left text-[11px] font-mono text-slate-300">
            <thead>
              <tr class="text-white/40 border-b border-white/10">
                <th class="p-3 font-semibold">Mode</th>
                <th class="p-3 font-semibold">Copied</th>
                <th class="p-3 font-semibold">SMI Total</th>
                <th class="p-3 font-semibold">Worst SMI</th>
                <th class="p-3 font-semibold">Overhead</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-white/[0.06]">
                <td class="p-3 text-cyan-300">A (Full)</td>
                <td class="p-3">5,110.0 MiB</td>
                <td class="p-3">1,203.0 ms</td>
                <td class="p-3">294.2 ms</td>
                <td class="p-3">1.253%</td>
              </tr>
              <tr class="border-b border-white/[0.06]">
                <td class="p-3 text-amber-300">B (Hash)</td>
                <td class="p-3">904.0 MiB</td>
                <td class="p-3">244.6 ms</td>
                <td class="p-3">97.9 ms</td>
                <td class="p-3">0.255%</td>
              </tr>
              <tr class="border-b border-white/[0.06]">
                <td class="p-3 text-emerald-300">C (Dirty)</td>
                <td class="p-3">904.0 MiB</td>
                <td class="p-3">218.9 ms</td>
                <td class="p-3">103.6 ms</td>
                <td class="p-3">0.228%</td>
              </tr>
              <tr>
                <td class="p-3 text-violet-300">D (Sliced)</td>
                <td class="p-3">425.8 MiB</td>
                <td class="p-3">188.6 ms</td>
                <td class="p-3">24.3 ms</td>
                <td class="p-3">0.112%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-[11px] font-mono text-white/40">1 GiB guest, 512 MiB reserved ring buffer, 109,016 tracked pages (425.8 MiB). Incremental modes cut write volume by 82%; sliced capture reduced worst-case stall 12.1&times; versus Mode A.</p>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Forensic Validation</h4>
        <ul class="list-disc list-inside space-y-1.5 text-xs text-slate-300 font-sans">
          <li>100% coverage of 109,016 tracked pages with zero FNV-1a hash mismatches across all four modes.</li>
          <li>Volatility 3 <code class="text-cyan-300">linux.pslist</code> reconstructed PID 1 (init) and PIDs 70&ndash;73 (snapw0&ndash;snapw3) with 100% precision &mdash; including Mode D's 14-tick sliced image.</li>
          <li>After controlled SysRq-c kernel panics, the reserved ring buffer retained the complete pre-crash process and memory state.</li>
        </ul>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Limitations &amp; Future Work</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <p>&bull; SMM memory-access policy must be narrowed from a broad PCD relaxation to explicit page-table mappings covering only validated RAM and the reserved buffer.</p>
          <p>&bull; The QEMU ICH9 timer has an 8-second minimum period; real hardware needs chipset-specific PCH/FCH drivers and bare-metal validation.</p>
          <p>&bull; Future work targets hardware-enforced buffer encryption, adaptive periodic + NMI/watchdog triggering, and evaluation on physical x86 platforms.</p>
        </div>
      </div>
    `
  },
  blackhole: {
    title: 'Event-Horizon (Black-Hole)',
    badge: 'GENERAL RELATIVISTIC VULKAN',
    repoUrl: 'https://github.com/SyncodeX7/Black-Hole',
    html: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-amber-950/30 border border-amber-500/20 text-xs font-mono text-amber-200">
          <strong>Physics Engine Overview:</strong> Real-time general-relativistic null-geodesic integrator in curved Schwarzschild spacetime using GPU-accelerated Vulkan compute shaders.
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Relativistic Math & Numerics</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <p>• <strong>Geodesic Equations:</strong> Light ray propagation solved numerically via Runge-Kutta 4th Order (RK4) integration of null trajectories in the Schwarzschild metric:</p>
          <p class="text-cyan-300 pl-3">ds² = -(1 - 2M/r)dt² + (1 - 2M/r)⁻¹dr² + r²(dθ² + sin²θ dφ²)</p>
          <p>• <strong>Accretion Disk Physics:</strong> Shakura-Sunyaev thin disk temperature profile with inner cutoff at ISCO (Innermost Stable Circular Orbit, r = 3 r_s).</p>
          <p>• <strong>Doppler Beaming & Redshift:</strong> Relativistic beaming equation boosting intensity for plasma approaching observer: I_obs = I_emit × δ⁴, where δ is the kinematic Doppler factor.</p>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Vulkan Pipeline Details</h4>
        <ul class="list-disc list-inside space-y-1.5 text-xs text-slate-300 font-sans">
          <li>Custom compute dispatch calculating millions of curved ray steps per frame at steady 60fps.</li>
          <li>SDL2 interactive orbit camera with exposure control and real-time parameter tuning.</li>
          <li>CPU fallback pipeline for numerical validation and headless CI test suites.</li>
        </ul>
      </div>
    `
  },
  bootloader: {
    title: 'Zuse-Bootloader',
    badge: '100% PURE NASM ASSEMBLY',
    repoUrl: 'https://github.com/SyncodeX7/Zuse-Bootloader',
    html: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-xs font-mono text-emerald-200">
          <strong>Bare-Metal Architecture:</strong> Standalone x86_64 UEFI boot manager written from scratch in NASM assembly without libc, EDK2, or GNU-EFI wrappers.
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Implementation Highlights</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <p>• <strong>Systemd-Boot Compatible:</strong> Parses configuration files from <code class="text-amber-300">\\loader\\loader.conf</code> and directory entries from <code class="text-amber-300">\\loader\\entries\\*.conf</code>.</p>
          <p>• <strong>Device Path Construction:</strong> Constructs UEFI File Device Paths (<code class="text-cyan-300">MEDIA_DEVICE_PATH</code> / <code class="text-cyan-300">MEDIA_FILEPATH_DP</code>) anchored to the boot filesystem handle.</p>
          <p>• <strong>Chain-Loading:</strong> Executes targets via direct UEFI core services (<code class="text-emerald-300">LoadImage()</code> &amp; <code class="text-emerald-300">StartImage()</code>).</p>
          <p>• <strong>Interactive Viewport Menu:</strong> Smooth arrow key scrolling, page navigation, and automatic viewport clipping when entries exceed visible rows.</p>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Zero-Bloat Verification</h4>
        <ul class="list-disc list-inside space-y-1.5 text-xs text-slate-300 font-sans">
          <li>Zero external runtime dependencies: produces a compact PE32+ executable image.</li>
          <li>Tested on physical hardware and QEMU OVMF virtualization.</li>
          <li>Full forward compatibility with the UEFI 2.x specification.</li>
        </ul>
      </div>
    `
  },
  lob: {
    title: 'Limit-Order-Book (LOB)',
    badge: 'SUB-MICROSECOND RUST HFT',
    repoUrl: 'https://github.com/SyncodeX7/Limit-Order-Book',
    html: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs font-mono text-cyan-200">
          <strong>HFT Engine Architecture:</strong> Institutional-grade deterministic matching engine implemented in Rust, engineered for sub-microsecond latency and zero-allocation critical path execution.
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Benchmark & Performance Profile</h4>
        <div class="grid grid-cols-2 gap-3 font-mono text-xs text-slate-300 mb-2">
          <div class="p-3 rounded-lg bg-black/50 border border-white/10">
            <span class="text-white/40 block text-[10px]">p50 MATCHING LATENCY</span>
            <span class="text-emerald-400 font-bold text-base">50 – 60 ns</span>
          </div>
          <div class="p-3 rounded-lg bg-black/50 border border-white/10">
            <span class="text-white/40 block text-[10px]">THROUGHPUT</span>
            <span class="text-cyan-400 font-bold text-base">&gt;11,000,000 ops/s</span>
          </div>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Mechanical Sympathy & Design</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <p>• <strong>Zero Heap Allocations:</strong> All order nodes, price levels, and order book book-keeping structures are allocated statically in contiguous arena buffers.</p>
          <p>• <strong>64-Byte Cache-Line Alignment:</strong> Order structs use <code class="text-amber-300">#[repr(align(64))]</code> to eliminate false sharing across CPU cores.</p>
          <p>• <strong>BBO Fast-Path:</strong> Best Bid &amp; Offer tracked via atomic pointer indices for O(1) instantaneous quote generation.</p>
        </div>
      </div>
    `
  },
  'zuse-kernel': {
    title: 'Zuse-Kernel',
    badge: 'SECURE RUST KERNEL',
    repoUrl: 'https://github.com/SyncodeX7/Zuse-Kernel',
    html: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-xs font-mono text-emerald-200">
          <strong>Kernel Overview:</strong> Security-first Unix-like kernel for x86_64 written entirely in Rust, targeting a small but complete POSIX system that boots to a usable shell. Inspired by Redox OS and named after Konrad Zuse.
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Bare-Metal Boot Path</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <p>• <strong>UEFI Ownership:</strong> Boots via Zuse-Bootloader, exits UEFI boot services, and owns the hardware directly.</p>
          <p>• <strong>Privilege Setup:</strong> GDT with kernel/user segments, TSS, IDT, PIC remapping, 100 Hz PIT, PS/2 keyboard, and RTC.</p>
          <p>• <strong>Memory:</strong> 16 GiB identity direct map from 2 MiB pages plus a first-fit heap with splitting and coalescing.</p>
          <p>• <strong>User Space:</strong> ELF64 loader, ring-3 shell, per-process page tables and kernel stacks, round-robin scheduling, <code class="text-cyan-300">exec</code>, and <code class="text-cyan-300">int 0x80</code> syscalls.</p>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Security Model</h4>
        <ul class="list-disc list-inside space-y-1.5 text-xs text-slate-300 font-sans">
          <li>Every user pointer is treated as hostile: range and mapping checks return <code class="text-emerald-300">EFAULT</code> instead of guessing.</li>
          <li>No user page is ever writable and executable at the same time; every user stack has a guard page below it.</li>
          <li>SMEP and SMAP enforced when supported, with explicit user-copy windows.</li>
          <li>A faulting user process dies alone instead of taking the kernel down.</li>
          <li>The booted image is verified against a SHA-256 digest pinned inside the loader; a mismatched kernel is never started.</li>
        </ul>
      </div>
    `
  },
  methor: {
    title: 'MeThor',
    badge: 'ENCRYPTED-TRAFFIC FORENSICS',
    repoUrl: 'https://github.com/SyncodeX7/MeThor',
    html: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-violet-950/30 border border-violet-500/20 text-xs font-mono text-violet-200">
          <strong>Forensics Overview:</strong> Encrypted-traffic metadata forensics CLI that needs no keys. Fingerprints TLS 1.3, DoH, and DoT sessions by timing, size patterns, SNI, and JA3/JA4/JA4S hashes, then correlates flows against threat-intel feeds.
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Capture &amp; Inspection</h4>
        <div class="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-300 space-y-2">
          <p>• <strong>Inputs:</strong> Live capture from any interface via raw sockets (<code class="text-amber-300">AF_PACKET</code>) and PCAP analysis with a native libpcap parser — no tshark or Zeek required.</p>
          <p>• <strong>TLS Parsing:</strong> ClientHello SNI, TLS version, cipher suites, extensions, and ALPN, plus HTTP/2 settings fingerprinting and Encrypted Client Hello (ECH) detection.</p>
          <p>• <strong>Fingerprints:</strong> JA3, JA4, and JA4S client/server hello hashing.</p>
        </div>

        <h4 class="text-sm font-mono text-white font-bold uppercase tracking-wider">Detection &amp; Output</h4>
        <ul class="list-disc list-inside space-y-1.5 text-xs text-slate-300 font-sans">
          <li>Flow statistics: packets, bytes, duration, inter-arrival times, size distribution, throughput, and forward/reverse ratio.</li>
          <li>Statistical anomaly detection with z-score baselining for beaconing, exfiltration, and DoH.</li>
          <li>YARA-like rule engine matching JA3/JA4/SNI/ports/anomaly/threat/beaconing/exfil, with JSON, URL, MISP, and STIX 2.1 threat-intel correlation.</li>
          <li>Outputs as table, JSON, CSV, Splunk KV, or STIX 2.1 bundle, with a Rich TUI live-flow dashboard.</li>
        </ul>
      </div>
    `
  }
};

// Open Project Detail Modal
function openProjectModal(key) {
  const data = PROJECT_SPECS[key];
  if (!data) return;

  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-badge').textContent = data.badge;
  document.getElementById('modal-content').innerHTML = data.html;
  document.getElementById('modal-repo-link').href = data.repoUrl;
  document.getElementById('modal-repo-label').textContent = data.linkLabel || 'Explore Source Code on GitHub';

  const modal = document.getElementById('project-modal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Command Palette Logic
function openCommandPalette() {
  const modal = document.getElementById('cmd-palette-modal');
  const input = document.getElementById('cmd-input');
  modal.classList.remove('hidden');
  input.value = '';
  filterCommands('');
  input.focus();
  document.body.style.overflow = 'hidden';
}

function closeCommandPalette() {
  const modal = document.getElementById('cmd-palette-modal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function filterCommands(query) {
  const items = document.querySelectorAll('.cmd-item');
  const q = query.toLowerCase().trim();

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    if (!q || text.includes(q)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });

  // Select first visible
  const visible = Array.from(items).filter(i => i.style.display !== 'none');
  items.forEach(i => i.classList.remove('selected'));
  if (visible.length > 0) {
    visible[0].classList.add('selected');
  }
}

// Copy to Clipboard with Toast
function copyToClipboard(text, customMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(customMsg || `Copied "${text}" to clipboard!`);
  }).catch(() => {
    showToast('Failed to copy text.');
  });
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-msg px-4 py-2.5 rounded-xl bg-obsidian-900 border border-cyan-500/40 text-xs font-mono text-cyan-200 shadow-2xl flex items-center space-x-2.5 backdrop-blur-md';
  toast.innerHTML = `
    <svg class="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Update Local Time in IST
function updateLiveTime() {
  const el = document.getElementById('terminal-live-time');
  if (!el) return;

  const now = new Date();
  const options = {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  const timeStr = new Intl.DateTimeFormat('en-GB', options).format(now);
  el.textContent = `${timeStr} IST`;
}

// DOM Ready Setup
document.addEventListener('DOMContentLoaded', () => {
  // Live IST Clock
  updateLiveTime();
  setInterval(updateLiveTime, 1000);

  // Command Palette Open Trigger
  const cmdBtn = document.getElementById('cmd-palette-btn');
  if (cmdBtn) {
    cmdBtn.addEventListener('click', openCommandPalette);
  }

  // Keyboard shortcut Ctrl+K / Cmd+K
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const modal = document.getElementById('cmd-palette-modal');
      if (modal.classList.contains('hidden')) {
        openCommandPalette();
      } else {
        closeCommandPalette();
      }
    }
    if (e.key === 'Escape') {
      closeCommandPalette();
      closeProjectModal();
    }
  });

  // Cmd palette input filtering & arrow keys
  const cmdInput = document.getElementById('cmd-input');
  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => {
      filterCommands(e.target.value);
    });

    cmdInput.addEventListener('keydown', (e) => {
      const items = Array.from(document.querySelectorAll('.cmd-item')).filter(i => i.style.display !== 'none');
      const selectedIndex = items.findIndex(i => i.classList.contains('selected'));

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length > 0) {
          if (selectedIndex >= 0) items[selectedIndex].classList.remove('selected');
          const next = (selectedIndex + 1) % items.length;
          items[next].classList.add('selected');
          items[next].scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length > 0) {
          if (selectedIndex >= 0) items[selectedIndex].classList.remove('selected');
          const prev = (selectedIndex - 1 + items.length) % items.length;
          items[prev].classList.add('selected');
          items[prev].scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (selectedIndex >= 0 && items[selectedIndex]) {
          items[selectedIndex].click();
        }
      }
    });
  }

  // Command items click handling
  document.querySelectorAll('.cmd-item').forEach(item => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-action');
      closeCommandPalette();

      if (action === 'goto') {
        const target = item.getAttribute('data-target');
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'url') {
        const url = item.getAttribute('data-url');
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
      } else if (action === 'copy') {
        const text = item.getAttribute('data-text');
        if (text) copyToClipboard(text);
      }
    });
  });

  // Project Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.classList.remove('border-cyan-500/50', 'bg-cyan-500/10', 'text-cyan-300');
        b.classList.add('border-white/10', 'bg-white/[0.02]', 'text-white/60');
      });

      btn.classList.add('active');
      btn.classList.remove('border-white/10', 'bg-white/[0.02]', 'text-white/60');
      btn.classList.add('border-cyan-500/50', 'bg-cyan-500/10', 'text-cyan-300');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Copy Email Buttons
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email');
      copyToClipboard(email, 'Email copied to clipboard!');
      const span = document.getElementById('copy-email-text');
      if (span) {
        const orig = span.textContent;
        span.textContent = 'Copied to clipboard!';
        setTimeout(() => { span.textContent = orig; }, 2000);
      }
    });
  }

  // Custom Cursor Follower Glow
  const glow = document.getElementById('cursor-glow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function loopCursor() {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;
      glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      requestAnimationFrame(loopCursor);
    }
    loopCursor();
  }

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
});
