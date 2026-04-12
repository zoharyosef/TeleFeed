import 'zone.js';
import { Buffer } from 'buffer';

(window as any).Buffer = Buffer;
(window as any).process = { env: { DEBUG: undefined }, nextTick: function(fn: any) { setTimeout(fn, 0); } };
(window as any).global = window;
