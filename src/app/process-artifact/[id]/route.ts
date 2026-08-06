import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  isProcessArtifactId,
  PROCESS_ARTIFACT_URLS,
} from "@/content/process-artifact-urls";
import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";
import { site } from "@/content/site";

type Params = { params: Promise<{ id: string }> };

function originOf(req: Request): string {
  try {
    return new URL(req.url).origin;
  } catch {
    return site.url;
  }
}

export async function GET(req: Request, { params }: Params) {
  const { id } = await params;
  const homeProcess = new URL("/#process", originOf(req));

  if (!isProcessArtifactId(id)) {
    return NextResponse.redirect(homeProcess, 307);
  }

  const jar = await cookies();
  const unlocked = jar.get(HR_ACCESS_COOKIE)?.value === "1";
  if (!unlocked) {
    return NextResponse.redirect(homeProcess, 307);
  }

  return NextResponse.redirect(PROCESS_ARTIFACT_URLS[id]!, 307);
}
