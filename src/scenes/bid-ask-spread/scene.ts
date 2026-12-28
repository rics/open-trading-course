import type { BookScene } from '../../lib/chart';

export const views: { id: string; scene: BookScene }[] = [
{ id: 'main', scene: { kind: 'book', digits: 2, max: 600, asks: [10.04, 10.03, 10.02], bids: [10.0, 9.99, 9.98], steps: [
{ text: 's1', asks: [400, 300, 200], bids: [200, 300, 500], hit: [10.0], note: 'n1' },
{ text: 's2', asks: [400, 300, 200], bids: [200, 300, 500], hit: [10.02], note: 'n2' },
{ text: 's3', asks: [400, 300, 200], bids: [200, 300, 500], hit: [10.0, 10.02], note: 'n3' },
{ text: 's4', asks: [400, 300, 100], bids: [100, 300, 500], hit: [10.0, 10.02], note: 'n4' },
] } },
];
