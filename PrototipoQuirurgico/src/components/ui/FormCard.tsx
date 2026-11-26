import React from "react";
import { Card } from "./Card";
import { SectionTitle } from "./SectionTitle";

export function FormCard({ title, subtitle, number, children }: { title: string; subtitle?: string; number: string; children: React.ReactNode }) {
  return <Card className="form-card"><SectionTitle title={title} subtitle={subtitle} action={<span className="section-number">{number}</span>} />{children}</Card>;
}
