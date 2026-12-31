# Songsterr Printer

Print and export tablature from [Songsterr](https://www.songsterr.com/) as PDF files. No downloads, no browser extensions, just a single command in your browser.

**Songsterr Printer** is a fork of [AnsonLai/MuseScore-Printer](https://github.com/AnsonLai/MuseScore-Printer), adapted to work with Songsterr's interactive tablature viewer.

## Using a Bookmarklet

1. **Create a bookmark** in your browser.
2. Set its URL to the following JavaScript:

   ```javascript
   javascript:(async()=>{eval(await(await fetch("https://raw.githubusercontent.com/colmlenehan-gh/Songsterr-Printer/master/originalCode.js")).text())})()
   ```

3. **Open a Songsterr song** and click your bookmark.
4. Your tablature will be prepared for printing.

## Quick Start (Chrome)

1. **Open a Songsterr song**, for example, a guitar, bass or drum arrangement.
2. **Open the Developer Console** by pressing `Ctrl` + `Shift` + `J` (Windows/Linux) or `Cmd` + `Option` + `J` (Mac).
3. **Paste the following code** into the console and press **Enter**:

   ```javascript
   eval(
     await (
       await fetch(
         "https://raw.githubusercontent.com/colmlenehan-gh/Songsterr-Printer/master/originalCode.js",
       )
     ).text(),
   );
   ```

4. **Print and enjoy!** Once the tablature has been prepared, the browser's print dialog will open.

> **Tip:** To save your tablature locally, select **Save as PDF** as the print destination. You can also disable "Headers and Footers" in your print settings to remove the URL and date from the exported document.

## Other Browsers

- **Firefox:** Press `Ctrl` + `Shift` + `K` (Windows/Linux) or `Cmd` + `Option` + `K` (Mac).
- **Edge:** Press `Ctrl` + `Shift` + `J` (Windows/Linux) or `Cmd` + `Option` + `J` (Mac).
- **Safari:** Press `Cmd` + `Option` + `C` (Note: You must first enable the Develop menu in Safari's Advanced Preferences).

## Purpose

[Songsterr](https://www.songsterr.com/) hosts an extensive library of interactive guitar, bass and drum tablature. Its player allows musicians to follow arrangements, isolate individual instruments, adjust playback speed and practise specific sections.

However, obtaining a clean, printable version of an entire arrangement can be inconvenient.

Songsterr Printer aims to simplify this process by extracting the rendered tablature from Songsterr and preparing it for printing or PDF export.

Rather than requiring users to install browser extensions, additional applications or other software, Songsterr Printer provides a lightweight, browser-based solution.

**Open a song, execute the script and save the resulting printout as a PDF.**

## Troubleshooting

Songsterr dynamically renders its tablature, and its internal HTML structure and rendering implementation may change over time.

Changes to its SVG notation, page structure, loading behaviour or rendering engine may cause the script to stop working.

Long arrangements may also require additional time to load and render completely.

If you encounter an issue, please open an issue in this repository with a description of the problem and, where possible, the affected Songsterr arrangement.

Contributions, suggestions and improvements are welcome.

## Credits

Songsterr Printer is based on and forked from:

- **Original project:** [AnsonLai/MuseScore-Printer](https://github.com/AnsonLai/MuseScore-Printer)
- **Original author:** [Anson Lai](https://github.com/AnsonLai)
- **Fork and Songsterr adaptation:** [Colm Lenehan](https://github.com/colmlenehan-gh)

All credit for the original MuseScore Printer implementation belongs to its original author. Songsterr-specific modifications belong to this fork, subject to the original project's licence.

## Repository

[github.com/colmlenehan-gh/Songsterr-Printer](https://github.com/colmlenehan-gh/Songsterr-Printer)
