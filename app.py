"""年年來紅豆餅：Flask 品牌展示網站。"""
import json
from datetime import datetime
from pathlib import Path
from urllib.parse import urlencode
from zoneinfo import ZoneInfo

from flask import Flask, render_template

BASE_DIR = Path(__file__).resolve().parent
app = Flask(__name__, static_folder="public", static_url_path="")


def load_data(filename):
    """從專案目錄讀取 UTF-8 JSON，不依賴目前工作目錄。"""
    with (BASE_DIR / "data" / filename).open(encoding="utf-8") as f:
        return json.load(f)


def is_open(shop, now=None):
    """使用店家時區；開始營業含 14:00，結束營業不含 18:00。"""
    tz = ZoneInfo(shop["timezone"])
    now = datetime.now(tz) if now is None else now
    if now.tzinfo is None:
        raise ValueError("now must be timezone-aware")
    local = now.astimezone(tz)
    minutes = local.hour * 60 + local.minute

    def to_minutes(value):
        hour, minute = map(int, value.split(":"))
        return hour * 60 + minute

    return (
        local.isoweekday() in shop["opening_days"]
        and to_minutes(shop["opening_time"]) <= minutes < to_minutes(shop["closing_time"])
    )


@app.get("/")
def home():
    shop = load_data("shop.json")
    products = load_data("products.json")
    recommended = [p for p in products if p["recommended"]]
    map_url = "https://www.google.com/maps/search/?" + urlencode({
        "api": "1", "query": shop["address"]
    })
    return render_template(
        "index.html", shop=shop, products=products, recommended=recommended,
        opened=is_open(shop), map_url=map_url,
    )


if __name__ == "__main__":
    app.run()
