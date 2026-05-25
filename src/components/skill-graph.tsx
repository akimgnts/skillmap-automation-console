"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), { ssr: false });

type GraphNode = { id: string; group: "center" | "related" };
type GraphLink = { source: string; target: string; value: number };

export function SkillGraph({
  label,
  related,
}: {
  label: string;
  related: Array<{ label: string; count: number }>;
}) {
  const graph = useMemo(() => {
    const nodes: GraphNode[] = [{ id: label, group: "center" }];
    const links: GraphLink[] = [];

    for (const item of related.slice(0, 8)) {
      nodes.push({ id: item.label, group: "related" });
      links.push({ source: label, target: item.label, value: item.count });
    }

    return { nodes, links };
  }, [label, related]);

  return (
    <div className="h-[320px] overflow-hidden rounded-3xl border border-white/8 bg-[#08111b]">
      <ForceGraph2D
        graphData={graph}
        backgroundColor="#08111b"
        linkColor={() => "rgba(116,192,252,0.35)"}
        nodeRelSize={6}
        cooldownTicks={60}
        nodeCanvasObject={(node, ctx, globalScale) => {
          const graphNode = node as GraphNode;
          const fontSize = Math.max(10, 14 / globalScale);
          ctx.fillStyle = graphNode.group === "center" ? "#74c0fc" : "#e5eef9";
          ctx.beginPath();
          ctx.arc(node.x ?? 0, node.y ?? 0, graphNode.group === "center" ? 8 : 5, 0, 2 * Math.PI);
          ctx.fill();
          ctx.font = `${fontSize}px sans-serif`;
          ctx.fillStyle = graphNode.group === "center" ? "#bfe8ff" : "#96a6bf";
          ctx.fillText(graphNode.id, (node.x ?? 0) + 10, (node.y ?? 0) + 4);
        }}
      />
    </div>
  );
}
