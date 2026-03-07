from playwright.sync_api import sync_playwright
import os
import time

def capture_screenshots():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1280, 'height': 800})
        page = context.new_page()

        # Determine port from dev_server.log
        port = "3000"
        if os.path.exists("dev_server.log"):
            with open("dev_server.log", "r") as f:
                content = f.read()
                if "localhost:3002" in content:
                    port = "3002"
                elif "localhost:3001" in content:
                    port = "3001"

        base_url = f"http://localhost:{port}"
        pages = {
            "home": "/",
            "dashboard": "/dashboard",
            "candidate": "/candidate/MB-102",
            "research": "/research",
            "careers": "/careers",
            "apply": "/apply"
        }

        for name, path in pages.items():
            url = base_url + path
            print(f"Capturing {name} at {url}...")
            try:
                page.goto(url, wait_until="networkidle", timeout=60000)
                page.wait_for_timeout(3000) # Wait for animations/framer-motion
                page.screenshot(path=f"verification/{name}.png", full_page=True)
                print(f"Successfully captured {name}")
            except Exception as e:
                print(f"Failed to capture {name}: {e}")

        browser.close()

if __name__ == "__main__":
    capture_screenshots()
