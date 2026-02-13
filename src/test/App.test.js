import { fireEvent, logRoles, render, screen } from "@testing-library/react";
import App from "../App";

test("renders learn react link", () => {
	render(<App />);
	const linkElement = screen.getByText(/my first test case/); //case sensitive
	const linkElement2 = screen.getByText(/My second test case/i); // case insensitive
	const imgTitle = screen.getByTitle(/random image/i);
	const imageElement = screen.getByRole("img");
	expect(linkElement).toBeInTheDocument();
	expect(linkElement2).toBeInTheDocument();
	expect(imgTitle).toBeInTheDocument();
	expect(imageElement).toBeInTheDocument();
});

test("getBy Text", () => {
	render(<App />);
	const pTag = screen.getByText(/my first test case/);
	expect(pTag).toBeInTheDocument();
	expect(pTag.textContent).toContain("my fir");
	expect(pTag).toHaveClass("pTag");
	expect(pTag).toHaveAttribute("class", "pTag");
});

test("getByDisplayValue for input type email by fireEvent", () => {
	const email = "ankit@gmail.com";
	render(<App />);
	const emailInput = screen.getByRole("textbox", { name: /email/i });
	fireEvent.change(emailInput, { target: { value: email } });
	expect(emailInput).toBeInTheDocument();
	expect(emailInput).toHaveDisplayValue(email);
});

test("getByAltText for image", () => {
	const { container, debug } = render(<App />);
	//	debug();
	//logRoles(container);
	const imageElement = screen.getByAltText(/random photo/i);
	expect(imageElement).toBeInTheDocument();
	expect(imageElement).toHaveAttribute("src", "https://picsum.photos/200");
});

test("findBy text", async () => {
	render(<App />);
	const div = await screen.findByText("resolve", {}, { timeout: 2000 });
	expect(div).toBeInTheDocument();
});
