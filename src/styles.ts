import fs from "fs";
import path from "path";

function getAssetsDir(): string {
  // In compiled output, assets are copied to dist/assets
  // In source, they're at the project root assets/
  const distAssets = path.join(__dirname, "assets");
  if (fs.existsSync(distAssets)) {
    return distAssets;
  }
  return path.join(__dirname, "..", "assets");
}

export function loadStyles(customCssPath?: string): string {
  const assetsDir = getAssetsDir();

  const defaultCss = fs.readFileSync(
    path.join(assetsDir, "default.css"),
    "utf-8"
  );
  const hljsCss = fs.readFileSync(
    path.join(assetsDir, "hljs-github.css"),
    "utf-8"
  );

  let combined = defaultCss + "\n" + hljsCss;

  if (customCssPath) {
    const resolvedPath = path.resolve(customCssPath);
    const customCss = fs.readFileSync(resolvedPath, "utf-8");
    combined += "\n" + customCss;
  }

  return combined;
}
