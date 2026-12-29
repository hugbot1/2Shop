window.onerror = function (error: Event | string, url?: string, line?: number): void {
	alert(error + ' AT LINE: ' + line);
};

interface GroveSettings {
	is_wiiu: boolean;
	home_button_enabled: boolean;
	user_operation_enabled: boolean;
}

interface GroveType {
	_settings: GroveSettings;
	isWiiU(): boolean;
	homeButtonEnabled(): boolean;
	userOperationEnabled(): boolean;
	endStartUp(): void;
	enableHomeButton(): void;
	disableHomeButton(): void;
	lockUserOperation(): void;
	unlockUserOperation(): void;
	closeShop(): void;
	requestTicket(ticketID: string): void;
	installTitle(titleID: string, version: string): void;
	installAddonContent(titleID: string, version: string): void;
	installDLC(titleID: string, version: string): void;
	installPatch(titleID: string): void;
	installUpdate(titleID: string): void;
	init?(): void;
}

var Grove: GroveType = {
	_settings: {
		is_wiiu: typeof wiiuSystemSetting !== 'undefined',
		home_button_enabled: true,
		user_operation_enabled: true
	},

	/**
	 * Test if the client is a WiiU
	 */
	isWiiU: function () {
		return !!Grove._settings.is_wiiu;
	},

	/**
	 * Get home button status
	 */
	homeButtonEnabled: function () {
		return !!Grove._settings.home_button_enabled;
	},

	/**
	 * Get user operation status
	 */
	userOperationEnabled: function () {
		return !!Grove._settings.user_operation_enabled;
	},

	/**
	 * Ends the eShop start up screen and enters the eShop
	 */
	endStartUp: function () {
		if (Grove.isWiiU() && wiiuBrowser.endStartUp) {
			wiiuBrowser.endStartUp(true);
		}
	},

	/**
	 * Enable the home button if disabled
	 */
	enableHomeButton: function () {
		if (Grove.isWiiU() && !Grove.homeButtonEnabled()) {
			wiiuBrowser.lockHomeButtonMenu(false);
			Grove._settings.home_button_enabled = true;
		}
	},

	/**
	 * Disable the home button if enabled
	 */
	disableHomeButton: function () {
		if (Grove.isWiiU() && Grove.homeButtonEnabled()) {
			wiiuBrowser.lockHomeButtonMenu(true);
			Grove._settings.home_button_enabled = false;
		}
	},

	/**
	 * Lock user operation if unlocked
	 */
	lockUserOperation: function () {
		if (Grove.isWiiU() && Grove.userOperationEnabled()) {
			wiiuBrowser.lockUserOperation(true);
			Grove._settings.user_operation_enabled = false;
		}
	},

	/**
	 * Unlock user operation if locked
	 */
	unlockUserOperation: function () {
		if (Grove.isWiiU() && !Grove.userOperationEnabled()) {
			wiiuBrowser.lockUserOperation(false);
			Grove._settings.user_operation_enabled = true;
		}
	},

	/**
	 * Closes the eShop
	 */
	closeShop: function () {
		if (Grove.isWiiU()) {
			wiiuBrowser.closeApplication();
		}
	},

	/**
	 * Requests the given ticket for the console
	 * Tickets are console-specific and are denoted by a ticket ID, sometimes called a TIV
	 * This is different than a title ID
	 * @param ticketID
	 */
	requestTicket: function (ticketID: string) {
		wiiuEC.ticketDownloadSync(ticketID);
	},

	/**
	 * Starts the title installation process
	 * @param titleID
	 * @param version
	 */
	installTitle: function (titleID: string, version: string) {
		wiiuEC.registerTitleDownloadTask(titleID, version);
	},

	/**
	 * Starts the DLC installation process
	 * @param titleID
	 * @param version
	 */
	installAddonContent: function (titleID: string, version: string) {
		// No idea what these are for but they were needed for MK8 DLC
		var jsonString = JSON.stringify({
			indexes: [
				16,
				17,
				18,
				19,
				20,
				21
			]
		});

		wiiuEC.registerAocDownloadTask(titleID, version, jsonString);
	},

	/**
	 * Alias for Grove.installAddonContent
	 * @param titleID
	 * @param version
	 */
	installDLC: function (titleID: string, version: string) {
		this.installAddonContent(titleID, version);
	},

	/**
	 * Starts the update installation process
	 * @param titleID
	 */
	installPatch: function (titleID: string) {
		wiiuEC.registerPatchTitleDownloadTask(titleID);
	},

	/**
	 * Alias for Grove.installPatch
	 * @param titleID
	 */
	installUpdate: function (titleID: string) {
		this.installPatch(titleID);
	}
};

/* Grove init */
Grove.init = function () {
	Grove.endStartUp();
};