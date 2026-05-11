import asyncio, os
from playwright.async_api import async_playwright
EXE="/Users/hico/Library/Caches/ms-playwright/chromium-1228/chrome-mac/Chromium.app/Contents/MacOS/Chromium"
if not os.path.exists(EXE):
    EXE="/Users/hico/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell"

async def main():
    os.makedirs("docs/media", exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=EXE, args=[
            "--use-gl=angle","--use-angle=swiftshader","--enable-webgl",
            "--ignore-gpu-blocklist","--no-sandbox"])
        ctx=await b.new_context(viewport={"width":1440,"height":810}, device_scale_factor=2)
        pg=await ctx.new_page()
        await pg.goto("http://localhost:6933/", wait_until="load", timeout=60000)
        # wait for scene to load; poll for a Play button
        await asyncio.sleep(12)
        await pg.screenshot(path="docs/media/start.png")
        print("start ok")
        # try to click a play/enter button
        for label in ["Enter","Play","Start","Fly","Take off","Launch"]:
            try:
                el = pg.get_by_role("button", name=label, exact=False)
                if await el.count() > 0:
                    await el.first.click(timeout=2000)
                    print("clicked", label); break
            except Exception as e:
                pass
        await asyncio.sleep(9)
        await pg.screenshot(path="docs/media/ingame.png")
        print("ingame ok")
        # open config panel from a fresh load
        await ctx.close()
        await b.close()
asyncio.run(main())
