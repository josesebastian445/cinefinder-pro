export type MoodKey =
  | "happy"
  | "romantic"
  | "excited"
  | "scared"
  | "relaxed"
  | "emotional"
  | "mind-bending"
  | "inspired";

export interface MoodConfig {
  label: string;
  emoji: string;
  description: string;
  movieGenres: number[];
  tvGenres: number[];
  minimumRating?: number;
  sortBy?: string;
}

export const moods: Record<MoodKey, MoodConfig> = {
  happy: {
    label: "Happy",
    emoji: "😊",
    description: "Light, funny and uplifting titles",
    movieGenres: [35, 10751, 16],
    tvGenres: [35, 10751, 16],
    minimumRating: 6,
    sortBy: "popularity.desc"
  },
  romantic: {
    label: "Romantic",
    emoji: "❤️",
    description: "Love stories and warm relationships",
    movieGenres: [10749, 35, 18],
    tvGenres: [10749, 35, 18],
    minimumRating: 6,
    sortBy: "vote_average.desc"
  },
  excited: {
    label: "Excited",
    emoji: "🔥",
    description: "Fast, energetic and adventurous",
    movieGenres: [28, 12, 53],
    tvGenres: [10759, 9648, 18],
    minimumRating: 6,
    sortBy: "popularity.desc"
  },
  scared: {
    label: "Scared",
    emoji: "😱",
    description: "Horror, suspense and mystery",
    movieGenres: [27, 53, 9648],
    tvGenres: [9648, 10765, 18],
    minimumRating: 5.5,
    sortBy: "popularity.desc"
  },
  relaxed: {
    label: "Relaxed",
    emoji: "😌",
    description: "Easy-going comfort watches",
    movieGenres: [35, 10751, 99],
    tvGenres: [35, 10751, 99],
    minimumRating: 6.5,
    sortBy: "vote_average.desc"
  },
  emotional: {
    label: "Emotional",
    emoji: "😢",
    description: "Powerful dramas and heartfelt stories",
    movieGenres: [18, 10749],
    tvGenres: [18, 10749],
    minimumRating: 6.5,
    sortBy: "vote_average.desc"
  },
  "mind-bending": {
    label: "Mind-bending",
    emoji: "🤯",
    description: "Mystery, science fiction and twists",
    movieGenres: [878, 9648, 53],
    tvGenres: [10765, 9648, 18],
    minimumRating: 6.5,
    sortBy: "vote_average.desc"
  },
  inspired: {
    label: "Inspired",
    emoji: "✨",
    description: "Hopeful, meaningful and motivational",
    movieGenres: [18, 36, 99],
    tvGenres: [18, 99],
    minimumRating: 7,
    sortBy: "vote_average.desc"
  }
};

export const moodOptions = Object.entries(moods).map(([key, value]) => ({
  key: key as MoodKey,
  ...value
}));
