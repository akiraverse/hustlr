"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { PositionStatus, PositionApplied } from "@/app/types";
import { useMemo } from "react";

const COLORS = ["oklch(92.5% 0.182 98.111)", "oklch(87.1% 0.15 154.449)", "oklch(80.8% 0.114 19.571)"];

const STATUS_LABELS: Record<PositionStatus, string> = {
  PENDING: "PENDING",
  ACCEPTED: "ACCEPTED",
  NOT_ACCEPTED: "NOT_ACCEPTED",
};

export default function ApplicationStatus({
  selectedApplications,
}: {
  selectedApplications: PositionApplied[];
}) {
  const data = useMemo(() => {
    // Count applications by status
    const statusCounts: Record<PositionStatus, number> = {
        PENDING: 0,
        ACCEPTED: 0,
        NOT_ACCEPTED: 0
    };

    selectedApplications.forEach((app) => {
      if (app.status in statusCounts) {
        statusCounts[app.status]++;
      }
    });

    // Convert to chart data format
    return Object.entries(statusCounts)
      .map(([status, count]) => ({
        name: STATUS_LABELS[status as PositionStatus],
        value: count,
      }))
      .filter((item) => item.value > 0); // Only show statuses with data
  }, [selectedApplications]);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <h3 className="font-semibold mb-3">Application Status</h3>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} label>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No application data available
        </div>
      )}
    </div>
  );
}