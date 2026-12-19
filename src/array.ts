interface Array<T> {
	/**
	 * Returns a number representing the count of values inside the array.
	 * @targetName len
	 */
	readonly length: number;

	/**
	 * Returns a boolean indicating if the provided index exists in the array.
	 *
	 * @example
	 * const myList = [42, 6, 3];
	 * if (myList.hasIndex(1)) {
	 * 	console.log("List contains index of 1.");
	 * }
	 */
	hasIndex(index: number): boolean;

	/**
	 * Returns the index of the first occurrence of a value in an array, or null if it is not present. Optionally a start index can be provided.
	 * @example
	 * const myList = [42, 1, 3];
	 * const index = myList.indexOf(42);
	 * if (index !== null) {
	 * 	console.log("The answer for everything is at the following index: " + index);
	 * }
	 */
	indexOf(value: T, offset?: number): number | null;

	/**
	 * Returns an array containing all available indexes of the array.
	 * @example
	 * const myList = [42, 1, 3];
	 * for (const i of myList.indexes()) {
	 * 	console.log(myList[i]);
	 * }
	 */
	indexes(): number[];

	/**
	 * Inserts a value into the array at the provided index. This method mutates the array and returns a reference to the same array.
	 *
	 * If the passed index is not a number, an error is thrown, preventing further script execution.
	 * @example
	 * const myList = [1, 3];
	 * myList.insert(1, 42);
	 * console.log("This list does contain the answer to everything: " + myList.join(", "));
	 */
	insert(index: number, value: T): T[];

	/**
	 * Returns a concatenated string containing all stringified values inside the array, joined by the provided delimiter.
	 *
	 * In case the array exceeds `16777215L` items or the delimiter exceeds 128 characters, this method will throw an error, interrupting further script execution.
	 * @example
	 * const myList = [42, 1, 3];
	 * console.log(myList.join("-"));
	 */
	join(delimiter: string): string;

	/**
	 * Returns and removes the first element from an array. This operation mutates the array. If the array is empty, null is returned.
	 *
	 * @example
	 * const myList = [42, 1, 3];
	 * const answer = myList.shift();
	 * console.log("Answer to everything: " + answer);
	 * @targetName pull
	 */
	shift(): T | null;

	/** Inserts new elements at the start of an array, and returns the new length of the array. */
	unshift(...items: T[]): number;

	/**
	 * Returns and removes the last element from an array. This operation mutates the array. If the array is empty, null is returned.
	 * @example
	 * const myList = [1, 3, 42];
	 * const answer = myList.pop();
	 * console.log("Answer to everything: " + answer);
	 */
	pop(): T | null;

	/**
	 * Appends new elements to the end of an array, and returns the new length of the array.
	 * @targetName push_many
	 */
	push(...items: T[]): number;

	/**
	 * Removes an item from the array with the provided index. Due to the removal the array will get mutated.
	 *
	 * If the passed index is null, an error is thrown preventing further script execution.
	 * @example
	 * const myList = [1, 42, 3];
	 * myList.remove(1);
	 * console.log("This list does not contain the answer to everything: " + myList.join(", "));
	 */
	remove(index: number): null;

	/**
	 * Returns the updated array where every value matching `oldValue` gets replaced with `newValue`. Optionally the number of replacements can be limited via `maxCount`.
	 *
	 * This method mutates the array and returns a reference to the same array.
	 * @example
	 * const myList = [1, 2, 2, 7];
	 * myList.replace(2, 3);
	 * console.log(myList.join(""));
	 */
	replace(oldValue: T, newValue: T, maxCount?: number): T[];

	/**
	 * Reverses the order of all values in the array in place. This method mutates the array and returns a reference to the same array.
	 * @example
	 * const myList = [42, 1, 3];
	 * myList.reverse();
	 * console.log("Reversed list: " + myList.join(", "));
	 */
	reverse(): T;

	/**
	 * Shuffles all values in the array. This operation will mutate the array.
	 * @example
	 * const myList = [42, 1, 3];
	 * myList.shuffle();
	 * console.log("New list order: " + myList.join(", "));
	 */
	shuffle(): null;

	/**
	 * Sorts the values of an array alphanumerically.
	 *
	 * This operation mutates the original array. Optionally, a key can be provided, which is used if the items are objects or arrays. Finally, this method returns the updated array.
	 * @example
	 * const myArray = [{ key: 123 }, { key: 5 }, { key: 17 }];
	 * myArray.sort("key");
	 *
	 * const numbers = [4,2,6,3,1,7,5];
	 * numbers.sort()
	 */
	sort(key?: PropertyKey | null, ascending?: boolean): T[];

	/**
	 * Returns a sum of all values inside the array. Any non-numeric values will be considered a zero.
	 * @example
	 * const myList = [42, 1, 3];
	 * console.log("Sum of all items in list: " + myList.sum());
	 */
	sum(): number;

	/**
	 * Returns an array containing all available values.
	 *
	 * Note that this will not create a copy of the original array. The returned instance is the same as the original array, so any mutations made to the returned array will also affect the original one.
	 * @example
	 * const myList = [42, 1, 3];
	 * for (const v of myList.values()) {
	 * 	console.log(v);
	 * }
	 */
	values(): T[];

	// Custom ones

	/**
	 * Changes all array elements from `start` to `end` index to a static `value` and returns the modified array
	 * @param value value to fill array section with
	 * @param start index to start filling the array at. If start is negative, it is treated as
	 * length+start where length is the length of the array.
	 * @param end index to stop filling the array at. If end is negative, it is treated as
	 * length+end.
	 */
	fill(value: T, start?: number, end?: number): this;

	/** Determines whether an array includes a certain element, returning true or false as appropriate. */
	includes(searchElement: T, fromIndex?: number): boolean;

	/**
	 * Combines two or more arrays. This method returns a new array without modifying any existing arrays.
	 * @param items Additional arrays and/or items to add to the end of the array.
	 */
	concat(...items: (T | T[])[]): T[];

	/** Calls a defined callback function on each element of an array, and returns an array that contains the results. */
	map<U>(callbackfn: (value: T, index: number, array: T[]) => U): U[];

	/** Returns the elements of an array that meet the condition specified in a callback function. */
	filter(predicate: (value: T, index: number, array: T[]) => unknown): T[];

	/** Returns the value of the first element in the array where predicate is true, and null otherwise. */
	find(predicate: (value: T, index: number, array: T[]) => unknown): T | null;

	/** Determines whether the specified callback function returns true for any element of an array. */
	some(predicate: (value: T, index: number, array: T[]) => unknown): boolean;

	/** Determines whether all the members of an array satisfy the specified test. */
	every(predicate: (value: T, index: number, array: T[]) => unknown): boolean;

	/**
	 * Returns a copy of a section of an array. For both start and end, a negative index can be used to indicate an offset from the end of the array.
	 *
	 * For example, -2 refers to the second to last element of the array.
	 * @param start The beginning index of the specified portion of the array. If start is undefined, then the slice begins at index 0.
	 * @param end The end index of the specified portion of the array. This is exclusive of the element at the index 'end'. If end is undefined, then the slice extends to the end of the array.
	 * */
	slice(start?: number, end?: number): T[];

	/**
	 * Removes elements from an array and returns the deleted elements.
	 *
	 * For example, -2 refers to the second to last element of the array.
	 * @param start  The zero-based location in the array from which to start removing elements
	 * @param end The number of elements to remove. Omitting this argument will remove all elements from the start paramater location to end of the array.
	 * */
	splice(start: number, deleteCount?: number): T[];

	/** Returns a string representation of an array. */
	toString(): string;

	[n: number]: T;
}

interface ArrayConstructor {
	readonly prototype: Array<any>;
}

declare var Array: ArrayConstructor;
