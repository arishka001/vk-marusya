export function extractYouTubeVideoId(url: string | null) {
  if (!url) return null;
  let videoId = null;
  try {
    if (url.includes("youtube.com/watch?v=")) {
      const startIndex = url.indexOf("v=") + 2;
      videoId = url.substring(startIndex);
      if (videoId.includes("&")) {
        videoId = videoId.split("&")[0];
      }
    } else if (url.includes("youtu.be/")) {
      const startIndex = url.indexOf("youtu.be/") + "youtu.be/".length;
      videoId = url.substring(startIndex);
    } else if (url.includes("youtube.com/embed/")) {
      videoId = url.split("/embed/")[1];
    }
  } catch (e) {
    console.error("Error parsing YouTube URL:", url, e);
  }
  return videoId;
}
