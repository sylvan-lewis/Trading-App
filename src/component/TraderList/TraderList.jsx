import { useState, useEffect } from "react";
import { Table, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import TraderListData from "./TraderListData.json";
import "./TraderList.css";

function TraderList() {
  const [dataSource, setDataSource] = useState([]);

  useEffect(() => {
    setDataSource(TraderListData);
  }, []);

  const handleDelete = (id) => {
    setDataSource((prev) => prev.filter((trader) => trader.id !== id));
  };

  const columns = [
    {
      title: "First Name",
      dataIndex: "firstName",
      key: "firstName",
    },
    {
      title: "Last Name",
      dataIndex: "lastName",
      key: "lastName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Date of Birth",
      dataIndex: "dob",
      key: "dob",
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button
          danger
          type="text"
          icon={<DeleteOutlined />}
          onClick={() => handleDelete(record.id)}
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="trader-list">
      <Table dataSource={dataSource} columns={columns} pagination={false} />
    </div>
  );
}

export default TraderList;