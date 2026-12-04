# Geometry Area Calculator

React educational calculator for triangle, rectangle and square areas. The interface selects a shape, accepts dimensions, displays formulas and calculates area with basic error feedback.

Install dependencies using npm and inspect package scripts to launch locally. Validate each dimension independently: the current result-based positivity check can accept some negative inputs. Add tests for missing, negative and non-finite values.

## Previous documentation

# Calculadora de Áreas - Aplicação React

Uma aplicação React moderna e responsiva para calcular áreas de diferentes formas geométricas com visualização gráfica em tempo real.

## Funcionalidades

- **Triângulo**: Calcula área usando base × altura ÷ 2
- **Retângulo**: Calcula área usando base × altura  
- **Quadrado**: Calcula área usando lado²
- **Visualização Gráfica**: Renderiza as formas geométricas com base nas medidas inseridas
- Interface intuitiva e responsiva
- Validação de entrada de dados
- Exibição das fórmulas utilizadas
- Design moderno com gradientes e animações
- **Nova funcionalidade**: Geração de imagens SVG das formas com medidas em tempo real

## Instalação

1. Certifique-se de ter o Node.js instalado (versão 14 ou superior)
2. Clone ou baixe este repositório
3. Abra o terminal na pasta do projeto
4. Execute o comando para instalar as dependências:

```bash
npm install
```

## Executando a Aplicação

Para iniciar a aplicação em modo de desenvolvimento:

```bash
npm start
```

A aplicação será aberta automaticamente no seu navegador no endereço `http://localhost:3000`.

## Como Usar

1. **Selecione a forma geométrica** clicando em um dos botões (Triângulo, Retângulo ou Quadrado)
2. **Digite as medidas necessárias**:
   - Para triângulo e retângulo: base e altura
   - Para quadrado: lado
3. **Visualize a forma** que será renderizada automaticamente com as medidas inseridas
4. **Clique em "Calcular Área"** para obter o resultado
5. A área será exibida em unidades²

## Visualização das Formas

A aplicação agora inclui uma funcionalidade de renderização gráfica que:

- **Gera imagens SVG** das formas geométricas em tempo real
- **Mostra as medidas** diretamente sobre as formas
- **Escala automaticamente** as formas para caber na tela
- **Atualiza dinamicamente** conforme o usuário digita os valores
- **Suporta todas as formas**: triângulo, retângulo e quadrado

### Exemplos de Visualização:

- **Triângulo**: Mostra um triângulo com base e altura marcados
- **Retângulo**: Exibe um retângulo com base e altura rotulados
- **Quadrado**: Apresenta um quadrado com o lado marcado

## Tecnologias Utilizadas

- React 18 com Hooks (useState)
- SVG para renderização gráfica
- CSS3 com gradientes, animações e design responsivo
- Validação de entrada de dados
- Interface intuitiva e moderna

## Estrutura do Projeto

```
src/
├── App.js          # Componente principal da aplicação
├── App.css         # Estilos da aplicação
├── index.js        # Ponto de entrada da aplicação
└── index.css       # Estilos globais

public/
└── index.html      # Arquivo HTML principal
```

## Personalização

Você pode facilmente adicionar novas formas geométricas editando o array `formas` no arquivo `App.js` e implementando a lógica de cálculo correspondente na função `calcularArea`, bem como a renderização visual na função `renderizarForma`.

## Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `build/`.

## Licença

Este projeto é de código aberto e pode ser usado livremente para fins educacionais e comerciais.
