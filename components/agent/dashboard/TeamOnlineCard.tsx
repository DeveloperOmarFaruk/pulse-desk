const teamMembers = [
  { i: "JS", c: "bg-primary" },
  { i: "ML", c: "bg-orange-500" },
  { i: "AK", c: "bg-purple-500" },
];

export function TeamOnlineCard() {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        Team Online
      </div>

      <div className="mt-3 flex items-center">
        {teamMembers.map((a, i) => (
          <div
            key={a.i}
            style={{ marginLeft: i === 0 ? 0 : -8 }}
            className={`grid h-8 w-8 place-items-center rounded-full border-2 border-card text-[10px] font-bold text-white ${a.c}`}
          >
            {a.i}
          </div>
        ))}

        <div
          style={{ marginLeft: -8 }}
          className="grid h-8 w-8 place-items-center rounded-full border-2 border-card bg-foreground text-[10px] font-bold text-background"
        >
          +4
        </div>
      </div>
    </div>
  );
}
