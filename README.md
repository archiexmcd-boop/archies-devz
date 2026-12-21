# archie.exe — repaired Cloudflare package

The original appearance, media, player and optional visit counter are retained.
All styles, scripts, fonts and icons are included locally. The video background
has an isolated stacking context so it cannot disappear behind the body.

## Cloudflare Pages (existing Pages project)

Upload this complete ZIP using Pages Direct Upload, or extract it and upload the
complete folder. index.html must be at the deployment root, with assets/ and
webfonts/ beside it. Do not upload only index.html or wrap it in another folder.

For a Git-connected Pages project: put these files at the repository root,
choose framework None, leave the build command empty and set output directory
to . (one dot). The Workers configuration is not needed for Pages.

Pages dashboard drag-and-drop does not compile functions/. The optional counter
requires a Git deployment or Wrangler: from the extracted folder run
`npx wrangler pages deploy . --project-name YOUR_EXISTING_PAGES_PROJECT`.
Bind your existing KV namespace as VIEWS in the Pages project settings and
redeploy. The personal page and media do not require KV.

## Cloudflare Workers (existing Workers project)

Do not upload HTML as Worker JavaScript. This package supplies a Worker entry
point that forwards requests to the static asset binding, and wrangler.jsonc
that declares the asset directory. Extract the ZIP, open a terminal in that
folder, run `npx wrangler login`, then:

`npx wrangler deploy --name YOUR_EXISTING_WORKER_NAME`

Replace YOUR_EXISTING_WORKER_NAME with the actual Worker name. For Git-connected
Workers builds, leave the build command empty and use that deploy command.
The .assetsignore prevents server code and deployment files from being public.

To retain an existing VIEWS KV binding, add the binding and its real namespace
ID to wrangler.jsonc before deployment. No KV ID is included in this package.

## Verification after deployment

Open /style.css, /assets/pfp.png, /assets/bg.mp4, /assets/song.m4a and
/assets/fonts.css on your deployed domain. Each must return its actual file,
not an HTML page. If one returns 404, check the deployed folder and output
settings. If a stale page appears, reload without cache and check the latest
successful deployment.

Click to enter to allow music playback. Browser autoplay restrictions can
block sound before interaction; this is not an asset failure. Your original
code restores saved volume, so use the volume control if sound is muted.

The social links remain the original generic Discord and GitHub links.

## Font sources

DM Sans and Outfit: Google Fonts (unchanged site fonts).
Font Awesome Free 6.5.1: https://fontawesome.com/license/free
The icon stylesheet retains its original license notice.

## Cloudflare documentation

https://developers.cloudflare.com/pages/get-started/direct-upload/
https://developers.cloudflare.com/workers/static-assets/binding/

This package has not been deployed to your Cloudflare account. The precise
cause of your live failure cannot be confirmed without the published URL.
