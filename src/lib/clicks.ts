import { getMongoClient } from "./mongodb";

const DB_NAME = "linknamu";

type ClickDoc = { _id: string; count: number };

async function clicksCollection() {
  const client = await getMongoClient();
  // URI에 DB 이름이 있든 없든 항상 linknamu DB를 사용합니다.
  return client.db(DB_NAME).collection<ClickDoc>("clicks");
}

/** 주어진 링크들의 클릭 수를 한 번에 조회합니다. 기록이 없으면 0입니다. */
export async function getClickCounts(ids: string[]): Promise<Record<string, number>> {
  const col = await clicksCollection();
  const docs = await col.find({ _id: { $in: ids } }).toArray();
  const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}

/** 링크의 클릭 수를 1 늘리고 갱신된 값을 돌려줍니다. */
export async function incrementClick(id: string): Promise<number> {
  const col = await clicksCollection();
  const doc = await col.findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 1;
}
