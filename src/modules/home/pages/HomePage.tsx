import { Button, Card } from "antd";
import dayjs from "dayjs";

const HomePage = () => {
  const now = dayjs().format("YYYY-MM-DD HH:mm:ss");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold mb-2">Home Page</h1>

      <Card>
        <p className="mb-2">
          Welcome to your Vite + React + TS + Antd + Tailwind project 🎉
        </p>
        <p className="text-sm text-slate-500 mb-4">
          Current time (dayjs): {now}
        </p>

        <div className="flex items-center gap-3">
          <span className="font-semibold">Counter (Zustand): 1</span>
          <Button type="primary">Increase</Button>
        </div>
      </Card>
    </div>
  );
};

export default HomePage;
