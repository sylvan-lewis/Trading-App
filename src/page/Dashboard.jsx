import { useState, useEffect } from "react";
import axios from "axios";
import { Button, Modal, Form, Input, DatePicker, message } from "antd";
import TraderList from "../component/TraderList/TraderList";
import TraderListData from "../component/TraderList/TraderListData.json";
import { tradersUrl, createTraderUrl, deleteTraderUrl } from "../util/constant";

function Dashboard() {
  const [traders, setTraders] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // 1. GET - Fetch all traders on mount
  const getTraders = async () => {
    try {
      const response = await axios.get(tradersUrl);
      const formatted = response.data.map((t) => ({ ...t, key: String(t.id) }));
      setTraders(formatted);
    } catch (error) {
      console.warn("Backend not reachable, loading mock traders:", error.message);
      setTraders(TraderListData);
    }
  };

  useEffect(() => {
    getTraders();
  }, []);

  // 2. DELETE - Remove a trader
  const onTraderDelete = async (id) => {
    try {
      await axios.delete(`${deleteTraderUrl}/${id}`);
      message.success("Trader deleted");
    } catch (error) {
      console.warn("Backend not reachable, deleting locally:", error.message);
    }
    setTraders((prev) => prev.filter((trader) => trader.id !== id));
  };

  // 3. POST - Create a new trader
const handleAddTrader = async (values) => {
    const newTrader = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      dob: values.dob.format("YYYY-MM-DD"),
      country: values.country.trim(),
    };

    try {
      const response = await axios.post(createTraderUrl, newTrader);
      const saved = { ...response.data, key: String(response.data.id) };
      setTraders((prev) => [...prev, saved]);
      message.success("Trader created");
    } catch (error) {
      console.warn("Backend not reachable, adding locally:", error.message);
      const newId = traders.length ? Math.max(...traders.map((t) => t.id)) + 1 : 1;
      setTraders((prev) => [...prev, { ...newTrader, id: newId, key: String(newId) }]);
    }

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
        onOk={() => {
          form
            .validateFields()
            .then((values) => {
              handleAddTrader(values);
            })
            .catch((info) => {
              console.warn("Validate Failed:", info);
            });
        }}
        okText="Submit"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[
              { required: true, whitespace: true, message: "First name is required" },
            ]}
          >
            <Input placeholder="Jane" />
          </Form.Item>
          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[
              { required: true, whitespace: true, message: "Last name is required" },
            ]}
          >
            <Input placeholder="Doe" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Please enter a valid email address" },
            ]}
          >
            <Input placeholder="jane.doe@example.com" />
          </Form.Item>
          <Form.Item
            name="dob"
            label="Date of Birth"
            rules={[
              { required: true, message: "Date of birth is required" },
            ]}
          >
            <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item
            name="country"
            label="Country"
            rules={[
              { required: true, whitespace: true, message: "Country is required" },
            ]}
          >
            <Input placeholder="Canada" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default Dashboard;