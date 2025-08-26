import Login from "../auth/Login";
import Register from "../auth/Register";
import Movie from "../components/pages/moive/Movie";
import Search from "../components/pages/search/Search";
import Series from "../components/pages/Series";
import TVShow from "../components/pages/tvShow/TVShow";
import ActorDetail from "../details/cast/actorDetail/ActorDetail";
import DetailPage from "../details/DetailPage";
import Home from "../home/Home";

export const routes = [
  {
    link: "/",
    element: <Home />,
  },
  {
    link: "/movie",
    element: <Movie />,
  },
  {
    link: "/tvshow",
    element: <TVShow />,
  },
  {
    link: "/series",
    element: <Series />,
  },
  {
    link: "/movie/:id",
    element: <DetailPage />,
  },
  {
    link: "/tv/:id",
    element: <DetailPage />,
  },
  {
    link: "/actor/:id",
    element: <ActorDetail />,
  },
  {
    link: "/search/:movieName",
    element: <Search />,
  },
];
export const authRoutes = [
  {
    link: "/login",
    element: <Login />,
  },
  {
    link: "/register",
    element: <Register />,
  },
];
