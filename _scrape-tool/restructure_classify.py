# restructure_classify.py
# Cấu trúc lại thứ tự câu hỏi của 1 deck:
#   1. Phân nhóm theo dạng câu giống bộ 🧩 CCAO-F:
#        Nhóm 1: Chọn 1 đáp án (single choice)
#        Nhóm 2: Chọn nhiều đáp án (multiple choice)
#        Nhóm 3: Sắp xếp thứ tự (sequence) — chỉ khi có câu dạng này
#   2. Trong mỗi nhóm: sắp xếp a-z theo question
# Giữ nguyên nội dung từng câu; đánh lại `no`, thêm `origNo` (số cũ).
# Ghi lại: <slug>-qa.json, <slug>-qa.js, <slug>-qa.md
#
# usage: python restructure_classify.py <deck_dir> <slug> [--sequence-ids Q1,Q2|no1,no2]
#   --sequence-ids: id hoặc `no` cũ của các câu xếp vào nhóm sequence (nếu có)

import json, re, sys, os

sys.stdout.reconfigure(encoding='utf-8')


def norm(s):
    return re.sub(r'\s+', ' ', s or '').strip().lower()


def parse_seq_arg(s):
    out = set()
    for tok in (s or '').split(','):
        tok = tok.strip()
        if tok:
            out.add(tok)
    return out


def main():
    deck_dir = sys.argv[1]
    slug = sys.argv[2]
    seq_tokens = set()
    if '--sequence-ids' in sys.argv:
        seq_tokens = parse_seq_arg(sys.argv[sys.argv.index('--sequence-ids') + 1])

    qa_path = os.path.join(deck_dir, f'{slug}-qa.json')
    md_path = os.path.join(deck_dir, f'{slug}-qa.md')
    js_path = os.path.join(deck_dir, f'{slug}-qa.js')

    qs = json.load(open(qa_path, encoding='utf-8'))
    print(f'loaded {qa_path}: {len(qs)} questions')

    def is_sequence(q):
        if q.get('type') in ('ordering', 'order'):
            return True
        if str(q.get('id')) in seq_tokens or str(q.get('no')) in seq_tokens:
            return True
        return False

    groups = {'single': [], 'multiple': [], 'sequence': []}
    for q in qs:
        key = 'sequence' if is_sequence(q) else ('multiple' if q.get('type') == 'multiple' else 'single')
        groups[key].append(q)

    ordered = []
    for key in ('single', 'multiple', 'sequence'):
        g = groups[key]
        if not g:
            continue
        g.sort(key=lambda q: (norm(q.get('question')), q.get('no', 0)))
        ordered.append((key, g))

    new_no = 0
    for key, g in ordered:
        for q in g:
            new_no += 1
            if 'origNo' not in q:
                q['origNo'] = q['no']
            q['no'] = new_no

    all_qs = [q for _, g in ordered for q in g]
    json.dump(all_qs, open(qa_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    open(js_path, 'w', encoding='utf-8').write(
        'window.__PC_DECK_LAST__ = ' + json.dumps(all_qs, ensure_ascii=False, indent=1) + ';')
    print(f'wrote {qa_path} + {js_path}')

    # ---- rebuild md: split header + per-question chunks, reorder, renumber ----
    md = open(md_path, encoding='utf-8').read()
    m = re.search(r'^## Q\d+ ·', md, re.M)
    header = md[:m.start()].rstrip() if m else md
    header = re.sub(r'\n*---\s*$', '', header).rstrip()
    chunks = {}
    order_old = []
    for cm in re.finditer(r'^## Q(\d+) ·([^\n]*)\n', md, re.M):
        old_no = int(cm.group(1))
        rest = cm.group(2)  # phần sau '## Q{no}' của dòng header, gồm ' · kind · tags'
        end = md.find('\n## Q', cm.end())
        body = md[cm.end(): end if end != -1 else len(md)]
        body = re.sub(r'\n*---\s*$', '', body).rstrip() + '\n'
        chunks[old_no] = (rest, body)
        order_old.append(old_no)
    missing = [n for n in order_old if n not in {q['origNo'] for q in all_qs}]
    if missing:
        print('FATAL: md chunks without matching qa origNo:', missing[:10])
        sys.exit(1)
    need = {q['origNo'] for q in all_qs}
    nochunk = sorted(need - set(chunks))
    if nochunk:
        print('FATAL: qa questions without md chunk (md headers phải có dạng "## Q<n> ·"):', nochunk[:10])
        sys.exit(1)

    GROUP_NAMES = {
        'single': 'Chọn 1 đáp án (single choice)',
        'multiple': 'Chọn nhiều đáp án (multiple choice)',
        'sequence': 'Sắp xếp thứ tự (sequence)',
    }
    L = [header, '']
    for key, g in ordered:
        L.append(f"# Nhóm: {GROUP_NAMES[key]} — {len(g)} câu")
        L.append('')
        L.append('')
        for q in g:
            old_no = q['origNo']
            rest, body = chunks.get(old_no, (' single choice', ''))
            L.append('---')
            L.append('')
            L.append(f'## Q{q["no"]} ·{rest}')
            L.append(body.rstrip())
        L.append('')
    out = '\n'.join(L).rstrip() + '\n'
    open(md_path, 'w', encoding='utf-8').write(out)
    print(f'wrote {md_path}')

    for key, g in ordered:
        print(f'  {key}: {len(g)} câu')
    # kiểm tra a-z
    for key, g in ordered:
        keys = [norm(q.get('question')) for q in g]
        ok = keys == sorted(keys)
        print(f'  {key} sorted a-z: {ok}')


if __name__ == '__main__':
    main()
