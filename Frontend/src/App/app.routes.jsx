import {createBrowserRouter} from "react-router"
import Home from "../Pages/Home"

export const routes = createBrowserRouter([

    {
        path: "/",
        element: <Home />
    }
    
])