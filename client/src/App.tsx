import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { EnglishHome } from './pages/english/EnglishHome'
import { EnglishLayout } from './pages/english/EnglishLayout'
import { EnglishMistakes } from './pages/english/EnglishMistakes'
import { EnglishPractice } from './pages/english/EnglishPractice'
import { EnglishTopic } from './pages/english/EnglishTopic'
import { Flashcards } from './pages/Flashcards'
import { Home } from './pages/Home'
import { LessonPage } from './pages/LessonPage'
import { Lessons } from './pages/Lessons'
import { NotFound } from './pages/NotFound'
import { Pronunciation } from './pages/Pronunciation'
import { Quiz } from './pages/Quiz'
import { SoundFamily } from './pages/SoundFamily'
import { Sounds } from './pages/Sounds'
import { Tones } from './pages/Tones'
import { TopicPage } from './pages/TopicPage'
import { Topics } from './pages/Topics'
import { Vocabulary } from './pages/Vocabulary'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="vocabulary" element={<Vocabulary />} />
        <Route path="flashcards" element={<Flashcards />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="tones" element={<Tones />} />
        <Route path="pronunciation" element={<Pronunciation />} />
        <Route path="lessons" element={<Lessons />} />
        <Route path="lessons/:id" element={<LessonPage />} />
        <Route path="sounds" element={<Sounds />} />
        <Route path="sounds/:id" element={<SoundFamily />} />
        <Route path="topics" element={<Topics />} />
        <Route path="topics/:id" element={<TopicPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="english" element={<EnglishLayout />}>
        <Route index element={<EnglishHome />} />
        <Route path="topics/:id" element={<EnglishTopic />} />
        <Route path="practice" element={<EnglishPractice />} />
        <Route path="mistakes" element={<EnglishMistakes />} />
        <Route path="*" element={<EnglishHome />} />
      </Route>
    </Routes>
  )
}
