"""Offline fail-closed proposal checker; never checks provider billing."""
import json, sys
def decide(p):
    if not isinstance(p,dict): return False,["proposal must be object"]
    reasons=[]
    if not isinstance(p.get("task_id"),str) or not p["task_id"].strip(): reasons.append("task_id required")
    if not isinstance(p.get("action"),str) or not p["action"].strip(): reasons.append("action required")
    if type(p.get("estimated_max_additional_brl_cents")) is not int or p["estimated_max_additional_brl_cents"]!=0: reasons.append("additional cost must be exact integer zero")
    if p.get("mode") not in ("offline-local","included-subscription-local"): reasons.append("mode not approved")
    for key in ("quota_verified","extra_billing_disabled","owner_scope_approved"):
        if p.get(key) is not True: reasons.append(key+" must be confirmed")
    if not isinstance(p.get("evidence_ref"),str) or not p["evidence_ref"].strip(): reasons.append("evidence reference required")
    if p.get("external_action") is not False: reasons.append("studio local guard never authorizes external action")
    return not reasons,reasons
def main():
    try:
        with open(sys.argv[1],encoding="utf-8") as f: p=json.load(f)
        ok,why=decide(p)
    except Exception as e: ok,why=False,["invalid input: "+type(e).__name__]
    print(json.dumps({"decision":"ALLOW_LOCAL_ONLY" if ok else "BLOCK","reasons":why,"warning":"Self-reported evidence, not provider billing or permission enforcement."},ensure_ascii=False))
    return 0 if ok else 2
if __name__=="__main__": sys.exit(main())
