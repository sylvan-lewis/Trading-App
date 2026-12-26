import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Card, Descriptions, Button, Modal, Form, InputNumber, Space, Tag, message } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import TraderListData from "../component/TraderList/TraderListData.json";
import { traderAccountUrl, depositFundsUrl, withdrawFundsUrl } from "../util/constant";

function TraderAccount() {
  const { id } = useParams();
  const [trader, setTrader] = useState(null);
  const [balance, setBalance] = useState(10000);
  const [usingMock, setUsingMock] = useState(false);
  const [actionType, setActionType] = useState(null); // "deposit" | "withdraw" | null
  const [form] = Form.useForm();

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        const response = await axios.get(`${traderAccountUrl}${id}`);
        setTrader(response.data.trader);
        setBalance(response.data.account?.amount ?? 0);
        setUsingMock(false);
      } catch (error) {
        console.warn("Backend not reachable, loading mock account:", error.message);
        const found = TraderListData.find((t) => String(t.id) === String(id));
        setTrader(found || null);
        setUsingMock(true);
      }
    };

    fetchAccount();
  }, [id]);

  const handleTransaction = async ({ amount }) => {
    if (actionType === "withdraw" && amount > balance) {
      message.error("Insufficient funds for withdrawal");
      return;
    }

    const endpoint = actionType === "deposit" ? depositFundsUrl : withdrawFundsUrl;
    try {
      await axios.put(`${endpoint}${id}/${amount}`);
      message.success(`${actionType === "deposit" ? "Deposited" : "Withdrew"} $${amount.toFixed(2)}`);
    } catch (error) {
      console.warn(`Backend not reachable, applying mock ${actionType}:`, error.message);
      message.info(`Mock ${actionType}: $${amount.toFixed(2)}`);
    }

    setBalance((prev) => (actionType === "deposit" ? prev + amount : prev - amount));
    form.resetFields();
    setActionType(null);
  };

  if (!trader) {
    return (
      <div style={{ padding: "24px" }}>
        <Link to="/">
          <Button icon={<ArrowLeftOutlined />}>Back to Dashboard</Button>
        </Link>
        <h2 style={{ marginTop: "16px" }}>Trader not found</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "24px", maxWidth: "800px" }}>
      <Link to="/">
        <Button icon={<ArrowLeftOutlined />} style={{ marginBottom: "16px" }}>
          Back to Dashboard
        </Button>
      </Link>

      <Card
        title={
          <Space>
            <span>{trader.firstName} {trader.lastName}</span>
            {usingMock && <Tag color="orange">Mock Data</Tag>}
          </Space>
        }
        extra={
          <Space>
            <Button type="primary" onClick={() => setActionType("deposit")}>
              Deposit
            </Button>
            <Button danger onClick={() => setActionType("withdraw")}>
              Withdraw
            </Button>
          </Space>
        }
      >
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Email">{trader.email}</Descriptions.Item>
          <Descriptions.Item label="Date of Birth">{trader.dob}</Descriptions.Item>
          <Descriptions.Item label="Country">{trader.country}</Descriptions.Item>
          <Descriptions.Item label="Account Balance">
            <strong style={{ fontSize: "1.1rem" }}>${balance.toFixed(2)}</strong>
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Modal
        title={actionType === "deposit" ? "Deposit Funds" : "Withdraw Funds"}
        open={Boolean(actionType)}
        onCancel={() => {
          form.resetFields();
          setActionType(null);
        }}
        onOk={() => {
          form
            .validateFields()
            .then((values) => {
              const amount = Number(values.amount);
              handleTransaction({ amount });
            })
            .catch((info) => {
              console.warn("Validate Failed:", info);
            });
        }}
        okText="Submit"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="amount"
            label="Amount (USD)"
            rules={[
              {
                required: true,
                pattern: /^[1-9][0-9]*$/,
                message: "Amount has to be a whole number greater than 0.",
              },
            ]}
          >
            <Input allowClear={false} placeholder="100" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default TraderAccount;