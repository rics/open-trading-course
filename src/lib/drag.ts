/**
 * Lets a mouse or pen drag on the chart drive a price slider.
 * Touch keeps scrolling the page: on phones the slider itself is the control.
 */
export function priceDrag(root: HTMLElement, input: HTMLInputElement) {
	root.querySelectorAll<SVGSVGElement>('svg.chart').forEach((svg) => {
		svg.classList.add('drag');
		const move = (e: PointerEvent) => {
			const box = svg.getBoundingClientRect();
			const { min, max, top, bottom } = svg.dataset;
			const y = ((e.clientY - box.top) / box.height) * svg.viewBox.baseVal.height;
			const share = (y - Number(top)) / (Number(bottom) - Number(top));
			input.value = String(Number(max) - share * (Number(max) - Number(min)));
			input.dispatchEvent(new Event('input', { bubbles: true }));
		};
		svg.addEventListener('pointerdown', (e) => {
			if (e.pointerType === 'touch') return;
			svg.setPointerCapture(e.pointerId);
			move(e);
		});
		svg.addEventListener('pointermove', (e) => {
			if (svg.hasPointerCapture(e.pointerId)) move(e);
		});
	});
}
