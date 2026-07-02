import { useParams } from 'react-router-dom';
import ReadingLayout from '../components/Reading/ReadingLayout';

export default function ReadingPage() {
  const { type } = useParams<{ type: string }>();

  const validTypes = ['single', 'three-card', 'celtic-cross'];
  const spreadType = type && validTypes.includes(type) ? type : 'single';

  return <ReadingLayout spreadType={spreadType} />;
}
