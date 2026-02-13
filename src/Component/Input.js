const Input = ({
	type = "text",
	placeholder = "Enter something...",
	...props
}) => {
	return <input {...props} type={type} placeholder={placeholder} />;
};

export default Input;
