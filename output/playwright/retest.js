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

  await page.reload({ waitUntil: 'domcontentloaded' });
  await wait(2800);

  await page.getByRole('button', { name: 'View work' }).click();
  await wait(1300);
  const projects = await pos('projects');
  if (projects && Math.abs(projects.top - 88) < 40 || (projects && Math.abs(projects.top) < 40))
    ok('View work', JSON.stringify(projects));
  else fail('View work', JSON.stringify(projects));

  const medoniq = page.getByRole('article').filter({ hasText: 'Medoniq' }).first();
  const gh = medoniq.getByRole('link', { name: 'GitHub' });
  const demo = medoniq.getByRole('link', { name: 'Live demo' });
  ok('Card GitHub href', await gh.getAttribute('href'));
  ok('Card Live demo href', await demo.getAttribute('href'));

  await medoniq.click();
  await wait(600);
  const overlay = page.getByRole('button', { name: 'Close project detail' });
  if (await overlay.isVisible()) ok('Open overlay', 'visible');
  else fail('Open overlay', 'missing');

  await page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
  const overlayGone = await overlay.count().then(async (c) => {
    if (c === 0) return true;
    return !(await overlay.isVisible());
  });
  const overflow = await page.evaluate(() => document.body.style.overflow);
  if (overflow !== 'hidden') ok('Escape closes overlay', `overflow=${overflow || 'default'}`);
  else fail('Escape closes overlay', `overflow=${overflow} gone=${overlayGone}`);

  await page.getByRole('button', { name: 'Home', exact: true }).click();
  await wait(1300);
  const home = await pos('hero');
  if (home && Math.abs(home.y) < 40) ok('Nav Home', JSON.stringify(home));
  else fail('Nav Home', JSON.stringify(home));

  await page.getByRole('button', { name: 'Journey', exact: true }).click();
  await wait(1300);
  const journey = await pos('journey');
  if (journey && journey.top >= 40 && journey.top <= 120) ok('Nav Journey offset', JSON.stringify(journey));
  else if (journey && Math.abs(journey.top) < 130) ok('Nav Journey', JSON.stringify(journey));
  else fail('Nav Journey', JSON.stringify(journey));

  await page.getByRole('button', { name: 'Research', exact: true }).click();
  await wait(1000);
  await page.getByRole('button', { name: /AquaFlow/ }).click();
  await wait(500);
  const aqua = await page.evaluate(() => {
    const panel = document.querySelector('#research .md\\:col-span-8, #research [class*="col-span-8"]');
    const text = panel ? panel.textContent : document.querySelector('#research')?.textContent;
    return /AquaFlow/.test(text || '') && /leak/i.test(text || '');
  });
  if (aqua) ok('Research AquaFlow', 'panel content updated');
  else fail('Research AquaFlow', 'panel did not update');

  await page.getByRole('button', { name: 'Skills', exact: true }).click();
  await wait(1000);
  await page.getByRole('heading', { name: 'React', exact: true }).first().click();
  await wait(400);
  const closeSkill = page.getByRole('button', { name: 'Close skill details' });
  if (await closeSkill.isVisible()) ok('Skill modal', 'opened');
  else fail('Skill modal', 'close button missing');
  await closeSkill.click();
  await wait(400);
  if (!(await closeSkill.isVisible())) ok('Skill modal close', 'closed');
  else fail('Skill modal close', 'still visible');

  await page.getByRole('button', { name: 'Get in touch' }).click();
  await wait(1300);
  const contact = await pos('contact');
  if (contact && contact.top < 900) ok('Get in touch', JSON.stringify(contact));
  else fail('Get in touch', JSON.stringify(contact));

  await page.getByRole('button', { name: 'Copy' }).click();
  await wait(300);
  const copyText = await page.getByRole('button', { name: /Copied|Copy/ }).textContent();
  if (/Copied/i.test(copyText || '')) ok('Copy email', copyText.trim());
  else fail('Copy email', copyText);

  await page.setViewportSize({ width: 390, height: 844 });
  await wait(400);
  const menu = page.getByRole('button', { name: 'Open menu' });
  if (await menu.isVisible()) {
    await menu.click();
    await wait(300);
    await page.getByRole('button', { name: 'Projects', exact: true }).last().click();
    await wait(1300);
    const p = await pos('projects');
    if (p && p.top < 900) ok('Mobile menu Projects', JSON.stringify(p));
    else fail('Mobile menu Projects', JSON.stringify(p));
  } else {
    fail('Mobile menu', 'Open menu not visible');
  }

  return findings;
}
