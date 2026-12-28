import { expect, test, type Page } from '@playwright/test'
import changes from '../src/content/merged.json'

const ROUTES = [
  '/',
  '/writing',
  '/writing/feast-empty-collections',
  '/writing/dowhy-average-effect',
  '/writing/causalml-bootstrap-scale',
  '/writing/xgboost-dask-objective',
  '/writing/generic-tool-schema',
  '/writing/lightrag-table-boundaries',
  '/writing/decodelane-streaming-pauses',
  '/writing/delivery-window',
  '/writing/caption-timing',
  '/writing/cutting-stock',
  '/writing/modelarena-priority',
  '/work/stream-recovery',
  '/work/rankshift',
  '/writing/sparse-encoder-top-k',
  '/writing/forecast-horizon-gap',
  '/writing/bootstrap-contrast',
  '/writing/duckdb-model-alias',
  '/work/frontdesk',
  '/work/northstar',
  '/work/hardcase',
  '/work/cityflow',
  '/writing/millcheck-review-queue',
  '/writing/framefind-screenshot-search',
  '/contributions',
  '/writing/feast-missing-values',
  '/writing/mcp-handshake-retry',
  '/writing/pagebound-receipt-totals',
  '/writing/preventing-double-bookings',
  '/writing/when-coding-agents-pass',
  '/work/promotions-ai',
  '/work/clearance-ai',
  '/work/ml-platform',
  '/work/evaluation',
]

/** Collects anything the browser complains about during a page's life. */
function watchForNoise(page: Page): string[] {
  const noise: string[] = []
  page.on('pageerror', (error) => noise.push(`pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      noise.push(`${message.type()}: ${message.text()}`)
    }
  })
  return noise
}

test.describe('smoke', () => {
  for (const route of ROUTES) {
    test(`${route} renders without console noise`, async ({ page }) => {
      const noise = watchForNoise(page)
      const response = await page.goto(route, { waitUntil: 'networkidle' })
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      expect(noise, noise.join('\n')).toEqual([])
    })
  }

  test('home states the name, the role and a headline number', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toHaveText('Ajay Mekala')
    await expect(page.getByText('Software Engineering').first()).toBeVisible()
    await expect(page.getByText('Merged open source PRs')).toBeVisible()
    const overview = page.locator('#open-source a[href="/contributions"]')
    await expect(overview).toContainText(`Explore all ${changes.length} merged pull requests`)
  })

  test('featured projects pair demos with code and published results', async ({ page }) => {
    await page.goto('/')
    for (const name of ['frontdesk', 'northstar', 'hardcase', 'trajectory']) {
      const links = page.locator(`#${name} a`)
      await expect(links).toHaveCount(3)
      await expect(links.first()).toHaveAttribute(
        'href',
        `https://mekala27-45.github.io/${name}/${name === 'frontdesk' ? 'evidence/' : name === 'trajectory' ? 'reliability/' : ''}`,
      )
      await expect(links.nth(1)).toHaveAttribute('href', `https://github.com/mekala27-45/${name}`)
      await expect(links.nth(2)).toHaveAttribute('href', /\/blob\/main\//)
    }
    await expect(page.locator('#open-source a[href*="/pull/"]')).toHaveCount(4)
  })

  test('readers can switch between the pass rate and tool errors', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const chart = page.getByRole('region', { name: 'What did the pass rate miss?' })
    await expect(chart.getByText('Passed with invalid calls', { exact: true })).toBeVisible()
    await chart.getByRole('button', { name: 'Pass or fail' }).click()
    await expect(chart.getByText('70', { exact: true })).toBeVisible()
    await chart.getByRole('button', { name: 'Tool errors' }).click()
    await expect(chart.getByText('29', { exact: true })).toBeVisible()
    await expect(chart.getByText('41', { exact: true })).toBeVisible()
  })

  test('preview images load and close with Escape', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    for (const name of ['Frontdesk', 'Northstar', 'Hardcase', 'Trajectory']) {
      await page.getByRole('button', { name: 'Enlarge ' + name + ' screenshot' }).click()
      const modal = page.getByRole('dialog', { name: name + ' screenshot' })
      await expect(modal).toBeVisible()
      await expect
        .poll(() => modal.locator('img').evaluate((el) => (el as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0)
      await page.keyboard.press('Escape')
      await expect(modal).not.toBeVisible()
    }
  })

  test('each merged change has a unique source and the filters work', async ({ page }) => {
    await page.goto('/contributions', { waitUntil: 'networkidle' })
    const prLinks = page.locator('main a[href*="/pull/"]')
    const sources = changes.map((change) => change.url)
    const repos = new Set(changes.map((change) => change.repo))
    await expect(page.locator('main h1')).toHaveText(
      `${sources.length} merged changes across ${repos.size} projects`,
    )
    await expect(prLinks).toHaveCount(sources.length)
    const urls = await prLinks.evaluateAll((links) =>
      links.map((item) => item.getAttribute('href') || ''),
    )
    expect(new Set(urls).size).toBe(sources.length)
    expect(urls.sort()).toEqual(sources.sort())
    expect(new Set(urls.map((url) => url.split('/pull/')[0])).size).toBe(repos.size)
    await page.getByRole('button', { name: 'Machine learning', exact: true }).click()
    const forecast = page.locator('main a[href="https://github.com/Nixtla/utilsforecast/pull/359"]')
    await expect(forecast).toBeVisible()
    await page.getByRole('button', { name: 'AI tools', exact: true }).click()
    await expect(forecast).toHaveCount(0)
    const aiTools = changes.filter((change) => change.category === 'AI tools')
    await expect(prLinks).toHaveCount(aiTools.length)
    await page.getByRole('button', { name: 'All', exact: true }).click()
    await expect(prLinks).toHaveCount(sources.length)
  })

  test('retired document URLs are unavailable and absent from navigation', async ({ page }) => {
    for (const path of ['/resume', '/resume.html', '/Ajay-Mekala-AI-ML-Engineer-Resume.pdf']) {
      expect((await page.request.get(path)).status(), path).toBe(404)
    }
    await page.goto('/')
    await expect(page.locator('a[href*="resume" i], a[download]')).toHaveCount(0)
    await expect(page.getByText(/\br[eé]sum[eé]\b/i)).toHaveCount(0)
    const sitemap = await page.request.get('/sitemap.xml')
    expect(await sitemap.text()).not.toContain('/resume')
  })

  test('the command palette opens, filters and navigates', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.keyboard.press('ControlOrMeta+k')
    const palette = page.getByRole('dialog', { name: 'Command palette' })
    await expect(palette).toBeVisible()
    await expect(palette.getByText(/\br[eé]sum[eé]\b/i)).toHaveCount(0)
    await page.keyboard.type('clearance')
    await expect(palette.getByText('Clearance pricing')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/work\/clearance-ai/)
    await expect(page.locator('h1')).toHaveText('Clearance pricing')
  })

  test('the evaluation widget reveals the annotation after a choice', async ({ page }) => {
    await page.goto('/')
    const widget = page.locator('#evaluation')
    await widget.scrollIntoViewIfNeeded()
    await expect(widget.getByText('WHICH RESPONSE IS STRONGER')).toBeVisible()

    // The widget is code split, so on a slow machine the markup is present and
    // clickable before its handler is attached and the first click is swallowed.
    // Retrying the click is the only reliable signal that hydration has landed.
    await expect(async () => {
      await widget.getByRole('button', { name: /CANDIDATE B/ }).click()
      await expect(widget.getByText('FAILURE MODE IN THE WEAKER ANSWER')).toBeVisible({
        timeout: 2000,
      })
    }).toPass({ timeout: 30_000 })

    await expect(widget.getByText('Stronger').first()).toBeVisible()
  })

  test('the capability filter narrows results and announces a count', async ({ page }) => {
    await page.goto('/')
    const section = page.locator('#capabilities')
    await section.scrollIntoViewIfNeeded()

    // Same code splitting as the evaluation widget: retry until the filter
    // actually takes, rather than assuming the first click is heard.
    await expect(async () => {
      await section.getByRole('button', { name: 'Evaluation', exact: true }).click()
      await expect(section.getByText(/5 skills in Evaluation/)).toBeVisible({
        timeout: 2000,
      })
    }).toPass({ timeout: 30_000 })
  })

  test('every section heading is reachable from the page', async ({ page }) => {
    await page.goto('/')
    for (const id of [
      'open-source',
      'profile',
      'systems',
      'evaluation',
      'experience',
      'capabilities',
      'writing',
      'contact',
    ]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1)
    }
  })

  test('no horizontal scrolling at any tested width', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `horizontal overflow on ${route}`).toBeLessThanOrEqual(0)
    }
  })

  test('no tap target is smaller than 44 pixels', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const small = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('a, button, [role="button"]'))
        .filter((node) => {
          const rect = node.getBoundingClientRect()
          if (rect.width === 0 || rect.height === 0) return false
          const style = getComputedStyle(node)
          if (style.visibility === 'hidden' || style.display === 'contents') return false
          // Links inside a paragraph are exempt, the rule is about controls.
          if (node.closest('p')) return false
          return rect.height < 44
        })
        .map((node) => `${node.tagName} ${(node.textContent ?? '').trim().slice(0, 30)}`),
    )
    expect(small, small.join('\n')).toEqual([])
  })

  test('FrameFind counts gains and losses by screenshot type', async ({ page }) => {
    await page.goto('/writing/framefind-screenshot-search', { waitUntil: 'networkidle' })
    const chart = page.getByRole('region', { name: 'When did the right ticket rank first?' })
    for (const [name, reportCount, text, hybrid, gained, lost] of [
      ['Stale', 24, 5, 4, 0, 1],
      ['Missing', 22, 13, 13, 0, 0],
      ['Relevant', 134, 62, 113, 52, 1],
      ['All', 180, 80, 130, 52, 2],
    ] as const) {
      const button = chart.getByRole('button', { name, exact: true })
      await button.click()
      await expect(button).toHaveAttribute('aria-pressed', 'true')
      await expect(chart).toContainText(
        `${reportCount} reports · Text alone ${text} · Combined search ${hybrid}`,
      )
      const both = text - lost
      const neither = reportCount - both - gained - lost
      await expect(chart.locator('strong')).toHaveText([both, gained, lost, neither].map(String))
    }
  })

  test('the missing tips example shows the alert boundary', async ({ page }) => {
    await page.goto('/writing/feast-missing-values', { waitUntil: 'networkidle' })
    const example = page.getByRole('region', { name: 'Would the alert fire?' })
    await expect(example.getByText('Max 45% · Mean 22.5% · Quiet')).toBeVisible()
    await expect(example.getByText('Max 90% · Mean 18% · Alert')).toBeVisible()
    const slider = example.getByRole('slider')
    await slider.fill('50')
    await expect(example.getByText('Max 50% · Mean 10% · Quiet')).toBeVisible()
    await slider.press('ArrowRight')
    await expect(example.getByText('Max 51% · Mean 10.2% · Alert')).toBeVisible()
  })

  test('the handshake replay explains the saved error', async ({ page }) => {
    await page.goto('/writing/mcp-handshake-retry', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Keep the failure' }).click()
    await expect(page.getByText('Reads the saved failure')).toHaveCount(2)
    await expect(page.getByText('1 handshake in total.', { exact: false })).toBeVisible()
    await page.getByRole('button', { name: 'Share one retry' }).click()
    await expect(page.getByText('Waits for handshake 2')).toBeVisible()
    await expect(page.getByText('2 handshakes in total.', { exact: false })).toBeVisible()
  })

  test('the receipt pilot compares both rules', async ({ page }) => {
    await page.goto('/writing/pagebound-receipt-totals', { waitUntil: 'networkidle' })
    const example = page.getByRole('region', { name: 'Compare the same 32 receipts' })
    await example.getByRole('button', { name: 'Reading order only' }).click()
    await expect(example.getByText('× 1 wrong')).toBeVisible()
    await expect(example.getByText('? 12 for review')).toBeVisible()
    await example.getByRole('button', { name: 'Add checks' }).click()
    await expect(example.getByText('× 0 wrong')).toBeVisible()
    await expect(example.getByText('? 17 for review')).toBeVisible()
  })

  test('a reader can inspect and reset the Pagebound fixtures', async ({ page }) => {
    await page.goto('/writing/pagebound-receipt-totals#receipt-review', {
      waitUntil: 'networkidle',
    })
    const demo = page.getByRole('region', { name: 'Synthetic receipt review' })
    const button = (name: string) => demo.getByRole('button', { name, exact: true })
    const status = demo.getByRole('status')
    await button('OCR order').click()
    await expect(button('OCR order')).toHaveAttribute('aria-pressed', 'true')
    await button('30,000 IDR').click()
    await expect(status).toContainText('belongs to another row')
    await button('Receipt layout').click()
    await button('25,000 IDR').click()
    await expect(status).toContainText('25,000 IDR matches the reference.')
    await button('Repeated amount').click()
    await button('Flag for review').click()
    await expect(status).toContainText('Two boxes share the row.')
    await button('Low confidence').click()
    await button('300 IDR').click()
    await expect(status).toContainText('0.89 falls below the 0.90 threshold.')
    await button('Reset demo').click()
    await expect(button('Reading order')).toHaveAttribute('aria-pressed', 'true')
    await expect(status).toContainText('Pick a candidate')
  })

  test('trace an OCR box between the scan and the printed receipt', async ({ page }) => {
    await page.goto('/writing/pagebound-receipt-totals#receipt-review', {
      waitUntil: 'networkidle',
    })
    const demo = page.getByRole('region', { name: 'Synthetic receipt review' })
    const button = (name: string) => demo.getByRole('button', { name, exact: true })
    const marker = demo.locator('figure [data-ink="true"]')
    const trace = demo.getByRole('group', { name: 'Follow the scan' })
    await expect(marker).toContainText('25.000')
    await button('Previous box').press('Enter')
    await expect(trace).toContainText('Box 3 of 3')
    await expect(marker).toContainText('30.000')
    await button('OCR order').click()
    await expect(trace).toContainText('Row 2, column 2')
    await expect(marker).toContainText('30.000')
    await button('Next box').press('Space')
    await expect(trace).toContainText('Box 1 of 3')
    await demo.getByText('Compare readings', { exact: true }).click()
    await expect(demo.locator('dd')).toHaveText(['30.000', '25.000'])
    await button('Repeated amount').click()
    await button('200 IDR').click()
    await expect(demo.locator('figure [data-choice="true"]')).toHaveCount(2)
    await expect(trace).toContainText('Box 2 of 3')
    await button('Next box').click()
    await expect(trace).toContainText('Box 3 of 3')
    await button('Reset demo').click()
    await expect(trace).toContainText('Box 1 of 3')
    await expect(demo.locator('figure [data-choice="true"]')).toHaveCount(0)
  })

  test('a payment can confirm a receipt total or send it to review', async ({ page }) => {
    await page.goto('/writing/pagebound-receipt-totals#receipt-review', {
      waitUntil: 'networkidle',
    })
    const demo = page.getByRole('region', { name: 'Synthetic receipt review' })
    const button = (name: string) => demo.getByRole('button', { name, exact: true })
    const status = demo.getByRole('status')
    const boxes = demo.locator('figure [aria-hidden="true"] > div')
    await button('Payment check').click()
    await expect(button('80,000 IDR')).toHaveAttribute('aria-pressed', 'true')
    await expect(status).toContainText('Pagebound selects 20,000 IDR.')
    await expect(boxes).toHaveCount(6)
    await button('OCR order').click()
    await expect(demo.locator('figcaption')).toContainText('100,000 immediately after')
    const fits = await boxes.evaluateAll((items) =>
      items.every((box) => box.scrollWidth <= box.clientWidth),
    )
    expect(fits).toBe(true)
    await button('81,000 IDR').click()
    await expect(button('Payment check')).toHaveAttribute('aria-pressed', 'true')
    await expect(button('81,000 IDR')).toHaveAttribute('aria-pressed', 'true')
    await expect(button('80,000 IDR')).toHaveAttribute('aria-pressed', 'false')
    await expect(status).toContainText('19,000 IDR.')
    await expect(status).toContainText('flags it without replacing the total')
    await expect(boxes.nth(4)).toContainText('81.000')
    await expect(button('OCR order')).toHaveAttribute('aria-pressed', 'true')
    await button('Missing').click()
    await expect(button('Payment check')).toHaveAttribute('aria-pressed', 'true')
    await expect(button('Missing')).toHaveAttribute('aria-pressed', 'true')
    await expect(boxes).toHaveCount(4)
    await expect(status).toContainText('Review required.')
    await button('Receipt layout').click()
    await expect(demo.locator('figcaption')).toContainText('20,000 IDR sits beside TOTAL')
    await button('Reset demo').click()
    await expect(button('Reading order')).toHaveAttribute('aria-pressed', 'true')
    await expect(button('Missing')).toHaveCount(0)
    await button('Payment check').click()
    await expect(status).toContainText('Pagebound selects 20,000 IDR.')
  })

  test('each experiment links directly to its live demo', async ({ page }) => {
    await page.goto('/')
    const experiments = page.locator('#systems')
    await expect(experiments.getByRole('link', { name: /Open release matrix/ })).toHaveAttribute(
      'href',
      'https://mekala27-45.github.io/trajectory/reliability/',
    )
    const index = page.getByRole('region', { name: 'Try an experiment' })
    for (const href of [
      'https://mekala27-45.github.io/engineering-lab/2026-12-26-cuetrace/',
      'https://mekala27-45.github.io/kerfplan/',
      'https://mekala27-45.github.io/engineering-lab/2026-12-23-shardproof/',
      'https://mekala27-45.github.io/engineering-lab/2026-12-22-counterfoil/',
      'https://mekala27-45.github.io/engineering-lab/2026-12-21-timeproof/',
      'https://mekala27-45.github.io/engineering-lab/2026-12-20-patchline/',
      'https://mekala27-45.github.io/rankshift/',
      'https://mekala27-45.github.io/millcheck/',
      'https://mekala27-45.github.io/depbrief/',
      'https://mekala27-45.github.io/edge-vision/',
      'https://mekala27-45.github.io/mcp-retry-lab/',
      'https://mekala27-45.github.io/northstar/sql-check/',
      '/writing/pagebound-receipt-totals#receipt-review',
      'https://mekala27-45.github.io/datatrust-sql/',
      'https://mekala27-45.github.io/hopmark/',
      'https://mekala27-45.github.io/stream-recovery/',
      'https://mekala27-45.github.io/stream-recovery/dual-store/#repeat_crash',
      'https://mekala27-45.github.io/engineering-lab/2026-12-19-framefind/',
      'https://mekala27-45.github.io/sheetwise/',
      'https://mekala27-45.github.io/metricquery/',
      'https://mekala27-45.github.io/funnelpath/',
      'https://mekala27-45.github.io/actionledger/',
      'https://mekala27-45.github.io/turnaround/gatefold.html',
      'https://mekala27-45.github.io/trajectory/agents/',
      'https://mekala27-45.github.io/bookline/',
      'https://mekala27-45.github.io/repopilot/',
      'https://mekala27-45.github.io/doccite/',
      'https://mekala27-45.github.io/sourcebrief/',
      'https://mekala27-45.github.io/draftdesk/',
      'https://mekala27-45.github.io/ragwatch/',
      'https://mekala27-45.github.io/cityflow/',
      'https://mekala27-45.github.io/rolematch/',
      'https://mekala27-45.github.io/interviewloop/',
    ]) {
      const demo = page.locator('a[href="' + href + '"]')
      const row = index.getByRole('listitem').filter({ has: demo })
      await expect(row.getByRole('link', { name: /^Code for / })).toHaveAttribute(
        'href',
        /^https:\/\/github\.com\/mekala27-45\//,
      )
    }
  })

  test('KerfPlan clears stale cuts and checks the revised order', async ({ page }) => {
    await page.goto('/kerfplan/index.html')
    await expect(page.getByRole('status')).toHaveText('Save 1 bar with the exact plan.')
    const pieces = page.getByLabel('Piece lengths (mm)')
    await pieces.fill('6001')
    await expect(page.getByText('Cut list CSV')).toBeHidden()
    await page.getByText('Calculate layouts').click()
    await expect(page.getByRole('alert')).toContainText('fits the stock')
    await pieces.fill('3000, 2997')
    await page.getByText('Calculate layouts').click()
    await expect(page.getByText('Minimum stock · 1 bar')).toBeVisible()
    await page.getByRole('button', { name: 'Load example' }).click()
    await expect(pieces).toHaveValue('3600, 3000, 1794, 1197, 1197, 1197')
    await expect(page.getByRole('status')).toHaveText('Save 1 bar with the exact plan.')
  })

  test('technology search points to the relevant project code', async ({ page }) => {
    await page.goto('/#experiments', { waitUntil: 'networkidle' })
    const index = page.getByRole('region', { name: 'Try an experiment' })
    const search = index.getByRole('searchbox')
    for (const [query, name, path] of [
      ['ml checkpoint', 'Shardproof', 'engineering-lab/tree/main/projects/2026-12-23-shardproof'],
      ['finops java', 'Counterfoil', 'engineering-lab/tree/main/projects/2026-12-22-counterfoil'],
      ['sqlite forecast', 'Timeproof', 'engineering-lab/tree/main/projects/2026-12-21-timeproof'],
      ['urgent dependency', 'Patchline', 'engineering-lab/tree/main/projects/2026-12-20-patchline'],
      ['retrieval bootstrap', 'Rankshift', 'rankshift'],
      ['steel neural', 'Millcheck', 'millcheck'],
      ['go dependency', 'Depbrief', 'depbrief'],
      [' dbt PARQUET ', 'Cityflow', 'cityflow'],
      ['outbox', 'Two-database recovery', 'stream-recovery/tree/main/stream_recovery/outbox'],
      ['TypeScript practice', 'InterviewLoop', 'interviewloop'],
      ['text matching', 'RoleMatch', 'rolematch'],
      ['rust bm25', 'DocCite', 'doccite'],
    ] as const) {
      await search.fill(query)
      await expect(index.getByRole('listitem')).toHaveCount(1)
      const code = index.getByRole('link', { name: `Code for ${name} on GitHub` })
      await expect(code).toHaveAttribute('href', `https://github.com/mekala27-45/${path}`)
    }
    await search.fill('sql')
    await expect(index.getByRole('link', { name: /^Funnelpath/ })).toHaveCount(0)
    await expect(index.getByRole('link', { name: /^Sheetwise/ })).toBeVisible()
  })

  test('demo search combines task words with a topic and resets both', async ({ page }) => {
    await page.goto('/#experiments', { waitUntil: 'networkidle' })
    const index = page.getByRole('region', { name: 'Try an experiment' })
    const search = index.getByRole('searchbox', { name: 'Search by skill, project or task' })
    await search.fill('  PATCH    rust ')
    await expect(index.getByRole('listitem')).toHaveCount(1)
    await expect(index.getByRole('link', { name: /^RepoPilot/ })).toBeVisible()
    await index.getByRole('button', { name: 'Operations' }).click()
    await expect(index.getByText(/No matching demos/)).toBeVisible()
    await search.fill('bookline')
    await expect(index.getByRole('link', { name: /^Bookline/ })).toBeVisible()
    await index.getByRole('button', { name: 'Clear filters' }).click()
    await expect(search).toHaveValue('')
    await expect(index.getByRole('listitem')).toHaveCount(33)
  })

  test('visitors can narrow the experiments by subject and restore the list', async ({ page }) => {
    await page.goto('/#experiments', { waitUntil: 'networkidle' })
    const index = page.getByRole('region', { name: 'Try an experiment' })
    for (const [name, count, items] of [
      ['Data & SQL', 8, ['DataTrust SQL', 'Sheetwise', 'MetricQuery', 'Funnelpath', 'Cityflow']],
      ['Operations', 8, ['ActionLedger', 'Gatefold', 'Bookline', 'RoleMatch', 'InterviewLoop']],
      ['Systems', 7, ['Two-database recovery', 'RepoPilot']],
      ['AI & ML', 10, ['EdgeVision', 'Agent map', 'DocCite', 'Ragwatch']],
      ['All demos', 33, ['Hopmark']],
    ] as const) {
      const button = index.getByRole('button', { name, exact: true })
      await button.click()
      await expect(button).toHaveAttribute('aria-pressed', 'true')
      await expect(index.getByRole('listitem')).toHaveCount(count)
      await expect(index.getByRole('status')).toHaveText(`Showing ${count} of 33 demos`)
      for (const item of items) {
        await expect(index.getByRole('link', { name: new RegExp('^' + item) })).toBeVisible()
      }
    }
  })

  test('reconcile a repeated sale in the published DataTrust workbook', async ({ page }) => {
    await page.goto('/datatrust-sql/index.html')
    await expect(page.locator('#cases button')).toHaveCount(36)
    await expect(page.locator('#entry-note')).toContainText('refund #12')
    await expect(page.locator('#delta')).toHaveText('+$100.00')
    const entry = page.getByRole('slider', { name: 'Running balances' })
    await expect(page.locator('#running-gap')).toHaveText('+$100.00')
    await entry.press('ArrowLeft')
    await expect(page.locator('#running-gap')).toHaveText('$0.00')
    await entry.press('End')
    await expect(page.locator('#running-actual')).toHaveText('$175.00')
    await page.locator('#compare-fix').click()
    await expect(page.locator('#actual')).toHaveText('$75.00')
    await expect(page.locator('#delta')).toHaveText('$0.00')
    await page.locator('#compare-fix').click()
    await page.locator('#next-mismatch').click()
    await expect(page.locator('#delta')).toHaveText('+$0.30')
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    expect(fits).toBe(true)
  })

  test('sitemap and robots are served', async ({ page }) => {
    const sitemap = await page.request.get('/sitemap.xml')
    expect(sitemap.status()).toBe(200)
    expect(await sitemap.text()).toContain('/work/ml-platform')
    const robots = await page.request.get('/robots.txt')
    expect(robots.status()).toBe(200)
    expect(await robots.text()).toContain('Sitemap:')
  })

  test('the Open Graph card renders at 1200 by 630', async ({ page }) => {
    const image = await page.request.get('/opengraph-image')
    expect(image.status()).toBe(200)
    expect(image.headers()['content-type']).toContain('image/png')
    const body = await image.body()
    // PNG header: width and height are big endian uint32 at byte 16 and 20.
    expect(body.readUInt32BE(16)).toBe(1200)
    expect(body.readUInt32BE(20)).toBe(630)
  })
})

test('delivery windows separate calibration from delayed outcomes', async ({ page }) => {
  await page.goto('/writing/delivery-window')
  const lab = page.getByRole('region', { name: 'Delivery window simulator' })
  const report = lab.getByRole('status')
  await expect(report).toContainText('18 of 20 inside')
  const delay = lab.getByRole('slider')
  await delay.press('Home')
  for (let i = 0; i < 5; i++) await delay.press('ArrowRight')
  await expect(report).toContainText('13 of 20 inside')
  await expect(report).toContainText('±9 min')
  await lab.getByRole('button', { name: /^Delivery 6,/ }).click()
  await expect(lab).toContainText('6 min beyond the window')
  await lab.getByRole('combobox').selectOption('95')
  await expect(report).toContainText('19 of 20 inside')
  await expect(report).toContainText('±15 min')
  await lab.getByRole('button', { name: 'Reset replay' }).click()
  await expect(report).toContainText('18 of 20 inside')
})

test('case studies link each demo to the matching repository', async ({ page }) => {
  for (const [slug, view] of [
    ['cityflow', 'geography'],
    ['hardcase', 'compare'],
  ] as const) {
    await page.goto('/work/' + slug)
    const article = page.getByRole('article')
    await expect(article.getByRole('link', { name: /Try the demo/ })).toHaveAttribute(
      'href',
      'https://mekala27-45.github.io/' + slug + '/#' + view,
    )
    await expect(article.getByRole('link', { name: /Source code/ })).toHaveAttribute(
      'href',
      'https://github.com/mekala27-45/' + slug,
    )
  }
})

test('streaming replay links to the chart and holdout results', async ({ page }) => {
  await page.goto('/writing/decodelane-streaming-pauses')
  const story = page.getByRole('article')
  const chart = story.getByRole('img', { name: /Token timeline for C00101/ })
  await chart.scrollIntoViewIfNeeded()
  await expect(chart).toHaveJSProperty('naturalWidth', 1200)
  await expect(story.getByRole('link', { name: 'DecodeLane', exact: true })).toHaveAttribute(
    'href',
    'https://mekala27-45.github.io/decodelane/',
  )
  await expect(story.getByRole('link', { name: 'per-window results' })).toHaveAttribute(
    'href',
    'https://github.com/mekala27-45/decodelane/blob/main/holdout.json',
  )
})

test('ranking review opens the loss curve and its paired data', async ({ page }) => {
  await page.goto('/work/rankshift')
  const story = page.getByRole('article')
  await expect(story.getByRole('link', { name: /Try the demo/ })).toHaveAttribute(
    'href',
    'https://mekala27-45.github.io/rankshift/loss-share.html',
  )
  await expect(story.getByRole('link', { name: /View test results/ })).toHaveAttribute(
    'href',
    'https://github.com/mekala27-45/rankshift/blob/main/sample.json',
  )
})

test('open source studies link to each merged PR and its diff', async ({ page }) => {
  for (const [slug, url] of [
    ['forecast-horizon-gap', 'https://github.com/Nixtla/utilsforecast/pull/359'],
    ['bootstrap-contrast', 'https://github.com/py-why/dowhy/pull/1897'],
    ['duckdb-model-alias', 'https://github.com/duckdb/dbt-duckdb/pull/1056'],
  ] as const) {
    await page.goto('/writing/' + slug)
    const story = page.getByRole('article')
    await expect(story.locator(`a[href="${url}"]`)).toBeVisible()
    await expect(story.locator(`a[href="${url}/files"]`)).toBeVisible()
  }
})

test('open source article links are visible', async ({ page }) => {
  for (const [slug, url] of [
    ['feast-empty-collections', 'https://github.com/feast-dev/feast/pull/7327'],
    ['dowhy-average-effect', 'https://github.com/py-why/dowhy/pull/1898'],
    ['causalml-bootstrap-scale', 'https://github.com/uber/causalml/pull/1104'],
    ['xgboost-dask-objective', 'https://github.com/dmlc/xgboost/pull/12952'],
    ['generic-tool-schema', 'https://github.com/mozilla-ai/any-llm/pull/1760'],
    ['lightrag-table-boundaries', 'https://github.com/HKUDS/LightRAG/pull/5155'],
  ] as const) {
    await page.goto('/writing/' + slug)
    const story = page.getByRole('article')
    await expect(story.locator(`a[href="${url}"]`)).toBeVisible()
    await expect(story.locator(`a[href="${url}/files"]`)).toBeVisible()
  }
})
