import { Table } from "antd";

function QuoteList({ dataSource, loading }) {
  const columns = [
    {
      title: "Ticker",
      dataIndex: "ticker",
      key: "ticker",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: "Last Price",
      dataIndex: "lastPrice",
      key: "lastPrice",
      render: (val) => `$${Number(val).toFixed(2)}`,
    },
    {
      title: "Bid Price",
      dataIndex: "bidPrice",
      key: "bidPrice",
      render: (val) => `$${Number(val).toFixed(2)}`,
    },
    {
      title: "Bid Size",
      dataIndex: "bidSize",
      key: "bidSize",
    },
    {
      title: "Ask Price",
      dataIndex: "askPrice",
      key: "askPrice",
      render: (val) => `$${Number(val).toFixed(2)}`,
    },
    {
      title: "Ask Size",
      dataIndex: "askSize",
      key: "askSize",
    },
  ];

  return (
    <Table
      dataSource={dataSource}
      columns={columns}
      loading={loading}
      pagination={false}
    />
  );
}

export default QuoteList;