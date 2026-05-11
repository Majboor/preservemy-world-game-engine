import asyncio, os
from playwright.async_api import async_playwright
EXE="/Users/hico/Library/Caches/ms-playwright/chromium-1228/chrome-mac/Chromium.app/Contents/MacOS/Chromium"
if not os.path.exists(EXE):
    EXE="/Users/hico/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell"
async def enter(pg):
    await pg.goto("http://localhost:6933/", wait_until="load", timeout=60000)
    await asyncio.sleep(14)
    for label in ["Watch route","Enter","Play","Start","Fly","Take off"]:
        try:
            el=pg.get_by_role("button", name=label, exact=False)
            if await el.count()>0:
                await el.first.click(timeout=2000); print("clicked",label); return
        except: pass
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=EXE, args=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--no-sandbox"])
        # clean in-flight: skip the tour
        ctx=await b.new_context(viewport={"width":1440,"height":810}, device_scale_factor=2)
        pg=await ctx.new_page()
        await enter(pg); await asyncio.sleep(6)
        for label in ["Skip","Next","Take control","Close"]:
            try:
                el=pg.get_by_role("button", name=label, exact=False)
                if await el.count()>0:
                    await el.first.click(timeout=1500); print("dismiss",label); await asyncio.sleep(1)
            except: pass
        await asyncio.sleep(3)
        await pg.screenshot(path="docs/media/flight.png"); print("flight ok")
        await ctx.close()
        # mobile landscape
        ctx2=await b.new_context(viewport={"width":900,"height":414}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg2=await ctx2.new_page()
        await pg2.goto("http://localhost:6933/", wait_until="load", timeout=60000)
        await asyncio.sleep(13)
        await pg2.screenshot(path="docs/media/mobile.png"); print("mobile ok")
        await ctx2.close()
        await b.close()
asyncio.run(main())
