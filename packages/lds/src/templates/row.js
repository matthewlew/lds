import { attrs, cx } from './attrs.js';
import { slot } from './escape.js';
import { spriteSvg } from './sprite.js';

export function row({
  lead, title, subtitle, trail, chevron, selected, iconHref,
  compact, roomy, phrasing, className = '', ...rest
} = {}) {
  const cls = cx('lds-row', compact && 'lds-row--compact', roomy && 'lds-row--roomy',
    (rest.href || rest.onClick) && 'lds-row--interactive', className);
  // phrasing: every part is a <span> (the root too, unless it is a link), so the
  // row is valid where only phrasing content is: a <summary>, <button> or <label>.
  // .lds-row__title and __subtitle are display:block, so it lays out the same.
  const part = phrasing ? 'span' : 'div';
  const tag = rest.href ? 'a' : part;
  // chevron={true} draws Open Icons' chevron-right; markup is used as given.
  const mark = chevron === true ? spriteSvg('chevron-right', iconHref) : slot(chevron);
  return `<${tag}${attrs({
    className: cls,
    'aria-selected': selected !== undefined ? String(!!selected) : undefined,
    ...rest,
  })}>`
    + (lead ? `<${part} class="lds-row__lead">${slot(lead)}</${part}>` : '')
    + `<${part} class="lds-row__content"><${part} class="lds-row__title">${slot(title)}</${part}>`
    + (subtitle ? `<${part} class="lds-row__subtitle">${slot(subtitle)}</${part}>` : '')
    + `</${part}>`
    + (trail ? `<${part} class="lds-row__trail">${slot(trail)}</${part}>` : '')
    + (selected ? `<${part} class="lds-row__check">${spriteSvg('check', iconHref)}</${part}>` : '')
    + (mark ? `<${part} class="lds-row__chevron">${mark}</${part}>` : '')
    + `</${tag}>`;
}
