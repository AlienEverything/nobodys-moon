// At night the cursor carries the lantern. It lags a little and flickers a little, like a real one.
const night = document.getElementById('night');
if (night && CSS.supports('mask-image', 'radial-gradient(#000, #000)')) {
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	const at = { x: .24, y: .44 }, to = { x: .24, y: .44 };
	let frame = 0, seen = false, touched = false;
	night.classList.add('lit');

	const step = (time) => {
		frame = 0;
		if (!touched && !calm.matches) { // nobody holds it yet: it swings slowly towards what stands there
			to.x = .42 + .2 * Math.sin(time / 2600);
			to.y = .42 + .05 * Math.sin(time / 1700);
		}
		const ease = calm.matches ? 1 : .11;
		at.x += (to.x - at.x) * ease;
		at.y += (to.y - at.y) * ease;
		night.style.setProperty('--x', `${(at.x * 100).toFixed(2)}%`);
		night.style.setProperty('--y', `${(at.y * 100).toFixed(2)}%`);
		if (!calm.matches) {
			night.style.setProperty('--burn', (.94 + .06 * Math.sin(time / 90) * Math.sin(time / 370)).toFixed(3));
			if (seen) frame = requestAnimationFrame(step);
		}
	};
	const wake = () => { if (!frame) frame = requestAnimationFrame(step); };

	new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); }).observe(night);
	const carry = (event) => {
		const box = night.getBoundingClientRect();
		touched = true;
		to.x = (event.clientX - box.left) / box.width;
		to.y = (event.clientY - box.top) / box.height;
		wake();
	};
	night.addEventListener('pointermove', carry, { passive: true });
	night.addEventListener('pointerdown', carry, { passive: true });
	calm.addEventListener('change', wake);
}
