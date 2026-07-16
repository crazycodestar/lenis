import { Sidebar } from "./sidebar";

export function ProductDemo() {
  return (
    <div className="isolate">
      <div className="w-full h-[640px] bg-white rounded-md pointer-events-none border border-neutral-300 overflow-hidden">
        <div className="h-full flex">
          <div className="basis-[275px] max-w-[275px] hidden lg:block">
            <Sidebar />
          </div>
          <div className="flex-1" />
        </div>
      </div>
    </div>
  );
}
