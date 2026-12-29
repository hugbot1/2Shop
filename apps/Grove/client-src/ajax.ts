type PageName = 'home' | 'news' | 'top' | 'redeem';

var currentPage: PageName | null = null;
var loadingPage: boolean = false;

function getPageName(): PageName {
	switch (window.location.hash) {
		case '#news':
			return 'news';

		case '#top':
			return 'top';

		case '#redeem':
			return 'redeem';

		default:
			return 'home';
	}
}

function getPageUrl(page: PageName): string {
	switch (page) {
		case 'news':
			return '/geisha/ajax/news';

		case 'top':
			return '/geisha/ajax/top';

		case 'redeem':
			return '/geisha/ajax/redeem';

		default:
			return '/geisha';
	}
}

function getPageElement(page: PageName): HTMLElement | null {
	var wrappers: NodeListOf<Element> =
		document.querySelectorAll('#wrapper[data-page]');

	var i: number;

	for (i = 0; i < wrappers.length; i++) {
		if (wrappers[i].getAttribute('data-page') === page) {
			return wrappers[i] as HTMLElement;
		}
	}

	return null;
}

function hidePages(): void {
	var wrappers: NodeListOf<Element> =
		document.querySelectorAll('#wrapper[data-page]');

	var i: number;

	for (i = 0; i < wrappers.length; i++) {
		(wrappers[i] as HTMLElement).style.display = 'none';
	}
}

function showPage(page: PageName): void {
	var wrapper: HTMLElement | null = getPageElement(page);

	if (!wrapper) {
		return;
	}

	hidePages();

	if (typeof attachNavBar === 'function') {
		attachNavBar(wrapper);
	}

	wrapper.style.display = 'block';
	currentPage = page;
}

function createPage(page: PageName): HTMLElement {
	var wrapper: HTMLElement = document.createElement('div');

	wrapper.id = 'wrapper';
	wrapper.setAttribute('data-page', page);
	wrapper.style.display = 'none';

	document.body.appendChild(wrapper);

	return wrapper;
}

function loadPage(page: PageName): void {
	var existingPage: HTMLElement | null = getPageElement(page);

	if (existingPage) {
		showPage(page);
		return;
	}

	if (loadingPage) {
		return;
	}

	loadingPage = true;

	var wrapper: HTMLElement = createPage(page);
	var url: string = getPageUrl(page);
	var xhr: XMLHttpRequest = new XMLHttpRequest();

	xhr.onreadystatechange = function (): void {
		if (xhr.readyState !== 4) {
			return;
		}

		loadingPage = false;

		if (xhr.status >= 200 && xhr.status < 300) {
			wrapper.innerHTML = xhr.responseText;

			showPage(page);
		} else {
			console.log(
				'AJAX error: ' +
				xhr.status +
				' (' +
				url +
				')'
			);

			if (wrapper.parentNode) {
				wrapper.parentNode.removeChild(wrapper);
			}
		}
	};

	xhr.onerror = function (): void {
		loadingPage = false;

		console.log('AJAX network error: ' + url);

		if (wrapper.parentNode) {
			wrapper.parentNode.removeChild(wrapper);
		}
	};

	xhr.open('GET', url, true);
	xhr.send(null);
}

function handleNavigation(): void {
	var page: PageName = getPageName();

	if (currentPage === page) {
		return;
	}

	loadPage(page);
}

window.addEventListener('hashchange', handleNavigation, false);
window.addEventListener('load', handleNavigation, false);