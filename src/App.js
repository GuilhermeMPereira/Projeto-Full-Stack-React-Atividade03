import Button from './componentes/Button'
import './App.css';



function App() {
  return(
  <body className='body'>
    <div className='App'>
      <h1 className='nome'>Guilherme Pereira</h1>
      <Button className='button' title="Cadastrar"></Button>
    </div>
    <div className='texto'>

  <title>História do Universo</title>
  <h1>História do Universo — Linha do Tempo</h1>

  <h2>1. O início — O Big Bang (~13,8 bilhões de anos)</h2>
  <ul>
    <p>Origem em uma singularidade extremamente quente e densa.</p>
    <p>Expansão do próprio espaço — não uma explosão dentro do espaço.</p>
    <p>Rápido esfriamento nas frações iniciais de segundo.</p>
  </ul>

  <h2>2. Partículas e formação dos primeiros átomos</h2>
  <ul>
    <p>Formação de prótons, nêutrons e elétrons.</p>
    <p>~380 mil anos: prótons e elétrons se combinam formando hidrogênio e hélio.</p>
    <p>Liberação da Radiação Cósmica de Fundo — sinal observável até hoje.</p>
  </ul>

  <h2>3. Nascimento das primeiras estrelas e galáxias</h2>
  <ul>
    <p>Gás acumulado por gravidade formou as primeiras estrelas.</p>
    <p>Fusão nuclear no interior das estrelas cria elementos mais pesados.</p>
    <p>Formação das primeiras galáxias, agregados de bilhões de estrelas.</p>
  </ul>

  <h2>4. Supernovas e os elementos pesados</h2>
  <ul>
    <p>Estrelas massivas explodem como supernovas, espalhando elementos como ferro e ouro.</p>
    <p>Esses elementos alimentam a formação de novos sistemas estelares e planetas.</p>
  </ul>

  <h2>5. Formação do Sistema Solar (~4,6 bilhões de anos)</h2>
  <ul>
    <p>O Sol se forma no centro de uma nuvem protoplanetária.</p>
    <p>Planetas, luas, asteroides e cometas se originam do material residual.</p>
    <p>A Terra se consolida e, com o tempo, torna-se habitável.</p>
  </ul>

  <h2>6. Surgimento da vida na Terra</h2>
  <ul>
    <p>Vida aparece há pelo menos ~3,5 bilhões de anos (organismos simples).</p>
    <p>Evolução gradual até formas complexas; seres humanos modernos surgem ~200 mil anos atrás.</p>
  </ul>

  <h2>7. Presente e possíveis futuros</h2>
    <ul>
      <p>Observamos uma expansão acelerada do universo — atribuída à energia escura.</p>
      <p>Possíveis destinos a longo prazo incluem: Big Freeze, Big Crunch ou Big Rip.</p>
    </ul>
   
    </div>
  </body>
  )
}

export default App;
