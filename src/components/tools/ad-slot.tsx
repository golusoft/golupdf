// Ad placement area — wire up Google AdSense or another network later.
// We render a lightweight, well-styled placeholder so the layout doesn't shift
// when ads load. To enable AdSense, set NEXT_PUBLIC_ADSENSE_CLIENT and replace
// the placeholder with the real <ins> tag.
export function AdSlot({ slot, className = "" }: { slot: string; className?: string }) {
  const enabled = !!process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!enabled) {
    return (
      <div
        className={`rounded-2xl border border-dashed border-border bg-secondary/40 px-4 py-6 text-center text-xs text-muted-foreground ${className}`}
        data-slot={slot}
      >
        Ad slot · {slot}
      </div>
    );
  }
  return (
    <ins
      className={`adsbygoogle block ${className}`}
      style={{ display: "block" }}
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
