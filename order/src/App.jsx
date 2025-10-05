import { useEffect, useMemo, useState } from 'react';

export default function OrderApp() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const handler = (e) => setItems((prev) => [...prev, e.detail]);
    window.addEventListener('order:add', handler);
    return () => window.removeEventListener('order:add', handler);
  }, []);

  const total = useMemo(
    () => items.reduce((acc, it) => acc + (it.price || 0), 0),
    [items]
  );

  const clear = () => setItems([]);

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Pedido</h2>
      {items.length === 0 ? (
        <p>Nenhum item adicionado ainda.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th align="left">Item</th>
              <th align="right">Preço (R$)</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={`${item.id}-${idx}`}>
                <td style={{ borderBottom: '1px solid #eee', padding: '4px 0' }}>
                  {item.name}
                </td>
                <td align="right" style={{ borderBottom: '1px solid #eee', padding: '4px 0' }}>
                  {(item.price || 0).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td style={{ fontWeight: 700, paddingTop: 8 }}>Total</td>
              <td align="right" style={{ fontWeight: 700, paddingTop: 8 }}>
                {total.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      )}
      <button onClick={clear} style={{ marginTop: 12, cursor: 'pointer', padding: '6px 12px', borderRadius: 4 }}>
        Limpar pedido
      </button>
    </div>
  );
}
