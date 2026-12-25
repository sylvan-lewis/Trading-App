import { useState } from "react";
import { Button, Modal, Form, Input } from "antd";
import TraderList from "../component/TraderList/TraderList";
import TraderListData from "../component/TraderList/TraderListData.json";

function Dashboard() {
  const [traders, setTraders] = useState(TraderListData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const onTraderDelete = (id) => {
    setTraders((prev) => prev.filter((trader) => trader.id !== id));
  };

  const handleAddTrader = (values) => {
    const newId = traders.length ? Math.max(...traders.map((t) => t.id)) + 1 : 1;
    const newTrader = {
      key: String(newId),
      id: newId,
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      dob: values.dob,
      country: values.country,
    };
    setTraders((prev) => [...prev, newTrader]);
    form.resetFields();
    setIsModalOpen(false);
  };

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h1>Traders Dashboard</h1>
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          Add New Trader
        </Button>
      </div>

      <TraderList dataSource={traders} onTraderDeleteClick={onTraderDelete} />

      <Modal
        title="Add New Trader"
        open={isModalOpen}
        onCancel={() => {
          form.resetFields();
          setIsModalOpen(false);
        }}
        onOk={() => form.submit()}
        okText="Submit"
      >
        <Form form={form} layout="vertical" onFinish={handleAddTrader}>
          <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="dob" label="Date of Birth" rules={[{ required: true }]}>
            <Input placeholder="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item name="country" label="Country" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default Dashboard;