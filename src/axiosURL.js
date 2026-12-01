// Documentation: https://www.npmjs.com/package/react-axios
// used for handling http requests
import axios from "axios"

// point to server for HTTP Requests
const instance = axios.create({baseURL:"http://localhost:3100"});

export default instance;