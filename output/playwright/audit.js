async (page) => {
  const findings = [];
  const ok = (name, detail) => findings.push({ status: 'pass', name, detail });
  const fail = (name, detail) => findings.push({ status: 'fail', name, detail });
  const warn = (name, detail) => findings.push({ status: 'warn', name, detail });

  const wait = (ms) => page.waitForTimeout(ms);
  const sectionTop = async (id) =>
    page.evaluate((sid) => {
      const el = document.getElementById(sid);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), inView: r.top < window.innerHeight * 0.4 && r.bottom > 80 };
    }, id);

  // Close overlay
  const closeBtn = page.getByRole('button', { name: 'Close project detail' });
  if (await closeBtn.count()) {
    await closeBtn.click();
    await wait(500);
    const stillOpen = await closeBtn.isVisible().catch(() => false);
    const overflow = await page.evaluate(() => document.body.style.overflow);
    if (!stillOpen && overflow !== 'hidden') ok('Close overlay', 'Closed and body scroll restored');
    else fail('Close overlay', `stillOpen=${stillOpen} overflow=${overflow}`);
  } else {
    warn('Close overlay', 'Overlay was not open at start');
  }

  // Hero Get in touch
  await page.getByRole('button', { name: 'Home' }).click();
  await wait(1100);
  await page.getByRole('button', { name: 'Get in touch' }).click();
  await wait(1100);
  const contact = await sectionTop('contact');
  if (contact && contact.top < 80) ok('Get in touch', `scrolled, top=${contact.top}`);
  else fail('Get in touch', JSON.stringify(contact));

  // Nav items
  const navMap = {
    Home: 'hero',
    Journey: 'journey',
    Research: 'research',
    Impact: 'impact',
    Skills: 'skills',
    Projects: 'projects',
    Vision: 'whyme',
    Contact: 'contact',
  };
  for (const [label, id] of Object.entries(navMap)) {
    await page.getByRole('button', { name: label, exact: true }).click();
    await wait(1100);
    const pos = await sectionTop(id);
    if (pos && Math.abs(pos.top) < 120) ok(`Nav ${label}`, `top=${pos.top}`);
    else fail(`Nav ${label}`, JSON.stringify(pos));
  }

  // Logo
  await page.getByRole('button', { name: 'M.A' }).click();
  await wait(1100);
  const hero = await sectionTop('hero');
  if (hero && hero.top < 80) ok('Logo to home', `top=${hero.top}`);
  else fail('Logo to home', JSON.stringify(hero));

  // Research tabs
  await page.getByRole('button', { name: 'Research', exact: true }).click();
  await wait(900);
  await page.getByRole('button', { name: /AquaFlow/ }).click();
  await wait(400);
  const aquaOpen = await page.evaluate(() =>
    [...document.querySelectorAll('h3')].some((h) => h.textContent.includes('AquaFlow') && h.closest('div')?.innerText.includes('Problem'))
  );
  if (aquaOpen) ok('Research AquaFlow tab', 'Detail panel updated');
  else fail('Research AquaFlow tab', 'Problem panel not showing AquaFlow');

  await page.getByRole('button', { name: /Cascade/ }).click();
  await wait(400);
  const cascade = await page.evaluate(() =>
    [...document.querySelectorAll('h3')].some((h) => h.textContent === 'Cascade')
  );
  if (cascade) ok('Research Cascade tab', 'Cascade selected');
  else fail('Research Cascade tab', 'Cascade heading missing');

  // Skills filter
  await page.getByRole('button', { name: 'Skills', exact: true }).click();
  await wait(900);
  await page.getByRole('button', { name: /Languages/ }).click();
  await wait(400);
  const langCount = await page.evaluate(() => {
    const grid = document.querySelector('#skills .grid');
    return grid ? grid.querySelectorAll('[class*="cursor-pointer"]').length : 0;
  });
  if (langCount === 6) ok('Skills Languages filter', `cards=${langCount}`);
  else warn('Skills Languages filter', `expected 6 cards, got ${langCount}`);

  await page.getByRole('button', { name: /^All/ }).click();
  await wait(300);

  // Skill modal
  await page.getByRole('heading', { name: 'React', exact: true }).first().click();
  await wait(400);
  const modal = page.getByRole('heading', { name: 'React', exact: true });
  const closeX = page.locator('button', { hasText: '✕' });
  const modalVisible = await page.evaluate(() =>
    [...document.querySelectorAll('h2')].some((h) => h.textContent === 'React')
  );
  if (modalVisible) ok('Skill modal open', 'React detail visible');
  else fail('Skill modal open', 'React h2 not found');
  if (await closeX.count()) {
    await closeX.click();
    await wait(300);
    const still = await page.evaluate(() =>
      [...document.querySelectorAll('h2')].some((h) => h.textContent === 'React')
    );
    if (!still) ok('Skill modal close', 'Closed');
    else fail('Skill modal close', 'Still open');
  }

  // All project cards open/close
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await wait(900);
  const titles = ['Medoniq', 'AquaFlow', 'SecureCode', 'Prepify', 'AccessMap Egypt', 'XOperations E-commerce'];
  for (const title of titles) {
    const card = page.getByRole('article').filter({ hasText: title }).first();
    await card.click();
    await wait(500);
    const h1 = await page.getByRole('heading', { level: 1, name: title }).isVisible();
    if (h1) ok(`Project ${title} overlay`, 'Opened');
    else fail(`Project ${title} overlay`, 'H1 not visible');
    await page.getByRole('button', { name: 'Close project detail' }).click();
    await wait(400);
    const closed = await page.getByRole('button', { name: 'Close project detail' }).count();
    if (closed === 0) ok(`Project ${title} close`, 'Closed');
    else fail(`Project ${title} close`, 'Still open');
  }

  // Copy email
  await page.getByRole('button', { name: 'Contact', exact: true }).click();
  await wait(900);
  await page.getByRole('button', { name: 'Copy' }).click();
  await wait(400);
  const copyLabel = await page.getByRole('button', { name: /Copied|Copy/ }).textContent();
  if (/Copied/i.test(copyLabel || '')) ok('Copy email', copyLabel.trim());
  else warn('Copy email', `button text=${copyLabel} (clipboard may be blocked)`);

  // Social links
  const socials = await page.evaluate(() =>
    [...document.querySelectorAll('#contact a')].map((a) => ({
      t: (a.textContent || '').trim(),
      h: a.href,
      blank: a.target === '_blank',
      rel: a.rel,
    }))
  );
  const expected = ['GitHub', 'LinkedIn', 'Portfolio', 'XOperations', 'Email'];
  for (const name of expected) {
    const s = socials.find((x) => x.t.includes(name));
    if (!s) fail(`Social ${name}`, 'Missing');
    else if (!s.h) fail(`Social ${name}`, 'Empty href');
    else ok(`Social ${name}`, `${s.h} blank=${s.blank}`);
  }

  // Back to top
  await page.evaluate(() => window.scrollTo(0, 4000));
  await wait(400);
  const btt = page.getByRole('button', { name: 'Back to top' });
  if (await btt.isVisible()) {
    await btt.click();
    await wait(1100);
    const y = await page.evaluate(() => Math.round(window.scrollY));
    if (y < 80) ok('Back to top', `scrollY=${y}`);
    else fail('Back to top', `scrollY=${y}`);
  } else {
    warn('Back to top', 'Button not visible');
  }

  // Images after visiting projects
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await wait(800);
  const imgs = await page.evaluate(() =>
    [...document.querySelectorAll('#projects img')].map((i) => ({
      alt: i.alt,
      w: i.naturalWidth,
      complete: i.complete,
      src: i.currentSrc || i.src,
    }))
  );
  for (const img of imgs) {
    if (img.w > 0) ok(`Image ${img.alt}`, `${img.w}px`);
    else fail(`Image ${img.alt}`, `naturalWidth=0 src=${img.src}`);
  }

  const profile = await page.evaluate(() => {
    const i = document.querySelector('#hero img');
    return i ? { alt: i.alt, w: i.naturalWidth, src: i.currentSrc || i.src } : null;
  });
  if (profile && profile.w > 0) ok('Profile image', `${profile.w}px`);
  else fail('Profile image', JSON.stringify(profile));

  // Console errors
  return findings;
}
