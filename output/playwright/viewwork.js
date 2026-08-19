async (page) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'View work' }).waitFor({ state: 'visible', timeout: 15000 });
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'View work' }).click();
  await page.waitForTimeout(1400);
  return page.evaluate(() => {
    const el = document.getElementById('projects');
    return { top: Math.round(el.getBoundingClientRect().top), y: Math.round(window.scrollY) };
  });
}
