import paths from "@/configs/paths";
import { Link, Router } from "react-router";

function Home() {
  return (
    <div className="flex justify-center items-center flex-col mt-5">
      <h1 className="font-bold">HomePage</h1>
      <ul className="flex gap-1 flex-col ">
        <li className="p-1 hover:bg-amber-200 rounded-xl">
          <Link to={paths.postsList}>Xem posts</Link>
        </li>
        <li className="p-1 hover:bg-amber-200 rounded-xl">
          <Link to={paths.usersList}>Xem users</Link>
        </li>
      </ul>
    </div>
  );
}

export default Home;
