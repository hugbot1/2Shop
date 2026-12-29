declare var wiiuSystemSetting: unknown;

declare var wiiuBrowser: {
	endStartUp(showStartupAnim: boolean): void;
	lockHomeButtonMenu(locked: boolean): void;
	lockUserOperation(locked: boolean): void;
	canHistoryBack(): boolean;
	closeApplication(): void;
};

declare var wiiuSound: {
	playSoundByName(name: string, volume: number): void;
};

declare var wiiu: {
	gamepad: {
		update(): void;
		isDataValid: number;
		hold: number;
	};
};

declare var wiiuEC: {
	ticketDownloadSync(ticketID: string): void;
	registerTitleDownloadTask(titleID: string, version: string): void;
	registerAocDownloadTask(titleID: string, version: string, indexesJson: string): void;
	registerPatchTitleDownloadTask(titleID: string): void;
};