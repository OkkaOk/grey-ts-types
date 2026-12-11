declare namespace GreyHack {
	interface MetaMail {
		classID: "MetaMail";

		/** 
		 * Delete the emails corresponding to the provided email IDs.
		 * 
		 * Returns true if at least one email removal was removed successfully. Otherwise, a string with an error message will be returned.
		 */
		delete(mailIds: string): true | string;

		/**
		 * Returns an array where each item is a string containing mail id, from, subject and a small preview of the content consisting of the first 125 characters.
		 * 
		 * If there is any issue a string will be returned with details.
		 */
		fetch(): string[] | string;

		/**
		 * Returns a list of strings containing the content of a mails related to the provided mail ids in the same order.
		 * 
		 * If a mail doesn't exist, its element returns an string error.
		 */
		read(mailIds: string): string[];

		/**
		 * Send a new mail to the provided email address.
		 * 
		 * Keep in mind that the subject can not exceed 128 characters and the message size should not exceed 2500 characters.
		 * 
		 * @returns true indicating that the mail has been sent correctly, or a string with an error
		 */
		send(emailAddress: string, subject: string, message: string): string | true;
	}
}