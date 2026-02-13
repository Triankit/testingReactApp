import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import App from "../App";

test("renders learn react link", () => {
	render(<App />);
	const btn = screen.getByRole("button", { name: /submit/i });
	fireEvent.click(btn);
	expect(screen.getByText(/Testing click event/i)).toBeInTheDocument();
});

test("expand collapse button", () => {
	render(<App />);

	// Option A: Select by exact text
	const button = screen.getByRole("button", { name: /expand all/i });
	expect(button).toBeInTheDocument();
	fireEvent.click(button);
	const button2 = screen.getByRole("button", { name: /collapse all/i });
	expect(button2).toBeInTheDocument();
	expect(button2).not.toHaveTextContent(/expand all/i);
});

test("testing userEvent click for button", async () => {
	userEvent.setup();
	render(<App />);
	const btn = screen.getByRole("button", { name: "Reset" });
	await userEvent.click(btn);
	const userEventTesting = screen.getByText("User Event");
	expect(userEventTesting).toBeInTheDocument();
});
