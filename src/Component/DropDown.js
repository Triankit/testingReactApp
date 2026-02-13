export default function DropDown() {
	const fruits = ["Apple", "Orange", "Grapes", "Banana"];
	return (
		<select>
			{fruits.map((fruit) => (
				<option key={fruit} value={fruit}>
					{fruit}
				</option>
			))}
		</select>
	);
}
