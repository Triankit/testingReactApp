import { render, screen } from "@testing-library/react";
import TextBox from "../Component/TextBox";

test("render text box element", () => {
	render(<TextBox />);
	const inputElement = screen.getAllByRole("textbox");
	expect(inputElement.length).toBe(2);
});

test("get by label text", () => {
	render(<TextBox />);
	const inputElement = screen.getByLabelText("user-text");
	expect(inputElement).toBeInTheDocument();
});
