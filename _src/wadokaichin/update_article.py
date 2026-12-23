#!/usr/bin/env python3
"""記事 /wadokaichin-puzzle/（ID 7304）にツールへのつなぎを足し、題を直す。
使い方: python3 update_article.py          → 何が変わるかを出すだけ
        python3 update_article.py --apply  → 反映（ツールが本番で開くようになってから）
        python3 update_article.py --restore <控えのファイル>
"""
import json, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path

URL = "https://codequest.work/wp-json/wp/v2/posts/7304"
TOOL = "https://codequest.work/generator/wadokaichin-solver/"
TITLE = "和同開珎パズルの解き方｜答えを探すツールつき"
BACKUP = Path.home() / ".claude/backup/wadokaichin-article"

def call(args):
    pw = subprocess.check_output(["security", "find-generic-password", "-a", "masakazu_imai", "-s", "wp-codequest-app-password", "-w"], text=True).strip()
    cfg = f'user = "masakazu_imai:{pw}"\n'
    out = subprocess.run(["curl", "-sS", "--fail-with-body", "--resolve", "codequest.work:443:118.27.122.218",
                          "-A", "Mozilla/5.0 Chrome/120", "-K", "-", *args], input=cfg, capture_output=True, text=True)
    if out.returncode:
        sys.exit(f"失敗: {out.stderr.strip()} {out.stdout[:300]}")
    return json.loads(out.stdout)

def send(payload):
    with tempfile.NamedTemporaryFile("w", suffix=".json", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False)
        f.flush()
        return call(["-X", "POST", "-H", "Content-Type: application/json", "--data-binary", "@" + f.name, URL])

if "--restore" in sys.argv:
    send(json.loads(Path(sys.argv[sys.argv.index("--restore") + 1]).read_text(encoding="utf-8")))
    sys.exit("戻しました")

post = call([URL + "?context=edit&_fields=title,content,meta"])
content = post["content"]["raw"]
if TOOL in content:
    sys.exit("つなぎはもう入っています")
end = "<!-- /wp:paragraph -->"
i = content.index(end) + len(end)
block = ('\n\n<!-- wp:spacer {"height":"3rem"} -->\n<div style="height:3rem" aria-hidden="true" class="wp-block-spacer"></div>\n<!-- /wp:spacer -->'
         '\n\n<!-- wp:paragraph -->\n<p class="wp-block-paragraph">答えがどうしても出ないときは、わかる漢字を入れるだけで候補を探せる『'
         f'<a href="{TOOL}">和同開珎パズルを解くツール</a>』を使ってください。</p>\n<!-- /wp:paragraph -->')
new = {"title": TITLE, "content": content[:i] + block + content[i:], "meta": {"_cq_seo_title": TITLE + "｜CodeQuest.work"}}
print("今の題:", post["title"]["raw"], "／", post["meta"]["_cq_seo_title"])
print("新しい題:", new["title"], "／", new["meta"]["_cq_seo_title"])
print("差し込む場所の前後:\n" + new["content"][max(0, i - 200):i + len(block) + 120])
if "--apply" not in sys.argv:
    sys.exit(0)
if urllib.request.urlopen(urllib.request.Request(TOOL, headers={"User-Agent": "Mozilla/5.0"})).status != 200:
    sys.exit("ツールが本番で開かないので止めました")
BACKUP.mkdir(parents=True, exist_ok=True)
keep = BACKUP / f"7304-{time.strftime('%Y%m%d-%H%M%S')}.json"
keep.write_text(json.dumps({"title": post["title"]["raw"], "content": content, "meta": {"_cq_seo_title": post["meta"]["_cq_seo_title"]}}, ensure_ascii=False), encoding="utf-8")
send(new)
print("反映しました。控え:", keep)
