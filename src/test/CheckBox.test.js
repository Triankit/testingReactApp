import { render, screen } from "@testing-library/react";
import Checkbox from "../Component/Checkbox";

test("getByLabelText for checkbox", () => {
	const fruits = ["Apple", "Orange", "Grapes", "Banana"];
	render(<Checkbox />);

	fruits.forEach((fruit) => {
		const checkBox = screen.getByLabelText(fruit);
		expect(checkBox).toBeInTheDocument();
		expect(checkBox).toHaveAttribute("value", fruit);
	});
});

test("getAllByRole for checkbox", () => {
	const fruits = ["Apple", "Orange", "Grapes", "Banana"];
	render(<Checkbox />);
	const checkBoxes = screen.getAllByRole("checkbox");
	fruits.forEach((fruit, index) => {
		expect(checkBoxes[index]).toBeInTheDocument();
		expect(checkBoxes[index]).toHaveAttribute("value", fruit);
	});
});
