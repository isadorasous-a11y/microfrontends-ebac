import { Suspense, lazy } from 'react';
import Boundary from './Boundary';

const MenuApp  = lazy(() => import('menu/MenuApp'));
const OrderApp = lazy(() => import('order/OrderApp'));

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
      <h1>Restaurante — Container</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Boundary>
          <div style={{ border: '1px solid #eee', borderRadius: 8, minHeight: 120 }}>
            <Suspense fallback={<div>Carregando Cardápio...</div>}>
              <MenuApp />
            </Suspense>
          </div>
        </Boundary>

        <Boundary>
          <div style={{ border: '1px solid #eee', borderRadius: 8, minHeight: 120 }}>
            <Suspense fallback={<div>Carregando Pedido...</div>}>
              <OrderApp />
            </Suspense>
          </div>
        </Boundary>
      </div>
    </div>
  );
}
