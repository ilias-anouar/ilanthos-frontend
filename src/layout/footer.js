import React from "react";
import { Layout } from "antd";

const { Footer } = Layout;

function FooterComp() {
  return (
    <Footer style={{ textAlign: "center" }}>
      <a href="/" style={{ color: "blue", fontFamily: "monospace" }}>
        ILANTHOS
      </a>{" "}
      ©{new Date().getFullYear()} Created by{" "}
      <a
        href="https://github.com/ilias-anouar"
        style={{
          color: "red",
        }}
        rel="noreferrer"
        target="_blank"
      >
        ILAN
      </a>
    </Footer>
  );
}

export default FooterComp;
