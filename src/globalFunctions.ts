/** Provides access to global variables of this script */
declare var globals: any;

/** The parameters given to this script on launch */
declare var params: string[];

declare namespace GreyHack {
	/** @targetName active_user */
	function activeUser(): string;
	function bitAnd(a: number, b: number): number;
	function bitOr(a: number, b: number): number;
	function bitXor(a: number, b: number): number;
	function bitwise(operator: "~", a: number): number;
	function bitwise(operator: "&" | "|" | "^" | "<<" | ">>" | ">>>", a: number, b: number): number;
	function cd(path: string): string;
	function char(code: number): string;
	function code(char: string): number;
	/** @targetName command_info */
	function commandInfo(commandName: string): string;
	/** @targetName create_window */
	function createWindow(title: string, width?: number, height?: number): Window;
	/** @targetName current_date */
	function currentDate(): string;
	/** @targetName current_path */
	function currentPath(): string;
	function exit(message?: string): never;
	/** @targetName format_columns */
	function formatColumns(columns: string): string;
	/** @targetName get_abs_path */
	function getAbsPath(path: string, basePath?: string): string;
	/** @targetName get_ctf */
	function getCtf(user: string, password: string, eventName: string): CtfEvent | string;
	/** @targetName get_custom_object */
	function getCustomObject<T = object>(): T & Record<string, any>;
	/** @targetName get_router */
	function getRouter(ip?: string): Router | null;
	function getShell(): Shell;
	/** @targetName get_shell */
	function getShell(username: string, password: string): Shell | null;
	/** @targetName get_switch */
	function getSwitch(ip: string): Router | null;
	function hash(value: any): number;
	/** @targetName home_dir */
	function homeDir(): string;
	/** @targetName import_code */
	function importCode(path: string): null;
	/** @targetName include_lib */
	function includeLib(path: string): LibTypes[keyof LibTypes] | null;
	/** @targetName is_lan_ip */
	function isLanIp(ip: string): boolean;
	/** @targetName is_valid_ip */
	function isValidIp(ip: string): boolean;
	/** @targetName launch_path */
	function launchPath(): string;
	/** @targetName mail_login */
	function mailLogin(user: string, pass: string): MetaMail | string;
	function md5(value: string): string;
	function nslookup(webAddress: string): string;
	/** @targetName parent_path */
	function parentPath(path: string): string;
	/** @targetName program_path */
	function programPath(): string;
	function range(start: number, end?: number, increment?: number): number[];
	/** @targetName reset_ctf_password */
	function resetCtfPassword(newPassword: string): true | string;
	function slice<T extends Array<any> | string>(value: T, startIndex?: number, endIndex?: number): T extends string ? string : T;
	function str(value: any): string;
	function time(): number;
	/** @targetName user_bank_number */
	function userBankNumber(): string | null;
	/** @targetName user_input */
	function userInput(message?: string, isPassword?: boolean, anyKey?: boolean, addToHistory?: boolean, echo?: boolean): string;
	/** @targetName poll_input */
	function pollInput(): string;
	/** @targetName user_mail_address */
	function userMailAddress(): string | null;
	function wait(seconds?: number): null;
	function whois(ip: string): string;
	function yield(): null;

	/** @targetName typeof */
	function getType(value: any): string;

	function isType<T extends keyof GameTypeMap>(value: any, type: T): value is GameTypeMap[T];
	function include(file: string): void;

	interface LibTypes {
		"aptclient.so": GreyHack.AptClient;
		"metaxploit.so": GreyHack.Metaxploit;
		"crypto.so": GreyHack.Crypto;
		"libftp.so": GreyHack.Service;
		"libssh.so": GreyHack.Service;
		"libhttp.so": GreyHack.Service;
		"blockchain.so": GreyHack.BlockChain;
		"libsmartappliance.so": GreyHack.SmartAppliance;
		"libtrafficnet.so": GreyHack.TrafficNet;
	}
}

/** Returns a string with the name of the user who is executing the current script. */
declare var activeUser: typeof GreyHack.activeUser;

/** Performs a bitwise AND for the provided values. Warning: If either operand is >= `0x80000000`, it'll always return 0. */
declare var bitAnd: typeof GreyHack.bitAnd;

/** Performs a bitwise OR for the provided values. Warning: If either operand is >= `0x80000000`, it'll always return 0. */
declare var bitOr: typeof GreyHack.bitOr;

/** Performs a bitwise XOR for the provided values. Warning: If either operand is >= `0x80000000`, it'll always return 0. */
declare var bitXor: typeof GreyHack.bitXor;

/**
 * Returns a number by performing bitwise operations.
 *
 * Warning: If either operand is >= `0x80000000`, it'll always returns 0.
 */
declare var bitwise: typeof GreyHack.bitwise;

/**
 * Changes the current working directory of the active shell to the specified path.
 *
 * On success, an empty string is returned. If the operation fails, a descriptive error message is returned as a string.
 *
 * If this method is invoked during an SSH encryption process, a runtime error is thrown and further script execution is halted.
 */
declare var cd: typeof GreyHack.cd;

/**
 * Returns the UTF-16 character string related to the provided unicode number.
 *
 * The provided number needs to be between 0 and 65535. Any number which is outside this range will cause the script to throw a runtime error.
 *
 * Beware when passing non-ASCII values to intrinsics as they will likely get re-encoded as UTF-8. For example, `md5(char(255))` will actually return the hash of the two-byte sequence `0xC3 0xBF`.
 */
declare var char: typeof GreyHack.char;

/** Returns the Unicode number of the first character of the string. In case an empty string is provided the script execution will crash. */
declare var code: typeof GreyHack.code;

/**
 * Returns a string value of a translation. Translations include commands, documentation and other game-related things.
 *
 * Checkout {@link https://github.com/LoadingHome/Grey-Texts/blob/main/EnglishLang.json|Grey-Texts} for an overview of all available keys.
 *
 * If the provided command name is empty this method will throw an error causing the script to stop.
 */
declare var commandInfo: typeof GreyHack.commandInfo;

/**
 * Creates a window for the program and returns it.
 *
 * The window stays hidden until show is called and closes by itself when the program ends or its terminal is closed. A terminal can only have one window open at a time. The title bar shows a warning icon to tell it apart from the windows of the system. The size is given in pixels and is adjusted to stay between 200x120 and 1600x1000. Every widget is created with an id that is unique inside the window. A window can hold up to 64 widgets.
 * @example
 * const window = createWindow("Demo", 360, 220);
 * const out = window.addLabel("out", "Press the button");
 * window.addButton("hit", "Press");
 * window.show();
 * let count = 0;
 * while (true) {
 * 	const evt = window.waitEvent();
 * 	if (evt === null || evt.type === "close") break;
 * 	count++;
 * 	out.setText("Clicks: " + count);
 * }
 * window.close();
 */
declare var createWindow: typeof GreyHack.createWindow;

/**
 * Returns a string containing the current date and time. Ingame time passes 15 times as fast as real-time - 4 seconds per in-game minute.
 *
 * The initial time after every wipe will be the 1st of January 2000 at 6:00 AM. Additionally, the game time will not proceed while the server is offline.
 *
 * Output schema: `[day]/[month]/[year] - [hours]:[minutes]`
 *
 * Example output: `27/Jan/2000 - 08:19`
 */
declare var currentDate: typeof GreyHack.currentDate;

/** Returns a string with the current active working directory. The working directory can be changed via the `cd` command. */
declare var currentPath: typeof GreyHack.currentPath;

/**
 * Stops execution of the currently running script.
 *
 * Optionally a message can be provided which will be shown in the Terminal. There is also the possibility of styling output by using {@link https://docs.unity3d.com/Packages/com.unity.textmeshpro@4.0/manual/index.html|TextMeshPro rich-text tags}.
 */
declare var exit: typeof GreyHack.exit;

/**
 * Returns a string which is the formatted version of the provided text.
 *
 * Keep in mind that {@link https://docs.unity3d.com/Packages/com.unity.textmeshpro@4.0/manual/index.html|TextMeshPro rich-text tags} might screw up the output. When using tags consider applying these after formatting.
 */
declare var formatColumns: typeof GreyHack.formatColumns;

/**
 * Returns the absolute path of the given path string.
 *
 * If the path is already absolute, it is returned unchanged. Otherwise, it is resolved against the current working path by default, or against the provided base path if specified.
 *
 * If the path exceeds 1024 characters, the base path exceeds 64 characters, a runtime exception is thrown.
 */
declare var getAbsPath: typeof GreyHack.getAbsPath;

/**
 * Returns {@link GreyHack.CtfEvent CtfEvent} if there is one available.
 *
 * In case of failure this method will return a string with details.
 */
declare var getCtf: typeof GreyHack.getCtf;

/**
 * Returns an object which is shared throughout script execution.
 *
 * Can be helpful if it desired to pass or receive values when using {@link GreyHack.Shell.launch launch}.
 *
 * Using this method in a SSH encryption process will cause an error to be thrown preventing further script execution.
 */
declare var getCustomObject: typeof GreyHack.getCustomObject;

/**
 * Returns by default the {@link GreyHack.Router router} to which the executing computer is connected to.
 *
 * Optionally an IP address can be provided. In case of failure `null` is returned.
 *
 * If there is no active internet connection, this method will throw an error, interrupting further script execution.
 * @example
 * const router = getRouter();
 * console.log("Router's essid name is: " + router.essidName);
 */
declare var getRouter: typeof GreyHack.getRouter;

/**
 * Returns the {@link GreyHack.Shell shell} that is executing the current script.
 *
 * Optionally, a username and password can be provided, allowing the use of a shell with other user privileges.
 *
 * If the username or password does not match an existing user, this method will return `null`.
 * @example
 * const shell = getShell("root", "test");
 * console.log("My public IP is: " + shell.hostComputer.publicIp);
 */
declare var getShell: typeof GreyHack.getShell;

/**
 * Returns the switch on the local network whose IP address matches
 * @example
 * const switch = getSwitch("192.168.1.4");
 * if (switch) console.log("This device is a switch!");
 */
declare var getSwitch: typeof GreyHack.getSwitch;

/**
 * Returns numeric hash for the provided data.
 *
 * Using this method within a SSH encryption process will cause an error to be thrown causing the script execution to stop.
 */
declare var hash: typeof GreyHack.hash;

/** Returns a string with the home folder path of the user who is executing the current script. */
declare var homeDir: typeof GreyHack.homeDir;

/** Enables to import code from different sources into one file. */
declare var importCode: typeof GreyHack.importCode;

/**
 * Enables the inclusion of library binaries, which can be used inside your script.
 *
 * If successful, an object related to the provided library will be returned; otherwise, null is returned.
 *
 * This function is exclusively for importing library binaries. If you want to import custom scripts or binaries into your project, use {@link importCode} instead. That is only for files ingame. For files in your editor, use {@link include}
 *
 * Leaving the path empty will cause an error to be thrown, interrupting further script execution.
 */
declare var includeLib: typeof GreyHack.includeLib;

/** Returns a boolean indicating if the given IP is a valid LAN address */
declare var isLanIp: typeof GreyHack.isLanIp;

/** Returns a boolean indicating if the given IP is valid */
declare var isValidIp: typeof GreyHack.isValidIp;

/** Returns a string containing the path of the script that was initially executed, meaning that even when using {@link GreyHack.Shell.launch launch}, it will still return the path of the initially executed script. */
declare var launchPath: typeof GreyHack.launchPath;

/**
 * Returns a {@link GreyHack.MetaMail MetaMail} entity if the login was successful.
 *
 * On failure a string with details gets returned.
 *
 * Utilizing this method in an SSH encryption process will trigger an error, halting further script execution.
 */
declare var mailLogin: typeof GreyHack.mailLogin;

/**
 * Returns the MD5 hash string of the provided string.
 *
 * Using this method within an SSH encryption process will cause an error to be thrown, stopping any further script execution.
 */
declare var md5: typeof GreyHack.md5;

/**
 * Returns the IP address for the provided web address.
 *
 * In case the web address cannot be found a string gets returned containing the following message: `Not found`.
 *
 * If the provided web address is empty this method will throw an error preventing further script execution.
 */
declare var nslookup: typeof GreyHack.nslookup;

/**
 * Returns a string which is the parent path of the provided path.
 *
 * The path provided needs to be properly formatted. If the path is empty, this method will throw an error interrupting further script execution.
 */
declare var parentPath: typeof GreyHack.parentPath;

/** Returns a string containing the path of the script that is currently executing. It will update when using {@link GreyHack.Shell.launch launch}, which makes it different from {@link launchPath}. */
declare var programPath: typeof GreyHack.programPath;

/**
 * Generates an array where each item is a number. By default, if only one argument is provided, the array starts at the given value and decrements by one for each item.
 *
 * You can optionally define a start and end value, as well as customize the incremental value. However, if the incremental value is zero, or if the array exceeds `16777215L` items, the function will throw a runtime error.
 */
declare var range: typeof GreyHack.range;

/**
 * Resets the password of your CTF account.
 *
 * Returns true if resetting was successful; otherwise, it will return a string containing the reason for failure.
 */
declare var resetCtfPassword: typeof GreyHack.resetCtfPassword;

/**
 * Returns a sliced version of the passed object.
 *
 * The returned object will contain all elements related to the provided start and end index. If no start or end index is provided this method will essentially return a shallow copy of the passed object.
 */
declare var slice: typeof GreyHack.slice;

/** Returns the string value of provided data. */
declare var str: typeof GreyHack.str;

/** Returns a number of seconds representing the elapsed time since the script started. */
declare var time: typeof GreyHack.time;

/**
 * Returns a string containing the bank account number of the player who is executing the script.
 *
 * If the user does not have a bank this method will return null.
 */
declare var userBankNumber: typeof GreyHack.userBankNumber;

/**
 * Pauses script execution to receive input from the user.
 *
 * The prompt message can include {@link https://docs.unity3d.com/Packages/com.unity.textmeshpro@4.0/manual/index.html|TextMeshPro rich-text tags} for styling. Input is submitted by pressing Enter.
 *
 * Using this function during an SSH encryption process will throw a runtime error and halt further script execution.
 *
 * @param message A message to display on the terminal
 * @param isPassword Hide what's being typed
 * @param anyKey Capture a single key press and return
 * @param addToHistory Saves the input to the input history, allowing it to be recalled with the arrow keys
 * @param echo Should the input be displayed, defaults to true
 */
declare var userInput: typeof GreyHack.userInput;

/**
 * Reads the latest keyboard input in a non-blocking way while the script keeps running.
 *
 * Polling is limited to one valid read every 250 milliseconds, so calls made before that interval return an empty string.
 *
 * If a key was captured, the next valid poll returns it as a string and then clears it. If there is no captured input, it returns an empty string.
 *
 * @example
 * while (true) {
 * 	const key = pollInput();
 * 	if (key !== "") {
 * 		console.log("Key: " + key);
 * 		if (key === "q") exit();
 * 	}
 * 	wait(0.25);
 * }
 */
declare var pollInput: typeof GreyHack.pollInput;

/**
 * Returns a string containing the email address of the player who is executing the script.
 *
 * If the user does not have an email address this method will return null.
 */
declare var userMailAddress: typeof GreyHack.userMailAddress;

/**
 * Pauses the script execution. Optionally, the duration can be provided via the time argument. By default, the duration will be 1 second.
 *
 * The duration cannot be below 0.01 or above 300; otherwise, this method will throw a runtime exception.
 */
declare var wait: typeof GreyHack.wait;

/**
 * Returns a string containing the administrator information behind an IP address provided.
 *
 * In case of failure the returned string will contain an error message instead. If the provided ip is empty this method will throw an error causing the script to stop.
 */
declare var whois: typeof GreyHack.whois;

/** Waits for the next tick. */
declare var yield: typeof GreyHack.yield;

/** Returns the type of the object */
declare const getType: typeof GreyHack.getType;

/**
 * Checks if the given object is of a specific type
 * @example
 * const metax = includeLib("/lib/metaxploit.so");
 * if (isType(metax, "MetaxploitLib")) {
 * 	// Here TypeScript understands that metax is of type Metaxploit
 * 	// So you can use something like this without errors
 * 	metax.sniffer();
 * }
 */
declare const isType: typeof GreyHack.isType;

/**
 * FOR TRANSPILER ONLY
 *
 * Includes the given source to this position. If the file was already transpiled then this does nothing
 *
 * Can be a folder if you want to include all the files inside
 *
 * @param file The absolute or relative path of the file
 *
 * @example
 * include("./commands");
 */
declare const include: typeof GreyHack.include;

interface PrimitiveTypeMap {
	null: null;
	number: number;
	list: Array<any>;
	map: Record<string, any>;
	function: Function;
	string: string;
}

interface ClassIDMap {
	pcomputer: unknown;
	pfile: unknown;
	prouter: unknown;
	aptClientLib: GreyHack.AptClient;
	blockChainLib: GreyHack.BlockChain;
	ctfEvent: GreyHack.CtfEvent;
	coin: GreyHack.Coin;
	computer: GreyHack.Computer;
	ftpComputer: GreyHack.FtpComputer;
	cryptoLib: GreyHack.Crypto;
	debugLibrary: GreyHack.DebugLibrary;
	file: GreyHack.File;
	ftpFile: GreyHack.FtpFile;
	MetaLib: GreyHack.MetaLib;
	MetaMail: GreyHack.MetaMail;
	MetaxploitLib: GreyHack.Metaxploit;
	NetSession: GreyHack.NetSession;
	port: GreyHack.Port;
	router: GreyHack.Router;
	service: GreyHack.Service;
	shell: GreyHack.Shell;
	ftpShell: GreyHack.FtpShell;
	SmartAppliance: GreyHack.SmartAppliance;
	subwallet: GreyHack.SubWallet;
	TrafficNet: GreyHack.TrafficNet;
	wallet: GreyHack.Wallet;
	window: GreyHack.Window;
	container: GreyHack.WindowContainer;
	widget: GreyHack.BaseWidget;
}

type GameTypeMap = ClassIDMap & PrimitiveTypeMap;
