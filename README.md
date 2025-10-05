# Microfrontends EBAC — React + Webpack Module Federation

## Objetivo
Aplicação dividida em três projetos:
- **container** (host): integra e orquestra os micros.
- **menu** (Cardápio): lista pratos e emite eventos `order:add`.
- **order** (Pedido): escuta `order:add` e exibe itens + total.

## Tecnologias
React 18, Webpack 5, Module Federation, JavaScript.

## Como rodar (dev)
Abra 3 terminais e execute:
```bash
cd menu && npm install && npm start      # http://localhost:3001
cd order && npm install && npm start     # http://localhost:3002
cd container && npm install && npm start # http://localhost:3000
