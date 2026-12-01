/**
 * Compiles src/input.css -> css/style.css using @tailwindcss/postcss
 */
const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const tailwindcss = require('@tailwindcss/postcss');

async function buildCSS() {
  const inputPath = path.resolve(process.cwd(), 'src/input.css');
  const outputPath = path.resolve(process.cwd(), 'css/style.css');
  const css = fs.readFileSync(inputPath, 'utf8');

  const result = await postcss([
    tailwindcss({ base: process.cwd(), optimize: true })
  ]).process(css, {
    from: inputPath,
    to: outputPath
  });

  fs.writeFileSync(outputPath, result.css, 'utf8');
  console.log(`Built css/style.css (${Math.round(result.css.length / 1024)} KB)`);
}

buildCSS().catch((err) => {
  console.error(err);
  process.exit(1);
});
