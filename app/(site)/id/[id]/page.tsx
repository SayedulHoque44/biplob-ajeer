import InfoCard from "@/components/InfoCard";
import { getRecord } from "@/lib/data";
import MissingPermit from "@/components/MissingPermit";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = { params: Promise<{ id: string }> };

export default async function IdPage({ params }: PageProps) {
  const { id } = await params;
  const record = await getRecord(id);
  return (
    <div className="container">
      {record ? <InfoCard record={record} /> : (
        <MissingPermit />
      )}
    </div>
  );
}

