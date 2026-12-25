# Promo Screenshot Scripts

## macOS

```sh
pnpm promo:feature-screenshots
```

The macOS capture defaults to the isolated local Debug backend. To recreate the
production-backed app state, pass the environment explicitly:

```sh
ZUSH_PROMO_BACKEND_ENVIRONMENT=prod pnpm promo:feature-screenshots --target=landing
```

The script passes that selection to both the launched app and every promo
fixture, so a fixture cannot reset the capture back to the local backend.

The `app-store` target writes ten light-theme, lossless PNG screenshots at
2880×1800 pixels to `../zush-assets/App Store` by default.

Offline Mode is shown with Ollama on the landing (`ollama`) and with LM Studio in
the App Store set (`lm-studio`). The `ollama` scene needs no running Ollama: the
Debug app shows the recommended pair of models as installed. When `lm-studio` is
selected, the script starts the LM Studio server with `lms` and loads the
screenshot model when necessary, then stops whatever it started. Override the defaults with
`ZUSH_PROMO_LM_STUDIO_ENDPOINT`, `ZUSH_PROMO_LM_STUDIO_CLI`, and
`ZUSH_PROMO_LM_STUDIO_MODEL` (default `google/gemma-4-e4b`).

## Windows

Run this on Windows, because the script builds, launches, and captures the WinUI client:

```powershell
pnpm promo:windows-feature-screenshots
```

The Windows capture path is intentionally locked to the Debug app build. The app-side promo fixture is Debug-only and forces the UI into a Pro state for screenshots. The script also overrides Supabase settings to a local offline endpoint by default, so capture runs cannot register installs or usage in the production database.

The capture keeps the app window at its own default size. Landing and Store assets are created by scaling that captured window into the output canvas, not by resizing the live app window. The capture is per-monitor DPI aware, so on a scaled display (for example 200%) the window is captured at its physical pixel size instead of a blurry logical-size copy.

On the ARM64 development VM, build the app natively and pass it explicitly instead of the default `win-x64` build:

```powershell
pnpm promo:windows-feature-screenshots --only=folder-sorting,template-transfer --skip-build --app-exe="..\zush-windows\src\Zush.Windows.App\bin\arm64\Debug\net8.0-windows10.0.19041.0\win-arm64\Zush.Windows.App.exe"
node scripts/promo/generate-showcase-responsive-assets.mjs --output-dir=public/images/showcase/windows --only=folder-sorting,template-transfer
```

The second command refreshes the responsive landing sizes for the recaptured Windows scenes. A main Windows release submits the Store set from `../zush-assets/Microsoft Store/Windows` automatically.

If `../zush-assets/#test files/Files` is unavailable, the script falls back to `zush-windows/test-assets/Files` and seeds any missing promo image/video files from local demo assets so thumbnails stay real instead of generic file icons.

The BYOK and Offline AI screenshots use real working inputs. For BYOK, the script reads a Gemini or OpenAI key from env and passes it only to the isolated Debug screenshot process. Gemini is preferred when both are available:

The script also loads `.env`, `env`, and `.env.local` from the `zush-windows`
project root. Landing-side values must already be present in the process
environment; use `scripts/with-1password.sh` from the `zush-landing` root.

```powershell
$env:GEMINI_API_KEY = "..."
# or
$env:GOOGLE_API_KEY = "..."
# or
$env:OPENAI_API_KEY = "..."
```

You can override the promo provider explicitly:

```powershell
$env:ZUSH_WINDOWS_PROMO_AI_PROVIDER = "openai" # or "gemini"
$env:ZUSH_WINDOWS_PROMO_OPENAI_API_KEY = "..."
```

The Offline Mode scene shows Ollama with the recommended pair of models. The script answers the model list on port 11434 itself, so quit Ollama first; the app reports a failure instead of a capture without the whole Ollama card.

For the Offline section of the BYOK scene, the script checks `http://127.0.0.1:11434` and starts `ollama serve` if Ollama is installed but not already running. It uses `ZUSH_WINDOWS_PROMO_OLLAMA_MODEL` when set, otherwise `gemma3` if installed, otherwise the first installed local model.

By default it writes:

- Landing WebP files to `public/images/showcase/windows`, in both light and dark themes.
- Microsoft Store PNG files to `../zush-assets/Microsoft Store/Windows`, light theme only.

The Microsoft Store default is light-only because the current Windows tour mirrors the 10 macOS feature scenarios and Partner Center supports up to 10 desktop screenshots. Generating both themes for Store would produce 20 PNGs. Use `--theme=dark` to generate a dark Store set, or `--allow-store-overflow` for a non-upload working folder.

Useful options:

```powershell
pnpm promo:windows-feature-screenshots --only=batch-rename
pnpm promo:windows-feature-screenshots --target=landing --theme=dark
pnpm promo:windows-feature-screenshots --target=microsoft-store --theme=dark --output-dir="C:\tmp\zush-store-dark"
pnpm promo:windows-feature-screenshots --skip-build --app-exe="C:\path\to\Zush.Windows.App.exe"
```

If you want the app to talk to a local Supabase emulator during screenshot generation, point the promo backend URL at a loopback host:

```powershell
$env:ZUSH_WINDOWS_PROMO_SUPABASE_URL = "http://127.0.0.1:54321"
$env:ZUSH_WINDOWS_PROMO_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_local_key"
```

Wallpaper overrides:

```powershell
$env:ZUSH_WINDOWS_PROMO_LIGHT_WALLPAPER = "C:\path\to\windows-11-light.jpg"
$env:ZUSH_WINDOWS_PROMO_DARK_WALLPAPER = "C:\path\to\windows-11-dark.jpg"
```

Microsoft Store screenshot constraints reflected in the script: PNG, desktop screenshot at least `1366x768`, under `50 MB`; generated Store PNGs are `3840x2160`.

## macOS 3.13.0 organization screenshots

```sh
pnpm promo:feature-screenshots --target=landing --only=folder-sorting,folder-rules,template-transfer
pnpm promo:responsive-showcase-images --only=folder-sorting,folder-rules,template-transfer
```

These three Debug fixtures need no credentials or live AI requests. They use the
app's real batch grouping UI, Folder rules editor, and Templates Import / Export
menu with bundled demo Templates. The transfer fixture deliberately avoids
Finder and file dialogs so personal favorites, paths, and filenames cannot appear.
The grouping suggestions are deterministic demo data, not a live AI benchmark.
The grouping fixture copies six selected files from `../zush-assets/#test files/Files 2`
into its temporary directory (override with `ZUSH_PROMO_SORTING_SOURCE_FILES`).
It shows Business Documents, Design Assets, and Photography groups. Original files
are never renamed or moved.

Both light and dark themes are captured. The default backgrounds come from
`../zush-assets/golden-gate-wallpapers` (the 5K Light and Dark JPEGs). Override with
`ZUSH_PROMO_LIGHT_WALLPAPER` and `ZUSH_PROMO_DARK_WALLPAPER` when needed. The Mac
must remain unlocked while the capture runs; the original theme is restored.

The new scenarios are landing-only and do not change the App Store selection.
Windows 3.9.6.0 does not have these features, so no Windows screenshots should be
fabricated from the Mac fixtures.

## Store listing screenshots

The App Store and Microsoft Store sets show each feature as a slide: title and
benefit on the left, the app window on the right, over the homepage hero's white
page and point wave. Copy and slide order live in
`scripts/promo/store-listing-screenshots.mjs`; the layout is
`scripts/promo/store-listing/template.html`.

Capture lossless windows first with `--window-output-dir`, then render on macOS
(the renderer uses headless Chrome and ImageMagick):

```sh
pnpm promo:feature-screenshots --target=landing --theme=light --window-output-dir=/tmp/zush-windows/mac
# on Windows: pnpm promo:windows-feature-screenshots --target=landing --theme=light --window-output-dir=...
pnpm promo:store-listing-screenshots --mac-windows-dir=/tmp/zush-windows/mac --windows-windows-dir=/tmp/zush-windows/windows
```

App Store slides are 2880×1800 (the largest accepted 16:10 size). Microsoft Store
slides are 2880×1620, so the roughly 1780 px Windows capture is slightly
downscaled instead of upscaled to 4K. Both are opaque RGB PNGs, ten per store.

