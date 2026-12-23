"""Local example reconciliation, not a finance system."""
import json,sys
from collections import defaultdict
from pathlib import Path
def totals(data):
    if data.get("fictional") is not True: raise ValueError("synthetic data only")
    out=defaultdict(lambda: {"open":0,"paid":0}); seen=set()
    for p in data["payments"]:
        if p["id"] in seen: raise ValueError("duplicate ID")
        seen.add(p["id"]);a,b=p["amount_cents"],p["paid_cents"]
        if type(a) is not int or type(b) is not int or not 0<=b<=a: raise ValueError("invalid cents")
        out[p["currency"]]["open"]+=a-b; out[p["currency"]]["paid"]+=b
    return dict(out)
if __name__=="__main__":
    print(json.dumps(totals(json.loads(Path(sys.argv[1]).read_text())),indent=2))
