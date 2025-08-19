import React, { useState } from 'react';
import './App.css';

function App() {
  const [formaSelecionada, setFormaSelecionada] = useState('');
  const [medidas, setMedidas] = useState({});
  const [area, setArea] = useState(null);
  const [erro, setErro] = useState('');

  const formas = [
    { id: 'triangulo', nome: 'Triângulo', formula: 'A = (b × h) ÷ 2' },
    { id: 'retangulo', nome: 'Retângulo', formula: 'A = b × h' },
    { id: 'quadrado', nome: 'Quadrado', formula: 'A = l²' }
  ];

  const handleFormaChange = (forma) => {
    setFormaSelecionada(forma);
    setMedidas({});
    setArea(null);
    setErro('');
  };

  const handleMedidaChange = (campo, valor) => {
    setMedidas(prev => ({
      ...prev,
      [campo]: parseFloat(valor) || 0
    }));
    setErro('');
  };

  const calcularArea = () => {
    if (!formaSelecionada) {
      setErro('Por favor, selecione uma forma geométrica.');
      return;
    }

    let resultado = 0;
    let camposObrigatorios = [];

    switch (formaSelecionada) {
      case 'triangulo':
        if (!medidas.base || !medidas.altura) {
          camposObrigatorios = ['base', 'altura'];
        } else {
          resultado = (medidas.base * medidas.altura) / 2;
        }
        break;
      case 'retangulo':
        if (!medidas.base || !medidas.altura) {
          camposObrigatorios = ['base', 'altura'];
        } else {
          resultado = medidas.base * medidas.altura;
        }
        break;
      case 'quadrado':
        if (!medidas.lado) {
          camposObrigatorios = ['lado'];
        } else {
          resultado = medidas.lado * medidas.lado;
        }
        break;
      default:
        setErro('Forma geométrica não reconhecida.');
        return;
    }

    if (camposObrigatorios.length > 0) {
      setErro(`Por favor, preencha os campos: ${camposObrigatorios.join(', ')}`);
      return;
    }

    if (resultado <= 0) {
      setErro('As medidas devem ser valores positivos.');
      return;
    }

    setArea(resultado);
    setErro('');
  };

  const renderizarCampos = () => {
    switch (formaSelecionada) {
      case 'triangulo':
      case 'retangulo':
        return (
          <div className="campos-medidas">
            <div className="campo">
              <label htmlFor="base">Base:</label>
              <input
                type="number"
                id="base"
                value={medidas.base || ''}
                onChange={(e) => handleMedidaChange('base', e.target.value)}
                placeholder="Digite a base"
                step="0.01"
                min="0"
              />
            </div>
            <div className="campo">
              <label htmlFor="altura">Altura:</label>
              <input
                type="number"
                id="altura"
                value={medidas.altura || ''}
                onChange={(e) => handleMedidaChange('altura', e.target.value)}
                placeholder="Digite a altura"
                step="0.01"
                min="0"
              />
            </div>
          </div>
        );
      case 'quadrado':
        return (
          <div className="campos-medidas">
            <div className="campo">
              <label htmlFor="lado">Lado:</label>
              <input
                type="number"
                id="lado"
                value={medidas.lado || ''}
                onChange={(e) => handleMedidaChange('lado', e.target.value)}
                placeholder="Digite o lado"
                step="0.01"
                min="0"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const obterFormula = () => {
    const forma = formas.find(f => f.id === formaSelecionada);
    return forma ? forma.formula : '';
  };

  const renderizarForma = () => {
    if (!formaSelecionada || !medidas) return null;

    const svgWidth = 300;
    const svgHeight = 200;
    const padding = 20;

    switch (formaSelecionada) {
      case 'triangulo':
        if (!medidas.base || !medidas.altura) return null;
        const base = medidas.base;
        const altura = medidas.altura;
        const escala = Math.min((svgWidth - 2 * padding) / base, (svgHeight - 2 * padding) / altura);
        const baseEscalada = base * escala;
        const alturaEscalada = altura * escala;
        const x1 = (svgWidth - baseEscalada) / 2;
        const y1 = (svgHeight + alturaEscalada) / 2;
        const x2 = x1 + baseEscalada;
        const y2 = y1;
        const x3 = x1 + baseEscalada / 2;
        const y3 = y1 - alturaEscalada;

        return (
          <div className="visualizacao-forma">
            <h3>Visualização da Forma:</h3>
            <svg width={svgWidth} height={svgHeight} className="forma-svg">
              <polygon
                points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`}
                fill="rgba(52, 152, 219, 0.3)"
                stroke="#3498db"
                strokeWidth="2"
              />
              <text x={x1 + baseEscalada/2} y={y1 + 15} textAnchor="middle" className="medida-texto">
                Base: {base}
              </text>
              <text x={x3 + 15} y={y3 + alturaEscalada/2} textAnchor="middle" className="medida-texto">
                Altura: {altura}
              </text>
            </svg>
          </div>
        );

      case 'retangulo':
        if (!medidas.base || !medidas.altura) return null;
        const baseRect = medidas.base;
        const alturaRect = medidas.altura;
        const escalaRect = Math.min((svgWidth - 2 * padding) / baseRect, (svgHeight - 2 * padding) / alturaRect);
        const baseRectEscalada = baseRect * escalaRect;
        const alturaRectEscalada = alturaRect * escalaRect;
        const xRect = (svgWidth - baseRectEscalada) / 2;
        const yRect = (svgHeight - alturaRectEscalada) / 2;

        return (
          <div className="visualizacao-forma">
            <h3>Visualização da Forma:</h3>
            <svg width={svgWidth} height={svgHeight} className="forma-svg">
              <rect
                x={xRect}
                y={yRect}
                width={baseRectEscalada}
                height={alturaRectEscalada}
                fill="rgba(52, 152, 219, 0.3)"
                stroke="#3498db"
                strokeWidth="2"
              />
              <text x={xRect + baseRectEscalada/2} y={yRect - 10} textAnchor="middle" className="medida-texto">
                Base: {baseRect}
              </text>
              <text x={xRect - 10} y={yRect + alturaRectEscalada/2} textAnchor="middle" className="medida-texto" transform={`rotate(-90, ${xRect - 10}, ${yRect + alturaRectEscalada/2})`}>
                Altura: {alturaRect}
              </text>
            </svg>
          </div>
        );

      case 'quadrado':
        if (!medidas.lado) return null;
        const lado = medidas.lado;
        const escalaLado = Math.min((svgWidth - 2 * padding) / lado, (svgHeight - 2 * padding) / lado);
        const ladoEscalado = lado * escalaLado;
        const xQuadrado = (svgWidth - ladoEscalado) / 2;
        const yQuadrado = (svgHeight - ladoEscalado) / 2;

        return (
          <div className="visualizacao-forma">
            <h3>Visualização da Forma:</h3>
            <svg width={svgWidth} height={svgHeight} className="forma-svg">
              <rect
                x={xQuadrado}
                y={yQuadrado}
                width={ladoEscalado}
                height={ladoEscalado}
                fill="rgba(52, 152, 219, 0.3)"
                stroke="#3498db"
                strokeWidth="2"
              />
              <text x={xQuadrado + ladoEscalado/2} y={yQuadrado - 10} textAnchor="middle" className="medida-texto">
                Lado: {lado}
              </text>
            </svg>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Calculadora de Áreas</h1>
        <p className="subtitle">Calcule a área de diferentes formas geométricas</p>

        <div className="selecao-forma">
          <h2>Selecione a forma geométrica:</h2>
          <div className="botoes-formas">
            {formas.map((forma) => (
              <button
                key={forma.id}
                className={`botao-forma ${formaSelecionada === forma.id ? 'ativo' : ''}`}
                onClick={() => handleFormaChange(forma.id)}
              >
                {forma.nome}
              </button>
            ))}
          </div>
        </div>

        {formaSelecionada && (
          <div className="formula">
            <h3>Fórmula:</h3>
            <p className="formula-texto">{obterFormula()}</p>
          </div>
        )}

        {formaSelecionada && (
          <div className="entrada-dados">
            <h3>Digite as medidas:</h3>
            {renderizarCampos()}
            <button className="botao-calcular" onClick={calcularArea}>
              Calcular Área
            </button>
          </div>
        )}

        {erro && (
          <div className="erro">
            <p>{erro}</p>
          </div>
        )}

        {formaSelecionada && medidas && Object.keys(medidas).length > 0 && renderizarForma()}

        {area !== null && (
          <div className="resultado">
            <h3>Resultado:</h3>
            <p className="area-valor">
              Área = {area.toFixed(2)}²
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
