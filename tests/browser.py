from playwright.sync_api import sync_playwright,expect
from pathlib import Path
import os

base=os.environ.get("PORTFOLIO_URL","http://localhost:3000")
Path("previews").mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    for w in (1440,390):
        p=browser.new_page(viewport={"width":w,"height":940})
        errors=[]
        p.on("pageerror",lambda e:errors.append((p.url,str(e))))
        p.set_default_timeout(20000)
        def visit(path):
            response=p.goto(base+path,wait_until='domcontentloaded')
            assert response.ok,(path,response.status)
            p.wait_for_selector("h1")
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),path
        if w==390:
            p.route("**/api/calendar",lambda route:route.abort())
        visit("/")
        p.locator("#github-activity").scroll_into_view_if_needed()
        p.wait_for_function('document.querySelectorAll("#github-activity svg rect").length >= 365')
        if w==390:
            expect(p.locator("[data-calendar]")).to_have_attribute("data-calendar","snapshot")
        p.evaluate("window.scrollTo(0,0)")
        p.wait_for_timeout(1800)
        p.screenshot(path=f"previews/home-{w}.png")
        toggle=p.get_by_role("button",name="Toggle theme")
        toggle.click()
        p.wait_for_function("document.documentElement.classList.contains('light')")
        p.wait_for_timeout(600)
        toggle.click()
        p.wait_for_function("document.documentElement.classList.contains('dark')")
        tree=p.locator("#tech-stack")
        tree.scroll_into_view_if_needed()
        expect(tree.locator("a")).to_have_count(12)
        p.wait_for_function('document.querySelectorAll("#tech-stack a span svg").length >= 12')
        assert tree.evaluate("el=>el.getAnimations({subtree:true}).length>=12")
        tree.locator("a").first.locator('span').first.click()
        p.wait_for_url("**/projects/fintech")
        visit("/")
        p.get_by_role("button",name="Toggle theme").wait_for()
        p.wait_for_timeout(1400)
        p.keyboard.press("Control+k")
        p.get_by_label("Find a page").fill("ReplyForge")
        p.keyboard.press("Enter")
        p.wait_for_url("**/projects/replyforge")
        visit("/projects")
        p.get_by_role("button",name="Rust",exact=True).click()
        expect(p.locator('main .grid a[href^="/projects/"]')).to_have_count(1)
        p.get_by_role("button",name="All",exact=True).click()
        expect(p.locator('main .grid a[href^="/projects/"]')).to_have_count(12)
        p.wait_for_function("""() => {
            const images=[...document.querySelectorAll('main .grid img')]
            return images.length===12 && images.every(i=>i.naturalWidth>0 && i.src.endsWith('.webp') && i.width>0)
        }""")
        repos=p.locator('a[data-repo]')
        assert repos.count()>=27,repos.count()
        hrefs=repos.evaluate_all('els=>els.map(e=>e.href)')
        assert len(hrefs)==len(set(hrefs)) and all(h.startswith('https://github.com/0xSHSH/') for h in hrefs)
        field=p.get_by_label('Search projects')
        field.fill('clipharbor')
        expect(repos).to_have_count(1)
        expect(repos.first).to_have_attribute('href','https://github.com/0xSHSH/clipharbor')
        field.fill('')
        expect(p.locator('main .grid a[href^="/projects/"]')).to_have_count(12)
        links=p.locator('main .grid a[href^="/projects/"]').evaluate_all("els=>els.map(e=>e.pathname)")
        assert len(links)==12
        p.wait_for_timeout(800)
        p.screenshot(path=f"previews/projects-{w}.png")
        for path in links:
            visit(path)
            p.wait_for_function('document.querySelector("main img")?.naturalWidth > 0')
        visit('/ask')
        p.get_by_role("button",name="Rust").click()
        expect(p.locator("main section")).to_contain_text("ReplyForge")
        p.get_by_label("Ask about Shanmukh").fill("Does he have experience with Rust?")
        expect(p.locator("main section")).to_contain_text("ReplyForge")
        for path in ['/now','/guestbook','/recruiter']:
            visit(path)
        assert p.request.get(base+"/shanmukh-sharma-resume.pdf").body().startswith(b'%PDF')
        assert b'/projects/pylib' in p.request.get(base+"/sitemap.xml").body()
        p.locator("a[download]").wait_for()
        visit('/')
        p.get_by_text("Share portfolio").click()
        p.wait_for_function('document.querySelector("img[src*=share]")?.naturalWidth > 0')
        assert not errors,errors
        p.close()
