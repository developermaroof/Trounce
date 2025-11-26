"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface DashboardChartProps {
  costsData?: {
    labels: string[];
    payments: number[];
  };
  agenciesData?: {
    labels: string[];
    active: number[];
    notPaid: number[];
  };
  usersData?: {
    labels: string[];
    values: number[];
  };
  paymentData?: {
    verified: number;
    notVerified: number;
  };
}

export function DashboardChart({
  costsData,
  agenciesData,
  usersData,
  paymentData,
}: DashboardChartProps) {
  // Default dummy data if no data provided
  const defaultCostsData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    payments: [
      12000, 15000, 18000, 22000, 25000, 28000, 32000, 35000, 38000, 42000,
      45000, 48000,
    ],
  };

  const defaultAgenciesData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    active: [5, 8, 12, 15, 18, 22, 25, 28, 32, 35, 38, 42],
    notPaid: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  };

  const defaultUsersData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    values: [50, 75, 100, 125, 150, 175, 200, 225, 250, 275, 300, 325],
  };

  const defaultPaymentData = {
    verified: 35,
    notVerified: 8,
  };

  const costs = costsData || defaultCostsData;
  const agencies = agenciesData || defaultAgenciesData;
  const users = usersData || defaultUsersData;
  const payment = paymentData || defaultPaymentData;

  // Chart options
  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 5,
          callback: function (value: any) {
            return "$" + value.toLocaleString();
          },
        },
      },
    },
  };

  const costsLineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value: any) {
            return "$" + value.toLocaleString();
          },
        },
      },
    },
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 25,
        },
      },
    },
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };

  // Chart data
  const costsLineData = {
    labels: costs.labels,
    datasets: [
      {
        label: "Payments",
        data: costs.payments,
        borderColor: "rgb(168, 85, 247)",
        backgroundColor: "rgba(168, 85, 247, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const agenciesLineData = {
    labels: agencies.labels,
    datasets: [
      {
        label: "Active Agencies",
        data: agencies.active,
        borderColor: "rgb(34, 197, 94)",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        tension: 0.4,
      },
      {
        label: "Not Paid Agencies",
        data: agencies.notPaid,
        borderColor: "rgb(239, 68, 68)",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        tension: 0.4,
      },
    ],
  };

  const usersBarData = {
    labels: users.labels,
    datasets: [
      {
        label: "Total Users",
        data: users.values,
        backgroundColor: "rgba(59, 130, 246, 0.8)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 1,
      },
    ],
  };

  const paymentDoughnutData = {
    labels: ["Payment Verified", "Not Verified"],
    datasets: [
      {
        label: "Agencies",
        data: [payment.verified, payment.notVerified],
        backgroundColor: ["rgba(34, 197, 94, 0.8)", "rgba(239, 68, 68, 0.8)"],
        borderColor: ["rgb(34, 197, 94)", "rgb(239, 68, 68)"],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Costs Graph - Payment Data */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Costs & Payments</CardTitle>
          <CardDescription>
            Monthly payment data over the last 12 months
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <Line data={costsLineData} options={costsLineChartOptions} />
          </div>
        </CardContent>
      </Card>

      {/* Agencies Growth Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Agencies Growth</CardTitle>
          <CardDescription>
            Active vs Not Paid Agencies over the last 12 months
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <Line data={agenciesLineData} options={lineChartOptions} />
          </div>
        </CardContent>
      </Card>

      {/* Users Growth Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Users Growth</CardTitle>
          <CardDescription>
            Total users registered over the last 12 months
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <Bar data={usersBarData} options={barChartOptions} />
          </div>
        </CardContent>
      </Card>

      {/* Payment Verification Chart */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Payment Verification Status</CardTitle>
          <CardDescription>
            Overview of agencies payment verification status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <div className="w-full max-w-md">
              <Doughnut
                data={paymentDoughnutData}
                options={doughnutChartOptions}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
