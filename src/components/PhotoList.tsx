import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

export type Photo = {
  id: number;
  title: string;
  thumbnailUrl: string;
  url: string;
};

type Props = {
  items: Photo[];
  height?: number;   
  itemSize?: number; 
};

export default function PhotoList({ items, height = 600, itemSize = 68 }: Props) {
  const parentRef = useRef<HTMLDivElement | null>(null);

  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => itemSize,
    overscan: 8,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <div
      ref={parentRef}
      style={{ height, width: "100%", overflow: "auto" }}
    >
      <div
        style={{
          height: rowVirtualizer.getTotalSize(),
          width: "100%",
          position: "relative",
        }}
      >
        {virtualItems.map((vi) => {
          const p = items[vi.index];
          return (
            <div
              key={vi.key}
              className="photo-row"
              title={p.title}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${vi.start}px)`,
                height: vi.size,
              }}
            >
              <img
                src={p.thumbnailUrl}
                className="photo-thumb"
                alt={p.title}
                loading="lazy"
              />
              <div className="photo-title">{p.title}</div>
              <div className="photo-id">#{p.id}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
