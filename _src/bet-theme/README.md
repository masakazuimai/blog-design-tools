# WordPress テーマの先行案内（P-261216-4・place=bet-theme）

2026-12-23 作成。手元で触れる形まで。本番には出していない。

## 仕組み
- 受け口は別の Cloudflare Worker `codequest-bet-theme`（`worker.js`）。住所は `codequest.work/api/bet/*`。今の本番の Worker（codequest-stop-page）は直さない
- 枠は `widget.client.js`。Worker が `/api/bet/widget.js` として配る。ページ側は `<div id="cq-bet-theme" …>` と `<script src="/api/bet/widget.js">` の2行だけ
- 置いたページ（日本語だけ）：animation-gallery・clip-path・gsap-animation-gallery は保守の案内の上。grid は下の広告の上（別のリポジトリ `~/Projects/tool/Grid-geneator` の `app/(ja)/page.tsx`）

## 保存するもの（D1・`schema.sql`）
- `signups`：メールアドレス・押したツール・日付。IP などは保存しない
- `counts`：日付・ツール・出来事（page／view／click）の回数。個人の情報なし
- アドレスは POST の本文だけで送る（URL に出さない）。ログに出さない・observability は切る

## いたずらと二重の送信
見えない欄／表示から2秒未満は保存しない（答えは成功と同じ）。別のサイトからは 403。同じ IP は1分に5回まで（保存しない）。1日200件まで。同じアドレスは1件。送信中はボタンを押せない

## 数え方と判定（7日）
- page＝枠を読み込んだ人、view＝枠が画面に半分以上入った人、click＝「先に知らせてほしい」を押した人、申し込み＝signups の件数
- どれもブラウザごとに1回（人数の近似。別の端末は別に数える）
- 判定：click ÷ view が3%以上、かつ申し込み3件以上。page も出すので分母はあとで選べる
- 枠はページの下の方にある（animation-gallery は約2.5万px 下）。view は page よりかなり少なくなる見込み
- GTM の変更は要らない

```bash
wrangler d1 execute codequest-bet-theme --remote -c wrangler.jsonc --command "SELECT tool, event, SUM(n) AS n FROM counts GROUP BY tool, event; SELECT COUNT(*) AS signups FROM signups"
```

## 消し方
- 1件（本人の依頼）：`DELETE FROM signups WHERE email = '…'`（上の d1 execute で）
- 全部：知らせを送ったあと、または作らないと決めたとき。遅くとも 2027-03-31

## 外し方
- すぐ止める：`wrangler deploy -c wrangler.jsonc --var OFF:1`（全ページから枠が消え、受け付けも止まる）
- 片づける：Worker と D1 を消し、各ページの2行を外す

## 本番に出す時に要ること（順番どおり）
1. CEO の OK：見た目、足した文（下）、プライバシーポリシーへの追記
2. codequest.work のプライバシーポリシーに追記（今の文はご意見のフォームだけで、この一覧を含まない）
3. D1 を作る `wrangler d1 create codequest-bet-theme` → id を `wrangler.jsonc` に入れる → `wrangler d1 execute codequest-bet-theme --remote -c wrangler.jsonc --file schema.sql`（今の Cloudflare の無料の枠・新しい契約なし）
4. `wrangler deploy -c wrangler.jsonc`（鍵・secret は要らない）
5. 本番の Worker の `public/generator/` の3ツールの index.html と grid の組み立て（`out/`）を入れ替えて反映
6. CEO の OK のあと、本番で試しを1通送り、届いたのを見て消す

### 足した文（指定の文のほか）
- 「メールアドレス」（欄の中）
- 「アドレスは、このテーマのお知らせにだけ使います。消したいときは feedback@orecticdesign.com へ。」＋「プライバシーポリシー」
- 「受け付けました。」「メールアドレスを確かめてください。」「送れませんでした。時間をおいて、もう一度お試しください。」

### プライバシーポリシーの追記の案
> 先行案内の登録について：準備中の製品の「先に知らせてほしい」でメールアドレスを入力した場合、アドレス・登録したページ・日付を Cloudflare, Inc. のサービス上に保存します。その製品のお知らせにだけ使い、法令に基づく場合を除き第三者へ提供しません。お知らせを送ったあと、または作らないと決めたときに削除します（遅くとも2027年3月31日）。削除の依頼は feedback@orecticdesign.com へ。

## 手元で試す
```bash
bash _src/bet-theme/preview.sh
```
http://localhost:3004/generator/clip-path/ （ほかの3本も同じ形）
