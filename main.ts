import { serve } from "https://deno.land/std/http/server.ts";
import { serveDir } from "https://deno.land/std/http/file_server.ts";

serve((req: Request) => {
  const pathname = new URL(req.url).pathname;
  // Redirect root to index.html
  if (pathname === "/") {
    return serveDir(req, {
      fsRoot: ".",
      urlRoot: "",
    });
  }
  return serveDir(req, {
    fsRoot: ".",
    urlRoot: "",
  });
});
