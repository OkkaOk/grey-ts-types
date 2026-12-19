declare namespace GreyHack {
	interface Router {
		classID: "router";

		/**
		 * A string with the BSSID value of the router.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * console.log("BSSID: " + router.bssidName);
		 * @targetName bssid_name
		 */
		get bssidName(): string;

		/**
		 * A string with the ESSID value of the router.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * console.log("ESSID: " + router.essidName);
		 * @targetName essid_name
		 */
		get essidName(): string;

		/**
		 * A string with the version of the `kernel_router.so` library.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * console.log("Kernel router version: " + router.kernelVersion);
		 * @targetName kernel_version
		 */
		get kernelVersion(): string;

		/**
		 * A string with the local IP address of the router.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * console.log("Local IP: " + router.localIp);
		 * @targetName local_name
		 */
		get localIp(): string;

		/**
		 * A string with the public IP address of the router.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * console.log("Public IP: " + router.publicIp);
		 * @targetName public_ip
		 */
		get publicIp(): string;

		/**
		 * Returns an array where each item is an open port related to the device of the provided LAN IP address. The device needs to be within the network of the router.
		 *
		 * In case of failure, this method will return `null` or a string with details. Empty or invalid addresses return error strings.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * for (const ip of router.devicesLanIp()) {
		 * 	const ports = router.devicePorts(ip);
		 * 	if (ports === null || isType(ports, "string"))
		 * 		continue;
		 *
		 * 	const openPorts = ports.filter(port => !port.isClosed());
		 * 	if (openPorts.length === 0) {
		 * 		console.log(ip + " has no open ports");
		 * 	} else {
		 * 		console.log(ip + " contains following open ports:");
		 * 		for (const port of openPorts) {
		 * 			console.log("|-" + port.portNumber);
		 * 		}
		 * 	}
		 * }
		 * @targetName device_ports
		 */
		devicePorts(ip: string): Port[] | string | null;

		/**
		 * Returns an array where each item is a string representing a LAN IP address.
		 *
		 * All devices are within the network of the router and can be reached by using {@link Shell.ping ping}. Some of the devices might be behind a firewall.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * for (const ip of router.devicesLanIp()) {
		 * 	console.log(ip + " found!");
		 * }
		 * @targetName devices_lan_ip
		 */
		devicesLanIp(): string[];

		/**
		 * Returns an array where each item is a string containing a firewall rule.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * console.log("Firewall rules: " + router.firewallRules().join(", "));
		 * @targetName firewall_rules
		 */
		firewallRules(): string[];

		/**
		 * Returns the network connection-speed pack number of the router.
		 *
		 * Returns `null` when the router cannot be resolved.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * console.log("Connection speed: " + router.netSpeed());
		 * @targetName net_speed
		 */
		netSpeed(): 3 | 6 | 12 | 20 | 25 | null;

		/**
		 * Returns a {@link Port} that is behind the port number provided. In case the port does not exist, `null` gets returned.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * for (const port of router.usedPorts()) {
		 * 	const pingedPort = router.pingPort(port.portNumber);
		 * 	if (!pingedPort) continue;
		 * 	console.log("Pinged " + pingedPort.portNumber);
		 * }
		 * @targetName ping_port
		 */
		pingPort(portNumber: number): Port | null;

		/**
		 * Returns a string with information about the provided port, including details about the running service and its version.
		 *
		 * For example, the output could be `"http 1.0.0"`. If the operation fails, `null` will be returned.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * for (const port of router.usedPorts()) {
		 * 	console.log(router.portInfo(port));
		 * }
		 * @targetName port_info
		 */
		portInfo(port: Port): string | null;

		/**
		 * Returns an array where each item is a {@link Port} used inside the router.
		 * @example
		 * const router = getRouter();
		 * if (!router) exit();
		 *
		 * for (const port of router.usedPorts()) {
		 * 	console.log("Port " + port.portNumber + " is available!");
		 * }
		 * @targetName used_ports
		 */
		usedPorts(): Port[];
	}
}
