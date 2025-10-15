import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articulos: [
        { codigo: 1, descripcion: 'Coca-Cola', precio: 2.50 },
        { codigo: 2, descripcion: 'Inka-Cola', precio: 2.20 },
        { codigo: 3, descripcion: 'Fanta', precio: 1.70 }
      ]
    };
    this.borrar = this.borrar.bind(this);
  }

  borrar(cod) {
    const fila = document.querySelector(`tr[data-id="${cod}"]`);
    if (fila) {
      fila.classList.add("removing");
      setTimeout(() => {
        this.setState({
          articulos: this.state.articulos.filter(el => el.codigo !== cod)
        });
      }, 300);
    }
  }

  render() {
    return (
      <div className="main-wrapper">
        <div className="card shadow-lg border-0 animate-fadeIn">
          <div className="card-header text-white text-center py-3">
            <h1 className="mb-0">
              <i className="bi bi-box-seam me-2"></i>Gestor de Artículos
            </h1>
          </div>
          <div className="card-body">
            {this.state.articulos.length > 0 ? (
              <table className="table table-striped table-hover align-middle text-center mb-0">
                <thead className="table-primary">
                  <tr>
                    <th scope="col" style={{ width: '15%' }}>Código</th>
                    <th scope="col">Descripción</th>
                    <th scope="col" style={{ width: '20%' }}>Precio</th>
                    <th scope="col" style={{ width: '20%' }}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {this.state.articulos.map(elemento => (
                    <tr key={elemento.codigo} data-id={elemento.codigo}>
                      <td>{elemento.codigo}</td>
                      <td>{elemento.descripcion}</td>
                      <td>S/ {elemento.precio.toFixed(2)}</td>
                      <td>
                        <button
                          onClick={() => this.borrar(elemento.codigo)}
                          className="btn btn-danger btn-sm"
                        >
                          <i className="bi bi-trash3 me-1"></i> Borrar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="alert alert-info text-center empty-list-card">
                <i className="bi bi-emoji-frown fs-4"></i> <br />
                <strong>No hay artículos en la lista</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default App;
