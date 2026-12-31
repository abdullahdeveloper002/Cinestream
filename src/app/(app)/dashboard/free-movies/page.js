import { FreeMoviesView } from "@/modules/watch";

export const metadata = {
  title: "Free movies",
  description: "Full-length open movies from the Blender Foundation, free to stream.",
};

export default function FreeMoviesPage() {
  return <FreeMoviesView />;
}
