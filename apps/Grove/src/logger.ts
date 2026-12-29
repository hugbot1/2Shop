import fs from 'fs-extra';
import { WriteStream } from 'fs';
import 'colors';

interface LogStreams {
	latest: WriteStream;
	success: WriteStream;
	error: WriteStream;
	warn: WriteStream;
	info: WriteStream;
}

class Logger {
	root: string;
	streams: LogStreams;

	constructor(root = '') {
		fs.ensureDirSync(`${root}/logs`);

		this.root = root;
		this.streams = {
			latest: fs.createWriteStream(`${this.root}/logs/latest.log`),
			success: fs.createWriteStream(`${this.root}/logs/success.log`),
			error: fs.createWriteStream(`${this.root}/logs/error.log`),
			warn: fs.createWriteStream(`${this.root}/logs/warn.log`),
			info: fs.createWriteStream(`${this.root}/logs/info.log`)
		};
	}

	success(input: string): void {
		const time = new Date();
		input = `[${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}] [SUCCESS]: ${input}`;
		this.streams.success.write(`${input}\n`);

		console.log(`${input}`.green.bold);
	}

	error(input: string): void {
		const time = new Date();
		input = `[${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}] [ERROR]: ${input}`;
		this.streams.error.write(`${input}\n`);

		console.log(`${input}`.red.bold);
	}

	warn(input: string): void {
		const time = new Date();
		input = `[${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}] [WARN]: ${input}`;
		this.streams.warn.write(`${input}\n`);

		console.log(`${input}`.yellow.bold);
	}

	info(input: string): void {
		const time = new Date();
		input = `[${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}] [INFO]: ${input}`;
		this.streams.info.write(`${input}\n`);

		console.log(`${input}`.cyan.bold);
	}
}

const logger = new Logger(__dirname);

export default logger;