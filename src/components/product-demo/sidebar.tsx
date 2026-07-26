import {
  BarChartIcon,
  Building2Icon,
  CalendarIcon,
  ChevronDownIcon,
  CommandIcon,
  FolderIcon,
  FormInputIcon,
  GlobeIcon,
  HomeIcon,
  LightbulbIcon,
  MailIcon,
  MessageSquareIcon,
  SidebarCloseIcon,
  UsersIcon,
  WorkflowIcon,
  type LucideIcon,
} from "lucide-react";

type NavItem = { value: string; label: string; icon: LucideIcon };

type NavGroup = {
  label?: string;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    items: [
      { value: "home", label: "Home", icon: HomeIcon },
      { value: "calendar", label: "Calendar", icon: CalendarIcon },
    ],
  },
  {
    label: "Prospects and enrich",
    items: [
      { value: "people", label: "People", icon: UsersIcon },
      { value: "companies", label: "Companies", icon: Building2Icon },
    ],
  },
  {
    label: "Engagement",
    items: [
      { value: "messages", label: "Messages", icon: MessageSquareIcon },
      { value: "emails", label: "Emails", icon: MailIcon },
      {
        value: "website-visitors",
        label: "Website visitors",
        icon: GlobeIcon,
      },
    ],
  },
  {
    label: "Automation",
    items: [
      { value: "workflows", label: "Workflows", icon: WorkflowIcon },
      { value: "forms", label: "Forms", icon: FormInputIcon },
    ],
  },
];

const folderGroups: NavGroup[] = [
  {
    label: "Cloud SaaS Scaleups (50-500 emp)",
    items: [
      {
        value: "saas-people",
        label: "Customer Data",
        icon: UsersIcon,
      },
      {
        value: "saas-analytics",
        label: "Behavioral Insights",
        icon: BarChartIcon,
      },
      {
        value: "saas-workflows",
        label: "Pipeline Automation",
        icon: WorkflowIcon,
      },
      // No insights for this folder
    ],
  },
];

export function Sidebar() {
  const activeValue = "home";
  return (
    <div className="w-full h-full bg-neutral-100/80 px-3 py-3 flex flex-col gap-4">
      <div className="flex items-center gap-2 py-1">
        <div className="size-5 bg-violet-500 rounded-sm" />
        <div className="flex items-center gap-0.5">
          <h3 className="text-sm font-medium text-neutral-900">Acme Inc.</h3>
          <ChevronDownIcon className="size-4 mt-0.5" />
        </div>
        <div className="p-1 ml-auto">
          <SidebarCloseIcon className="size-4" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 border border-neutral-200 rounded-md pl-2 pr-1 py-1">
          <CommandIcon className="size-3.5" />
          <p className="text-sm">Quick Actions</p>
          <span className="ml-auto text-xs text-neutral-500 px-1 py-0.5 rounded-sm border border-neutral-200">
            ⌘K
          </span>
        </div>

        {navGroups.map((group) => (
          <div
            key={group.label ?? group.items[0].value}
            className="flex flex-col gap-0.5"
          >
            {group.label && (
              <p className="px-2 pt-2 pb-0.5 text-xs text-start font-medium text-neutral-500">
                {group.label}
              </p>
            )}
            {group.items.map(({ value, label, icon: Icon }) => (
              <div
                key={value}
                data-active={value === activeValue}
                className="flex items-center gap-1.5 data-[active=true]:bg-neutral-200 rounded-md px-2 py-1"
              >
                <Icon className="size-3.5" />
                <p className="text-sm">{label}</p>
              </div>
            ))}
          </div>
        ))}

        <p className="px-2 pt-2 pb-0.5 text-xs text-start font-medium text-neutral-500">
          Folders
        </p>
        {folderGroups.map((group) => (
          <div
            key={group.label ?? group.items[0].value}
            className="relative flex flex-col gap-0.5"
          >
            <div className="absolute left-3.5 -translate-x-1/2 top-6 bottom-0 w-px bg-neutral-300" />
            <div className="flex items-center gap-1.5 rounded-md px-2 py-1">
              <FolderIcon className="size-3.5" />
              <p className="text-sm truncate">{group.label}</p>
            </div>
            {group.items.map(({ value, label, icon: Icon }) => (
              <div
                key={value}
                data-active={value === activeValue}
                className="flex items-center gap-1.5 data-[active=true]:bg-neutral-200 rounded-md pl-6 pr-2 py-1"
              >
                <Icon className="size-3.5" />
                <p className="text-sm truncate">{label}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
