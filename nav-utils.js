function calculateScrollProgress(scrollY, scrollHeight, innerHeight) {
  const maxScroll = Number(scrollHeight) - Number(innerHeight);
  if (!Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 0;
  }
  const ratio = Number(scrollY) / maxScroll;
  if (!Number.isFinite(ratio)) {
    return 0;
  }
  return Math.min(1, Math.max(0, ratio));
}

function resolveActiveSection(
  sections,
  scrollY,
  headerHeight = 80,
  innerHeight = 900,
  scrollHeight = 2000
) {
  if (!Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  if (scrollY <= 16) {
    return sections[0].id;
  }

  if (scrollY + innerHeight >= scrollHeight - 24) {
    return sections[sections.length - 1].id;
  }

  const anchorLine = scrollY + headerHeight + 80;
  let activeId = sections[0].id;

  for (let i = 0; i < sections.length; i += 1) {
    if (sections[i].top <= anchorLine) {
      activeId = sections[i].id;
    } else {
      break;
    }
  }

  return activeId;
}

module.exports = {
  calculateScrollProgress,
  resolveActiveSection,
};
