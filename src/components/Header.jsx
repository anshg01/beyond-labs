import { Outlet } from "react-router";

const Header = () => {
  return (
    <>
      <h1>Beyond Labs</h1>
      <Outlet />
    </>
  );
};

export default Header;
