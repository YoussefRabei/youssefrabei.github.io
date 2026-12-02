import { chromium, expect, test } from '@playwright/test'

test('renders the studio with WebGL and pauses motion across reloads', async ({baseURL}, info) => {
  test.skip(info.project.name !== 'desktop', 'Studio is a desktop enhancement')
  test.setTimeout(60_000)
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    args: ['--enable-unsafe-swiftshader','--use-angle=swiftshader'],
  })
  try {
    const page = await browser.newPage({ viewport:{width:1440,height:900}, reducedMotion:'no-preference' })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    await page.goto(baseURL!)
    const canvas = page.locator('.quality-webgl canvas')
    await expect(canvas).toBeVisible({timeout:20000})
    expect(await canvas.evaluate((element:HTMLCanvasElement) => Boolean(element.getContext('webgl2')?.drawingBufferWidth))).toBe(true)
    const bounds = (await canvas.boundingBox())!
    await page.mouse.move(bounds.x + 80,bounds.y + 75)
    await page.mouse.move(0,0)
    await page.screenshot({path:'screenshots/desktop.png',fullPage:true})
    const pause = page.getByRole('button',{name:'Pause animations'})
    await pause.click()
    await expect(page.locator('html')).toHaveAttribute('data-paused','true')
    await page.reload()
    await expect(page.getByRole('button',{name:'Resume animations'})).toBeVisible()
    await expect(canvas).toHaveCount(0)
    await page.getByRole('button',{name:'Resume animations'}).click()
    await expect(canvas).toBeVisible({timeout:20000})
    expect(errors).toEqual([])
  } finally { await browser.close() }
})
