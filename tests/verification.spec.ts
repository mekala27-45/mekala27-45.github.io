import { expect, test } from '@playwright/test'

test('packet replay links to the comparison table', async ({ page }) => {
  await page.goto('/')
  const replay = page.getByRole('link', { name: /XDP Watch.*four packet decisions/i })
  await expect(replay).toBeVisible()
  await expect(replay).toHaveAttribute(
    'href',
    'https://github.com/mekala27-45/xdp-watch#compare-two-table-sizes',
  )
})

test('filter verification skills separately from BlueField study topics', async ({ page }) => {
  await page.goto('/#capabilities')
  const skills = page.locator('#capabilities')
  const filter = (name: string) => skills.getByRole('button', { name, exact: true })
  const study = filter('NVIDIA BlueField Study')
  const verification = filter('Networking and Verification')
  const status = skills.getByRole('status')

  await study.click()
  await expect(study).toHaveAttribute('aria-pressed', 'true')
  await expect(status).toHaveText(/^[1-9]\d* skills in NVIDIA BlueField Study$/)
  await expect(skills).toContainText('SR-IOV virtual functions')
  await expect(skills).not.toContainText('Packet replay')

  await verification.focus()
  await page.keyboard.press('Enter')
  await expect(verification).toHaveAttribute('aria-pressed', 'true')
  await expect(study).toHaveAttribute('aria-pressed', 'false')
  await expect(skills).toContainText('Packet replay')
  await expect(skills).not.toContainText('SR-IOV virtual functions')

  await filter('All').click()
  await expect(status).toContainText('skills across')
  await expect(skills).toContainText('Packet replay')
  await expect(skills).toContainText('SR-IOV virtual functions')
})

test('explain the last packet decision from the replay table', async ({ page }) => {
  await page.goto('/')
  const table = page.getByRole('table', { name: /packet decisions by arrival time/i })
  await expect(table.getByRole('cell')).toHaveText([
    'Pass',
    'Drop',
    'Drop',
    'Pass',
    'Pass',
    'Pass',
    'Drop',
    'Drop',
  ])
  const reason = page.getByText(/0\.2 tokens at 1,000 ms/)
  await expect(reason).toBeHidden()
  await page.getByText('Why did the last packet drop?').click()
  await expect(reason).toBeVisible()
})

test('step through the frozen packet decisions with the keyboard', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const replay = page.getByRole('figure', { name: 'XDP Watch packet replay' })
  for (const [arrival, one, two] of [
    ['0 ms', 'Pass', 'Pass'],
    ['800 ms', 'Drop', 'Pass'],
    ['900 ms', 'Drop', 'Drop'],
    ['1000 ms', 'Pass', 'Drop'],
  ] as const) {
    const choice = replay.getByRole('button', { name: arrival, exact: true })
    await choice.press('Enter')
    await expect(choice).toHaveAttribute('aria-pressed', 'true')
    await expect(replay.getByRole('status')).toContainText(
      `${arrival}. One slot: ${one}. Two slots: ${two}.`,
    )
    await expect(replay.getByText(`1 slot · ${one}`, { exact: true })).toBeVisible()
    await expect(replay.getByText(`2 slots · ${two}`, { exact: true })).toBeVisible()
  }
})

test('find demos by skill or repository without matching airport as AI', async ({ page }) => {
  await page.goto('/#experiments', { waitUntil: 'networkidle' })
  const index = page.getByRole('region', { name: 'Try an experiment' })
  const search = index.getByRole('searchbox')
  await search.fill('AI')
  await expect(index.getByRole('listitem')).toHaveCount(10)
  await expect(index).toContainText('Shardproof')
  await expect(index).toContainText('Millcheck')
  await expect(index).toContainText('CueTrace')
  await expect(index).toContainText(/rankshift/i)
  await expect(index).not.toContainText('Gatefold')
  await expect(index).not.toContainText('Sourcebrief')
  await search.fill('networking')
  await expect(index).toContainText('Hopmark')
  await search.fill('stream-recovery')
  await expect(index.getByRole('listitem')).toHaveCount(2)
  await search.fill('edge-vision')
  await expect(index).toContainText('EdgeVision')
})

test('resizing an open menu to desktop restores page interaction', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.getByRole('dialog', { name: 'Site menu' })
  await expect(menu).toBeVisible()
  await page.setViewportSize({ width: 1200, height: 800 })
  await expect(menu).toBeHidden()
  await page.getByRole('button', { name: '900 ms', exact: true }).click()
  await expect(page.getByText('1 slot · Drop', { exact: true })).toBeVisible()
})

test('forecast horizon gap demo and article link work cleanly', async ({ page }) => {
  await page.goto('/writing/forecast-horizon-gap')
  const demoLink = page.getByRole('link', { name: 'Try the four-step forecast' })
  await expect(demoLink).toHaveAttribute('href', '/forecast-gap.html')

  await page.goto('/forecast-gap.html')
  const lists = page.locator('#lists')
  await expect(lists).toContainText('Old [1,2,3]')
  await expect(lists).toContainText('Fixed [1,3,4]')
  await expect(lists).toContainText('Residuals [1,3,4]')

  const a1 = page.locator('#a1')
  await a1.focus()
  await page.keyboard.press('Space')
  await expect(a1).toBeFocused()
  await expect(a1).toHaveText('22*')
  await expect(a1).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#status')).toHaveText('Aligned')
  await expect(lists).toContainText('Old [1,2,3,4]')
  await expect(lists).toContainText('Fixed [1,2,3,4]')

  await page.getByRole('button', { name: 'Skipped forecast' }).click()
  await expect(page.locator('#status')).toHaveText('Forecast gap')
  await expect(lists).toContainText('Fixed [1,2,3]')

  await page.getByRole('button', { name: 'No matches' }).click()
  await expect(page.locator('#status')).toHaveText('No matching rows')
  await expect(lists).toContainText('Old []')

  await page.getByRole('button', { name: 'Original example' }).click()
  await expect(page.locator('#status')).toHaveText('Shifted label')
  await expect(lists).toContainText('Old [1,2,3]')
  await expect(lists).toContainText('Fixed [1,3,4]')

  const checkOverflow = async () => {
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(overflow).toBe(false)
  }

  await checkOverflow()
  await page.setViewportSize({ width: 320, height: 640 })
  await checkOverflow()
})
