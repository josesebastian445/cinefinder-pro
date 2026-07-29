import { notFound } from "next/navigation";
import DetailsPage from "@/components/DetailsPage";
import { getDetails } from "@/lib/tmdb";

export default async function MoviePage({
  params
}: {
  params: { id: string };
}) {
  try {
    const item = await getDetails("movie", params.id);
    return <DetailsPage item={item} type="movie" />;
  } catch {
    notFound();
  }
}
