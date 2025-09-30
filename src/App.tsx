// // // import MyClassComponent from './components/ClassComponent';
// // // import MyFirstComponent from './components/MyFirstComponents';
// // // import MySecondComponent from './components/MySecondComponents';
// // // import MyThirdComponent from './components/ThirdComponent';

// // // const App = ()=> {
// // //     let value = "KaveeN"
// // //     return (
// // //         <div>
// // //             <h1>{value}!</h1>
// // //             <h1>Hello, {value ? value : "React"}</h1>
// // //             {value ? (
// // //                 <>
// // //                     <h2>Welcome, {value}!</h2>
// // //                     <h4>😊</h4>
// // //                 </>
// // //             ) : (
// // //                 <h3>No value</h3>
// // //             )}
// // //             <MyFirstComponent />
// // //             <MySecondComponent>
// // //                 <h4>I am default props</h4>
// // //             </MySecondComponent>
// // //             <MySecondComponent
// // //             hello="hi">
// // //                 <h6>GDSE 72</h6>
// // //             </MySecondComponent>
// // //             <MySecondComponent 
// // //             name="KaveeN DK"
// // //             hello="customize props" />
// // //             <MySecondComponent>
// // //                 <h4 className=''
// // //                 style={{ backgroundColor: 'blue', fontSize: '18px' 
// // //                 }}>This is default props
// // //                 </h4>
// // //             </MySecondComponent>
// // //             <MyClassComponent />
// // //             <MyThirdComponent />
// // //         </div>
// // //     )
// // // }

// // // export default App


// // //------------------------------------------------------------------------------------

// // import { dataList, userData } from './data/data-list';
// // import UserDetails from './components/UserDetails';
// // // import dataList from './data/data-list';

// // const App = () => {

// //     const newArr = dataList.map((data) => {
// //         return {
// //             name: data,
// //         };
// //     });

// //     console.log("Old Array : ", dataList);
// //     console.log("New Array : ", newArr);

// //     return (
// //         <div>
// //             <h1>Student List</h1>
// //             {
// //                 userData?.map((user, index) => (
// //                     <UserDetails
// //                     name = {user.name}
// //                     id = {user.id}
// //                     age = {user.age}
// //                     isAdmin = {user.isAdmin}
// //                     key = {index}
// //                     />
// //                 ))
// //             }

// //             <br />
// //             <h1>Names List</h1>
// //             <ul>
// //                 {dataList.map((name, index) => {
// //                     return <li key={index}>{name}</li>
// //                 })}
// //             </ul>
// //             <br />
// //         </div>
// //     );
// // }

// // export default App;

// //---------------------

// // import { useState } from "react"

// // const App = () => {
// //     // let count = 0
// //     // const [count, setCount] = useState(0)

// //     type User = {
// //         name: string;
// //         email: string;
// //         age: number;
// //     };

// //     const [userData, setUserData] = useState<User[]>([])

// //     let newData = {
// //         name: "",
// //         email: "",
// //         age: 0
// //     }

// //     setUserData((prev) => [...prev, newData])

// //     // + -> count ++
// //     // - -> count --
// //     // count 0

// //     // const onPlusButtonClick = () => {
// //     //     // count = count + 1
// //     //     // count ++
// //     //     setCount(count + 1)
// //     //     console.log(count)
// //     // }

// //     // const onMinusButtonClick = () => {
// //     //     // count = count - 1
// //     //     // count --
// //     //     setCount(count - 1)
// //     //     console.log(count)
// //     // }

// //     // const onResetButtonClick = () => {
// //     //     // count = 0
// //     //     setCount(0)
// //     //     console.log(count)
// //     // }

// //     // const handleButtonClick = (event : any) => {
// //     //     console.log("You clicked me 😒")
// //     //     event.target.textContent = "Ouch 😓"

// //     //     console.log(event.target)
// //     // }

// //     return (
// //         // <div>
// //         //     <h4>Count : {count}</h4>
// //         //     <div>
// //         //         <button className = "border border-black ,-2" onClick={onPlusButtonClick}>+</button>
// //         //         <button className = "border border-black ,-2" onClick={onResetButtonClick}>Reset</button>
// //         //         <button className = "border border-black ,-2" onClick={onMinusButtonClick}>-</button>
// //         //     </div>

// //         //     {/* <button className = "border border-black ,-2" onClick={handleButtonClick}>Click me 😘</button> */}
// //         //     {/* <button onClick={(event) => {}}>Click me</button>   */}
// //         //     {/* <button onClick={function (event) {}}>Click me</button>  */}
// //         // </div>

// //     )

// //     // return (
// //     //     <>
// //     //         {/* <button className = "border border-black ,-2" onClick={handleButtonClick}>Click me 😘</button> */}
// //     //         {/* <button onClick={(event) => {}}>Click me</button>   */}
// //     //         {/* <button onClick={function (event) {}}>Click me</button>  */}
// //     //     </>
// //     // )
// // }

// // export default App


// // ----------------------------------------

// import { useState } from "react"

// const App = () => {
//     const [userData, setUserData] = useState<any[]>([])

//     const [name, setName] = useState<string>("")
//     const [email, setEmail] = useState<string>("")
//     const [age, setAge] = useState<number>(0)

//     const handleSaveUser = (e: any) => {
//         if (!name || !email || !age) { 
//             return alert("Please fill all the fields 😒")
//         }
//         console.log(name, email, age)
//     }
//     // regex

//     // key: value
//     // name: name -> name
//     // const user = { name: name, email: email, age: age }

//     const user = { name, email, age }

//     setUserData((prev) => [...prev, user]) //updater funtion
//     // setUserData([...userData, user]) //update variable

//     setName("")
//     setEmail("")
//     setAge(0)

//     // type User = {
//     //     name: string;
//     //     email: string;
//     //     age: number;
//     // };

//     // const [userData, setUserData] = useState<User[]>([])

//     // let newData = {
//     //     name: "",
//     //     email: "",
//     //     age: 0
//     // }

//     // setUserData((prev) => [...prev, newData])

//     return (
//         <div>
//             <h1 className={"text-center text-5xl mt-5 font-bold"}>User Registration</h1>
//             <div className={"flex flex-col h-screen w-1/4 m-auto mt-5 items-center"}>
//                 <input value={name} onChange={(e) => setName(e.target.value)} placeholder={"Name"} type="text" className={"border-2 rounded-sm px-5 py-2 m-3"}/>
//                 <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={"Email"} type="text" className={"border-2 rounded-sm px-5 py-2 m-3"}/>
//                 <input value={age} onChange={(e) => setAge((Number(e.target.value)))} placeholder={"Age"} type="number" className={"border-2 rounded-sm px-5 py-2 m-3"}/>
//                 <p>{name} {email} {age}</p>
//                 <button onClick={handleSaveUser} className={"bg-black rounded-sm px-4 py-2 text-white cursor-pointer "}>Save</button>
//             </div>
//         </div>

//     );
// }

// export default App;

// -------------------------------------------------------------------------

// import './App.css'

// import { useState } from "react";

// function App() {

//     const [userData,setUserData] = useState<any>([])
//     const [name,setName] = useState<string>("")
//     const [email,setEmail] = useState<string>("")
//     const [age,setAge] = useState<number>(0)
//     // const [user,setuser] = useState({
//     //     name:"",
//     //     email:"",
//     //     age:""
//     // })

//     const handleSaveUser = (event:any) => {
//         // validation part

//         if (!name || !email || !age) {
//             alert("Please fill all the fields")
//             return;
//         }

//         const user = {
//             name,
//             email,
//             age
//         }

//         setUserData((prev) => {
//             return [...prev,user]
//         })
//           // 01. UPDATER FUNCTION


//         // setUserData([...userData,user]) // 02.  UPDATE USING VARIABLE



//         // RESET FIELD
//         setName("")
//         setEmail("")
//         setAge(0)
//     }


//     return (
//         <div>
//             <h1 className={"text-center text-5xl mt-5 font-bold"}>User Registration</h1>
//             <div className={"flex flex-col h-1/4 w-1/4 m-auto mt-5 items-center"}>
//                 <input value={name}
//                        onChange={(e) => setName(e.target.value)}
//                        placeholder={"Name"}
//                        type="text"
//                        className={"border-2 rounded-sm px-5 py-2 m-3"}/>


//                 <input value={email}
//                        onChange={(e) => setEmail(e.target.value)}
//                        placeholder={"Email"}
//                        type="email"
//                        className={"border-2 rounded-sm px-5 py-2 m-3"}/>


//                 <input
//                     value={age}
//                     onChange={(e) => setAge(Number(e.target.value))}
//                     placeholder={"Age"}
//                     type="number"
//                     className={"border-2 rounded-sm px-5 py-2 m-3"}/>


//                 <button onClick={handleSaveUser} className={"bg-black rounded-sm px-4 py-2 text-white cursor-pointer "}>Save</button>
//             </div>
//             <div>
//                 {
//                     userData?.map((user, index) => {
//                         return (
//                             <p key={index}>
//                                Name: {user.name} | Email: {user.email} | Age: {user.age}
//                             </p>
//                         );
//                     })
//                 }
//             </div>
//         </div>

//     );
// }

// export default App;

// -------------------------------------------------------------------------

import React from 'react';
import CompA from './components/CompA';

let data = "RAD"

const App = () => {
    return (
        <div>
            <h1>Welcome to React with TypeScript</h1>
            <CompA value={data} />
        </div>
    )
}

export default App;