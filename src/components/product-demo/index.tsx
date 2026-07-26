import { Sidebar } from "./sidebar";
import { Home } from "./home";

export function ProductDemo() {
  return (
    <div className="isolate">
      <div className="w-full h-160 bg-white rounded-md pointer-events-none border border-neutral-300 overflow-hidden">
        <div className="h-full flex">
          <div className="basis-68.75 max-w-68.75 hidden lg:block">
            <Sidebar />
          </div>
          <div className="min-w-0 flex-1">
            <Home />
          </div>
        </div>
      </div>
    </div>
  );
}
