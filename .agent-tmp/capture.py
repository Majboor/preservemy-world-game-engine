import asyncio
from playwright.async_api import async_playwright

EXE="/Users/hico/Library/Caches/ms-playwright/chromium-1228/chrome-mac/Chromium.app/Contents/MacOS/Chromium"
import os
if not os.path.exists(EXE):
    EXE="/Users/hico/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell"

async def shot(page, path, wait=3500):
    await asyncio.sleep(wait/1000)
    await page.screenshot(path=path)
    print("saved", path)

async def main():
    os.makedirs("docs/media", exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=EXE, args=[
            "--use-gl=angle","--use-angle=swiftshader","--enable-webgl",
            "--ignore-gpu-blocklist","--no-sandbox"])
        # Desktop
        ctx = await browser.new_context(viewport={"width":1440,"height":810}, device_scale_factor=2)
        page = await ctx.new_page()
        page.on("console", lambda m: print("CONSOLE", m.type, m.text[:200]))
        await page.goto("http://localhost:6933/", wait_until="networkidle", timeout=60000)
        await shot(page, "docs/media/start.png", 5000)
        await ctx.close()
        # Mobile landscape
        ctx2 = await browser.new_context(viewport={"width":844,"height":390}, device_scale_factor=3, is_mobile=True)
        page2 = await ctx2.new_page()
        await page2.goto("http://localhost:6933/", wait_until="networkidle", timeout=60000)
        await shot(page2, "docs/media/mobile.png", 5000)
        await ctx2.close()
        await browser.close()

asyncio.run(main())
