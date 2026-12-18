# Pixonical website

## Add your app
1. Put your APK in the `downloads` folder.
2. Name it `Pixonical.apk`.

That's it. Every download button now downloads it. Once the site is online, the APK size,
date and a SHA-256 calculator appear automatically. For a new release, replace the file.

(Optional: to show a version number, type it into `VERSION` near the top of `js/main.js`.)

Using the single-file `Pixonical.html` instead? Put `Pixonical.apk` right next to it,
or in a `downloads` folder next to it.

## Preview on a computer
Double-click `index.html`, or run `python3 -m http.server 8000` and open http://localhost:8000.

## Put it online
Upload the whole folder to any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages).
File names are case-sensitive on most hosts.

## Edit text
- `index.html`: section copy
- `js/data.js`: tools, workflows, Digicam looks, privacy, compatibility

## Credits
Sample photos inside the app screenshots: coffee cup by Rachel Michetti and cat by Stefan van der Walt
(both CC0, via scikit-image), and a SpaceX Falcon 9 launch photo (released into the public domain).
The camera icons are from Pixonical itself.
