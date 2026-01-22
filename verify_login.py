from playwright.sync_api import sync_playwright

def verify_login_page():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            page.goto("http://localhost:5173/login")

            # Wait for content to load
            page.wait_for_selector('h1:has-text("Lumina IA")')

            # Take a screenshot
            page.screenshot(path="verification_login.png")
            print("Screenshot saved to verification_login.png")

            # Assert text presence
            # We check for the label "Contraseña"
            label = page.locator('label[for="password"]')
            print(f"Password label text: {label.inner_text()}")

            if "Contraseña" in label.inner_text():
                print("SUCCESS: 'Contraseña' label is correct.")
            else:
                print(f"FAILED: 'Contraseña' label is incorrect: {label.inner_text()}")

            # Check footer link "Términos"
            footer = page.locator('footer')
            if "Términos" in footer.inner_text():
                 print("SUCCESS: 'Términos' found in footer.")
            else:
                 print("FAILED: 'Términos' not found in footer.")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_login_page()
