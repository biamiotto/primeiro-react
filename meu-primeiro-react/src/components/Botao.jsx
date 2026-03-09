import { useState } from 'react'

function Botao() {
    const [ contador, setContador ] = useState(0)

    return (
        <>
        <h3>Valor: {contador}</h3>
            <button onClick={() => setContador(contador + 1)}>Aumentar</button>
            <button onClick={() => setContador(contador - 1)}>Diminuir</button>
            <button onClick={() => setContador(0)}>Zerar</button>
        </>
    )
}

export default Botao
