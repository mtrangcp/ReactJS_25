import { createBrowserRouter } from "react-router-dom";
import Contact from "../pages/Contact";
import About from "../pages/About";
import NotFounf from "../pages/NotFounf";
import Login from "../components/Login";
import Register from "../components/Register";
// import Product from "../pages/Product";
// import Detail from "../pages/Detail";
import Header from "../components/Header";
import CustomLink from "../pages/CustomLink";
import HomePage from "../pages/HomePage";
import ListUser from "../components/ListUser";
import UserDetail from "../components/UserDeatail";
import Home from "../pages/Home";

export const routers = createBrowserRouter([
  { path: "/", element: <Header></Header> },
  { path: "/home", element: <Home></Home> },
  { path: "/contact", element: <Contact></Contact> },
  { path: "/about", element: <About></About> },
  { path: "/login", element: <Login></Login> },
  { path: "/register", element: <Register></Register> },
  // // { path: "/product", element: <Product></Product> },
  // // { path: "/detail", element: <Detail></Detail> },
  { path: "/product", element: <Header></Header> },
  { path: "/detail", element: <Header></Header> },
  { path: "*", element: <NotFounf></NotFounf> },

  { path: "/", element: <CustomLink></CustomLink> },
  { path: "/home-page", element: <HomePage /> },

  { path: "/listUser", element: <ListUser /> },
  { path: "/detailUser/:id", element: <UserDetail /> },
]);
