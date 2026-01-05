function Input({type, placeholder, id, value, onChange, disabled}) {
    return (
        <input type={type} placeholder={placeholder} id={id} value={value} onChange={onChange} disabled={disabled} />
    );
}

export default Input;