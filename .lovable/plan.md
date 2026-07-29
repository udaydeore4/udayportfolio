## Problem

The resume modal shows "This page has been blocked by Chrome" because the Lovable CDN serves `.asset.json`-backed files with `Content-Disposition: attachment`. Browsers refuse to render those inline inside an `<iframe>`. Same behavior would happen on any external host — it's not a preview-only glitch.

## Fix

Move the resume PDF out of the CDN asset pipeline and into the app's own `public/` folder so it's served with normal inline headers.

## Steps

1. Download the current PDF from the CDN pointer (`src/assets/Uday_Deore_Resume.pdf.asset.json`) and write it to `public/Uday_Deore_Resume.pdf`. Files in `public/` are copied verbatim into the build and served inline at `/Uday_Deore_Resume.pdf` on both preview and published sites.
2. Update `src/routes/index.tsx`:
   - Remove the `import resumeAsset from "@/assets/Uday_Deore_Resume.pdf.asset.json"`.
   - Point the iframe `src` and the Download link at `/Uday_Deore_Resume.pdf`.
3. Delete the now-unused CDN pointer via the assets CLI: `lovable-assets delete --file src/assets/Uday_Deore_Resume.pdf.asset.json` (this also removes the file from the CDN and the pointer from the repo in one step).
4. Verify: reload the preview, click **View Resume** — the PDF should render inside the modal, and **Download** should save `Uday_Deore_Resume.pdf`.

## Notes

- The profile image stays on the CDN (images are served inline, they work fine).
- Once shipped, this works identically on your published `.lovable.app` URL and any custom domain — no host-specific config needed.
