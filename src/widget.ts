declare namespace GreyHack {
	type ButtonWidget = ToggleableWidget & TextWidget & ColorableWidget & BaseWidget;
	type CheckBoxWidget = ToggleableWidget & TextWidget & ValueWidget<boolean> & BaseWidget;
	type DropdownWidget = ToggleableWidget & ValueWidget<number> & ItemWidget & BaseWidget;
	type InputWidget = ToggleableWidget & ValueWidget<string> & BaseWidget;
	type LabelWidget = TextWidget & BaseWidget;
	type ListWidget = ToggleableWidget & ValueWidget<number> & ItemWidget & BaseWidget;
	type ProgressWidget = ValueWidget<number> & ColorableWidget & BaseWidget;
	type TextAreaWidget = ToggleableWidget & ValueWidget<string> & BaseWidget;

	interface ValueWidget<T extends string | boolean | number> {
		/**
		 * Returns the value the widget had in the last event received with `waitEvent` or `pollEvent`.
		 *
		 * Returns null if the widget has no value or the window is closed.
		 * @targetName get_value
		 */
		getValue(): T | null;

		/**
		 * Changes the value of the widget. The value it expects depends on the type of widget:
		 *
		 * - TextField: a string of up to 256 characters with no line breaks.
		 * - TextArea: a string of up to 2000 characters, which can contain line breaks.
		 * - Checkbox: true to check it or false to uncheck it.
		 * - Dropdown: the index of the option, starting at 0.
		 * - List: the index of the row, starting at 0, or -1 to leave it with no selection.
		 * - Progress bar: a number from 0 (empty) to 1 (full).
		 *
		 * Returns true, or null if the window is closed. Labels, buttons and containers have no value.
		 * @targetName set_value
		 */
		setValue(value: T): true | null;
	}

	interface TextWidget {
		/**
		 * Changes the text of a label, of a button or of the caption of a checkbox. The text is limited to 4000 characters.
		 *
		 * Returns true, or null if the window is closed
		 * @targetName set_text
		 */
		setText(text: string): true | null;
	}

	interface ColorableWidget {
		/**
		 * Changes the background color of a button, a row or a column, or the fill color of a progress bar.
		 *
		 * A button with its own color gets lighter when the mouse is over it and when it has the focus. The color of the button text does not change, to change it use color tags in the text itself. A row or a column with a color leaves a small margin between its edge and the widgets it contains.
		 *
		 * Returns true, or null if the window is closed. The other widgets do not accept a color.
		 *
		 * @param color A string with the format #RRGGBB, as in the color tags of rich text, and it does not accept transparency
		 * @example
		 * const window = createWindow("Backup", 300, 160);
		 * const bar = window.addProgress("bar", 0.3);
		 * bar.setColor("#C62828");
		 * const ok = window.addButton("ok", "Finish");
		 * ok.setColor("#2E7D32");
		 * window.show();
		 * while (true) {
		 * 	const evt = window.waitEvent();
		 * 	if (evt === null || evt.type === "close") break;
		 * 	if (evt.id === "ok") {
		 * 		bar.setValue(1);
		 * 		bar.setColor("#2E7D32");
		 * 	}
		 * }
		 * window.close();
		 * @targetName set_color
		 */
		setColor(color: string): true | null;
	}

	interface ToggleableWidget {
		/**
		 * Enables or disables the object.
		 *
		 * If disabled, it stays visible but dimmed, and the player cannot use it and the program stops receiving its events. Its value can still be read with `getValue`.
		 *
		 * Returns true, or null if the window is closed. Labels, progress bars and containers cannot be disabled.
		 * @example
		 * const window = createWindow("Confirm", 300, 160);
		 * window.addCheckbox("sure", "I am sure");
		 * const ok = window.addButton("ok", "Delete files");
		 * ok.setEnabled(false);
		 * window.show();
		 * while (true) {
		 * 	const evt = window.waitEvent();
		 * 	if (evt === null || evt.type === "close") break;
		 * 	if (evt.id === "sure") ok.setEnabled(!!evt.values["sure"]);
		 * }
		 * window.close();
		 * @targetName set_enabled
		 */
		setEnabled(enabled: boolean): true | null;
	}

	interface ItemWidget {
		/**
		 * Replaces the options of a dropdown or the rows of a list.
		 *
		 * If the selection is lost the dropdown goes back to its first option and the list is left with no row selected.
		 *
		 * Returns true, or null if the window is closed.
		 * @param items An array with up to 100 elements, each one a string of at most 64 characters.
		 * @targetName set_items
		 */
		setItems(items: string[]): true | null;
	}

	interface BaseWidget extends RemovableWidget, HideableWidget {
		classID: "widget";
	}

	interface RemovableWidget {
		/**
		 * Removes the widget from the window.
		 *
		 * If it is a row or a column, the widgets it contains are removed too. The id of every removed widget becomes available for a new one, and its methods return null from then on.
		 *
		 * Returns true, or null if the window is closed or the widget had already been removed.
		 * @example
		 * const window = createWindow("Tasks", 300, 240);
		 * window.addButton("add", "Add task");
		 * window.addButton("del", "Remove last");
		 * window.show();
		 * const tasks: GreyHack.Widget<string>[] = [];
		 * while (true) {
		 * 	const evt = window.waitEvent();
		 * 	if (evt === null || evt.type === "close") break;
		 * 	if (evt.id === "add") tasks.push(window.addLabel("task" + tasks.length, "Task " + (tasks.length + 1)));
		 * 	if (evt.id === "del" && tasks.length > 0) tasks.pop()!.remove();
		 * }
		 * window.close();
		 */
		remove(): true | null;
	}

	interface HideableWidget {
		/**
		 * Shows or hides the widget.
		 *
		 * If visible is false the widget is no longer shown and takes up no space, and the rest of the window is rearranged. When it is shown again it appears in the same place and with the same content. Hiding a row or a column also hides the widgets it contains. The program stops receiving the events of a hidden widget, but its value can still be read with `getValue`.
		 *
		 * Returns true, or null if the window is closed.
		 * @targetName set_visible
		 */
		setVisible(visible: boolean): true | null;
	}
}
