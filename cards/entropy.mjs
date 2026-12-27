// Illustrative series for the GitHub profile. No local scans or machine data.
const line = (vals) =>
  vals
    .map((v, i) => {
      const x = i * 16;
      const y = 102 - v * 6.9;
      return i
        ? 'C' +
            (x - 9) +
            ' ' +
            (102 - vals[i - 1] * 6.9) +
            ' ' +
            (x - 7) +
            ' ' +
            y +
            ' ' +
            x +
            ' ' +
            y
        : 'M0 ' + y;
    })
    .join(' ');
const data = [
  [
    'Claude history',
    '#b49aff',
    [
      3.1, 3.5, 3.5, 3.75, 4.8, 5.9, 6.1, 6.3, 6.3, 6.6, 7.6, 8.8, 9.1, 9.4,
      9.4, 9.9, 10.2, 10.5, 10.6, 11.6, 11.9, 12.2, 12.4, 13.1,
    ],
  ],
  [
    'Scratch files',
    '#ffb976',
    [
      0.35, 0.5, 1.5, 2.2, 6.2, 7.9, 8.1, 1, 1.3, 2.3, 3.9, 4.2, 4.2, 4.5, 5.6,
      7.6, 8.1, 8.5, 8.6, 2.1, 2.3, 4.2, 5.1, 7.6,
    ],
  ],
  [
    'npm cache',
    '#53dec4',
    [
      0.3, 0.3, 0.6, 2, 2.3, 2.5, 2.9, 3.2, 4.7, 5.6, 5.9, 6.1, 6.1, 6.4, 6.6,
      0.6, 1.7, 1.8, 2.4, 2.6, 3.7, 5.8, 5.9, 6.2,
    ],
  ],
];
const logo = '<img src="entropy-neon.png" alt="">';
let graph =
  '<svg viewBox="-4 -3 376 110" width="390" height="114" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">';
for (let j = 0; j < 5; j++)
  graph +=
    '<path d="M0 ' +
    (102 - j * 24) +
    'h368" stroke="#383746" stroke-width=".7" stroke-dasharray="2 3"/>';
for (let [i, [n, c, v]] of data.entries()) {
  const d = line(v);
  graph +=
    '<defs><linearGradient id="shade' +
    i +
    '" x1="0" y1="0" x2="0" y2="1"><stop stop-color="' +
    c +
    '" stop-opacity=".38"/><stop offset="1" stop-color="' +
    c +
    '" stop-opacity=".02"/></linearGradient><clipPath id="clip' +
    i +
    '"><path d="' +
    d +
    'V102H0Z"/></clipPath></defs><path d="' +
    d +
    'V102H0Z" fill="url(#shade' +
    i +
    ')"/><g clip-path="url(#clip' +
    i +
    ')">';
  for (let k = 1; k < 8; k++)
    graph +=
      '<path d="' +
      d +
      '" fill="none" transform="translate(0 ' +
      k * 4 +
      ')" stroke="' +
      c +
      '" stroke-width="0.85" opacity="' +
      (0.28 - k * 0.032) +
      '"/>';
  graph +=
    '</g><path d="' +
    d +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="1.55"/><circle cx="368" cy="' +
    (102 - v.at(-1) * 6.9) +
    '" r="3.6" stroke="#15151c" stroke-width="1.5" fill="' +
    c +
    '"/>';
}
graph += '</svg>';
export const growth =
  '<div class="entropy-growth"><div class="growth-head">' +
  logo +
  '<b>Space used by source</b><span>24 scans</span></div><div class="growth-legend">' +
  data
    .map(
      ([n, c, v]) =>
        '<div style="--c:' +
        c +
        '"><span>' +
        n +
        '</span><strong>' +
        v.at(-1) +
        '<small> GB</small></strong></div>',
    )
    .join('') +
  '</div><div class="growth-chart">' +
  graph +
  '</div><div class="growth-axis"><span>25 Aug</span><span>17 Sep</span></div></div>';

export function growthCard(article) {
  return article
    .replace(/<figure>[\s\S]*?<figcaption/, '<figure>' + growth + '<figcaption')
    .replace(
      /<p>.*?<\/p>/,
      '<p>Tracks how much disk space coding agents use on your Mac and which caches grow back after cleanup.</p>',
    );
}
