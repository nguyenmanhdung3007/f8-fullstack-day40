import paths from "./configs/paths";
import Home from "./pages/Home";
import PostsList from "./pages/PostsList";
import UsersList from "./pages/UsersList";

const routes = [
  { path: paths.home, component: Home },
  { path: paths.postsList, component: PostsList },
  { path: paths.usersList, component: UsersList },
];

export default routes;
