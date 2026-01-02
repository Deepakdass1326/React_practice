import React from 'react'

const Card = (props) => {
  return (
    <div
              key={props.idx}
              className="w-[23vw] rounded-xl py-5 px-8 text-center flex flex-col items-center  bg-white text-black"
            >
              <img
                className=" h-24 w-24 rounded-full object-cover  "
                src="https://i.pinimg.com/736x/54/1d/bf/541dbfb933a453c12374910fe6f01606.jpg"
              />
              <h1 className="text-2xl font-bold">{props.elem.username}</h1>
              <h4 className="text-lg text-blue-500 font-semibold my-2">
                {props.elem.userRole}
              </h4>
              <p className="text-sm font-medium leading-tight">
                {" "}
                {props.elem.userDesc}
              </p>

              <button
                onClick={() => {
                  props.RemoverUser(props.idx);
                }}
                className="px-4 py-2 rounded text-xs bg-red-900 text-white font-semibold mt-3 active:scale-90 cursor-pointer"
              >
                Remove
              </button>
            </div>
          
  )
}

export default Card
