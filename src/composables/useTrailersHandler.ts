import { extractYouTubeVideoId } from "../utils/youtubeUtils";
import { ref } from "vue";

export function useTrailerHandler() {
  const isModalOpen = ref(false);
  const embedTrailerUrl = ref<string | null>(null);

  const openTrailerModal = (url: string) => {
    embedTrailerUrl.value = url;
    isModalOpen.value = true;
  };

  const closeTrailerModal = () => {
    isModalOpen.value = false;
    embedTrailerUrl.value = null;
  };

  const handleTrailerLogic = (trailerUrl: string | undefined) => {
    if (!trailerUrl) {
      alert("Трейлер для этого фильма пока недоступен.");
      return;
    }

    const videoId = extractYouTubeVideoId(trailerUrl);
    if (videoId) {
      const embedUrl = `https://www.youtube.com/embed/${videoId}`;
      openTrailerModal(embedUrl);
    } else {
      alert(
        "Некорректная ссылка на YouTube трейлер. Пожалуйста, проверьте ссылку."
      );
    }
  };

  return {
    isModalOpen,
    embedTrailerUrl,
    openTrailerModal,
    closeTrailerModal,
    handleTrailerLogic,
  };
}
