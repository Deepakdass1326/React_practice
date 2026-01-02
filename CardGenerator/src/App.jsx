import React, { useState } from "react";
import Card from "./assets/components/Card";

const App = () => {
  const [username, setUsername] = useState("");
  const [userRole, setUserRole] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userDesc, setUserDesc] = useState("");
  const [allUsers, setAllUsers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...allUsers];
    oldUsers.push({ username, userRole, userEmail, userDesc });

    console.log(oldUsers);

    setAllUsers(oldUsers);

    setUserDesc("");
    setUserEmail("");
    setUserRole("");
    setUsername("");
  };

  const RemoverUser = (idx) => {
    const copyUsers = [...allUsers];
    copyUsers.splice(idx, 1);

    setAllUsers(copyUsers);
  };

  return (
    <div className="h-screen bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="p2 flex flex-wrap justify-center"
      >
        <input
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          className=" font-semibold text-xl border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter your name"
        />

        <input
          value={userEmail}
          onChange={(e) => {
            setUserEmail(e.target.value);
          }}
          className=" font-semibold text-xl border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter your Email"
        />

        <input
          value={userRole}
          onChange={(e) => {
            setUserRole(e.target.value);
          }}
          className=" font-semibold text-xl border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter your Role"
        />

        <input
          value={userDesc}
          onChange={(e) => {
            setUserDesc(e.target.value);
          }}
          className=" font-semibold text-xl border-2 px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter your Discription"
        />

        <button className="px-5 py-2 bg-emerald-500 rounded m-2 w-[90%] active:scale-90  cursor-pointer">
          Create User
        </button>
      </form>

      <div className=" m-4 px-4 py-10 flex flex-wrap gap-3.5 ">
        {allUsers.map((elem, idx) => {
          return <Card  idx = {idx} elem={elem} RemoverUser = {RemoverUser}/>
        })}
      </div>
    </div>
  );
};

export default App;
