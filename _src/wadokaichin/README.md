# 和同開珎パズルを解くツール（wadokaichin-solver）

2026-12-23 見本。本番には出していない。置き場所は codequest.work の generator（静的な1ページで、ほかのツールと同じ反映の手順が使え、/tools/ の一覧に自動で載る）。

## 作り
- `build_data.py`：JMdict・KANJIDIC2（読むだけ）→ `wadokaichin-solver/data/`（64分割・合計約1.9MB・1本最大48KB。最初は読まず、入力した字の分だけ読む）
- `check.js`：アプリの無料200問で確かめる。2026-12-23＝候補に出る 200/200・1番目 200・どれか3字だけでも出る 200
- 遊べる5問（`js/quiz-data.js`）はアプリの無料の問題から。有料パック（pack01）は使っていない
- ページに載る答えは5問と入力の例（純・写・似・空）だけ

## 辞書の条件（CC BY-SA 4.0・EDRDG）
- ページの下に出典と条件を表示。抜き出したデータも同じ条件（`data/LICENSE.txt`）
- EDRDG の利用条件は、Web で辞書を出すサービスに定期的な更新を求めている。月1回 `build_data.py` を流して反映する（やり方は本番の前に決める）

## 記事からのつなぎ（案・/wadokaichin-puzzle/）
- 書き出しの下に：「答えがどうしても出ないときは、わかる漢字を入れるだけで候補を探せる『和同開珎パズルを解くツール』を使ってください。」
- 題（今「和同開珎パズルの解き方と作り方｜ルールと例題で解説」）→「和同開珎パズルの解き方｜答えを探すツールつき」

## 計測
- 入っている：dataLayer の `wado_solve`（ページを開くごとに1回）・`wado_quiz_correct`・`wado_app_click`
- 未登録（案）：GTM にこの3つを GA4 へ送るタグを足す
- アプリへの案内は `/app/kanji/site`（ct=kanji-site・302 を確認）。このツール分だけを App Store 側で分けたいときは、テーマの `codequest_app_short_links` に場所を足す

## 本番に出す時に要ること
1. CEO の OK（手元で触る）
2. 広告の slot 2つ（上・下）を AdSense で発行 → 広告のブロックを足す（今は入れていない）
3. 本番の Worker の `public/generator/wadokaichin-solver/` に置いて反映（COO）
4. GTM のタグ、記事のつなぎと題、サイトマップ
5. ご意見・ご要望の窓口など、ほかのツールのフッターにある物を足すか決める

## 手元で開く
`bash _src/bet-theme/preview.sh` → http://localhost:3004/generator/wadokaichin-solver/
