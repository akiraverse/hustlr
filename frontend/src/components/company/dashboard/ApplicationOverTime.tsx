"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PositionApplied } from "@/app/types";
import { useMemo } from "react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function ApplicationsOverTime({selectedApplications}: {selectedApplications: PositionApplied[]}) {
  const data = useMemo(() => {
    // Count applications by month
    const monthCounts: Record<string, number> = {};

    selectedApplications.forEach((app) => {
      const date = new Date(app.apply_date);
      const monthYear = `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
      monthCounts[monthYear] = (monthCounts[monthYear] || 0) + 1;
    });

    // Convert to array and sort by date
    const chartData = Object.entries(monthCounts)
      .map(([monthYear, count]) => {
        const [month, year] = monthYear.split(" ");
        return {
          month: monthYear,
          applications: count,
          sortDate: new Date(parseInt(year), MONTHS.indexOf(month)),
        };
      })
      .sort((a, b) => a.sortDate.getTime() - b.sortDate.getTime())
      .map(({ month, applications }) => ({ month, applications }));

    return chartData;
  }, [selectedApplications]);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <h3 className="font-semibold mb-3">Applications Over Time</h3>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No application data available
        </div>
      )}
    </div>
  );
}