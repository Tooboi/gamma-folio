// Hands Whisker Walk (static app in /public/whisker-walk) its CARTO map key from .env,
// so the key never has to be written into the public HTML file or committed.
export const dynamic = "force-dynamic";

export function GET() {
  const key = process.env.CARTO_KEY ?? "";
  return new Response(`window.WW_CARTO_KEY=${JSON.stringify(key)};`, {
    headers: {
      "Content-Type": "text/javascript; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
