import { createRoot } from 'react-dom/client';
import OrderApp from './App';

const mount = (el) => {
  const root = createRoot(el);
  root.render(<OrderApp />);
};

const el = document.getElementById('root');
if (el) mount(el);

export { mount };
