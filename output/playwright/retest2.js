async (page) => {
  const findings = [];
  const ok = (name, detail) => findings.push({ status: 'pass', name, detail });
  const fail = (name, detail) => findings.push({ status: 'fail', name, detail });
  const wait = (ms) => page.waitForTimeout(ms);
  const pos = async (id) =>
    page.evaluate((sid) => {
      const el = document.getElementById(sid);
      if (!el) return null;
      return { top: Math.round(el.getBoundingClientRect().top), y: Math.round(window.scrollY) };
    }, id);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await wait(2800);

  await page.getByRole('button', { name: 'View work' }).click();
  await wait(1400);
  const projects = await pos('projects');
  if (projects && projects.top >= 60 && projects.top <= 110) ok('View work', JSON.stringify(projects));
  else fail('View work', JSON.stringify(projects));

  await page.getByRole('button', { name: 'Home', exact: true }).click();
  await wait(1400);
  const home = await pos('hero');
  if (home && Math.abs(home.y) < 30) ok('Home', JSON.stringify(home));
  else fail('Home', JSON.stringify(home));

  await page.getByRole('button', { name: 'Journey', exact: true }).click();
  await wait(1400);
  const journey = await pos('journey');
  if (journey && journey.top >= 60 && journey.top <= 110) ok('Journey', JSON.stringify(journey));
  else fail('Journey', JSON.stringify(journey));

  await page.getByRole('button', { name: 'Skills', exact: true }).click();
  await wait(1200);
  await page.getByRole('heading', { name: 'React', exact: true }).first().click();
  await wait(400);
  const closeSkill = page.getByRole('button', { name: 'Close skill details' });
  if (!(await closeSkill.isVisible())) fail('Skill open', 'missing');
  else ok('Skill open', 'visible');
  await closeSkill.click({ force: true });
  await page.waitForTimeout(500);
  const still = await closeSkill.isVisible().catch(() => false);
  const h2 = await page.evaluate(() => [...document.querySelectorAll('h2')].some((h) => h.textContent === 'React'));
  if (!h2) ok('Skill close', `buttonVisible=${still}`);
  else fail('Skill close', `h2 still present, buttonVisible=${still}`);

  return findings;
}
