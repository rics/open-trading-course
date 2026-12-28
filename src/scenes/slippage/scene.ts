import type { BookScene } from '../../lib/chart';

export const views: { id: string; scene: BookScene }[] = [
{ id: 'main', scene: { kind: 'book', digits: 2, max: 300, asks: [10.03, 10.02, 10.01], bids: [10.0, 9.99, 9.97], steps: [
{ text: 's1', asks: [300, 200, 100], bids: [100, 100, 200], hit: [10.0], note: 'n1' },
{ text: 's2', asks: [300, 200, 100], bids: [0, 100, 200], hit: [10.0], note: 'n2' },
{ text: 's3', asks: [300, 200, 100], bids: [0, 0, 0], hit: [9.99, 9.97], note: 'n3' },
{ text: 's4', asks: [300, 200, 100], bids: [0, 0, 0], note: 'n4' },
] } },
];
