#!/bin/bash
# 手元で本番と同じ住所の形にして試す（http://localhost:3004/generator/clip-path/）
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p .preview/generator/grid
for t in animation-gallery clip-path gsap-animation-gallery wadokaichin-solver; do mkdir -p ".preview/generator/$t"; cp -R "../../$t/." ".preview/generator/$t/"; done
G="${GRID_DIR:-$HOME/Projects/tool/Grid-geneator}"
(cd "$G" && npm run build >/dev/null)
cp -R "$G/out/." .preview/generator/grid/
W="${WRANGLER:-$HOME/Projects/hintor/node_modules/.bin/wrangler}"
"$W" d1 execute codequest-bet-theme --local -c wrangler.dev.jsonc --file schema.sql >/dev/null
exec "$W" dev -c wrangler.dev.jsonc --ip 127.0.0.1 --port 3004 --inspector-port 9249
