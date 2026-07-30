const providers = [
  { name: "Okta", domain: "okta.com" },
  { name: "Azure AD", domain: "microsoft.com" },
  { name: "Google Workspace", domain: "google.com" },
] as const;

export function SsoIllustration() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="relative w-56">
        {providers.map((provider, index) => (
          <div
            key={provider.name}
            className="relative flex items-center gap-2.5 rounded-md border border-foreground/30 bg-muted px-3 py-2.5 shadow-sm"
            style={{
              zIndex: providers.length - index,
              marginTop: index === 0 ? 0 : -10,
              transform: `translateY(${index * 20}px)`,
              // transformOrigin: "top center",
            }}
          >
            <img
              src={`https://www.google.com/s2/favicons?domain=${provider.domain}&sz=64`}
              alt=""
              className="size-4 rounded-sm"
            />
            <span className="text-sm text-foreground">{provider.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
