import { NextResponse } from "next/server";

// Office format conversion endpoint. Forward to an external worker
// (LibreOffice headless, Pandoc, Aspose, or a paid API) when configured.
export async function POST(req: Request) {
  try {
    const fd = await req.formData();
    const file = fd.get("file") as File | null;
    const tool = (fd.get("tool") as string) || "";
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    const upstream = process.env.CONVERT_API_URL;
    if (!upstream) {
      return NextResponse.json(
        { error: "Conversion service not configured. Set CONVERT_API_URL to enable PDF↔Office conversion." },
        { status: 501 }
      );
    }

    const proxyForm = new FormData();
    proxyForm.append("file", file);
    proxyForm.append("tool", tool);
    const r = await fetch(upstream, { method: "POST", body: proxyForm });
    if (!r.ok) return NextResponse.json({ error: "Conversion failed" }, { status: 502 });
    const blob = await r.blob();
    return new NextResponse(blob, {
      status: 200,
      headers: {
        "content-type": r.headers.get("content-type") || "application/octet-stream",
        "content-disposition": `attachment; filename="${file.name.replace(/\.[^.]+$/, "")}-converted"`,
      },
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "failed" }, { status: 500 });
  }
}
