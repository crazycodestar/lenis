import {
  EyeIcon,
  MailIcon,
  FileIcon,
  ClockIcon,
  UserIcon,
  MapPinIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type Profile = {
  name: string;
  company: string;
  domain: string;
  email: string;
  title: string;
  location: string;
  files: number;
  age: string;
  initial: string;
  color: string;
};

export function LeadCard({
  profile,
  className,
}: {
  profile: Profile;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-background w-[320px] flex flex-col gap-2 rounded-md border px-3 py-2 border-muted-foreground/10",
        className,
      )}
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-3">
          <span
            className={`flex size-4 items-center justify-center rounded-full text-[9.5px] font-medium text-white ${profile.color}`}
          >
            {profile.initial}
          </span>
          <p>{profile.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <img
            src={`https://www.google.com/s2/favicons?domain=${profile.domain}&sz=64`}
            alt=""
            className="size-4 rounded-sm"
          />
          <p>{profile.company}</p>
        </div>
        <div className="flex items-center gap-3">
          <MailIcon className="size-4 text-muted-foreground" />
          <p className="text-blue-500">{profile.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <UserIcon className="size-4 text-muted-foreground" />
          <p>{profile.title}</p>
        </div>
        <div className="flex items-center gap-3">
          <MapPinIcon className="size-4 text-muted-foreground" />
          <p>{profile.location}</p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t pt-1 mt-1">
        <div className="flex items-center gap-2.5">
          <div className="text-muted-foreground text-sm flex items-center gap-1">
            <FileIcon className="size-3.5 text-muted-foreground" />
            <span>{profile.files}</span>
          </div>
          <MailIcon className="size-3.5 text-muted-foreground" />
          <EyeIcon className="size-3.5 text-muted-foreground" />
        </div>
        <div className="flex">
          <div className="text-muted-foreground text-sm flex items-center gap-1 p-1.5 rounded-sm">
            <ClockIcon className="size-3.5 text-muted-foreground" />
            <span>{profile.age}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
