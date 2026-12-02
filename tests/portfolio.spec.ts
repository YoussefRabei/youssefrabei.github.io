import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import AxeBuilder from '@axe-core/playwright'
import { experience, profile, projects } from '../src/portfolio'

test.use({ reducedMotion: 'reduce' })
const browserErrors = new WeakMap<Page, string[]>()

test.beforeEach(async ({ page }) => {
  const errors: string[] = []
  browserErrors.set(page, errors)
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('response', response => {
    if (response.url().startsWith('http://127.0.0.1:4190') && response.status() >= 400) errors.push(response.url())
  })
  const response = await page.goto('/')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', {level:1})).toHaveText(/^Youssef\s*Rabei$/)
})

test('hero name keeps its responsive outline treatment', async ({page}, info) => {
  const name = page.locator('.name')
  await expect(name).toHaveAccessibleName('Youssef Rabei')
  const [first, last] = await name.evaluate(async heading => {
    await document.fonts.ready
    return Array.from(heading.children, word => {
      const style = getComputedStyle(word)
      const {left, top, right} = word.getBoundingClientRect()
      return {left, top, right, size:style.fontSize, font:style.fontFamily, filter:style.filter, color:style.color}
    })
  })
  expect(first.size).toBe(last.size)
  expect(first.font).toBe(last.font)
  expect(first.filter).toBe('none')
  expect(last.filter).toContain('#hero-name-outline')
  const outline = await page.locator('.name-outline-color').evaluate(el => getComputedStyle(el).floodColor)
  expect(outline).toBe(last.color)
  if (info.project.name === 'desktop') expect(last.top).toBe(first.top)
  else if (last.top !== first.top) expect(Math.abs(last.left - first.left)).toBeLessThan(4)
  expect(last.right).toBeLessThanOrEqual(page.viewportSize()!.width)
})

test.afterEach(async ({ page }) => {
  expect(browserErrors.get(page) ?? []).toEqual([])
})

test('keyboard navigation, exact experience and responsive width', async ({ page }) => {
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', {name:'Skip to content'})).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  const menu = page.getByRole('button', {name:'Open navigation'})
  if (await menu.isVisible()) {
    await menu.click()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await menu.click()
  }
  await page.getByRole('navigation').getByRole('link', {name:'Experience'}).click()
  await expect(page).toHaveURL(/#experience$/)
  for (const job of experience) {
    await expect(page.getByRole('heading', {name: job.title, exact: true})).toBeVisible()
    await expect(page.getByText(job.dates, {exact: true})).toBeVisible()
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
  await expect(page.locator('.quality-webgl canvas')).toHaveCount(0)
  expect(await page.locator('.quality-still').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
})

test('filters projects and restores focus on case study close', async ({page}) => {
  const panel = page.locator('#projects')
  for (const [name, count] of [['Automation',1],['API',1],['Manual',3],['All projects',5]] as const) {
    await panel.getByRole('button',{name, exact:true}).click()
    await expect(panel.getByRole('article')).toHaveCount(count)
    await expect(panel.getByRole('status')).toHaveText(`${count} projects shown`)
  }
  const orange = page.getByRole('button',{name:'View case study: OrangeHRM Automation Framework'})
  await orange.click()
  const dialog = page.getByRole('dialog',{name:'OrangeHRM Automation Framework'})
  await expect(dialog.getByRole('heading',{name:'Testing scope'})).toBeVisible()
  await expect(dialog.getByText(/Data-driven, cross-browser/)).toBeVisible()
  await expect(dialog.getByRole('heading',{name:'Deliverables'})).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(orange).toBeFocused()
  await page.getByRole('button',{name:'View case study: OpenMRS Healthcare System'}).click()
  await expect(page.getByRole('dialog').getByText(/supplied V2 portfolio/).first()).toBeVisible()
  await page.getByRole('button',{name:'Close case study'}).click()
})

test('persists theme and honors system reduced motion', async ({page}) => {
  await expect(page.getByRole('button',{name:'Animations off: system preference'})).toBeDisabled()
  await page.getByRole('button',{name:'Switch to light theme'}).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme','light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme','light')
  await page.getByRole('button',{name:'Switch to dark theme'}).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
})

test('downloads public PDF and checks verified external URLs', async ({page}) => {
  const cvLinks = page.getByRole('link',{name:'Download CV'})
  await expect(cvLinks).toHaveCount(2)
  const original = await readFile(new URL('../public/Youssef_Rabei_CV.pdf', import.meta.url))
  for (const link of await cvLinks.all()) {
    const downloadPromise = page.waitForEvent('download')
    await link.click()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toBe('Youssef_Rabei_CV.pdf')
    expect(await download.failure()).toBeNull()
    expect(await readFile(await download.path())).toEqual(original)
    const response = await page.request.get(new URL(download.url()).pathname)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')
  }
  const expected = [profile.github, profile.linkedin, ...projects.flatMap(project => project.repository ? [project.repository] : [])]
  for (const href of expected) {
    const link = page.locator(`a[href="${href}"]`)
    await expect(link).toHaveAttribute('target','_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
})

test('checks both themes and the open dialog with axe', async ({page}) => {
  const check = async () => (await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations
  expect(await check()).toEqual([])
  await page.getByRole('button',{name:'Switch to light theme'}).click()
  expect(await check()).toEqual([])
  await page.getByRole('button',{name:'View case study: Trello REST API Testing'}).click()
  expect(await check()).toEqual([])
})

test('interacts with skills and captures the mobile layout', async ({page}, info) => {
  const skills = page.getByRole('group',{name:'Skill category'})
  await skills.getByRole('button',{name:/API testing/}).click()
  await expect(page.locator('#skills').getByText('Postman',{exact:true})).toBeVisible()
  await expect(page.getByText('Simulation',{exact:true})).toBeVisible()
  if (info.project.name === 'mobile') {
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({path:'screenshots/mobile.png',fullPage:true,scale:'css'})
  }
})
