import { Link } from "react-router-dom";
import { Table, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import "./TraderList.css";

function TraderList({ dataSource, onTraderDeleteClick }) {
  const columns = [
    {
      title: "First Name",
      dataIndex: "firstName",
      key: "firstName",
      render: (text, record) => <Link to={`/trader/${record.id}`}>{text}</Link>,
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
          onClick={() => onTraderDeleteClick(record.id)}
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