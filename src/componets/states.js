import React from "react";
import { Line } from "@ant-design/charts";
import { Pie } from "@ant-design/plots";
import { Card, Col, Row, Statistic } from "antd";
const States = () => {
  const configPie = {
    data: [
      { type: "Yahoo", value: 27 },
      { type: "Gmail", value: 25 },
      { type: "Aol", value: 18 },
      { type: "ATT", value: 15 },
      { type: "Hotmail", value: 10 },
    ],
    angleField: "value",
    colorField: "type",
    innerRadius: 0.6,
    height: 500,
    width: 500,
    label: {
      text: "type",
      style: {
        fontWeight: "bold",
      },
    },
    legend: {
      color: {
        title: false,
        position: "right",
        rowPadding: 5,
      },
    },
    annotations: [
      {
        type: "text",
        style: {
          text: "Isp States",
          x: "50%",
          y: "50%",
          textAlign: "center",
          fontSize: 40,
          fontWeight: "bold",
        },
      },
    ],
  };

  const data = [
    { year: "1991", value: 3 },
    { year: "1992", value: 4 },
    { year: "1993", value: 3.5 },
    { year: "1994", value: 5 },
    { year: "1995", value: 4.9 },
    { year: "1996", value: 6 },
    { year: "1997", value: 7 },
    { year: "1998", value: 9 },
    { year: "1999", value: 13 },
  ];

  const config = {
    data,
    height: 400,
    xField: "year",
    yField: "value",
    style: {
      lineWidth: 2,
    },
  };

  return (
    <>
      <Row>
        <Col span={24}>
          <Line {...config} />
        </Col>
      </Row>
      <Row>
        <Col span={12}>
          <Card>
            <Statistic
              title="Total Accounts Created"
              value={100} // Replace with the actual total number
              precision={0}
              valueStyle={{ fontSize: 24, fontWeight: "bold" }}
            />
          </Card>
        </Col>
        <Col span={12} style={{ marginTop: 20 }}>
          <Pie {...configPie} />
        </Col>
      </Row>
    </>
  );
};
export default States;
