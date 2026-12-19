
"use client";

import { Card } from "@heroui/react";

export default function StateCard({ title, value, className = "" }) {
  return (
    <Card
      className={`!bg-slate-900/90 border border-slate-800 text-white shadow-sm transition-all duration-300 hover:border-emerald-400 hover:-translate-y-1 ${className}`}
    >
      <Card.Header>
        <Card.Title className="text-sm font-medium text-slate-400">
          {title}
        </Card.Title>
      </Card.Header>

      <Card.Content>
        <p className="text-2xl font-bold tracking-tight text-emerald-400">
          {value}
        </p>
      </Card.Content>
    </Card>
  );
}
