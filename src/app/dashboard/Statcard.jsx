"use client";

import { Card } from "@heroui/react";

export default function StateCard({ title, value, className = "" }) {
  return (
    <Card
      className={`transition-colors hover:border-2 hover:border-green-300 ${className}`}
    >
      <Card.Header>
        <Card.Title className="text-sm font-medium text-muted">
          {title}
        </Card.Title>
      </Card.Header>
      <Card.Content>
        <p className="text-2xl font-semibold tracking-tight">{value}</p>
      </Card.Content>
    </Card>
  );
}