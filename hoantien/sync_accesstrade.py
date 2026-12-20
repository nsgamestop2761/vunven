#!/usr/bin/env python3
"""Sync AccessTrade transactions into hoantien.vunven.com.

Uses the registered custom.accesstrade credential through its helper.
Only rows carrying a Vun Ven link id (utm_source) or sub1 are sent.
Admin secret is read from ~/workspace/hoantien-system/admin-secret.
"""
import json
import pathlib
import subprocess
import sys
from datetime import datetime, timedelta, timezone

sys.path.insert(0, "/home/hatch/workspace/custom-connectors/custom.accesstrade/bin")
import accesstrade as at  # noqa: E402

until = datetime.now(timezone.utc)
since = until - timedelta(days=90)
rows = []
for page in range(1, 21):
    status, payload = at.request_json("GET", "/v1/transactions", params={
        "since": since.isoformat().replace("+00:00", "Z"),
        "until": until.isoformat().replace("+00:00", "Z"),
        "page": page, "limit": 100,
    })
    if status != 200:
        raise SystemExit(f"transactions HTTP {status}")
    batch = payload.get("data") or []
    for r in batch:
        sub = (r.get("_extra") or {}).get("sub_params") or {}
        if str(r.get("utm_source") or "").startswith("l") or str(sub.get("sub1") or "").startswith("vv_"):
            rows.append(r)
    if len(batch) < 100:
        break

secret = pathlib.Path.home().joinpath("workspace/hoantien-system/admin-secret").read_text().strip()
out = subprocess.check_output([
    "curl", "-s", "-X", "POST", "https://hoantien.vunven.com/api/admin/sync",
    "-H", "Content-Type: application/json", "-H", f"x-admin-secret: {secret}",
    "-d", json.dumps({"transactions": rows}),
], text=True)
print(out)
