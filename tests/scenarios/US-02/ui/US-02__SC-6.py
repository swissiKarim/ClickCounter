# scenario-id: US-02/SC-6
from asb_ui import page_session, screenshot
import json

with page_session() as (page, base_url):
    page.goto(base_url + "/counter")
    page.wait_for_load_state("networkidle")
    page.click('[data-testid="count-plus"]')
    page.click('[data-testid="count-plus"]')
    page.click('[data-testid="count-reset"]')
    text = page.inner_text("body")
    visible = {
        "count-value": page.is_visible('[data-testid="count-value"]'),
    }
    screenshot(page, "US-02/SC-6")
    print(json.dumps({
        "title": page.title(),
        "url": page.url,
        "text": text,
        "visible": visible,
    }))
