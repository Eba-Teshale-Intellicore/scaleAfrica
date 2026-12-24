"use client";

import Snowfall from "react-snowfall";

export default function Login() {
  return (
    <div>
      <Snowfall
            color="#FA6518"
            snowflakeCount={100}
            speed={[0.5, 2]}
            wind={[-0.5, 2]}
            radius={[0.5, 3]}
          />
      <div>
        <h2>i am main page</h2>
      </div>
    </div>
  )
}
