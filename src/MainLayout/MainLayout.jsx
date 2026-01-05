import React from "react";
import Navber from "../Components/Navber/Navber";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer/Footer";
import Loader from "../Components/Loader/Loader";

const MainLayout = () => {
  const navigation = useNavigation();
  console.log(navigation.state);

  return (
    <div className="flex flex-col h-screen">
      <header>
        <Navber></Navber>
        
      </header>
      {navigation.state === "loading" ? (
        <Loader></Loader>
      ) : (
        <main className="w-11/12 mx-auto flex-1 ">
          <Outlet></Outlet>
        </main>
      )}

      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default MainLayout;
