import { Outlet } from "react-router";

const Header = () => {
  return (
    <>
      <h1>Beyond Labs: Multi Step Form</h1>
      <Outlet />
    </>
  );
};

export default Header;
