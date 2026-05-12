import artigos from "@/data/artigos.json";
import slugify from "slugify";

export async function getArtigos() {
  return artigos.map((artigo) => ({
    ...artigo,
    slug: slugify(artigo.titulo, {
      lower: true,
      strict: true,
    }),
  }));
}

export async function getArtigoPorSlug(slug: string) {
  const artigosComSlug = await getArtigos();

  return artigosComSlug.find(
    (artigo) => artigo.slug === slug
  );
}