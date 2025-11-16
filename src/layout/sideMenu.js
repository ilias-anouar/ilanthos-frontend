import React, { useState } from "react";
import {
  DesktopOutlined,
  FolderOutlined,
  PieChartOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

import { Image, Layout, Menu } from "antd";

const { Sider } = Layout;

function getItem(label, key, icon, children) {
  return {
    key,
    icon,
    children,
    label,
  };
}

const items = [
  getItem(<Link to="/">Processes</Link>, "dashboard", <DesktopOutlined />),
  getItem(<Link to="/lists">Lists</Link>, "lists", <FolderOutlined />),
  getItem(<Link to="/states">States</Link>, "stats", <PieChartOutlined />),
  // getItem("User", "sub1", <UserOutlined />, [
  //   getItem("Tom", "3"),
  //   getItem("Bill", "4"),
  //   getItem("Alex", "5"),
  // ]),
  // getItem("Team", "sub2", <TeamOutlined />, [
  //   getItem("Team 1", "6"),
  //   getItem("Team 2", "8"),
  // ]),
  // getItem("Files", "9", <FileOutlined />),
];

const SideMenu = () => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
    >
      {/* <Avatar size={"large"} src={logo}></Avatar> */}
      <Image preview={false} src={logo} />
      <Menu
        // style={{
        //   alignContent: "center",
        //   justifyContent: "center",
        //   alignItems: "center",
        // }}
        theme="dark"
        defaultSelectedKeys={["dashboard"]}
        mode="inline"
        items={items}
      />
    </Sider>
  );
};
export default SideMenu;
