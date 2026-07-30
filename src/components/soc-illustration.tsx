import { StarIcon } from "lucide-react";

export function SocIllustration() {
  const totalItems = 28;
  const GDRPCount = 12;
  return (
    <div className="relative flex items-center justify-center h-full">
      <div className="relative bg-muted size-43 flex items-center justify-center rounded-full border border-foreground">
        <div className="absolute inset-0 grid grid-cols-1 grid-rows-1">
          {Array.from({ length: totalItems }).map((_, index) => (
            <div
              key={index}
              className="col-start-1 row-start-1 w-fit mx-auto h-1/2 pt-3 animate-rotate-clockwise"
              style={{
                ["--index" as string]: index,
                ["--total-items" as string]: totalItems,
                transformOrigin: "bottom",
              }}
            >
              <div className="size-0.5 rounded-full bg-foreground animate-rotate-counter-clockwise" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-muted-foreground text-xl">AICPA</span>
          <span className="text-foreground text-xl">SOC2</span>
        </div>
      </div>
      <div className="-ml-7.5 bg-muted relative size-43 flex items-center justify-center rounded-full border border-foreground">
        <div className="absolute inset-0 grid grid-cols-1 grid-rows-1">
          {Array.from({ length: GDRPCount }).map((_, index) => (
            <div
              key={index}
              className="col-start-1 row-start-1 w-fit mx-auto h-1/2 pt-2 animate-rotate-clockwise"
              style={{
                ["--index" as string]: index,
                ["--total-items" as string]: GDRPCount,
                transformOrigin: "bottom",
              }}
            >
              <StarIcon className="size-4.5 text-foreground animate-rotate-counter-clockwise" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-foreground text-xl">GDPR</span>
        </div>
      </div>
    </div>
  );
}
