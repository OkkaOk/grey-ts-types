declare namespace GreyHack {
	interface SmartAppliance {
		classID: "SmartAppliance";

		/** The appliance model ID. */
		get model(): string;

		/**
		 * Overrides the power and temperature settings of the appliance.
		 *
		 * If successful, true is returned; otherwise, it returns a string detailing the error.
		 * @targetName override_settings
		 */
		overrideSettings(power: number, temperature: number): true | string;

		/**
		 * Activates or deactivates the sound alarm indicating any appliance malfunction.
		 *
		 * If successful, true is returned; otherwise, a string containing error details is returned.
		 * @targetName set_alarm
		 */
		setAlarm(enable: boolean): true | string;
	}
}
