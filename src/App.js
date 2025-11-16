import { Layout } from "antd";
import SideMenu from "./layout/sideMenu";
import FooterComp from "./layout/footer";
import HeaderComp from "./layout/header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./componets/processes";
import Login from "./componets/login";
import Lists from "./componets/lists";
import States from "./componets/states";
import { Content } from "antd/es/layout/layout";

function App() {
  const [isAuth] = useState(true);
  return (
    <BrowserRouter>
      {isAuth ? null : <Login />}
      <Layout style={{ minHeight: "100vh" }} hasSider>
        <SideMenu />
        <Layout>
          <HeaderComp />
          <Content
            style={{
              margin: "24px 16px",
            }}
          >
            {/* Routes */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Lists" element={<Lists />} />
              <Route path="/States" element={<States />} />
            </Routes>
          </Content>
          <FooterComp />
        </Layout>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
