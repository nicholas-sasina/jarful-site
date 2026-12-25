# Jarful

Standalone HTML, CSS and JavaScript for the Jarful website. All artwork is exported and served locally. No build or package installation is required.

## Preview

From the repository root, run the following to serve only the public files under the project path. Repeat after editing to refresh the preview copy.

```sh
preview=$(mktemp -d)
mkdir "$preview/jarful-site"
cp -R assets index.html jar.js site.css privacy support "$preview/jarful-site/"
python3 -m http.server 8427 --bind 127.0.0.1 --directory "$preview"
```

Open [the local preview](http://127.0.0.1:8427/jarful-site/). Stop the server with Control-C.

## Deploy after approval

1. Confirm the privacy policy, support address and artwork. Keep this repository separate from the app.
2. Create the public GitHub repository `nicholas-sasina/jarful-site` and push the approved history to its `main` branch.
3. In Settings → Pages, select “Deploy from a branch”, choose `main` and `/ (root)`, then save. Keep `.nojekyll` in the root.
4. Check the [homepage](https://nicholas-sasina.github.io/jarful-site/), support and privacy links after deployment. Canonical and social metadata use this public base URL.

At launch, replace the homepage’s `.availability` element with a link to the App Store listing containing Apple’s official badge. Remove the capsule styles.
