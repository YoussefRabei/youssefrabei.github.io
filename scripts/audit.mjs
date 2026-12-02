import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { mkdir, writeFile } from 'node:fs/promises'

const url = process.argv[2] ?? 'http://127.0.0.1:3000/'
await mkdir('reports', {recursive:true})
const chrome = await launch({
  chromePath:process.env.CHROME_PATH,
  chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader'],
})
try {
  for (const formFactor of ['mobile','desktop']) {
    const result = await lighthouse(url,{
      port:chrome.port, logLevel:'error', output:'html',
      onlyCategories:['performance','accessibility','best-practices','seo'],
      ...(formFactor === 'desktop' && {preset:'desktop'}),
    })
    if (result.lhr.runtimeError) throw new Error(result.lhr.runtimeError.message)
    await writeFile(`reports/lighthouse-${formFactor}.html`,result.report)
    console.log(formFactor,Object.fromEntries(Object.entries(result.lhr.categories).map(([key, category]) => [key, Math.round(category.score * 100)])))
  }
} finally { await chrome.kill() }
