import { screen, render } from "@testing-library/react";
import DropDown from "../Component/DropDown"; // Test DropDown directly

test("dropdown contains all fruit options", () => {
	const fruits = ["Apple", "Orange", "Grapes", "Banana"];
	render(<DropDown />);

	// Test dropdown exists
	const dropdownElement = screen.getByRole("combobox");
	expect(dropdownElement).toBeInTheDocument();

	// Test all options exist
	const options = screen.getAllByRole("option");
	expect(options).toHaveLength(fruits.length);

	// Test each option text
	fruits.forEach((fruit, index) => {
		expect(options[index]).toHaveTextContent(fruit);
		expect(options[index]).toHaveValue(fruit);
	});

	// OR test by getting each option individually
	fruits.forEach((fruit) => {
		const option = screen.getByRole("option", { name: fruit });
		expect(option).toBeInTheDocument();
		expect(option).toHaveValue(fruit);
	});
});
