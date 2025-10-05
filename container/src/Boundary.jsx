import { Component } from 'react';

export default class Boundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, err: null };
  }
  static getDerivedStateFromError(err) {
    return { hasError: true, err };
  }
  render() {
    if (this.state.hasError) {
      console.error('Erro ao carregar micro:', this.state.err);
      return (
        <div style={{ padding: 16, color: 'crimson' }}>
          Falha ao carregar micro. Veja o Console (F12) para detalhes.
        </div>
      );
    }
    return this.props.children;
  }
}
