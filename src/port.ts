declare namespace GreyHack {
	interface Port {
		classID: "port";

		/**
		 * Port number used by this port.
		 * @example
		 * const router = getRouter();
		 * for (const port of router.usedPorts()) {
		 * 	console.log("Port " + port.portNumber + " is in use!");
		 * }
		 * @targetName port_number
		 */
		get portNumber(): number;

		/**
		 * Returns a boolean, where true indicates that the specified port is closed and false indicates that the port is open.
		 * @example
		 * const router = getRouter();
		 * for (const port of router.usedPorts()) {
		 * 	const state = port.isClosed() ? "closed" : "open";
		 * 	console.log("Port " + port.portNumber + " is " + state + "!");
		 * }
		 * @targetName is_closed
		 */
		isClosed(): boolean;

		/**
		 * Returns a string containing the local IP address of the computer to which the port is pointing.
		 * @example
		 * const router = getRouter();
		 * for (const port of router.usedPorts()) {
		 * 	console.log("Port " + port.portNumber + " is pointed to " + port.getLanIp() + "!");
		 * }
		 * @targetName get_lan_ip
		 */
		getLanIp(): string;
	}
}
