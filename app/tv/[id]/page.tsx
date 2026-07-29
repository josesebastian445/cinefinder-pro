import { notFound } from "next/navigation";
import DetailsPage from "@/components/DetailsPage";
import { getDetails } from "@/lib/tmdb";

export default async function TvPage({
  params
}: {
  params: { id: string };
}) {
  try {
    const item = await getDetails("tv", params.id);
    return <DetailsPage item={item} type="tv" />;
  } catch {
    notFound();
  }
}
