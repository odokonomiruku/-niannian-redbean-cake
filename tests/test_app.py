from datetime import datetime, timezone
from pathlib import Path
import sys
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from app import app, is_open, load_data

def test_business_hours():
    shop = load_data("shop.json")
    tz = ZoneInfo("Asia/Taipei")
    for day, hour, minute, expected in [
        (4, 13, 59, False), (4, 14, 0, True),
        (8, 17, 59, True), (8, 18, 0, False),
        (9, 15, 0, False), (10, 15, 0, False),
    ]:
        assert is_open(shop, datetime(2027, 1, day, hour, minute, tzinfo=tz)) is expected
    assert is_open(shop, datetime(2027, 1, 4, 6, 0, tzinfo=timezone.utc))

def test_home():
    response = app.test_client().get("/")
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert "年年來紅豆餅" in page
    assert "高雄市三民區伍吉路87號" in page
    assert page.count('class="product-card reveal"') == 6
    assert page.count('class="recommend"') == 2
    assert "Google Maps" in page

def test_static_assets():
    client = app.test_client()
    for path in ["/css/style.css", "/js/main.js", "/favicon.ico", "/images/hero.webp", "/images/about.webp", "/images/offer.webp"] + [p["image"] for p in load_data("products.json")]:
        assert client.get(path).status_code == 200, path

def test_products():
    products = load_data("products.json")
    assert len(products) == 6
    assert all(product["price"] == 20 for product in products)
    assert len({product["id"] for product in products}) == 6
