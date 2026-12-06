import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts, incrementClick } from "@/lib/clicks";

const linkIds = profile.links.map((link) => link.id);

/** 모든 링크의 현재 클릭 수: { counts: { [linkId]: number } } */
export async function GET() {
  await connection(); // 빌드 시 프리렌더하지 않고 요청마다 DB를 조회합니다.
  try {
    const counts = await getClickCounts(linkIds);
    return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("클릭 수 조회 실패:", err);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 링크 클릭 1회 기록. body: { id: string } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }
  try {
    const count = await incrementClick(id);
    return Response.json({ id, count });
  } catch (err) {
    console.error("클릭 수 저장 실패:", err);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
