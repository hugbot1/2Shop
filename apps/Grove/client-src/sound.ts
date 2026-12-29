function findSoundSource(target: EventTarget | null): HTMLElement | null {
	var node = target as Node | null;

	while (node) {
		var el = node as HTMLElement;

		if (typeof el.getAttribute === 'function' && el.getAttribute('data-sound')) {
			return el;
		}

		node = node.parentNode;
	}

	return null;
}

function playSound(soundName: string): void {
	if (Grove.isWiiU() && typeof wiiuSound !== 'undefined') {
		wiiuSound.playSoundByName(soundName, 1);
	}
}

function handleSoundTrigger(e: Event): void {
	var source = findSoundSource(e.target);

	if (!source) {
		return;
	}

	var soundName = source.getAttribute('data-sound');

	if (soundName) {
		playSound(soundName);
	}
}

function initSound(): void {
	document.addEventListener('click', handleSoundTrigger, false);
}

window.addEventListener('load', initSound, false);