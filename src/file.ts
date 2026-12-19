declare namespace GreyHack {
	interface FtpFile extends BaseFile {
		classID: "ftpFile";

		/**
		 * The parent folder of the current file or folder.
		 *
		 * In case there is no parent folder null will be returned instead. Is also null if the file gets deleted before accessing this.
		 */
		get parent(): FtpFile | null;

		/**
		 * Returns an array of files inside this folder.
		 *
		 * In case the current entity is a file instead of a folder, or the folder can no longer be found, this method will return null, so it is advisable to first use the `isFolder()` function before calling this method.
		 *
		 * If the folder exists but cannot be read, a string containing `"Permission denied: <path>"` is returned instead.
		 * @targetName get_files
		 */
		getFiles(): FtpFile[] | string | null;

		/**
		 * Returns an array of folders inside this folder.
		 *
		 * In case the current entity is a file instead of a folder, or the folder can no longer be found, this method will return null, so it is advisable to first use the `isFolder()` function before calling this method.
		 *
		 * If the folder exists but cannot be read, a string containing `"Permission denied: <path>"` is returned instead.
		 * @targetName get_folders
		 */
		getFolders(): FtpFile[] | string | null;
	}

	interface File extends BaseFile {
		classID: "file";

		/**
		 * The parent folder of the current file or folder.
		 *
		 * In case there is no parent folder null will be returned instead. Is also null if the file gets deleted before accessing this.
		 */
		get parent(): File | null;

		/**
		 * Indicates if the file is a binary and can be imported by other scripts.
		 *
		 * Note that accessing this property after the file got deleted will cause the script to crash.
		 * @targetName allow_import
		 */
		get allowImport(): boolean;

		/**
		 * Returns an array of files inside this folder.
		 *
		 * In case the current entity is a file instead of a folder, or the folder can no longer be found, this method will return null, so it is advisable to first use the `isFolder()` function before calling this method.
		 *
		 * If the folder exists but cannot be read, a string containing `"Permission denied: <path>"` is returned instead.
		 * @example
		 * const binFolder = getShell().hostComputer.file("/bin");
		 * if (!binFolder) exit();
		 *
		 * const files = binFolder.getFiles();
		 * if (isType(files, "string")) {
		 * 	console.log(files);
		 * } else if (files !== null) {
		 * 	for (const file of files) console.log(file.path());
		 * }
		 * @targetName get_files
		 */
		getFiles(): File[] | string | null;

		/**
		 * Returns an array of folders inside this folder.
		 *
		 * In case the current entity is a file instead of a folder, or the folder can no longer be found, this method will return null, so it is advisable to first use the `isFolder()` function before calling this method.
		 *
		 * If the folder exists but cannot be read, a string containing `"Permission denied: <path>"` is returned instead.
		 * @example
		 * const homeFolder = getShell().hostComputer.file("/home");
		 * if (!homeFolder) exit();
		 *
		 * const folders = homeFolder.getFolders();
		 * if (!isType(folders, "list")) exit();
		 *
		 * for (const folder of folders) {
		 * 	console.log(folder.path());
		 * }
		 * @targetName get_folders
		 */
		getFolders(): File[] | string | null;

		/**
		 * Changes the file permissions.
		 *
		 * The format for applying permissions is as follows: `[references][operator][modes]`. The references type is defined through three possible types: user `u`, group `g`, and other `o`. The operator is used to define if permissions get added "+" or removed "-". There are three different modes that can be modified: read `r`, write `w`, and execute `x`. So, for example, `o-wrx` would remove all possible permissions for others. To add all permissions for others again, `o+wrx` would be used.
		 *
		 * An empty string is returned on success. In case the modification fails, a string containing information about the reason is returned. A non-boolean `recursive` value returns `"chmod: Invalid arguments"`, while inaccessible files may return `"permission denied"`.
		 *
		 * @param recursive set the permissions recursively to every file inside this folder
		 * @example
		 * const shell = getShell("root", "test");
		 * if (!shell) exit();
		 *
		 * const rootFolder = shell.hostComputer.file("/bin");
		 * if (!rootFolder) exit();
		 *
		 * const oldPermissions = rootFolder.permissions;
		 * rootFolder.chmod("o-wrx", true);
		 *
		 * console.log("Old permissions: " + oldPermissions);
		 * console.log("New permissions: " + rootFolder.permissions);
		 */
		chmod(perms: string, recursive?: boolean): string;

		/**
		 * Returns a string representing the content of the file. To read a file, the user requires read access or being root.
		 *
		 * Note that you cannot read a binary file. In case of failure, null will be returned.
		 *
		 * If this method is used within an SSH encryption process, an error will be thrown, preventing any further script execution.
		 * @example
		 * const shell = getShell("root", "test");
		 * if (!shell) exit();
		 *
		 * const passwdFile = shell.hostComputer.file("/etc/passwd");
		 * if (!passwdFile) exit();
		 *
		 * console.log("File content: " + passwdFile.getContent());
		 * @targetName get_content
		 */
		getContent(): string | null;

		/**
		 * Saves text into a file. The content will not get appended to the file; therefore, existing content will be overridden.
		 *
		 * To set new content, the user requires write permissions or being root. Keep in mind that text files cannot exceed the character limit of 160,000. In case setting the content was successful, true will be returned. Otherwise, a string with details will be returned.
		 *
		 * If this method is used within an SSH encryption process, an error will be thrown, preventing any further script execution. If the permissions are lacking, false will be returned instead. In case the file gets deleted this method will return null.
		 * @example
		 * const shell = getShell("root", "test");
		 * if (!shell) exit();
		 *
		 * const passwdFile = shell.hostComputer.file("/etc/passwd");
		 * if (!passwdFile) exit();
		 *
		 * const setResult = passwdFile.setContent("moo");
		 * if (isType(setResult, "string")) {
		 * 	console.log("There was an error while setting file content: " + setResult);
		 * } else if (!setResult) {
		 * 	console.log("Unable to set content of file!");
		 * } else {
		 * 	console.log("File content got changed successfully.");
		 * }
		 * @targetName set_content
		 */
		setContent(content: string): string | boolean | null;

		/**
		 * Change the group related to this file.
		 *
		 * The group name cannot exceed 15 characters. Additionally either write permissions or being root is required. On success, an empty string gets returned. In case of failure, a string with details gets returned instead.
		 *
		 * In case the file gets deleted this method will return null.
		 *
		 * @param recursive set the group recursively to every file inside this folder
		 * @example
		 * const lsBinary = getShell().hostComputer.file("/bin/ls");
		 * if (!lsBinary) exit();
		 *
		 * const groupResult = lsBinary.setGroup("root");
		 * if (groupResult === "") {
		 * 	console.log("File group changed successfully.");
		 * } else if (groupResult !== null) {
		 * 	console.log("There was an error while changing group: " + groupResult);
		 * }
		 * @targetName set_group
		 */
		setGroup(group: string, recursive?: boolean): string | null;

		/**
		 * Change the owner of this file.
		 *
		 * The owner's name cannot exceed 15 characters. Additionally either write permissions or being root is required. On success, an empty string gets returned. In case of failure, a string with details gets returned instead.
		 *
		 * In case the file gets deleted this method will return null.
		 *
		 * @param recursive set the owner recursively to every file inside this folder
		 * @example
		 * const lsBinary = getShell().hostComputer.file("/bin/ls");
		 * if (!lsBinary) exit();
		 *
		 * const ownerResult = lsBinary.setOwner("root");
		 * if (ownerResult === "") {
		 * 	console.log("File owner changed successfully.");
		 * } else if (ownerResult !== null) {
		 * 	console.log("There was an error while changing owner: " + ownerResult);
		 * }
		 * @targetName set_owner
		 */
		setOwner(owner: string, recursive?: boolean): string | null;

		/**
		 * Creates a symlink to the specified path.
		 *
		 * Symlinks can only be created if the user has write permissions or is root. The new filename must be alphanumeric and under 128 characters. Upon success, this method returns true. On failure, it returns a string with details.
		 *
		 * If used within an SSH encryption process, an error will still be thrown, interrupting script execution.
		 *
		 * In case the current file gets deleted, this method will return null.
		 * @example
		 * const lsFile = getShell().hostComputer.file("/bin/ls");
		 * if (!lsFile) exit();
		 *
		 * const symResult = lsFile.symlink("/bin", "alternativeLS");
		 * if (symResult !== true) {
		 * 	console.log("There was an error while creating symlink: " + symResult);
		 * } else {
		 * 	console.log("Symlink got created successfully.");
		 * }
		 */
		symlink(path: string, newName: string): true | string | null;
	}

	interface BaseFile {
		classID: "ftpFile" | "file";

		/** The name of the file. Is null if the file gets deleted before accessing this */
		get name(): string | null;

		/** The name of the group this file belongs to. Is null if the file gets deleted before accessing this */
		get group(): string | null;

		/** The name of the file owner. Is null if the file gets deleted before accessing this */
		get owner(): string | null;

		/**
		 * The permissions of the file. Is null if the file gets deleted before accessing this
		 *
		 * The format for this permissions string is as follows: `[fileType][wrx](u)[wrx](g)[wrx](o)`. The file type is either `d` in case it's a directory or `-`. The user type gets defined through three possible types: user `u`, group `g`, and other `o`. There are three different permission types: read `r`, write `w`, and execute `x`. An example of a string returned by this method would be `-rwxr-xr-x`.
		 * @example
		 * const binFolder = getShell().hostComputer.file("/bin");
		 * if (!binFolder || !binFolder.permissions) exit();
		 *
		 * console.log("File type: " + binFolder.permissions[0]);
		 * console.log("User permissions: " + binFolder.permissions.slice(1, 4));
		 * console.log("Group permissions: " + binFolder.permissions.slice(4, 7));
		 * console.log("Other permissions: " + binFolder.permissions.slice(7, 10));
		 */
		get permissions(): string | null;

		/**
		 * The size of the file in bytes. Is null if the file gets deleted before accessing this
		 *
		 * There is no correlation between file size and actual file content. Instead, the file size is depending on the name of the file
		 * @example
		 * const lsBinary = getShell().hostComputer.file("/bin/ls");
		 * if (!lsBinary || !lsBinary.size) exit();
		 *
		 * if (lsBinary.size.val() > 1000) {
		 * 	console.log("File size is bigger than 1000 bytes.");
		 * } else {
		 * 	console.log("File size is below 1000 bytes.");
		 * }
		 */
		get size(): string | null;

		/**
		 * The timestamp of the file, formatted as `"dd/MMM/yyyy HH:mm"` using invariant English month abbreviations, for example `"05/Mar/2026 14:07"`.
		 *
		 * Returns null if the file no longer exists. Symlinks are not followed and no permission check is performed.
		 * @example
		 * const lsBinary = getShell().hostComputer.file("/bin/ls");
		 * if (!lsBinary) exit();
		 *
		 * console.log("Last modified: " + lsBinary.date);
		 */
		get date(): string | null;

		/**
		 * Copies a file or folder to the destination provided.
		 *
		 * The new filename has to be below 128 characters and alphanumeric. Read access is required, including execute permission on every parent folder. After success, this method will return true. Otherwise, it will return a string containing information about the reason for failure. If some nested items cannot be copied, `"Warning: one or more files or folders cannot be copied."` is returned.
		 *
		 * Argument and path validation failures, including long names and oversized paths, return error strings instead of raising. If this method is used within an SSH encryption process, an error will still be thrown, causing an interruption of script execution. In case the current file gets deleted, this method will return null.
		 * @example
		 * const passwdFile = getShell().hostComputer.file("/etc/passwd");
		 * if (!passwdFile) exit();
		 *
		 * const copyResult = passwdFile.copy("/etc/", "duplicate");
		 * if (copyResult === true) {
		 * 	console.log("File got copied successfully.");
		 * } else {
		 * 	console.log("There was an error while copying file: " + copyResult);
		 * }
		 */
		copy(destFolder: string, newName: string): string | true | null;

		/**
		 * Deletes a file or folder.
		 *
		 * To delete files, write permissions are required or being root, including execute permission on every parent folder. On complete success, an empty string gets returned. Partial deletion returns `"Warning: one or more files or folders cannot be deleted."`. Denied access cancels the whole operation and returns `"Deletion cancelled: permission denied: <path>. No files or folders were deleted."`.
		 *
		 * Note that deleting a file will leave a log entry.
		 * @example
		 * const lsBinary = getShell().hostComputer.file("/bin/ls");
		 * if (!lsBinary) exit();
		 *
		 * const deletionResult = lsBinary.delete();
		 * if (deletionResult !== "") {
		 * 	console.log("There was an error while deleting a file: " + deletionResult);
		 * } else {
		 * 	console.log("File got deleted successfully.");
		 * }
		 */
		delete(): string;

		/**
		 * Returns a boolean indicating if the user who launched the script has the requested permissions. One will indicate that the user has the correct permissions, otherwise the value will be false.
		 *
		 * There are three different permission types: read `"r"`, write `"w"`, and execute `"x"`. In case the file gets deleted, this method will return null instead.
		 * @example
		 * const lsBinary = getShell().hostComputer.file("/bin/ls");
		 * if (!lsBinary) exit();
		 *
		 * console.log("Is able to execute ls: " + lsBinary.hasPermission("x"));
		 * @targetName has_permission
		 */
		hasPermission(perms: "r" | "w" | "x"): boolean | null;

		/**
		 * Returns a boolean indicating if the file is a binary.
		 * The value is true if the file is a binary, false otherwise. Returns null if the file gets deleted.
		 * @targetName is_binary
		 */
		isBinary(): boolean | null;

		/**
		 * Returns a boolean indicating if the file is a folder. The value is true if the file is a folder, false otherwise. Returns null if the file gets deleted.
		 * @example
		 * const etcFolder = getShell().hostComputer.file("/etc");
		 * if (!etcFolder) exit();
		 *
		 * console.log("Is a folder: " + etcFolder.isFolder());
		 * @targetName is_folder
		 */
		isFolder(): boolean | null;

		/**
		 * Returns a boolean indicating if the file is a symlink.
		 * The value is true if the file is a symlink, false otherwise. Returns null if the file gets deleted.
		 * @targetName is_symlink
		 */
		isSymlink(): boolean | null;

		/**
		 * Moves a file or folder to the destination provided.
		 *
		 * The new filename has to be below 128 characters and alphanumeric. After success, this method will return true. Otherwise, it will return a string with details. Execute permission is required on every parent folder.
		 *
		 * If this method is used within an SSH encryption process, an error will still be thrown, causing an interruption of script execution.
		 *
		 * In case the file gets deleted, this method will return null.
		 * @example
		 * const passwdFile = getShell().hostComputer.file("/etc/passwd");
		 * if (!passwdFile) exit();
		 *
		 * const moveResult = passwdFile.move("/root/", "newFileName");
		 * if (moveResult === true) {
		 * 	console.log("File got moved successfully.");
		 * } else {
		 * 	console.log("There was an error while moving file: " + moveResult);
		 * }
		 */
		move(destFolder: string, newName: string): string | true | null;

		/**
		 * Returns a string containing the file path. If the file is a symlink, the optional `symLinkOriginalPath` argument can be set to return the original path of the linked file instead.
		 *
		 * If the file has been deleted, this method will still return the path it had prior to deletion.
		 * @param symLinkOriginalPath return the original path of the linked file instead
		 * @example
		 * const passwdFile = getShell().hostComputer.file("/etc/passwd");
		 * if (!passwdFile) exit();
		 *
		 * console.log("File location: " + passwdFile.path());
		 */
		path(symLinkOriginalPath?: boolean): string;

		/**
		 * Rename the file with the name provided.
		 *
		 * Files can only be renamed if the user has write permissions or is root. The new filename has to be below 128 characters and alphanumeric. On failure, this method will return a string with details. Otherwise, this method will return an empty string.
		 *
		 * If this method is used within an SSH encryption process, an error will be thrown, causing the script execution to be interrupted.
		 * @example
		 * const passwdFile = getShell().hostComputer.file("/etc/passwd");
		 * if (!passwdFile) exit();
		 *
		 * const renameResult = passwdFile.rename("renamed");
		 * if (renameResult !== "") {
		 * 	console.log("There was an error while renaming file: " + renameResult);
		 * } else {
		 * 	console.log("File got renamed successfully.");
		 * }
		 */
		rename(name: string): string;
	}
}
