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

export const brandMedia: {
  instagram: `https://www.instagram.com/${string}`;
  logo: ShopImage | null;
  photos: readonly HaircutPhoto[];
} = {
  instagram: "https://www.instagram.com/barberia428qro/",
  logo: null,
  photos: [],
};
