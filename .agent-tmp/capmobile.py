import asyncio, os
from playwright.async_api import async_playwright
EXE="/Users/hico/Library/Caches/ms-playwright/chromium-1228/chrome-mac/Chromium.app/Contents/MacOS/Chromium"
if not os.path.exists(EXE):
    EXE="/Users/hico/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=EXE, args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--no-sandbox"])
        ctx=await b.new_context(viewport={"width":900,"height":414}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg=await ctx.new_page()
        await pg.goto("http://localhost:6933/", wait_until="load", timeout=60000)
        await asyncio.sleep(11)
        await pg.screenshot(path="docs/media/mobile.png"); print("mobile ok")
        await b.close()
asyncio.run(main())
