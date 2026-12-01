import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { CHAPTERS, getChapterBySlug } from '../data/chapters';
import { usePlayer } from '../context/AudioPlayerContext';
import AudioPlayer from '../components/AudioPlayer';

export default function Player() {
  const { slug } = useParams();
  const { cueChapter, continueChapter } = usePlayer();

  const targetSlug = slug || continueChapter.slug || CHAPTERS[0].slug;
  const chapter = getChapterBySlug(targetSlug);

  useEffect(() => {
    if (chapter) {
      // Cue without auto-playing if user navigated directly via URL / reload
      cueChapter(chapter.slug);
    }
  }, [chapter, cueChapter]);

  if (!chapter) {
    return <Navigate to="/chapters" replace />;
  }

  return <AudioPlayer />;
}
