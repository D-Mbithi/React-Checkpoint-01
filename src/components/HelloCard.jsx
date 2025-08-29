function HelloCard(props) {
    const name = props.name || "There";
    return (
        <>
            <div className="w-full bg-gray-200 rounded-lg p-4 shadow-md mt-5 flex items-center">
                {props.name && (
                    <img className="w-10 h-10 rounded-full mr-4" src="https://v1.tailwindcss.com/img/jonathan.jpg" alt="Avatar of Jonathan Reinink"/>
                )}
                <h2>Hello, {name}</h2>
            </div>
        </>
    )
}

export default HelloCard;