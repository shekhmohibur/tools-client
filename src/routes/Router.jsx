const { createBrowserRouter } = require("react-router");
const { default: Home } = require("../pages/Home");

const Router = createBrowserRouter([
    {path:'/', Component:Home}
])
