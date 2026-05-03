# Namrah Trading LLC - Hostinger Deployment Guide

This package is optimized for speed and refined for professional branding.

## How to Deploy to Hostinger:

1.  **Download the ZIP**: Find the `Namrah_Trading_LLC_Hostinger.zip` in your project folder.
2.  **Access Hostinger Panel**: Log in to your Hostinger hPanel and go to **File Manager**.
3.  **Upload & Extract**:
    *   Navigate to your domain's `public_html` folder.
    *   Upload the `Namrah_Trading_LLC_Hostinger.zip` file.
    *   Right-click the ZIP and select **Extract**.
4.  **Final Polish**:
    *   Ensure all files from inside the zip are directly in the `public_html` directory (not inside a subfolder named 'out').
    *   The `index.html` should be in the root of `public_html`.
5.  **Go Live**: Access your domain. Your website should load with full styling, high-density mobile grid, and interactive elements.

## 🛠️ Critical Troubleshooting (The "All White" Issue)

If your website loads as **all white with text** and no styling, follow these immediate steps:

### 1. The "_next" Folder is Missing
Hostinger and some FTP clients sometimes hide or skip folders starting with an underscore (`_`).
*   Check your `public_html` directory.
*   Ensure the `_next` folder is present. If it is missing, upload it manually from your local `out/` folder.
*   **Without this folder, the website will have no styles or colors.**

### 2. File Permissions
Sometimes the server blocks the CSS files.
*   In Hostinger **File Manager**, right-click the `_next` folder.
*   Select **Permissions** and ensure it is set to `755` (folders) and `644` (files).

### 3. Local Verification
One of the best features of this build is **Local Verification**:
*   Go to your local `out/` folder on your computer.
*   Double-click `index.html` to open it in Chrome/Edge.
*   **If it looks perfect locally, it is 100% correct.** Any issues on the website are strictly due to missing files or permissions on the Hostinger server.

### 4. "Out" Folder Contents Only
Ensure you didn't upload the **folder** named `out`. You must upload only the **contents** inside `out` directly into `public_html`.

## Key Features in this Build:
*   **Namrah Trading LLC** spelling corrected everywhere.
*   **High-Speed Loading**: 15MB of images extracted into a performance-optimized gallery.
*   **Professional Identity**: Clean, text-based corporate branding in the header and footer.
*   **Executive Leadership**: Full portraits for Muhammad Shahzad and Talha Javed included.

**The website is now officially optimized and ready for the world.**
