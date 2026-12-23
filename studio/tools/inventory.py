"""Read-only local path and frontmatter inventory. Never reads secrets or plugin data."""
from pathlib import Path
import json, sys, re
def scan_context(base):
    found={"root":str(base),"instructions":[],"skills":[],"agents":[],"codex_agents":[],"registries":[]}
    for rel in ("CLAUDE.md","AGENTS.md",".claude/CLAUDE.md"):
        if (base/rel).is_file() and not (base/rel).is_symlink(): found["instructions"].append(rel)
    for key,globs in (("skills",(".claude/skills/*/SKILL.md",".agents/skills/*/SKILL.md")),("agents",(".claude/agents/*.md",)),("codex_agents",(".codex/agents/*.toml",))):
        for pattern in globs:
            for p in sorted(base.glob(pattern)):
                if p.is_symlink() or any(k.is_symlink() for k in p.parents if k!=base and base in k.parents): continue
                if not p.is_file(): continue
                try:
                    with p.open(encoding="utf-8") as f: text=f.read(4096)
                    head=text.split("---",2)[1] if text.startswith("---") and text.count("---")>=2 else ""
                    m=re.search(r"^name:\s*([a-zA-Z0-9_-]+)",head,re.M)
                    name=m.group(1) if m else (p.parent.name if p.name=="SKILL.md" else p.stem)
                except (OSError,UnicodeError): name=p.stem
                found[key].append({"id":name,"path":str(p.relative_to(base))})
    if (base/"ai/registry.json").is_file(): found["registries"].append("ai/registry.json")
    return found
def inventory(base):
    base=Path(base).resolve()
    return {"project":scan_context(base),"user":scan_context(Path.home()),"note":"Plugin agents, managed policies, nested project settings and actual agent runtime not inspected. Check Claude UI manually."}
if __name__=="__main__":
    if len(sys.argv)!=2 or not Path(sys.argv[1]).is_dir(): sys.exit("Usage: inventory.py existing-project-dir")
    print(json.dumps(inventory(sys.argv[1]),indent=2,ensure_ascii=False))
