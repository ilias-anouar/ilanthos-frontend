import React from "react";
import {
  DeleteOutlined,
  DownOutlined,
  PlusOutlined,
  ReloadOutlined,
  CaretRightOutlined,
} from "@ant-design/icons";
import { Badge, Card, Dropdown, Space, Table, Button, Popconfirm } from "antd";

const items = [
  { key: "1", label: "Action 1" },
  { key: "2", label: "Action 2" },
];

const expandDataSource = Array.from({ length: 3 }).map((_, i) => ({
  key: i.toString(),
  date: "2014-12-24 23:12:00",
  name: "This is production name",
  upgradeNum: "Upgraded: 56",
}));

const dataSource = Array.from({ length: 3 }).map((_, i) => ({
  key: i.toString(),
  name: "Screen",
  platform: "iOS",
  version: "10.3.4.5654",
  upgradeNum: 500,
  creator: "Jack",
  createdAt: "2014-12-24 23:12:00",
}));

const expandColumns = [
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Name", dataIndex: "name", key: "name" },
  {
    title: "Status",
    key: "state",
    render: () => <Badge status="success" text="Finished" />,
  },
  { title: "Upgrade Status", dataIndex: "upgradeNum", key: "upgradeNum" },
  {
    title: "Action",
    key: "operation",
    render: () => (
      <Space size="middle">
        <a href="/">Pause</a>
        <a href="/">Stop</a>
        <Dropdown menu={{ items }}>
          <a href="/">
            More <DownOutlined />
          </a>
        </Dropdown>
      </Space>
    ),
  },
];

const columns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Platform", dataIndex: "platform", key: "platform" },
  { title: "Version", dataIndex: "version", key: "version" },
  { title: "Upgraded", dataIndex: "upgradeNum", key: "upgradeNum" },
  { title: "Creator", dataIndex: "creator", key: "creator" },
  { title: "Date", dataIndex: "createdAt", key: "createdAt" },
  {
    title: "Action",
    key: "operation",
    render: () => (
      <Button
        shape="circle"
        icon={<CaretRightOutlined />}
        aria-label="Start process"
        variant="dashed"
        color="green"
        onClick={() => console.log("Start process")}
      />
    ),
  },
];

const expandedRowRender = () => (
  <Table
    columns={expandColumns}
    dataSource={expandDataSource}
    pagination={false}
  />
);

function processes() {
  return (
    <Card
      variant="borderless"
      title="Processes"
      extra={
        <Space>
          <Button
            type="primary"
            onClick={() => console.log("Add process")}
            aria-label="Add process"
            icon={<PlusOutlined />}
          >
            Add
          </Button>

          <Button
            danger
            onClick={() => console.log("Delete selected processes")}
            aria-label="Delete processes"
            icon={<DeleteOutlined />}
          >
            Delete
          </Button>

          <Popconfirm
            title="Are you sure you want to restart the selected process(es)?"
            onConfirm={() => console.log("Restart confirmed")}
            okText="Yes"
            cancelText="No"
          >
            <Button aria-label="Restart processes" icon={<ReloadOutlined />}>
              Restart
            </Button>
          </Popconfirm>
        </Space>
      }
    >
      <Table
        columns={columns}
        expandable={{ expandedRowRender }}
        dataSource={dataSource}
        size="small"
      />
    </Card>
  );
}

export default processes;
