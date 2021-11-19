// example of async handler using async-await
// https://github.com/netlify/netlify-lambda/issues/43#issuecomment-444618311

import axios from "axios"

const API = "https://icanhazdadjoke.com/"

export async function handler(_event, _context) {
  try {
    const { data } = await axios.get(API, { headers: { Accept: "application/json" } })
    return {
      statusCode: 200,
      body: data.joke,
    }
  } catch (err) {
    return {
      statusCode: 422,
      body: String(err),
    }
  }
}

// export async function handler(event, context) {
//   try {
//     const { data } = await axios.get("https://icanhazdadjoke.com", {
//       headers: { Accept: "application/json" },
//     })
//     return {
//       statusCode: 200,
//       body: JSON.stringify({ msg: data.joke }),
//     }
//   } catch (err) {
//     console.log(err) // output to netlify function log
//     return {
//       statusCode: 500,
//       body: JSON.stringify({ msg: err.message }), // Could be a custom message or object i.e. JSON.stringify(err)
//     }
//   }
// }
