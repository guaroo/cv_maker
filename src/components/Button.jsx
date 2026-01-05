function Button({color, text, handleClick, hidden}) {
    const style = {
        backgroundColor: color,
        width: '100px',
        textAlign: 'center',
        padding: '10px',
        margin: '5px',
    }
    return <button style={style} onClick={handleClick} hidden={hidden}>{text}</button>;
}

export default Button;