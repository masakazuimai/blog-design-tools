#!/usr/bin/env python3
"""JMdict から、解くツール用の分割データを書き出す（出力は wadokaichin-solver/data/）。
使い方: python3 _src/wadokaichin/build_data.py
"""
import json, os, re, collections
from pathlib import Path

DICT = Path(os.environ.get("DICT_DIR", Path.home() / "Projects/ios-apps/kanji-puzzle/tools/dict"))
OUT = Path(__file__).resolve().parents[2] / "wadokaichin-solver/data"
KANJI = re.compile(r"^[一-鿿々]{2}$")
COMMON = re.compile(r"^(news1|ichi1|spec1|spec2|gai1|nf\d\d)$")
BAD = ("&vulg;", "&X;", "&derog;")

def tags(block, name):
    return re.findall(rf"<{name}>([^<]*)</{name}>", block)

words = {}
for entry in (DICT / "JMdict_e").read_text(encoding="utf-8").split("<entry>")[1:]:
    senses = re.findall(r"<sense>([\s\S]*?)</sense>", entry)
    if senses and all(any(b in s for b in BAD) for s in senses):
        continue
    readings = [(tags(m, "reb")[0], tags(m, "re_restr")) for m in re.findall(r"<r_ele>([\s\S]*?)</r_ele>", entry)]
    for k in re.findall(r"<k_ele>([\s\S]*?)</k_ele>", entry):
        keb = tags(k, "keb")[0]
        if not KANJI.match(keb) or keb[0] == "々" or "&sK;" in k:
            continue
        common = any(COMMON.match(t) for t in tags(k, "ke_pri"))
        rare = bool(re.search(r"&(rK|iK|oK);", k))
        reading = next((r for r, only in readings if not only or keb in only), "")
        score = 2 if common else 0 if rare else 1
        if keb not in words or score > words[keb][1]:
            words[keb] = (reading, score)

grades = {}
for ch in (DICT / "kanjidic2.xml").read_text(encoding="utf-8").split("<character>")[1:]:
    g = tags(ch, "grade")
    if g:
        grades[tags(ch, "literal")[0]] = int(g[0])

N = 64
index = collections.defaultdict(lambda: [[], []])
for w, (reading, score) in sorted(words.items()):
    a, b = w
    index[a][0].append(f"{b}{reading}{score}")
    if b != "々":
        index[b][1].append(f"{a}{reading}{score}")

buckets = [dict() for _ in range(N)]
for c, (after, before) in index.items():
    buckets[ord(c) % N][c] = [",".join(after), ",".join(before)]

OUT.mkdir(parents=True, exist_ok=True)
for i, b in enumerate(buckets):
    (OUT / f"{i}.json").write_text(json.dumps(b, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
by_grade = collections.defaultdict(str)
for c, g in grades.items():
    if c in index:
        by_grade[g] += c
(OUT / "grades.json").write_text(json.dumps(by_grade, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
(OUT / "LICENSE.txt").write_text(
    "このフォルダのデータは JMdict / KANJIDIC2（© Electronic Dictionary Research and Development Group）から\n"
    "二字熟語・読み・学年を抜き出して形を変えたものです。\n"
    "同じ条件（CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/deed.ja）で利用できます。\n"
    "元データ: https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project\n"
    "利用条件: https://www.edrdg.org/edrdg/licence.html\n", encoding="utf-8")
sizes = [(OUT / f"{i}.json").stat().st_size for i in range(N)]
print(f"二字熟語 {len(words)}・分割 {N}・1本の最大 {max(sizes)//1024}KB・合計 {sum(sizes)//1024}KB")
