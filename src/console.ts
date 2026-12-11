interface Console {
	/**
	 * Prints a message on the Terminal.
	 * 
	 * There is also the possibility of styling output by using {@link https://docs.unity3d.com/Packages/com.unity.textmeshpro@4.0/manual/index.html|TextMeshPro rich-text tags}.
	 * 
	 * @example
	 * console.log("Hello world!");
	 */
	log(...data: any[]): null;

	/**
	 * Removes any text existing in a Terminal prior to this point.
	 * 
	 * Utilizing this method in an SSH encryption process will trigger an error, halting further script execution.
	 * @example
	 * for (let i = 9; i > 0; i--) {
	 * 	console.clear();
	 * 	console.log("#".repeat(9 - i) + "-".repeat(i));
	 * 	wait(0.2);
	 * }
	 */
	clear(): null;
}

declare var console: Console;