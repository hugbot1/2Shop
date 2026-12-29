type NavTabId = 'top' | 'menu' | 'balance' | 'search' | 'exit';

var NAV_TABS: NavTabId[] = ['top', 'menu', 'balance', 'search', 'exit'];

function isTabImplemented(tab: NavTabId): boolean {
	if (tab === 'exit') {
		return true;
	}

	var el = getTabElement(tab);

	return !!(el && el.getAttribute('data-href'));
}

function playNavSound(soundName: string): void {
	if (Grove.isWiiU() && typeof wiiuSound !== 'undefined') {
		wiiuSound.playSoundByName(soundName, 1);
	}
}

function isSpaContext(): boolean {
	return typeof getPageName === 'function';
}

function topHref(): string {
	return isSpaContext() ? '#top' : '/geisha/#top';
}

function createNavBar(): HTMLElement {
	var nav = document.createElement('ul');

	nav.id = 'ft_navi';

	nav.innerHTML =
		'<li class="top" data-tab="top" data-href="' + topHref() + '">' +
		'<div><span>eShop Home</span></div>' +
		'</li>' +
		'<li class="menu" data-tab="menu">' +
		'<div><img src="" width="70" height="70"><br><span>My Menu</span></div>' +
		'</li>' +
		'<li class="balance" data-tab="balance" data-href="money01_01.html">' +
		'<div><span>Balance:</span><span>$10M</span></div>' +
		'</li>' +
		'<li class="search" data-tab="search" data-href="always02_01.html">' +
		'<div><span>Search</span></div>' +
		'</li>' +
		'<li class="exit" data-tab="exit">' +
		'<div><span>Close</span></div>' +
		'</li>';

	return nav;
}

function getNavRoot(): HTMLElement | null {
	var nav = document.getElementById('ft_navi');

	if (!nav && document.body) {
		nav = createNavBar();
		document.body.appendChild(nav);
	}

	return nav;
}

function attachNavBar(target: HTMLElement): void {
	var nav = getNavRoot();

	if (!nav) {
		return;
	}

	target.appendChild(nav);
}

function getTabElement(tab: NavTabId): HTMLElement | null {
	var root = getNavRoot();

	if (!root) {
		return null;
	}

	return root.querySelector('[data-tab="' + tab + '"]') as HTMLElement | null;
}

function currentNavTab(): NavTabId | null {
	if (!isSpaContext()) {
		return matchStandaloneTab();
	}

	var page = getPageName();

	if (page === 'news') {
		return null;
	}

	if (page === 'redeem') {
		return null;
	}

	return 'top';
}

function matchStandaloneTab(): NavTabId | null {
	var currentFile = window.location.pathname.split('/').pop();

	if (!currentFile) {
		return null;
	}

	var i: number;

	for (i = 0; i < NAV_TABS.length; i++) {
		var tab = NAV_TABS[i];
		var el = getTabElement(tab);
		var href = el && el.getAttribute('data-href');

		if (!href) {
			continue;
		}

		if (href.split('/').pop() === currentFile) {
			return tab;
		}
	}

	return null;
}

function isBackMode(): boolean {
	return !(isSpaContext() && currentNavTab() === 'top');
}

function addClassName(el: HTMLElement, cls: string): void {
	var classes = el.className.split(' ').filter(function (c) {
		return c !== '' && c !== cls;
	});

	classes.push(cls);
	el.className = classes.join(' ');
}

function removeClassName(el: HTMLElement, cls: string): void {
	var classes = el.className.split(' ').filter(function (c) {
		return c !== '' && c !== cls;
	});

	el.className = classes.join(' ');
}

function setActiveTab(tab: NavTabId | null): void {
	var i: number;

	for (i = 0; i < NAV_TABS.length; i++) {
		var id = NAV_TABS[i];
		var el = getTabElement(id);

		if (!el) {
			continue;
		}

		if (id === tab) {
			addClassName(el, 'on');
			removeClassName(el, 'off');
		} else {
			removeClassName(el, 'on');

			if (isTabImplemented(id)) {
				removeClassName(el, 'off');
			} else {
				addClassName(el, 'off');
			}
		}
	}
}

function updateExitBackMode(): void {
	var el = getTabElement('exit');

	if (!el) {
		return;
	}

	var showBack = isBackMode();

	var classes = el.className.split(' ').filter(function (c) {
		return c !== '' && c !== 'exit' && c !== 'back';
	});

	classes.unshift(showBack ? 'back' : 'exit');
	el.className = classes.join(' ');

	var span = el.querySelector('span');

	if (span) {
		span.textContent = showBack ? 'Back' : 'Close';
	}
}

function updateNavActiveState(): void {
	updateExitBackMode();
	setActiveTab(currentNavTab());
}

function goToTab(tab: NavTabId): void {
	switch (tab) {
		case 'exit':
			if (isBackMode()) {
				goBack();
			} else {
				Grove.closeShop();
			}
			break;

		default: // yyayayayay not a stub anymore (:
			navigateToTabHref(tab);
			break;
	}
}

function navigateToTabHref(tab: NavTabId): void {
	var el = getTabElement(tab);

	if (!el) {
		return;
	}

	var href = el.getAttribute('data-href');

	if (href) {
		window.location.href = href;
	}
}

function goBack(): void {
	if (!isBackMode()) {
		return;
	}

	if (Grove.isWiiU() && wiiuBrowser.canHistoryBack && wiiuBrowser.canHistoryBack()) {
		window.history.back();
	} else if (isSpaContext()) {
		window.location.hash = 'top';
	} else {
		window.location.href = topHref();
	}
}

function getPressSound(tab: NavTabId): string {
	if (tab === 'exit') {
		return isBackMode() ? 'SE_WAVE_BACK' : 'SE_WAVE_EXIT';
	}

	return 'SE_WAVE_OK_SUB';
}

function bindTabEvents(): void {
	var i: number;

	for (i = 0; i < NAV_TABS.length; i++) {
		(function (tab: NavTabId) {
			var el = getTabElement(tab);

			if (!el) {
				return;
			}

			var tabEl: HTMLElement = el;

			tabEl.addEventListener('click', function (e: Event) {
				e.preventDefault();
				playNavSound(getPressSound(tab));
				goToTab(tab);
			}, false);

			tabEl.addEventListener('touchstart', function () {
				playNavSound('SE_WAVE_HWKEY_MENU_TRG');
				addClassName(tabEl, 'on');
			}, false);

			tabEl.addEventListener('touchend', function () {
				if (currentNavTab() !== tab) {
					removeClassName(tabEl, 'on');
				}
			}, false);
		})(NAV_TABS[i]);
	}
}

var VPAD_BUTTON: { [key: string]: number } = {
	X: 0x2000,
	Y: 0x1000,
	PLUS: 0x0008,
	MINUS: 0x0004,
	B: 0x4000
};

var HARDWARE_BUTTON_TAB: { [key: string]: NavTabId } = {
	X: 'top',
	Y: 'menu',
	PLUS: 'balance',
	MINUS: 'search'
};

var GAMEPAD_POLL_INTERVAL_MS = 16;
var prevGamepadHold = 0;

function pressHardwareTab(tab: NavTabId): void {
	playNavSound(getPressSound(tab));
	goToTab(tab);
}

function pressHardwareBack(): void {
	if (isBackMode()) {
		playNavSound('SE_WAVE_BACK');
	}

	goBack();
}

function pollGamepadButtons(): void {
	if (typeof wiiu === 'undefined' || !wiiu.gamepad) {
		return;
	}

	wiiu.gamepad.update();

	if (wiiu.gamepad.isDataValid !== 1) {
		return;
	}

	var hold = wiiu.gamepad.hold;
	var name: string;

	for (name in HARDWARE_BUTTON_TAB) {
		if (!Object.prototype.hasOwnProperty.call(HARDWARE_BUTTON_TAB, name)) {
			continue;
		}

		var mask = VPAD_BUTTON[name];
		var isDown = (hold & mask) !== 0;
		var wasDown = (prevGamepadHold & mask) !== 0;

		if (isDown && !wasDown) {
			pressHardwareTab(HARDWARE_BUTTON_TAB[name]);
		}
	}

	var bDown = (hold & VPAD_BUTTON.B) !== 0;
	var bWasDown = (prevGamepadHold & VPAD_BUTTON.B) !== 0;

	if (bDown && !bWasDown) {
		pressHardwareBack();
	}

	prevGamepadHold = hold;
}

function bindHardwareButtons(): void {
	if (typeof wiiu === 'undefined' || !wiiu.gamepad) {
		return;
	}

	window.setInterval(pollGamepadButtons, GAMEPAD_POLL_INTERVAL_MS);
}

function bindKeyboardFallback(): void {
	document.addEventListener('keydown', function (e: KeyboardEvent) {
		if (e.key === 'Escape' || e.key === 'Backspace') {
			goBack();
		}
	}, false);
}

function initNav(): void {
	bindTabEvents();
	bindHardwareButtons();
	bindKeyboardFallback();
	updateNavActiveState();
}

window.addEventListener('hashchange', updateNavActiveState, false);
window.addEventListener('load', initNav, false);