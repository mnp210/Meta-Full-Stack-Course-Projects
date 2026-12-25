function consoleStyler(color, background, fontSize, txt) {
  if (typeof txt !== 'string' || !txt.trim()) {
    throw new TypeError('txt must be a non-empty string');
  }
  const message = `%c${txt}`;
  let style = `color: ${color};`;
  style += `background: ${background};`;
  style += `font-size: ${fontSize};`;
  console.log(message, style);
  return { message, style };
}

function celebrateStyler(reason) {
  const fontStyle = 'color: tomato; font-size: 50px';
  if (reason === 'birthday') {
    const msg = '%cHappy birthday';
    console.log(msg, fontStyle);
    return { message: msg, style: fontStyle };
  }
  if (reason === 'champions') {
    const msg = '%cCongrats on the title!';
    console.log(msg, fontStyle);
    return { message: msg, style: fontStyle };
  }
  const fallback = '%cCelebrate every milestone!';
  console.log(fallback, fontStyle);
  return { message: fallback, style: fontStyle };
}

function styleAndCelebrate(color, background, fontSize, txt, reason) {
  const styled = consoleStyler(color, background, fontSize, txt);
  const celebrated = celebrateStyler(reason);
  return { styled, celebrated };
}

module.exports = { consoleStyler, celebrateStyler, styleAndCelebrate };
