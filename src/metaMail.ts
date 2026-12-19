declare namespace GreyHack {
	/**
	 * A mail account obtained through {@link mailLogin}.
	 *
	 * Every method refreshes the mail account before executing. If the refresh fails, `"MetaMail: Unable to refresh mail account."` is returned.
	 *
	 * Every method also enforces a two-second cooldown after the previous mail use, returning `"MetaMail: Wait 2 seconds before using mail again."` when called too soon.
	 */
	interface MetaMail {
		classID: "MetaMail";

		/**
		 * Deletes every matching ID in the provided array of mail ID strings.
		 *
		 * Returns `true` if at least one mail was deleted. If no mail matched the provided IDs, or if the array is invalid, `null` is returned.
		 * @example
		 * const address = userMailAddress() || "test@test.com"
		 * const metaMail = mailLogin(address, "test");
		 * if (isType(metaMail, "string")) exit("Failed to login to mail: " + metaMail);
		 *
		 * const mails = metaMail.fetch();
		 * if (isType(mails, "string")) exit("Failed to fetch mails: " + mails);
		 *
		 * for (const mail of mails) {
		 * 	const segments = mail.split("\n");
		 * 	const mailId = segments[2].slice(8);
		 * 	console.log(metaMail.delete([mailId]));
		 * }
		 * console.log("Deleted every mail!");
		 */
		delete(mailIds: string[]): true | string | null;

		/**
		 * Deletes every mail in the account.
		 *
		 * On success, `true` is returned. If there is no internet access, `"delete_all: No internet access."` is returned.
		 * @example
		 * const address = userMailAddress() || "test@test.com"
		 * const metaMail = mailLogin(address, "test");
		 * if (isType(metaMail, "string")) exit("Failed to login to mail: " + metaMail);
		 *
		 * console.log(metaMail.deleteAll());
		 * @targetName delete_all
		 */
		deleteAll(): true | string;

		/**
		 * Returns an array where each item is a string containing a mail summary: mail id, from, subject and a small preview of the content consisting of the first 125 characters.
		 *
		 * If there is any issue, a string with details is returned.
		 * @example
		 * const address = userMailAddress() || "test@test.com"
		 * const metaMail = mailLogin(address, "test");
		 * if (isType(metaMail, "string")) exit("Failed to login to mail: " + metaMail);
		 *
		 * const mails = metaMail.fetch();
		 * if (isType(mails, "string")) exit("Failed to fetch mails: " + mails);
		 *
		 * for (const mail of mails) {
		 * 	const segments = mail.split("\n");
		 * 	const mailId = segments[2].slice(8);
		 * 	const from = segments[3].slice(6);
		 * 	const subject = segments[4].slice(9);
		 * 	const preview = segments.slice(5).join("\n");
		 * 	console.log(`${mailId} | ${from} | ${subject} | ${preview}`);
		 * }
		 */
		fetch(): string[] | string;

		/**
		 * Returns an array of strings containing the full content of the mails related to the provided mail IDs, in the same order.
		 *
		 * If a mail doesn't exist, `"Mail not found"` is returned in its place. If an element in the array is not a string, `null` is returned.
		 * @example
		 * const address = userMailAddress() || "test@test.com"
		 * const metaMail = mailLogin(address, "test");
		 * if (isType(metaMail, "string")) exit("Failed to login to mail: " + metaMail);
		 *
		 * const mails = metaMail.fetch();
		 * if (isType(mails, "string")) exit("Failed to fetch mails: " + mails);
		 *
		 * for (const mail of mails) {
		 * 	const segments = mail.split("\n");
		 * 	const mailId = segments[2].slice(8);
		 * 	const contents = metaMail.read([mailId]);
		 * 	if (contents === null || isType(contents, "string")) continue;
		 * 	console.log(contents[0]);
		 * }
		 */
		read(mailIds: string[]): string[] | string | null;

		/**
		 * Sends a new mail to the provided email address from the account represented by this {@link MetaMail} object.
		 *
		 * Keep in mind that the subject cannot exceed 128 characters and the message size should not exceed 2500 characters. If accessing the mail account fails, `"send: Unable to access mail account."` is returned.
		 * @returns `true` indicating that the mail has been sent correctly, or a string with an error
		 * @example
		 * const address = userMailAddress() || "test@test.com"
		 * const metaMail = mailLogin(address, "test");
		 * if (isType(metaMail, "string")) exit("Failed to login to mail: " + metaMail);
		 *
		 * const result = metaMail.send(address, "test subject", "test message");
		 * if (isType(result, "string")) {
		 * 	console.log("There was an error while sending mail: " + result);
		 * } else {
		 * 	console.log("Mail got sent successfully.");
		 * }
		 */
		send(emailAddress: string, subject: string, message: string): true | string;
	}
}
