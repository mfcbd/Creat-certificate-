# Nagad Bulk Training Certificate Generator

A complete, browser-based React web application for generating **Nagad DSO Training Completion Certificates** in **A4 Landscape** format with zero server uploads and zero Python or Command Prompt dependencies for end users.

## Quick Launch (Zero Installation Required)
- **Standalone Offline App:** Open [`Nagad_Certificate_Generator_Offline.html`](Nagad_Certificate_Generator_Offline.html) directly in Microsoft Edge or Google Chrome. All JavaScript, CSS, Excel parsing, PDF generation, Word `.docx` generation, and ZIP packaging run 100% locally inside the browser.

## Developer Commands (Optional)
If you want to run or modify the React source code:
```bash
npm install
npm run dev     # Start local Vite dev server
npm run build   # Type-check, build, and save the standalone HTML in the project root
npm run watch:offline  # Rebuild and update the standalone HTML whenever source files change
```

## Features Included
- **Eight Selectable A4 Landscape Designs:**
  - **Design 1:** Navy and white with an elegant double-line border.
  - **Design 2:** Minimal teal, white, and light grey with generous whitespace.
  - **Design 3:** Premium navy and white with subtle metallic-gold accents.
  - **Design 4:** Royal navy and metallic gold with ornamental corners.
  - **Design 5:** Emerald, teal, champagne gold, and ivory with geometric accents.
  - **Design 6:** Royal violet, magenta, silver, and white with gradient details.
  - **Design 7:** Burgundy, coral, rose gold, and white with a premium frame.
  - **Design 8:** Midnight navy, turquoise, sunset orange, and white with abstract shapes.
- **Official logo:** The supplied Nagad logo is embedded across all certificate designs and exports; no logo is invented or redrawn.
- **Unique QR code:** Each certificate displays a QR code containing its Certificate ID, participant name, training title, and date in the preview, print, individual/bulk PDF, and editable Word outputs.
- **Certificate Verification:** A separate menu checks Certificate IDs against the locally stored records of certificates generated in this browser and displays **Valid** or **Not Found**. Verification is private and offline; it is not a central online registry.
- **Training content:** Distribution Sales & Market Operations Training with all eight requested topics, editable participant and signature details, Area Manager authorization, Training Date, and Certificate ID.
- **Excel (.xlsx) & CSV Bulk Import:** Supports unlimited participant rows (500+ bulk tested), automatic unique Certificate IDs (`NGD-DSO-YYYYMM-XXXX`), validation, and downloadable Sample Excel Template.
- **Participant data autosave:** Imported and edited participant records persist in the current browser. Use **Save to Folder** to choose a destination for an Excel backup.
- **Live A4 Preview & Editing:** Instant switching across all eight designs without losing data, manual add/edit/delete, search & filter.
- **Full Output Suite:**
  - **Combined PDF** (multi-page A4 landscape PDF)
  - **Individual PDFs (.zip)** (one PDF per participant packaged in a ZIP archive)
  - **Editable Word (.docx)** (combined multi-section editable Word file + individual `.docx` ZIP option)
  - **Bulk Print** (print-ready `@page { size: A4 landscape }` view)
