# KHATA by CoTech — Windows Desktop Wrapper

This package wraps the existing live KHATA website in a Windows desktop window. It does not modify the website, Firebase project, login, business logic, or database. Internet is required because the app loads `https://katabycotech.ai.studio/`.

## Build without a Windows PC (GitHub Actions)

1. Create a GitHub repository and upload the contents of this folder.
2. In GitHub, open **Actions** and enable workflows if prompted.
3. Select **Build KHATA Windows Installer** and click **Run workflow**.
4. When the workflow finishes, open its run and download the `KHATA-Windows-Installer` artifact. It contains `KHATA-Setup-1.0.0.exe`.

You can also push a tag such as `v1.0.0` to trigger a build.

## Local build

Requires Node.js 22+:

```bash
npm install
npm run dist:win
```

The installer is written to `dist/`.

## Notes

- This is a web wrapper, not a native offline conversion. Internet is required.
- The existing web app and Firebase authentication remain authoritative.
- The wrapper opens external links in the default browser.
- The generated installer is unsigned unless you configure a Windows code-signing certificate. Windows SmartScreen may show an unknown-publisher warning.
- This package has not been tested on a Windows PC in this environment.
