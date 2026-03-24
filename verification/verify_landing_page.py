from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={'width': 1280, 'height': 2500})

        # Wait for the server to be ready
        max_retries = 10
        for i in range(max_retries):
            try:
                page.goto("http://localhost:5173", wait_until="networkidle")
                break
            except Exception as e:
                if i == max_retries - 1:
                    print(f"Failed to connect to dev server: {e}")
                    browser.close()
                    return
                print(f"Retrying connection ({i+1}/{max_retries})...")
                time.sleep(2)

        # Take a full page screenshot
        page.screenshot(path="verification/landing_page.png", full_page=True)
        print("Screenshot saved to verification/landing_page.png")
        browser.close()

if __name__ == "__main__":
    run()
