import { site } from "./site";

export type Tool = {
  slug: string;
  name: string;
  kind: string;
  visual: "level" | "pipeline";
  license: string;
  tagline: string;
  summary: string;
  about: string[];
  repo: string;
  releases: string;
  facts: { label: string; value: string }[];
  features: { title: string; body: string }[];
  quickstart: { title: string; body: string; code?: string }[];
  requirements?: { name: string; use: string; version: string; notes: string }[];
  reference?: { title: string; body: string; code: string }[];
  faq: { q: string; a: string }[];
};

export const tools: Tool[] = [
  {
    slug: "yaz0moto",
    name: "Yaz0moto",
    kind: "Level editor",
    visual: "level",
    license: "GPL-3.0",
    tagline: "A Deluxe-first level editor for Switch modders.",
    summary:
      "A New Super Mario Bros. U Deluxe level editor: a fork of Pyamoto built to stabilise and expand Deluxe support on Switch.",
    about: [
      "Yaz0moto is a dedicated fork of Pyamoto, designed to prioritise, stabilise, and expand support for New Super Mario Bros. U Deluxe on the Nintendo Switch.",
      "Pyamoto's changes are merged in over time, while Yaz0moto adds what Deluxe needs on top: little-endian .sarc levels, the Unit tileset folder, and BNTX textures (code taken from Miyamoto! DX).",
    ],
    repo: site.links.yaz0moto,
    releases: `${site.links.yaz0moto}/releases`,
    facts: [
      { label: "Based on", value: "Pyamoto, Miyamoto!, Miyamoto! DX" },
      { label: "Platforms", value: "Windows (x64), macOS (universal), Linux (x86_64)" },
      { label: "Level format", value: "Little-endian .sarc" },
      { label: "License", value: "GPL-3.0" },
    ],
    features: [
      { title: "Deluxe first", body: "Native support for Switch .sarc levels and Deluxe background naming." },
      { title: "Full tileset editing", body: "Edit the exact Unit tilesets a level uses, including block, ? block, coin, and conveyor animations." },
      { title: "Quick Paint", body: "Brush-paint ground and platforms. Edges, corners, and fill are picked for you, and the result stays editable." },
      { title: "Game tab", body: "Every tileset in the game plus your object packs, by world and level, ready to paint." },
      { title: "Unnamed levels", body: "Opens the 101 uncategorised Deluxe levels in worlds 40–50." },
      { title: "Safe game switching", body: "Opening a Wii U level in Deluxe mode (or the reverse) offers to switch games instead of corrupting it." },
      { title: "Crash fixes", body: "Fixes the background save crash and sprite crashes on Python 3.10+." },
      { title: "Ready-made builds", body: "Windows, macOS, and Linux releases with an updater (release and nightly channels)." },
    ],
    quickstart: [
      {
        title: "Download a release",
        body: "Grab the build for your system from the releases page. No Python or compiler needed. Windows: unzip and run Yaz0moto.exe. macOS: unzip and open Yaz0moto.app. Linux: use the AppImage or the .zip.",
      },
      {
        title: "Get past the first-launch warning",
        body: "Builds aren't code-signed. On Windows, choose More info → Run anyway. On macOS, click Done, then System Settings → Privacy & Security → Open Anyway, or run:",
        code: "xattr -dr com.apple.quarantine /path/to/Yaz0moto.app",
      },
      {
        title: "Point it at your game",
        body: "Pick New Super Mario Bros. U Deluxe in the setup wizard (or Preferences → Game Setup) and select the Course folder from your dumped romfs. Unit must sit right next to it.",
        code: "romfs/\n  Course/   ← select this\n  Unit/     ← tilesets (must be next to Course)\n  Model/    ← background models",
      },
      {
        title: "Edit and save",
        body: "Levels save as plain little-endian .sarc files. Edit Tilesets saves back into Unit, and you can export or import standalone .szs tilesets.",
      },
    ],
    reference: [
      {
        title: "Run from source (macOS & Linux)",
        body: "A C compiler is needed for the Cython extensions. On Windows, install Git, Python 3 (tick \u201cAdd Python to PATH\u201d) and Visual Studio Build Tools 2022 (Desktop development with C++), clone the repo, then follow Deluxe-Setup.md.",
        code: "git clone --recurse-submodules https://github.com/Steammaker212/Yaz0moto\ncd Yaz0moto\nbash setup_venv.sh\n.venv/bin/python3 main.py",
      },
      {
        title: "Custom backgrounds",
        body: "The zone Background tab shows the real Deluxe file name. That file in romfs/Model is where a custom background model goes.",
        code: "romfs/Model/dv_<name>.Nin_NX_NVN.szs\n# e.g. dv_Mori.Nin_NX_NVN.szs",
      },
    ],
    faq: [
      { q: "Does Yaz0moto include game files?", a: "No. You must provide your own legally obtained, dumped game files." },
      { q: "Can I still edit Wii U levels?", a: "Yes. Everything Pyamoto does for the Wii U game still works, and the tests cover Wii U tileset round trips." },
      { q: "I'm coming from Pyamoto or Miyamoto! DX", a: "Your Pyamoto settings and data are copied across on first launch, and Miyamoto! DX settings are recognised." },
      { q: "How do I update?", a: "Use the bundled updater, or run \u201cYaz0moto-Updater update\u201d from a terminal. Updates installed this way don't trigger the macOS warning again." },
      { q: "Where do I report bugs?", a: "Open an issue on the Yaz0moto repository. Pull requests are welcome too." },
    ],
  },
  {
    slug: "sweetdx",
    name: "SweetDX",
    kind: "Custom code",
    visual: "pipeline",
    license: "GPL-3.0-or-later",
    tagline: "A sweeter way to mod Deluxe.",
    summary:
      "A Deno/TypeScript toolchain for custom code in NSMBU Deluxe v1.0.0: a port of LibHakkun and codedx that turns your C++ into a subsdk0 and an IPS patch.",
    about: [
      "SweetDX is a toolchain for modding New Super Mario Bros. U Deluxe v1.0.0. You give it your C++ code, a symbol file with the addresses you know, and a hook file that says where to patch. It produces a subsdk0 and an IPS patch you can drop into the game.",
      "It was made while working on Steam's New Super Mario Bros. Deluxe, so it's built around NSMBU Deluxe specifically. Much of its code and assets come from LibHakkun and codedx.",
    ],
    repo: site.links.sweetdx,
    releases: `${site.links.sweetdx}/releases`,
    facts: [
      { label: "Targets", value: "NSMBU Deluxe v1.0.0" },
      { label: "Output", value: "subsdk0 + IPS patch" },
      { label: "Ports", value: "LibHakkun, codedx" },
      { label: "Team", value: "jabonchan, Steammaker212, mariopossamato" },
    ],
    features: [
      { title: "Less setup", body: "Just a few programs in your PATH. No Python environment, no extra build scripts." },
      { title: "Readable formats", body: "Reworked .sym and .hks files that are easier to read and write." },
      { title: "Four hook types", body: "hook, call, instr, and data cover branching, calls, single instructions, and raw bytes." },
      { title: "Free trampolines", body: "Declare a trampoline and SweetDX generates the code to run the original instruction." },
      { title: "Safe by default", body: "Never overwrites output or logs. A failed build removes its output so you can just re-run." },
      { title: "Every platform", body: "Windows, Linux, and macOS on x86_64 and AArch64, with assets embedded in one binary." },
    ],
    requirements: [
      { name: "clang++", use: "Compiles C++/ASM, assembles patch instructions", version: "16+", notes: "Windows: MSYS2 or the LLVM installer · Linux: distro clang (LLVM APT repo if older than 16) · macOS: Homebrew llvm. Xcode's clang won't work." },
      { name: "clang", use: "Compiles C sources", version: "16+ (same install)", notes: "Installed with clang++" },
      { name: "c++filt", use: "Demangles hook symbols", version: "Any", notes: "Windows: MSYS2 binutils (not in the LLVM installer) · Linux: binutils · macOS: Xcode Command Line Tools" },
      { name: "arm-none-eabi-ld", use: "Links the final ELF", version: "Any", notes: "Windows: devkitPro devkitARM (add its bin folder to PATH) · Linux: binutils-arm-none-eabi / arm-none-eabi-binutils · macOS: Homebrew arm-none-eabi-binutils" },
    ],
    quickstart: [
      {
        title: "Get the binary",
        body: "Download a release, or build it yourself with Deno (it cross-compiles, so you can build every platform from any machine). Pick AArch64 for ARM machines, x86_64 otherwise. Rename it to sweetdx and put it in your PATH.",
        code: "deno task compile          # all six binaries\ndeno task compile-windows  # or just one platform",
      },
      {
        title: "Create a project",
        body: "The path can't exist yet, but its parent must.",
        code: "sweetdx --init=./source\n\nsource/\n  code/     .cpp, .c and .s files\n  hooks/    .hks files\n  include/  .hpp and .h files\n  nso/      your NSMBUDX main\n  symbols/  .sym files",
      },
      {
        title: "Add your files",
        body: "Drop in your code, hooks, symbols, and the main from your own copy of the game. Don't forget the required static_init file and hook (see reference below).",
      },
      {
        title: "Compile",
        body: "All three flags are required, in any order. Output and log paths must not exist yet. Add --verbose to see the log live.",
        code: "sweetdx --source=./source --output=./output --log-file=debug.log",
      },
    ],
    reference: [
      {
        title: ".sym: symbols that exist in the game",
        body: "One \u201cname = address;\u201d per line (the ; is optional). Names can be mangled or demangled C++ or plain C. # starts a comment. Constructors and destructors need a variant: \u201cname as C1 = address;\u201d (C1–C3, D0–D2).",
        code: "# got entries\ngot_main_crt0 = 0x00C61A00;\ngot_spriteToProfileList = 0x00C61B18;\n\n# Math\nsin(float) = 0x009AD484;\natan2(float, float) = 0x009AD544;\nsqrt(float) = 0x009AD43C;",
      },
      {
        title: ".hks: what to patch",
        body: "A name and : with no indentation, then indented key: value fields. @ starts a comment. Every hook needs a type and an address, and names and addresses must be unique.",
        code: "@ Branch to your function instead of the game's\nProfile_get:\n    type:     hook\n    address:  0x000182A0\n    symbol:   Profile::get(unsigned int)\n\n@ Call your function, then keep going\nmisc_init:\n    type:    call\n    address: 0x00562998\n    symbol:  misc_init\n\n@ Replace one 32-bit ARM instruction\nSpriteToProfileTableNoSInit:\n    type:         instr\n    instruction:  bx lr\n    address:      0x00014724\n\n@ Write raw bytes (no alignment needed)\nFoo_data:\n    type:    data\n    address: 0x00123456\n    data:    DE AD BE EF",
      },
      {
        title: "Trampolines",
        body: "Add a trampoline to a hook to call the original code. You only declare it, SweetDX writes it. Don't hook position-dependent instructions (PC-relative loads or branches) if you use one.",
        code: "Foo_hook:\n    type:       hook\n    address:    0x00123456\n    symbol:     Foo_hook(int value)\n    trampoline: Foo_original(int value)\n\n// C++\nint Foo_original(int value);\nint Foo_hook(int value) {\n    // Do your thing here\n    return Foo_original(value);\n}",
      },
      {
        title: "static_init (required)",
        body: "The crt0 doesn't run static initialisation, so your project won't link without this. Save it as a .c file in source/code/ (or wrap it in extern \u201cC\u201d in a .cpp), and add the hook below in source/hooks/.",
        code: "extern unsigned int **got_spriteToProfileList;\nextern unsigned int *_ZN7Profile19spriteToProfileListE;\n\ntypedef void (*InitFunc)(void);\nextern InitFunc __init_array_start;\nextern InitFunc __init_array_end;\n\nvoid static_init() {\n    got_spriteToProfileList = &_ZN7Profile19spriteToProfileListE;\n    for (InitFunc *p = &__init_array_start; p < &__init_array_end; p++)\n        (*p)();\n}\n\nint __cxa_atexit(void (*func)(void *), void *arg, void *d) { return 0; }\nvoid *__dso_handle = 0;\n\n@ source/hooks/static_init.hks\nstatic_init:\n    type:      hook\n    address:   0x0000019C\n    symbol:    static_init_hook",
      },
    ],
    faq: [
      { q: "Why not just use LibHakkun or codedx?", a: "You totally can. SweetDX needs less setup than codedx (no Python environment or extra build scripts) and uses reworked, more readable .sym and .hks formats." },
      { q: "Which game version does it target?", a: "New Super Mario Bros. U Deluxe v1.0.0." },
      { q: "My build failed. What now?", a: "SweetDX removes the --output folder on failure but keeps the log. Check the log, fix the problem, and run the same command again." },
      { q: "My project won't link", a: "Make sure you've added the static_init .c file (with __cxa_atexit and __dso_handle) and the static_init_hook hook." },
      { q: "Does SweetDX include game code?", a: "No. It contains no Nintendo code, assets, or executables. Use main from your own legally obtained copy." },
      { q: "How do I run the tests?", a: "Inside the repository, run \u201cdeno task test\u201d." },
    ],
  },
];

export const getTool = (slug: string) => tools.find((t) => t.slug === slug);
