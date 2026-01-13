import { Gif } from "../context/GifContext";

export const mapGifFromApi = (gif: any): Gif => ({
  id: gif.id,
  title: gif.title || "Untitled GIF",
  rating: gif.rating,
  createdAt: gif.import_datetime,
  trendingAt:
    gif.trending_datetime !== "0000-00-00 00:00:00"
      ? gif.trending_datetime
      : null,
  giphyUrl: gif.url,

  images: {
    preview: gif.images.fixed_height.url,
    original: gif.images.original.url,
    width: Number(gif.images.original.width),
    height: Number(gif.images.original.height),
  },

  author: gif.user
    ? {
        username: gif.user.username,
        displayName: gif.user.display_name,
        avatarUrl: gif.user.avatar_url,
        profileUrl: gif.user.profile_url,
        isVerified: gif.user.is_verified,
      }
    : undefined,
});
