

export default function Title(props) {
    return (
        <div>
            <h1 className="text-md font-bold text-gray-900">
                {props.title}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
                {props.description}
            </p>
        </div>
    )
}