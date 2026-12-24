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
