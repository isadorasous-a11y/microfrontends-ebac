import { createRoot } from 'react-dom/client';
import MenuApp from './App';

const mount = (el) => {
  const root = createRoot(el);
  root.render(<MenuApp />);
};

const el = document.getElementById('root');
if (el) mount(el);

export { mount };
