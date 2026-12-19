declare namespace GreyHack {
	interface CtfEvent {
		classID: "ctfEvent";

		/**
		 * Returns string with the name of the CTF event creator.
		 * @targetName get_creator_name
		 */
		getCreatorName(): string;

		/**
		 * Returns string with the CTF event description.
		 * @targetName
		 */
		getDescription(): string;

		/**
		 * Returns string with the mail content of the CTF event.
		 * @targetName get_mail_content
		 */
		getMailContent(): string;

		/**
		 * Returns string with the CTF event template.
		 * @targetName get_template
		 */
		getTemplate(): string;

		/**
		 * Returns a boolean indicating if the CTF event got completed successfully
		 * @targetName player_success
		 */
		playerSuccess(): boolean;
	}
}
