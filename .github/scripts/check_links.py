#!/usr/bin/env python3
"""检查 docs/ 下的内部 Markdown 链接是否可解析。

用法：python .github/scripts/check_links.py docs

检查项：
- 相对路径链接指向的 .md 文件是否存在
- 以 / 开头的站内绝对路径是否对应到 docs/ 下的真实文件

不检查：
- 外部 http(s) 链接（易受网络与对方站点影响，不适合放在 CI 的硬门槛里）
- 纯锚点链接（#xxx）
"""

from __future__ import annotations

import re
import sys
import urllib.parse
from pathlib import Path

LINK_RE = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")


def main(root_arg: str = "docs") -> int:
    root = Path(root_arg).resolve()
    if not root.is_dir():
        print(f"错误：找不到目录 {root}")
        return 2

    md_files = {p.relative_to(root).as_posix() for p in root.rglob("*.md")}
    # 非 Markdown 的静态资源（PDF、可打印 HTML 等）同样允许被链接
    static_files = {
        p.relative_to(root).as_posix()
        for p in root.rglob("*")
        if p.is_file() and p.suffix.lower() != ".md"
    }
    known = md_files | static_files
    broken: list[tuple[str, str, str]] = []

    for path in root.rglob("*.md"):
        text = path.read_text(encoding="utf-8", errors="replace")
        for match in LINK_RE.finditer(text):
            target = match.group(1)
            if target.startswith(("http://", "https://", "mailto:", "tel:", "#")):
                continue

            target_path = target.partition("#")[0]
            if not target_path:
                continue

            decoded = urllib.parse.unquote(target_path)

            if decoded.startswith("/"):
                # 站内绝对路径：相对 docs/ 根
                candidate = (root / decoded.lstrip("/")).resolve()
            else:
                candidate = (path.parent / decoded).resolve()

            try:
                rel = candidate.relative_to(root).as_posix()
            except ValueError:
                broken.append((path.relative_to(root).as_posix(), target, "跳出 docs 目录"))
                continue

            if rel not in known:
                broken.append((path.relative_to(root).as_posix(), target, "目标文件不存在"))

    if broken:
        print(f"发现 {len(broken)} 处断链：\n")
        for src, target, reason in broken:
            print(f"  {src}")
            print(f"    → {target}  ({reason})")
        print()
        return 1

    print(f"链接检查通过：{len(md_files)} 个 Markdown 文件 + {len(static_files)} 个静态资源，0 处断链。")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "docs"))
