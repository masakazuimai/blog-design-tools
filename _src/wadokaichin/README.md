# 和同開珎パズルを解くツール（wadokaichin-solver）

2026-12-23 作成。本番は未反映（反映の手順は下）。置き場所は codequest.work の generator（静的な1ページで、ほかのツールと同じ反映の手順が使え、/tools/ の一覧に自動で載る）。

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
- GTM：3つを GA4（G-7Z6M3CJEV3）へ送るトリガーとタグを未公開のワークスペースに作成済み。細かい値は送らない
- アプリへの案内は `/app/kanji/site`（ct=kanji-site・302 を確認）。このツール分だけを App Store 側で分けたいときは、テーマの `codequest_app_short_links` に場所を足す

## 本番の反映（2026-12-23 CEO「本番に出す」・OK は 18:45 まで・push と反映は COO）

順番どおり。広告の slot は上 9751387885（wadokaichin-solver-top）・下 2438351567（-foot）。

1. ツール（本番の Worker）
```bash
mkdir -p ~/Projects/prototypes/codequest-stop-page/public/generator/wadokaichin-solver && cp -R ~/Projects/blog-design-tools/wadokaichin-solver/. ~/Projects/prototypes/codequest-stop-page/public/generator/wadokaichin-solver/
```
```bash
cd ~/Projects/prototypes/codequest-stop-page && ~/Projects/hintor/node_modules/.bin/wrangler deploy -c wrangler.live.jsonc
```
戻し方：同じ Worker を直前の版（README-generator.md の頭の行・今は e62b803d）に `wrangler rollback e62b803d -c wrangler.live.jsonc`。build-generator.sh は流さない。

2. blog-design-tools を push（ConoHa へも送る。/tools/ の一覧は ConoHa の generator/ を読むため。反映は最長6時間後）
```bash
git -C ~/Projects/blog-design-tools push origin main
```
3. テーマ（サイトマップと llms.txt・枝 feat/wadokaichin-sitemap・コミット c63e99d）を main へ
```bash
git -C ~/Projects/codequest-theme-wado push origin HEAD:main
```
戻し方：`git revert c63e99d` して同じように push。
4. ツールが本番で開くのを見てから、記事（控えは ~/.claude/backup/wadokaichin-article/ に自動で残る。戻しは `--restore <控え>`）
```bash
python3 ~/Projects/blog-design-tools/_src/wadokaichin/update_article.py --apply
```
記事の公開キャッシュが残る時は Cloudflare 側の表示を確かめる。hintor.dev の記事は変えない。
5. GTM：コンテナ GTM-PT6PZ5N2（accounts/6350870193/containers/252251025）のワークスペース 28「wadokaichin 2026-12-23」を公開する。中身はトリガー83とタグ84の2つだけ（作った時点の公開版は26・Default Workspace に未公開の変更なし）。公開の前にワークスペースの状態を見て、ほかの変更が混じっていないか確かめる。戻し方：版26を公開し直す。
6. 確かめ：ページ 200・`data/0.json` 200・広告2枠・wp-sitemap-tools-1.xml に1行・記事の題とリンク・GA4 のリアルタイムに wado_solve

## 月の手入れに足す1行（案・新しい自動実行は作らない）
「和同開珎ツールの辞書の更新：JMdict_e と kanjidic2.xml を新しく取って別のフォルダに置き、`DICT_DIR=<そのフォルダ> python3 _src/wadokaichin/build_data.py` → `node _src/wadokaichin/check.js` が200/200なら本番へ」

## 手元で開く
`bash _src/bet-theme/preview.sh` → http://localhost:3004/generator/wadokaichin-solver/
