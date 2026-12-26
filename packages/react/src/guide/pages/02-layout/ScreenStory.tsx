import AppScreen from './AppScreen.tsx';
import DocumentScreen from './DocumentScreen.tsx';

type Props = {
  screen: 'app' | 'document';
};

export default function ScreenStory({ screen }: Props) {
  return <>{screen === 'app' ? <AppScreen /> : <DocumentScreen />}</>;
}
