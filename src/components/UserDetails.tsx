interface UserDetailsPropsType {
    name: string;
    age: number;
    id: number;
    isAdmin: boolean;
}

const UserDetails = ({name, age, id, isAdmin}: UserDetailsPropsType) => {
    return (
        <div
            className='border border-solid border-red-50 rounded-xl p-4 m-4 shadow-[0_0_25px_0_grey]'
        // style={{ 
        //     border: '1px solid red',
        //     borderRadius: '10px',
        //     padding: '5px 20px',
        //     margin: '5px',
        //     boxShadow: '0 0 25px 0 grey',
        //     }}
            >
            <h1>Name : {name}</h1>
            <h3>Age : {age}</h3>
            <h3>ID : {id}</h3>
            <h3>ADMIN : {isAdmin ? "ADMIN" : "USER"}</h3>
        </div>
    );
}

export default UserDetails