import { fireEvent, render, screen } from "@testing-library/react";
import App from "../App";

test("render input element", () => {
	render(<App />);
	const inputElement = screen.getByRole("textbox", { name: "userName" });
	const inputElement2 = screen.getByPlaceholderText(/enter your name/i);
	expect(inputElement).toBeInTheDocument();
	expect(inputElement2).toHaveAttribute("name", "userName");
	expect(inputElement2).toHaveAttribute("type", "text");
	expect(inputElement2).toHaveAttribute("placeholder", "Enter your name");
	expect(inputElement2).toHaveAttribute("style", "margin: 10px;");
});

test("render email input element for change event", () => {
	render(<App />);
	const emailInputElement = screen.getByRole("textbox", { name: "email" });
	fireEvent.change(emailInputElement, {
		target: { value: "test@example.com" },
	});
	expect(emailInputElement).toBeInTheDocument();
	expect(emailInputElement.value).toBe("test@example.com");
	expect(emailInputElement).toHaveValue("test@example.com");
});
