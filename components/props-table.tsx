import React from "react";

interface Prop {
  name: string;
  type: string;
  default?: string;
  description: string;
}

interface PropsTableProps {
  props: Prop[];
}

export const PropsTable: React.FC<PropsTableProps> = ({ props }) => (
  <table className="w-full text-left border-collapse text-sm mb-6">
    <thead>
      <tr>
        <th className="border-b p-2">Prop</th>
        <th className="border-b p-2">Type</th>
        <th className="border-b p-2">Default</th>
        <th className="border-b p-2">Description</th>
      </tr>
    </thead>
    <tbody>
      {props.map((prop) => (
        <tr key={prop.name}>
          <td className="border-b p-2 font-mono">{prop.name}</td>
          <td className="border-b p-2 font-mono">{prop.type}</td>
          <td className="border-b p-2">{prop.default ?? "-"}</td>
          <td className="border-b p-2">{prop.description}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
