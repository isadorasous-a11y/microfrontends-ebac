export default function MenuApp() {
  const ITEMS = [
    { id: '1', name: 'Moqueca de Peixe', description: 'Posta de peixe com dendê e leite de coco', price: 69.9 },
    { id: '2', name: 'Bobó de Camarão', description: 'Cremoso de mandioca com camarão', price: 74.5 },
    { id: '3', name: 'Feijoada', description: 'Feijão preto com carnes, arroz e farofa', price: 59.0 }
  ];

  const add = (item) => {
    window.dispatchEvent(new CustomEvent('order:add', { detail: item }));
  };

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Cardápio</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {ITEMS.map((it) => (
          <li key={it.id} style={{ marginBottom: 12, border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
            <div style={{ fontWeight: 600 }}>{it.name}</div>
            <div style={{ fontSize: 14, opacity: 0.8 }}>{it.description}</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>
              <strong>Preço:</strong> R$ {it.price.toFixed(2)}
            </div>
            <button style={{ marginTop: 8, cursor: 'pointer' }} onClick={() => add(it)}>
              Adicionar ao pedido
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
