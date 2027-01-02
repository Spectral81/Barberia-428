type ShopImage = {
  src: `/${string}`;
  width: number;
  height: number;
};

export type HaircutPhoto = {
  file: string;
  title: string;
  alt: string;
};

type InstagramPost = {
  kind: "p" | "reel";
  shortcode: string;
  title: string;
};

export const brandMedia: {
  instagram: `https://www.instagram.com/${string}`;
  logo: ShopImage;
  photos: readonly HaircutPhoto[];
  posts: readonly InstagramPost[];
} = {
  instagram: "https://www.instagram.com/barberia428qro/",
  logo: { src: "/logo-barberia.webp", width: 256, height: 256 },
  photos: [
    { file: "corte-clasico", title: "Corte clásico", alt: "Corte clásico en cabello canoso, visto de perfil dentro de la barbería." },
    { file: "desvanecido-y-barba", title: "Desvanecido y barba", alt: "Cliente recostado con los costados desvanecidos y la barba perfilada, junto al poste de barbero." },
    { file: "desvanecido-bajo", title: "Desvanecido bajo", alt: "Desvanecido bajo en la nuca, visto desde atrás." },
    { file: "barba-perfilada", title: "Barba perfilada", alt: "Cliente recostado con la barba corta y el contorno bien definido." },
    { file: "peinado-hacia-atras", title: "Peinado hacia atrás", alt: "Cabello oscuro de largo medio peinado hacia atrás, visto de perfil." },
    { file: "nuca-desvanecida", title: "Nuca desvanecida", alt: "Corte corto con la nuca desvanecida, visto desde atrás." },
    { file: "contorno-natural", title: "Contorno natural", alt: "Cabello oscuro con volumen y contorno natural alrededor de la oreja." },
    { file: "corte-con-textura", title: "Corte con textura", alt: "Corte con textura y volumen en la parte superior, visto desde atrás." },
  ],
  posts: [
    { kind: "reel", shortcode: "DYXv3SFRaqn", title: "Corte clásico con textura" },
  ],
};
