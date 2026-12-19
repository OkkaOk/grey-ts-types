declare namespace GreyHack {
	interface WindowWidgetEvent {
		type: "click" | "submit" | "change";
		id: string;
		values: Record<string, string | number | boolean>;
	}

	interface WindowCloseEvent {
		type: "close";
		id: null;
		values: Record<string, string | number | boolean>;
	}

	type WindowEventType = WindowWidgetEvent | WindowCloseEvent;

	interface Window extends WindowBase {
		classID: "window";

		/**
		 * Closes the window. After that, the window and its widgets stop working and their methods return null.
		 *
		 * Returns true, or null if the window was already closed.
		 */
		close(): true | null;

		/**
		 * Returns the next pending event of the window without putting the program on hold, or null if there is none.
		 *
		 * The event has the same format as in {@link waitEvent}.
		 *
		 * New events are requested once every 100 milliseconds at most, so calls made before that interval return null unless an event was already pending.
		 * @example
		 * const window = createWindow("Download");
		 * const bar = window.addProgress("bar");
		 * window.addButton("cancel", "Cancel");
		 * window.show();
		 * for (let i = 0; i < 20; i++) {
		 * 	const evt = window.pollEvent();
		 * 	if (evt !== null) break;
		 *
		 * 	bar.setValue(i / 20);
		 * 	wait(0.2);
		 * }
		 * window.close();
		 * @targetName poll_event
		 */
		pollEvent(): GreyHack.WindowEventType | null;

		/**
		 * Shows the window on the screen of the player who is running the program.
		 *
		 * Returns true, or null if the window is closed.
		 */
		show(): true | null;

		/**
		 * Puts the program on hold until the player interacts with the window and returns an object with the event:
		 * - type: click (button), submit (enter in a text field), change (checkbox, dropdown or list) or close (close button of the window).
		 * - id: id of the widget that produced the event, or null in a close event.
		 * - values: record with the current value of every editable widget of the window, indexed by id.
		 *
		 * The close button closes the window right away and the program receives the close event with the window already closed, so from then on its methods return null.
		 *
		 * Returns null if the window is closed or the program is interrupted while waiting.
		 *
		 * @example
		 * const window = createWindow("Login");
		 * window.addInput("user");
		 * window.addInput("pass", "", true);
		 * window.addButton("ok", "Connect");
		 * window.show();
		 * while (true) {
		 * 	const evt = window.waitEvent();
		 * 	if (evt === null || evt.type === "close") break;
		 * 	if (evt.id === "ok") console.log("User: " + evt.values["user"]);
		 * }
		 * window.close();
		 * @targetName wait_event
		 */
		waitEvent(): GreyHack.WindowEventType | null;
	}

	interface WindowContainer extends WindowBase, ColorableWidget, RemovableWidget, HideableWidget {
		classID: "container";
	}

	interface WindowBase {
		/**
		 * Adds a button and returns its widget
		 *
		 *  When the player presses it, the program receives a click event with the id of the button.
		 * @targetName add_button
		 */
		addButton(id: string, text?: string): ButtonWidget;

		/**
		 * Adds a checkbox with a caption and returns its widget. Its value is true when it is checked and false when it is not.
		 *
		 * When the player toggles it, the program receives a change event with the id of the checkbox.
		 * @targetName add_checkbox
		 */
		addCheckbox(id: string, text?: string, value?: boolean): CheckBoxWidget;

		/**
		 * Adds a container that stacks its widgets from top to bottom and returns it.
		 *
		 * The container has the same `add` methods as the window. Inside a row it is used to build columns.
		 * @targetName add_column
		 */
		addColumn(id: string): WindowContainer;

		/**
		 * Adds a dropdown and returns its widget.
		 *
		 * Items is an array with up to 100 options, each one a string of at most 64 characters.
		 *
		 * Its value is the index of the selected option, starting at 0. When the player chooses an option, the program receives a change event with the id of the dropdown.
		 * @targetName add_dropdown
		 */
		addDropdown(id: string, items?: string[], value?: number): DropdownWidget;

		/**
		 * Adds a single-line text field and returns its widget.
		 *
		 * The content is limited to 256 characters and cannot contain line breaks. Pressing enter in the field sends a submit event with the id of the field.
		 *
		 * The text typed by the player is obtained with `waitEvent` or `pollEvent`. The object they return includes in values the content of every field, indexed by its id. The text can also be read with the `getValue` method of the field.
		 *
		 * If isPassword is true, the content is masked with asterisks.
		 * @targetName add_input
		 */
		addInput(id: string, value?: string, isPassword?: boolean): InputWidget;

		/**
		 * Adds a text label and returns its widget. The text accepts the same rich text tags as print and is limited to 4000 characters.
		 * @targetName add_label
		 */
		addLabel(id: string, text?: string): LabelWidget;

		/**
		 * Adds a list of selectable rows and returns its widget.
		 *
		 * Its value is the index of the selected row, or -1 if no row is selected. When the player selects or deselects a row, the program receives a change event with the id of the list.
		 * @param id The id of the widget
		 * @param items An array with up to 100 items, each one a string of at most 64 characters. The lists of a window cannot add up to more than 400 rows in total.
		 * @param value Sets the initial value of the list (i.e. its selected row)
		 * @param rows The number of rows the list shows at once and sets its height. It accepts from 3 to 20, and a value outside that range is adjusted to the nearest limit. When there are more rows than can be displayed, scrolling is enabled.
		 * @targetName add_list
		 */
		addList(id: string, items?: string[], value?: number, rows?: number): ListWidget;

		/**
		 * Adds a progress bar and returns its widget.
		 *
		 * Its value goes from 0 (empty) to 1 (full). Only the program can change it, with {@link GreyHack.ValueWidget.setValue setValue}.
		 * @targetName add_progress
		 */
		addProgress(id: string, value?: number): ProgressWidget;

		/**
		 * Adds a container that stacks its widgets from left to right and returns it.
		 *
		 * The container has the same `add` methods as the window, so containers can be nested.
		 * @targetName add_row
		 */
		addRow(id: string): WindowContainer;

		/**
		 * Adds a multi-line text area and returns its widget.
		 *
		 * The content is limited to 2000 characters and can contain line breaks.
		 *
		 * Pressing enter inserts a line break and sends no event. The text typed by the player is obtained with `waitEvent` or `pollEvent` when the event of another widget arrives, or with the `getValue` method of the text area.
		 * @param id The id of the widget
		 * @param value The initial value given to the text area
		 * @param rows Sets the visible lines, between 3 and 20
		 * @example
		 * const window = createWindow("Note", 320, 240);
		 * const note = window.addTextArea("note", "First line" + char(10) + "Second line");
		 * window.addButton("save", "Save");
		 * window.show();
		 * while (true) {
		 * 	const evt = window.waitEvent();
		 * 	if (evt === null || evt.type === "close") break;
		 * 	if (evt.id === "save") console.log(evt.values["note"]);
		 * }
		 * window.close();
		 * @targetName add_textarea
		 */
		addTextArea(id: string, value?: string, rows?: number): TextAreaWidget;
	}
}
