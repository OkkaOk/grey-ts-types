interface Math {
	/**
	 * Returns the value of pi to the precision of 6.
	 * @example
	 * const radius = 10;
	 * const circumference = 2 * Math.PI * radius;
	 * console.log("Circumference: " + circumference);
	 */
	readonly PI: number;

	/**
	 * Returns the absolute value of a number.
	 * @example
	 * const a = 1;
	 * const b = 5;
	 * console.log("Difference between a and b is: " + Math.abs(a - b));
	 */
	abs(value: number): number;

	/**
	 * Returns the inverse cosine (in radians) of a number.
	 * @example
	 * const adjacent = 8;
	 * const hypotenuse = 10;
	 * console.log("Angle: " + Math.acos(adjacent / hypotenuse));
	 */
	acos(value: number): number;

	/**
	 * Returns the inverse sine (in radians) of a number.
	 * @example
	 * const opposite = 6;
	 * const hypotenuse = 10;
	 * console.log("Angle: " + Math.asin(opposite / hypotenuse));
	 */
	asin(value: number): number;

	/**
	 * Returns the inverse tangent (in radians) of a number. If `x` is provided, the atan2 variant is used.
	 * @example
	 * const opposite = 8;
	 * const adjacent = 10;
	 * console.log("Angle: " + Math.atan(opposite / adjacent));
	 */
	atan(y: number, x?: number | undefined): number;

	/**
	 * Returns a number rounded up to the integer value of the provided number.
	 * @example
	 * const price = 25.43467;
	 * console.log("Upper price: " + Math.ceil(price)) // 26;
	 */
	ceil(value: number): number;

	/**
	 * Returns a number rounded down to the integer value of the provided number.
	 * @example
	 * const price = 25.43467;
	 * console.log("Floored price: " + Math.floor(price)) // 25;
	 */
	floor(value: number): number;

	/**
	 * Returns the cosine of a number in radians.
	 * @example
	 * const radians = 1;
	 * const radius = 10;
	 * console.log(Math.cos(radians) * radius);
	 */
	cos(value: number): number;

	/**
	 * Returns the sine of a number in radians.
	 * @example
	 * const radians = 1;
	 * const radius = 10;
	 * console.log(Math.sin(radians) * radius);
	 */
	sin(value: number): number;

	/**
	 * Returns the tangent of a number in radians.
	 * @example
	 * const degrees = 90;
	 * console.log("Tan from degrees: " + Math.tan(degrees * Math.PI / 180));
	 */
	tan(value: number): number;

	/**
	 * Returns the square root of a number.
	 * @example
	 * const a = 3;
	 * const b = 4;
	 * console.log("Hypotenuse: " + Math.sqrt((a * a) + (b * b)));
	 */
	sqrt(value: number): number;

	/**
	 * Returns 1 or -1 indicating the sign of the value passed, or 0 if the value is 0.
	 * @example
	 * console.log(Math.sign(40));  // 1
	 * console.log(Math.sign(-40)); // -1
	 * console.log(Math.sign(0));   // 0
	 */
	sign(value: number): -1 | 0 | 1;

	/**
	 * Returns a number rounded to the integer value of the provided number. Optionally a fixed amount of decimal places can be provided.
	 * @example
	 * const price = 25.43467;
	 * console.log("Price: " + Math.round(price, 2)) // 25.43;
	 */
	round(value: number, fixed?: number | undefined): number;

	/**
	 * Returns a random number between 0 and 1. Optionally a seed number can be provided.
	 * 
	 * @example
	 * const min = 10;
	 * const max = 20;
	 * const output = Math.floor(Math.random() * (max - min + 1) + min);
	 * console.log("The number was " + output);
	 */
	random(seed?: number | undefined): number;

	/**
	 * Returns the logarithm of a number. By default, the base is 10. Optionally the base can be changed.
	 * 
	 * Note that this does not behave like the natural logarithm of JavaScript's `Math.log`.
	 * @example
	 * const a = 2;
	 * const b = 8;
	 * console.log("Base log is: " + Math.log(a) / Math.log(b));
	 */
	log(value: number, base?: number | undefined): number;

	/**
	 * Returns the smallest number of the given values.
	 * @example
	 * console.log(Math.min(42, 1, 3)); // 1
	 */
	min(...values: number[]): number;

	/**
	 * Returns the largest number of the given values.
	 * @example
	 * console.log(Math.max(42, 1, 3)); // 42
	 */
	max(...values: number[]): number;
}

declare var Math: Math;