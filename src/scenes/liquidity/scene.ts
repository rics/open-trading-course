import type { BookScene } from '../../lib/chart';

export const views: { id: string; scene: BookScene }[] = [
{ id: 'deep', scene: { kind: 'book', digits: 2, max: 1000, asks: [10.04, 10.03, 10.02], bids: [10.0, 9.99, 9.98], steps: [
{ text: 'd1', asks: [900, 1000, 800], bids: [800, 1000, 900] },
{ text: 'd2', asks: [900, 1000, 300], bids: [800, 1000, 900], hit: [10.02], note: 'n1' },
{ text: 'd3', asks: [900, 1000, 300], bids: [800, 1000, 900], hit: [10.02], note: 'dn' },
] } },
{ id: 'thin', scene: { kind: 'book', digits: 2, max: 1000, asks: [10.04, 10.03, 10.02], bids: [10.0, 9.99, 9.98], steps: [
{ text: 't1', asks: [250, 150, 100], bids: [100, 150, 250] },
{ text: 't2', asks: [0, 0, 0], bids: [100, 150, 250], hit: [10.02, 10.03, 10.04], note: 'n1' },
{ text: 't3', asks: [0, 0, 0], bids: [100, 150, 250], hit: [10.02, 10.03, 10.04], note: 'tn' },
] } },
];
