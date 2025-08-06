import { createBrowserRouter } from "react-router-dom";
import TestimonialF from "../components/testimonials/TestimonialF";
import List from "../components/testimonialsList/List";



const routing = createBrowserRouter([
    {
        path: '/',
        element: <TestimonialF/>
    },
    {
        path: 'form',
        element: <TestimonialF/>
    },
    {
        path: 'list',
        element: <List/>
    }
])

export default routing