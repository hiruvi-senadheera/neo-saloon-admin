"use client";

import { useState } from "react";

export default function UseStateLesson() {

    const [light, setLight] = useState("On");
    return(
        <div>

        <div>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={
          ()=>{
            if(light === "On"){
              setLight("Off");
            }else{
              setLight("On");
            }
          }
        }>
          Switch
        </button>
      </div>

      <div>
        <p>
          {light}
        </p>
      </div>
      </div>
    )
}