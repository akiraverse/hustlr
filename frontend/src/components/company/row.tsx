"use client";
import React from "react";
import { cn } from "../ui/utils"; // optional utility for merging classNames

interface RowProps {
  /** Array of column values — can be string, number, or ReactNode */
  columns: (string | number | React.ReactNode)[];
  /** Optional className for styling */
  className?: string;
  /** Optional function to render a column (custom layout or condition) */
  renderColumn?: (value: string | number | React.ReactNode, index: number) => React.ReactNode;
}

const Row: React.FC<RowProps> = ({ columns, className, renderColumn }) => {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2 items-center border-b py-2 px-4",
        className
      )}
    >
      {columns.map((value, index) => (
        <div key={index} className="truncate text-sm">
          {renderColumn ? renderColumn(value, index) : value}
        </div>
      ))}
    </div>
  );
};

export default Row;
