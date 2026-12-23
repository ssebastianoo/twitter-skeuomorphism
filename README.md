<img src="extension/icons/icon128.png" width="64" height="64" alt="">

# ios-6-twitter

A Chrome extension that reskins **twitter.com** in the glossy, skeuomorphic style of iOS 6–era Twitter.

- **Nav bar:** blue-gray UINavigationBar headers with embossed titles, bar-button items and an arrow-shaped Back button.
- **Segmented controls:** timeline tabs (For you / Following) become a bar-style segmented control; profile and Explore tabs become a bordered one.
- **Sidebar:** a dark linen panel like the iPad split view. The current section sits in an inset well with a glowing blue icon.
- **Background and timeline:** grouped-table pinstripes behind white table cells. Tapping a cell flashes the classic blue selection gradient.
- **Buttons:** primary buttons are glossy blue, secondary and outline buttons are silver rounded rects, destructive ones are glossy red.
- **Right sidebar:** a UISearchBar plus grouped-table sections with embossed headers.
- **Popups:** iPad-style popover menus in a navy frame, and modal sheets topped by a nav bar.
- **Small touches:** Helvetica Neue throughout, rounded-square avatars with drop shadows, and slim overlay scrollbars.
- **Dark theme:** the same materials in black: glass nav bars, graphite buttons, charcoal cells and dark pinstripes.
- **Toggle:** the toolbar popup has an iOS-style UISwitch that turns the skin on or off instantly, and a Light / Dark / Auto control. Auto follows the system appearance; X's own display setting is ignored.

## Screenshots

**Profile** — nav bar with an arrow-shaped Back button, silver buttons and a segmented control for the profile tabs.

![Profile page](assets/screenshots/profile.png)

**Profile timeline** — tweets as white table cells under the sticky nav bar and segmented control.

![Profile timeline](assets/screenshots/timeline.png)

**Tweet** — the detail view with a glossy Reply button and grouped sidebar sections.

![Tweet detail](assets/screenshots/tweet.png)

**Popup** — the on/off switch.

<img src="assets/screenshots/popup.png" width="280" alt="Extension popup with an iOS 6 style switch">

## Install

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the `extension/` folder.
3. Reload any open x.com tabs.

## How it works

`extension/ios6.css` is injected at `document_start` and scoped under `html.ios6`, a class that `content.js` adds or removes according to the popup switch.

X's current web app is built on Tailwind with design tokens (`--x-bg-primary`, `--x-fg-primary`, …) and has almost no `data-testid`s, so the stylesheet works in two layers:

1. **Token layer:** forces X's light-theme tokens (extracted from x.com) plus iOS overrides, so every utility class picks up the new palette.
2. **Chrome layer:** adds gradients, gloss, linen and pinstripes. It hooks onto stable attributes: `aria-label`, `role`, `aria-current`, `data-slot`, X's `x-button` / `x-avatar` / `x-engagement-button` / `x-page-header-surface` classes, and `:has()`.

The dark theme lives in `extension/ios6-dark.css`, active when `content.js` also adds `ios6-dark` to `<html>`. It has no component selectors: it only redefines the `--i6-*` material variables and X's tokens (using X's own dark values). New colours in `ios6.css` should therefore be variables whenever they differ between themes.

All textures are drawn in CSS or inline SVG; there are no image assets.
