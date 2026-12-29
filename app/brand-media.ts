type ShopImage = {
  src: `/${string}`;
  width: number;
  height: number;
};

type HaircutPhoto = ShopImage & {
  title: string;
  alt: string;
  postUrl?: `https://www.instagram.com/${string}`;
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
  photos: [],
  posts: [
    { kind: "reel", shortcode: "DYXv3SFRaqn", title: "Corte clásico con textura" },
  ],
};
