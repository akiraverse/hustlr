"use client";
import { ReactNode } from "react";

interface DashboardCardProps {
	title: string;
	value: string | number;
	subtitle?: string;
	change?: string;
	icon?: ReactNode;
	trend?: "up" | "down";
}

export default function DashboardCard({
	title,
	value,
	subtitle,
	change,
	icon,
	trend = "up",
}: DashboardCardProps) {
	return (
		<div className="w-full bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-2">
			<div className="flex items-center justify-between">
				<h3 className="text-gray-500 text-sm">{title}</h3>
			<div className="p-2 bg-gray-100 rounded-full">{icon}</div>
			</div>
				<h2 className="text-2xl font-semibold">{value}</h2>
			<div className="flex items-center justify-between text-sm text-gray-400">
				{subtitle && <p>{subtitle}</p>}
				{change && (
					<span
						className={`${
						trend === "up" ? "text-green-500" : "text-red-500"
						} font-medium`}
						>
						{trend === "up" ? "▲" : "▼"} {change}
					</span>
				)}
			</div>
		</div>
	);
}
