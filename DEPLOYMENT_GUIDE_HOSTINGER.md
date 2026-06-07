# Namrah Trading LLC - Hostinger Deployment Guide

This package is optimized for speed and refined for professional branding.

## How to Deploy to Hostinger:

### Option A: Using the Upload Folder (Recommended)
1. **Access Hostinger hPanel**: Log in to your Hostinger account and open the **File Manager** for your website.
2. **Navigate to public_html**: Open the `public_html` folder.
3. **Upload Folder Contents**:
   * Open the local folder `NAMRAH_HOSTINGER_UPLOAD` on your computer.
   * Select **all files and folders** inside `NAMRAH_HOSTINGER_UPLOAD` (including the hidden `.htaccess` file, `_next`, `assets`, etc.).
   * Drag and drop them directly into the Hostinger File Manager in `public_html`, or use the **Upload** button in the top right of the File Manager.
4. **Go Live**: Visit your domain. It should load instantly with full styles, localized assets, and redirects.

### Option B: Using the ZIP File
1. **Access Hostinger Panel**: Log in to your Hostinger hPanel and go to **File Manager**.
2. **Upload & Extract**:
    * Navigate to your domain's `public_html` folder.
    * Upload the `Namrah_Trading_LLC_Hostinger.zip` file.
    * Right-click the ZIP and select **Extract**.
3. **Final Polish**:
    * Ensure all files from inside the zip are directly in the `public_html` directory (not inside a subfolder).
    * The `index.html` should be in the root of `public_html`.

## 🛠️ Critical Troubleshooting (The "All White" Issue)

If your website loads as **all white with text** and no styling, follow these immediate steps:

### 1. The "_next" Folder is Missing
Hostinger and some FTP clients sometimes hide or skip folders starting with an underscore (`_`).
*   Check your `public_html` directory.
*   Ensure the `_next` folder is present. If it is missing, upload it manually from your local `NAMRAH_HOSTINGER_UPLOAD/` folder.
*   **Without this folder, the website will have no styles or colors.**

### 2. File Permissions
Sometimes the server blocks the CSS files.
*   In Hostinger **File Manager**, right-click the `_next` folder.
*   Select **Permissions** and ensure it is set to `755` (folders) and `644` (files).

### 3. Local Verification
One of the best features of this build is **Local Verification**:
*   Go to your local `NAMRAH_HOSTINGER_UPLOAD/` folder on your computer.
*   Double-click `index.html` to open it in Chrome/Edge.
*   **If it looks perfect locally, it is 100% correct.** Any issues on the website are strictly due to missing files or permissions on the Hostinger server.

### 4. "NAMRAH_HOSTINGER_UPLOAD" Folder Contents Only
Ensure you didn't upload the **folder** named `NAMRAH_HOSTINGER_UPLOAD` itself. You must upload only the **contents** inside `NAMRAH_HOSTINGER_UPLOAD` directly into `public_html`.

## Key Features in this Build:
*   **Namrah Trading LLC** spelling corrected everywhere.
*   **High-Speed Loading**: 15MB of images extracted into a performance-optimized gallery.
*   **Professional Identity**: Clean, text-based corporate branding in the header and footer.
*   **Executive Leadership**: Full portraits for Muhammad Shahzad and Talha Javed included.

**The website is now officially optimized and ready for the world.**
