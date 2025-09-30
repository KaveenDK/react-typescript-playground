const MySecondComponent = (props: any) => {
    return (
        //empty brackets
        <>
            {props.children}
            <h4>{props.hello}</h4>
            <h4>{props.name}</h4>
            <h2>This is second Component 🙌</h2>
            <p>hi</p>
            <hr />
        </>
    )
}

export default MySecondComponent