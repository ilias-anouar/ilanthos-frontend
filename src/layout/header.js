import { Dropdown, Avatar } from "antd";
import {  UserOutlined } from "@ant-design/icons";
import { Header } from "antd/es/layout/layout";

const HeaderComp = () => {
  return (
    <Header
      style={{
        display: "flex",
        justifyContent: "end",
        alignItems: "center",
      }}
    >
      <Dropdown
        overlayStyle={{
          width: 200, // proper dropdown width
        }}
        align={"center"}
        trigger={["click"]}
        menu={{
          items: [
            { key: "1", label: <span>Profile</span> },
            { type: "divider" },
            {
              key: "2",
              // logout as a full-width red text button with no icon
              label: (
                <button
                  type="button"
                  style={{
                    background: "transparent",
                    color: "red",
                    border: "none",
                    width: "100%",
                    textAlign: "left",
                    padding: "8px 12px",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              ),
            },
          ],
        }}
      >
        <Avatar style={{ cursor: "pointer" }} icon={<UserOutlined />} />
      </Dropdown>
    </Header>
  );
};
export default HeaderComp;
