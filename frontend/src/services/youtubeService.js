import axios from 'axios'

const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || 'YOUR_YOUTUBE_KEY'

// Search YouTube videos related to medical topics
export const searchYoutubeVideos = async (searchQuery) => {
  try {
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
      params: {
        part: 'snippet',
        q: `medical education ${searchQuery}`,
        type: 'video',
        maxResults: 10,
        key: YOUTUBE_API_KEY,
      },
    })
    return response.data.items || []
  } catch (error) {
    console.error('YouTube search error:', error)
    return []
  }
}

// Get video details
export const getVideoDetails = async (videoId) => {
  try {
    const response = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
      params: {
        part: 'snippet,statistics,contentDetails',
        id: videoId,
        key: YOUTUBE_API_KEY,
      },
    })
    return response.data.items[0] || null
  } catch (error) {
    console.error('Get video details error:', error)
    return null
  }
}

// Format YouTube URL
export const getEmbedUrl = (videoId) => {
  return `https://www.youtube.com/embed/${videoId}`
}
