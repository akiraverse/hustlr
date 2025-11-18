"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { PositionApplied } from "@/app/types";
import { useMemo } from "react";

export default function ApplicationsByPosition({
  selectedApplications,
}: {
  selectedApplications: PositionApplied[];
}) {
  const data = useMemo(() => {
    // Count applications by position
    const positionCounts: Record<string, number> = {};

    selectedApplications.forEach((app) => {
      const positionName = app.availablePosition?.position_name || "Unknown Position";
      positionCounts[positionName] = (positionCounts[positionName] || 0) + 1;
    });

    // Convert to array and sort by count (descending)
    return Object.entries(positionCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [selectedApplications]);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <h3 className="font-semibold mb-3">Applications by Position</h3>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No application data available
        </div>
      )}
    </div>
  );
}