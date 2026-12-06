import { initCursor } from './cursor';
import { initAvatar } from './avatar';
import { initPage } from './page';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const sparks = fine ? initCursor(reduced) : null;
initAvatar({ reduced, burst: sparks?.burst });
initPage({ reduced, fine });
