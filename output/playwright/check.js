async (page) => {
  const overlay = page.getByRole('button', { name: 'Close project detail' });
  const github = page.getByRole('link', { name: 'View on GitHub' });
  const demo = page.getByRole('link', { name: 'Live Demo' });
  return {
    overlayVisible: await overlay.isVisible(),
    githubHref: await github.getAttribute('href'),
    githubTarget: await github.getAttribute('target'),
    demoHref: await demo.getAttribute('href'),
    demoTarget: await demo.getAttribute('target'),
    bodyOverflow: await page.evaluate(() => document.body.style.overflow),
  };
}
