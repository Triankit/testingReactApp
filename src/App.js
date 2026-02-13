import { useEffect, useState } from "react";
import "./App.css";
import Input from "./Component/Input";
import Checkbox from "./Component/Checkbox";
import DropDown from "./Component/DropDown";

function App() {
	const [email, setEmail] = useState("");
	const [data, setData] = useState("Unit Testing");
	const [expand, setExpand] = useState("Expand All");
	const [timeData, setTimeData] = useState("pending");

	useEffect(() => {
		const timer = setTimeout(() => {
			setTimeData("resolve");
		}, 1000);

		return () => clearTimeout(timer); // Cleanup
	}, []);
	return (
		<div className='App'>
			<p className='pTag'>my first test case</p>
			<p>my second test case</p>
			<p>{data}</p>
			<img
				src='https://picsum.photos/200'
				alt='random photo'
				title='random image'
			/>
			<br />
			<Input
				placeholder='Enter your name'
				style={{ margin: "10px" }}
				name='userName'
				aria-label='userName'
			/>
			<br />
			<Input
				type='email'
				aria-label='email'
				placeholder='Enter your email'
				name='email'
				value={email}
				onChange={(e) => setEmail(e.target.value)}
				style={{ margin: "10px" }}
			/>
			<button type='submit' onClick={() => setData("Testing click event")}>
				Submit
			</button>
			<Checkbox />
			<br />
			<DropDown />
			<button
				onClick={() =>
					setExpand((prevState) =>
						prevState === "Expand All" ? "Collapse All" : "Expand All",
					)
				}
			>
				{expand}
			</button>
			<button onClick={() => setData("User Event")}>Reset</button>
			<div>{timeData}</div>
		</div>
	);
}

export default App;
