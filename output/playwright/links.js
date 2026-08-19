async (page) => {
  return await page.evaluate(() => {
    return [...document.querySelectorAll('a')]
      .filter((a) => /GitHub|Live Demo/i.test(a.textContent || ''))
      .map((a) => ({ t: (a.textContent || '').trim(), h: a.href, x: a.target }));
  });
}
