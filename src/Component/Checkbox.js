import { Fragment } from "react";
export default function Checkbox() {
	const fruits = ["Apple", "Orange", "Grapes", "Banana"];
	return (
		<div>
			{fruits.map((fruit, index) => (
				<Fragment key={fruit}>
					<input aria-label={fruit} defaultValue={fruit} type='checkBox' />
					<label>{fruit}</label>
					<br />
				</Fragment>
			))}
		</div>
	);
}
