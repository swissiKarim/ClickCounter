# scenario-id: US-01/SC-2
from asb_ui import page_session, screenshot
import json

with page_session() as (page, base_url):
    page.goto(base_url + "/counter")
    page.wait_for_load_state("networkidle")
    title = page.title()
    url = page.url
    text = page.inner_text("body")
    visible = {
        "count-value": page.is_visible('[data-testid="count-value"]'),
    }
    screenshot(page, "US-01/SC-2")
    print(json.dumps({
        "title": title,
        "url": url,
        "text": text,
        "visible": visible,
    }))
