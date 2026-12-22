/*

function novoElemento(tagName, className){
    const elem = document.createElement(tagName)
    elem.className = className
    return elem
}

function Barreira(reversa = false){
    this.elemento = novoElemento('div','barreira')

    const borda = novoElemento('div','borda')
    const corpo = novoElemento('div', 'corpo')
    this.elemento.appendChild(reversa ? corpo : borda)
    this.elemento.appendChild(reversa ? borda : corpo)

    this.setAltura = altura => corpo.style.height = `${altura}px`
}

//const b = new Barreira(true)
//b.setAltura(300)
//document.querySelector('[wm-flappy').appendChild(b.elemento)

function ParDeBarreiras(altura, abertura, x){
    this.elemento = novoElemento('div', 'par-de-barreira')

    this.superior = new Barreira(true)
    this.inferior = new Barreira(false)

    this.elemento.appendChild(this.superior.elemento)
    this.elemento.appendChild(this.inferior.elemento)

    this.sortearAbertura = () => {
        const alturaSuperior = Math.random() * (altura - abertura)
        const alturaInferior = altura - abertura - alturaSuperior
        this.superior.setAltura(alturaSuperior)
        this.inferior.setAltura(alturaInferior)
    }


    this.getX = () => parseInt(this.elemento.style.left.split('px')[0])
    this.setX = x => this.elemento.style.left = `${x}px`
    this.getLargura = () => this.elemento.clientWidth

    this.sortearAbertura()
    this.setX(x)
}

const b = new ParDeBarreiras(700, 200, 800)
document.querySelector('[wm-flappy]').appendChild(b.elemento)
*/

/*
function novoElemento(tagName, className) {
    const elem = document.createElement(tagName)
    elem.className = className
    return elem
}

function Barreira(reversa = false) {
    this.elemento = novoElemento('div', 'barreira')

    const borda = novoElemento('div', 'borda')
    const corpo = novoElemento('div', 'corpo')
    this.elemento.append(reversa ? corpo : borda, reversa ? borda : corpo)

    this.setAltura = altura => {
        corpo.style.height = `${altura}px`
    }
}

function ParDeBarreiras(altura, abertura, x) {
    this.elemento = novoElemento('div', 'par-de-barreira')

    this.superior = new Barreira(true)
    this.inferior = new Barreira(false)
    this.elemento.append(this.superior.elemento, this.inferior.elemento)

    this.sortearAbertura = () => {
        const alturaDisponivel = Math.max(0, altura - abertura)
        const alturaSuperior = Math.random() * alturaDisponivel
        const alturaInferior = alturaDisponivel - alturaSuperior
        this.superior.setAltura(alturaSuperior)
        this.inferior.setAltura(alturaInferior)
    }

    this.getX = () => {
        const atual = parseFloat(this.elemento.style.left)
        return Number.isNaN(atual) ? 0 : atual
    }
    this.setX = novoX => {
        this.elemento.style.left = `${novoX}px`
    }
    this.getLargura = () => this.elemento.clientWidth

    this.sortearAbertura()
    this.setX(x)
}


const container = document.querySelector('[wm-flappy]')
if (container) {
    container.appendChild(b.elemento)
}



/*
function Barreiras(altura, largura, abertura, espaco, notificarPonto){
    this.pares = [
        new ParDeBarreiras(altura, abertura, largura),
        new ParDeBarreiras(altura, abertura, largura + espaco),
        new ParDeBarreiras(altura, abertura, largura + espaco * 2),
        new ParDeBarreiras(altura, abertura, largura + espaco * 3),
    ]

    const deslocamento = 3
    this.animar = ()=> {
        this.pares.forEach(par => {
            par.setX(par.getX() - deslocamento)

            //quando o elemento sair da área do jogo
            if(par.getX() < -par.getLargura()){
                par.setX(par.getX() + espaco * this.pares.length)
                par.sortearAbertura()
            }

            const meia = largura / 2
            const cruzouOMeio = par.getX() + deslocamento >= meio
                && par.getX() < meio
            if(cruzouOMeio) notificarPonto()
        })
    }
}  

const Barreiras = new Barreiras(700, 1100, 200, 400)
const areaDoJogo = document.querySelector('[wm-flappy]')
Barreiras.pares.forEach(par => areaDoJogo.appendChild(par.elemento))
setInterval(() => {
    Barreiras.animar()
}, 20)
*/

/*
function Barreiras(altura, largura, abertura, espaco, notificarPonto) {
    this.pares = [
        new ParDeBarreiras(altura, abertura, largura),
        new ParDeBarreiras(altura, abertura, largura + espaco),
        new ParDeBarreiras(altura, abertura, largura + espaco * 2),
        new ParDeBarreiras(altura, abertura, largura + espaco * 3),
    ]

    const deslocamento = 3
    this.animar = () => {
        this.pares.forEach(par => {
            par.setX(par.getX() - deslocamento)

            // quando o elemento sair da área do jogo
            if (par.getX() < -par.getLargura()) {
                par.setX(par.getX() + espaco * this.pares.length)
                par.sortearAbertura()
            }

            const meio = largura / 2
            const cruzouOMeio = par.getX() + deslocamento >= meio
                && par.getX() < meio

            if (cruzouOMeio && typeof notificarPonto === 'function') {
                notificarPonto()
            }
        })
    }
}

const areaDoJogo = document.querySelector('[wm-flappy]')
if (areaDoJogo) {
    const barreiras = new Barreiras(700, 1100, 200, 400, () => {
        console.log('ponto!')
    })

    barreiras.pares.forEach(par => areaDoJogo.appendChild(par.elemento))

    setInterval(() => {
        barreiras.animar()
    }, 20)
}
*/

/*
function novoElemento(tagName, className) {
    const elem = document.createElement(tagName)
    elem.className = className
    return elem
}

function Barreira(reversa = false) {
    this.elemento = novoElemento('div', 'barreira')

    const borda = novoElemento('div', 'borda')
    const corpo = novoElemento('div', 'corpo')
    this.elemento.append(reversa ? corpo : borda, reversa ? borda : corpo)

    this.setAltura = altura => {
        corpo.style.height = `${altura}px`
    }
}

function ParDeBarreiras(altura, abertura, x) {
    this.elemento = novoElemento('div', 'par-de-barreira')

    this.superior = new Barreira(true)
    this.inferior = new Barreira(false)
    this.elemento.append(this.superior.elemento, this.inferior.elemento)

    this.sortearAbertura = () => {
        const alturaDisponivel = Math.max(0, altura - abertura)
        const alturaSuperior = Math.random() * alturaDisponivel
        const alturaInferior = alturaDisponivel - alturaSuperior
        this.superior.setAltura(alturaSuperior)
        this.inferior.setAltura(alturaInferior)
    }

    this.getX = () => {
        const atual = parseFloat(this.elemento.style.left)
        return Number.isNaN(atual) ? 0 : atual
    }
    this.setX = novoX => {
        this.elemento.style.left = `${novoX}px`
    }
    this.getLargura = () => this.elemento.clientWidth

    this.sortearAbertura()
    this.setX(x)
}

function Barreiras(altura, largura, abertura, espaco, notificarPonto) {
    this.pares = [
        new ParDeBarreiras(altura, abertura, largura),
        new ParDeBarreiras(altura, abertura, largura + espaco),
        new ParDeBarreiras(altura, abertura, largura + espaco * 2),
        new ParDeBarreiras(altura, abertura, largura + espaco * 3),
    ]

    const deslocamento = 3
    this.animar = () => {
        this.pares.forEach(par => {
            par.setX(par.getX() - deslocamento)

            // quando o elemento sair da área do jogo
            if (par.getX() < -par.getLargura()) {
                par.setX(par.getX() + espaco * this.pares.length)
                par.sortearAbertura()
            }

            const meio = largura / 2
            const cruzouOMeio = par.getX() + deslocamento >= meio
                && par.getX() < meio
            if (cruzouOMeio && typeof notificarPonto === 'function') {
                notificarPonto()
            }
        })
    }
}

function Passaro(alturaJogo) {
    let voando = false
    let timerVoo = null

    this.elemento = novoElemento('img', 'passaro')
    this.elemento.src = 'imgs/passaro.png'

    this.getY = () => {
        const valor = parseFloat(this.elemento.style.bottom)
        return Number.isNaN(valor) ? 0 : valor
    }
    this.setY = y => {
        this.elemento.style.bottom = `${y}px`
    }

    const iniciarVoo = () => {
        voando = true
        clearTimeout(timerVoo)
        timerVoo = setTimeout(() => { voando = false }, 130)
    }

    window.addEventListener('keydown', () => { voando = true })
    window.addEventListener('keyup', () => { voando = false })
    this.elemento.addEventListener('pointerdown', e => {
        e.stopPropagation()
        iniciarVoo()
    })

    this.animar = () => {
        const alturaImg = this.elemento.clientHeight || 40
        const novoY = this.getY() + (voando ? 8 : -5)
        const alturaMaxima = Math.max(0, alturaJogo - alturaImg)

        if (novoY <= 0) {
            this.setY(0)
        } else if (novoY >= alturaMaxima) {
            this.setY(alturaMaxima)
        } else {
            this.setY(novoY)
        }
    }

    this.setY(alturaJogo / 2)
}
*/

/*
function novoElemento(tagName, className) {
    const elem = document.createElement(tagName)
    elem.className = className
    return elem
}

function Barreira(reversa = false) {
    this.elemento = novoElemento('div', 'barreira')

    const borda = novoElemento('div', 'borda')
    const corpo = novoElemento('div', 'corpo')
    this.elemento.append(reversa ? corpo : borda, reversa ? borda : corpo)

    this.setAltura = altura => {
        corpo.style.height = `${altura}px`
    }
}

function ParDeBarreiras(altura, abertura, x) {
    this.elemento = novoElemento('div', 'par-de-barreira')

    this.superior = new Barreira(true)
    this.inferior = new Barreira(false)
    this.elemento.append(this.superior.elemento, this.inferior.elemento)

    this.sortearAbertura = () => {
        const alturaDisponivel = Math.max(0, altura - abertura)
        const alturaSuperior = Math.random() * alturaDisponivel
        const alturaInferior = alturaDisponivel - alturaSuperior
        this.superior.setAltura(alturaSuperior)
        this.inferior.setAltura(alturaInferior)
    }

    this.getX = () => {
        const atual = parseFloat(this.elemento.style.left)
        return Number.isNaN(atual) ? 0 : atual
    }
    this.setX = novoX => {
        this.elemento.style.left = `${novoX}px`
    }
    this.getLargura = () => this.elemento.clientWidth

    this.sortearAbertura()
    this.setX(x)
}

function Barreiras(altura, largura, abertura, espaco, notificarPonto) {
    this.pares = [
        new ParDeBarreiras(altura, abertura, largura),
        new ParDeBarreiras(altura, abertura, largura + espaco),
        new ParDeBarreiras(altura, abertura, largura + espaco * 2),
        new ParDeBarreiras(altura, abertura, largura + espaco * 3),
    ]

    const deslocamento = 3
    this.animar = () => {
        this.pares.forEach(par => {
            par.setX(par.getX() - deslocamento)

            if (par.getX() < -par.getLargura()) {
                par.setX(par.getX() + espaco * this.pares.length)
                par.sortearAbertura()
            }

            const meio = largura / 2
            const cruzouOMeio = par.getX() + deslocamento >= meio
                && par.getX() < meio
            if (cruzouOMeio && typeof notificarPonto === 'function') {
                notificarPonto()
            }
        })
    }
}

function Passaro(alturaJogo) {
    let voando = false
    let timerVoo = null

    this.elemento = novoElemento('img', 'passaro')
    this.elemento.src = 'imgs/passaro.png'

    this.getY = () => {
        const valor = parseFloat(this.elemento.style.bottom)
        return Number.isNaN(valor) ? 0 : valor
    }
    this.setY = y => {
        this.elemento.style.bottom = `${y}px`
    }

    const iniciarVoo = () => {
        voando = true
        clearTimeout(timerVoo)
        timerVoo = setTimeout(() => { voando = false }, 130)
    }

    window.addEventListener('keydown', () => { voando = true })
    window.addEventListener('keyup', () => { voando = false })
    this.elemento.addEventListener('pointerdown', e => {
        e.stopPropagation()
        iniciarVoo()
    })

    this.animar = () => {
        const alturaImg = this.elemento.clientHeight || 40
        const novoY = this.getY() + (voando ? 8 : -5)
        const alturaMaxima = Math.max(0, alturaJogo - alturaImg)

        if (novoY <= 0) {
            this.setY(0)
        } else if (novoY >= alturaMaxima) {
            this.setY(alturaMaxima)
        } else {
            this.setY(novoY)
        }
    }

    this.setY(alturaJogo / 2)
}

function iniciarJogo() {
    const areaDoJogo = document.querySelector('[wm-flappy]')
    if (!areaDoJogo) return

    const altura = areaDoJogo.clientHeight || 700
    const largura = areaDoJogo.clientWidth || 1100

    const passaro = new Passaro(altura)
    const barreiras = new Barreiras(altura, largura, 200, 400, () => {
        console.log('ponto!')
    })

    areaDoJogo.appendChild(new Progresso().elemento)
    areaDoJogo.append(passaro.elemento, ...barreiras.pares.map(par => par.elemento))
    areaDoJogo.addEventListener('pointerdown', () => {
        passaro.elemento.dispatchEvent(new PointerEvent('pointerdown'))
    })

    setInterval(() => {
        barreiras.animar()
        passaro.animar()
    }, 20)
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarJogo)
} else {
    iniciarJogo()
}


function Progresso(){
    this.elemento = novoElemento('span', 'progresso')
    this.atualizarPontos = pontos => {
        this.elemento.innerHTMl = pontos
    }

    this.atualizarPontos(0)
}

function FlappyBird(){
    let pontos = 0

    const areaDoJogo = document.querySelector('[wm-flappy]')
    const altura = areaDoJogo.clientHeight
    const largura = areaDoJogo.clientWidth

    const progresso = new Progresso()
    const barreiras = new Barreiras(altura, largura, 200, 400,
        () => progresso.atualizarPontos(++pontos))
    const passaro = new Passaro(altura)

    areaDoJogo.appendChild(progresso.elemento)
    areaDoJogo.appendChild(passaro.elemento)
    barreiras.pares.forEach(par => areaDoJogo.appendChild(par.elemento))

    this.start = () => {
        // loop do jogo

        const temporizador = setInterval(() => {
            barreiras.animar()
            passaro.animar()
        }, 20)
    }
}

new FlappyBird().start()
*/

/*
function novoElemento(tagName, className) {
    const elem = document.createElement(tagName)
    elem.className = className
    return elem
}

function Barreira(reversa = false) {
    this.elemento = novoElemento('div', 'barreira')

    const borda = novoElemento('div', 'borda')
    const corpo = novoElemento('div', 'corpo')
    this.elemento.append(reversa ? corpo : borda, reversa ? borda : corpo)

    this.setAltura = altura => {
        corpo.style.height = `${altura}px`
    }
}

function ParDeBarreiras(altura, abertura, x) {
    this.elemento = novoElemento('div', 'par-de-barreira')

    this.superior = new Barreira(true)
    this.inferior = new Barreira(false)
    this.elemento.append(this.superior.elemento, this.inferior.elemento)

    this.sortearAbertura = () => {
        const alturaDisponivel = Math.max(0, altura - abertura)
        const alturaSuperior = Math.random() * alturaDisponivel
        const alturaInferior = alturaDisponivel - alturaSuperior
        this.superior.setAltura(alturaSuperior)
        this.inferior.setAltura(alturaInferior)
    }

    this.getX = () => {
        const atual = parseFloat(this.elemento.style.left)
        return Number.isNaN(atual) ? 0 : atual
    }
    this.setX = novoX => {
        this.elemento.style.left = `${novoX}px`
    }
    this.getLargura = () => this.elemento.clientWidth

    this.sortearAbertura()
    this.setX(x)
}

function Barreiras(altura, largura, abertura, espaco, notificarPonto) {
    this.pares = [
        new ParDeBarreiras(altura, abertura, largura),
        new ParDeBarreiras(altura, abertura, largura + espaco),
        new ParDeBarreiras(altura, abertura, largura + espaco * 2),
        new ParDeBarreiras(altura, abertura, largura + espaco * 3),
    ]

    const deslocamento = 3
    this.animar = () => {
        this.pares.forEach(par => {
            par.setX(par.getX() - deslocamento)

            if (par.getX() < -par.getLargura()) {
                par.setX(par.getX() + espaco * this.pares.length)
                par.sortearAbertura()
            }

            const meio = largura / 2
            const cruzouOMeio = par.getX() + deslocamento >= meio
                && par.getX() < meio
            if (cruzouOMeio && typeof notificarPonto === 'function') {
                notificarPonto()
            }
        })
    }
}

function Passaro(alturaJogo) {
    let voando = false
    let timerVoo = null

    this.elemento = novoElemento('img', 'passaro')
    this.elemento.src = 'imgs/passaro.png'

    this.getY = () => {
        const valor = parseFloat(this.elemento.style.bottom)
        return Number.isNaN(valor) ? 0 : valor
    }
    this.setY = y => {
        this.elemento.style.bottom = `${y}px`
    }

    const iniciarVoo = () => {
        voando = true
        clearTimeout(timerVoo)
        timerVoo = setTimeout(() => { voando = false }, 130)
    }

    this.impulsionar = iniciarVoo

    window.addEventListener('keydown', () => { voando = true })
    window.addEventListener('keyup', () => { voando = false })
    this.elemento.addEventListener('pointerdown', e => {
        e.stopPropagation()
        iniciarVoo()
    })

    this.animar = () => {
        const alturaImg = this.elemento.clientHeight || 40
        const novoY = this.getY() + (voando ? 8 : -5)
        const alturaMaxima = Math.max(0, alturaJogo - alturaImg)

        if (novoY <= 0) {
            this.setY(0)
        } else if (novoY >= alturaMaxima) {
            this.setY(alturaMaxima)
        } else {
            this.setY(novoY)
        }
    }

    this.setY(alturaJogo / 2)
}

function Progresso() {
    this.elemento = novoElemento('span', 'progresso')
    this.atualizarPontos = pontos => {
        this.elemento.textContent = pontos
    }

    this.atualizarPontos(0)
}

function estaoSobreposos(elementoA, elementoB){
    const a = elementoA.getBoundingClientRect()
    const b = elementoB.getBoundingClientRect()

    const horizontal = a.left + a.width >= b.left
        && b.left + b.width >= a.left
    const vertical = a.top + a.heigth >= b.top
        && b.top + b.height >= a.top
    return horizontal && vertical
}

function colidiu(passaro, horizontal){
    let colidiu = false
    barreiras.pares.forEach(parDeBarreiras =>{
        if(!colidiu){
            const superior = parDeBarreiras.superior.elemento
            const inferior = parDeBarreiras.inferior.elemento
            colidiu = estadoSobrepostos(passaro.elemento, superior)
                || estadoSobrepostos(passaro.elemento, inferior)
        }
    })
    return colidiu
}

function FlappyBird() {
    let pontos = 0
    let temporizador = null

    const areaDoJogo = document.querySelector('[wm-flappy]')
    if (!areaDoJogo) return

    const altura = areaDoJogo.clientHeight || 700
    const largura = areaDoJogo.clientWidth || 1200

    areaDoJogo.replaceChildren()

    const progresso = new Progresso()
    const barreiras = new Barreiras(altura, largura, 200, 400, () => {
        pontos += 1
        progresso.atualizarPontos(pontos)
    })
    const passaro = new Passaro(altura)

    areaDoJogo.append(
        progresso.elemento,
        passaro.elemento,
        ...barreiras.pares.map(par => par.elemento)
    )

    areaDoJogo.addEventListener('pointerdown', () => {
        passaro.impulsionar()
    })

    this.start = () => {
        clearInterval(temporizador)
        temporizador = setInterval(() => {
            barreiras.animar()
            passaro.animar()

            if(colidiu(passaro, barreiras)){
                clearInterval(temporizador)
            }
        }, 20)
    }

    this.stop = () => {
        clearInterval(temporizador)
        temporizador = null
    }
}

function iniciarFlappy() {
    const jogo = new FlappyBird()
    if (jogo.start) jogo.start()
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarFlappy)
} else {
    iniciarFlappy()
}

*/

function novoElemento(tagName, className) {
    const elem = document.createElement(tagName)
    elem.className = className
    return elem
}

function Barreira(reversa = false) {
    this.elemento = novoElemento('div', 'barreira')

    const borda = novoElemento('div', 'borda')
    const corpo = novoElemento('div', 'corpo')
    this.elemento.append(reversa ? corpo : borda, reversa ? borda : corpo)

    this.setAltura = altura => {
        corpo.style.height = `${altura}px`
    }
}

function ParDeBarreiras(altura, abertura, x) {
    this.elemento = novoElemento('div', 'par-de-barreira')

    this.superior = new Barreira(true)
    this.inferior = new Barreira(false)
    this.elemento.append(this.superior.elemento, this.inferior.elemento)

    this.sortearAbertura = () => {
        const alturaDisponivel = Math.max(0, altura - abertura)
        const alturaSuperior = Math.random() * alturaDisponivel
        const alturaInferior = alturaDisponivel - alturaSuperior
        this.superior.setAltura(alturaSuperior)
        this.inferior.setAltura(alturaInferior)
    }

    this.getX = () => {
        const atual = parseFloat(this.elemento.style.left)
        return Number.isNaN(atual) ? 0 : atual
    }
    this.setX = novoX => {
        this.elemento.style.left = `${novoX}px`
    }
    this.getLargura = () => this.elemento.clientWidth

    this.sortearAbertura()
    this.setX(x)
}

function Barreiras(altura, largura, abertura, espaco, notificarPonto) {
    this.pares = [
        new ParDeBarreiras(altura, abertura, largura),
        new ParDeBarreiras(altura, abertura, largura + espaco),
        new ParDeBarreiras(altura, abertura, largura + espaco * 2),
        new ParDeBarreiras(altura, abertura, largura + espaco * 3),
    ]

    const deslocamento = 3
    this.animar = () => {
        this.pares.forEach(par => {
            par.setX(par.getX() - deslocamento)

            if (par.getX() < -par.getLargura()) {
                par.setX(par.getX() + espaco * this.pares.length)
                par.sortearAbertura()
            }

            const meio = largura / 2
            const cruzouOMeio = par.getX() + deslocamento >= meio
                && par.getX() < meio
            if (cruzouOMeio && typeof notificarPonto === 'function') {
                notificarPonto()
            }
        })
    }
}

function Passaro(alturaJogo) {
    let voando = false
    let timerVoo = null

    this.elemento = novoElemento('img', 'passaro')
    this.elemento.src = 'imgs/passaro.png'

    this.getY = () => {
        const valor = parseFloat(this.elemento.style.bottom)
        return Number.isNaN(valor) ? 0 : valor
    }
    this.setY = y => {
        this.elemento.style.bottom = `${y}px`
    }

    const iniciarVoo = () => {
        voando = true
        clearTimeout(timerVoo)
        timerVoo = setTimeout(() => { voando = false }, 130)
    }

    this.impulsionar = iniciarVoo

    window.addEventListener('keydown', () => { voando = true })
    window.addEventListener('keyup', () => { voando = false })
    this.elemento.addEventListener('pointerdown', e => {
        e.stopPropagation()
        iniciarVoo()
    })

    this.animar = () => {
        const alturaImg = this.elemento.clientHeight || 40
        const novoY = this.getY() + (voando ? 8 : -5)
        const alturaMaxima = Math.max(0, alturaJogo - alturaImg)

        if (novoY <= 0) {
            this.setY(0)
        } else if (novoY >= alturaMaxima) {
            this.setY(alturaMaxima)
        } else {
            this.setY(novoY)
        }
    }

    this.setY(alturaJogo / 2)
}

function Progresso() {
    this.elemento = novoElemento('span', 'progresso')
    this.atualizarPontos = pontos => {
        this.elemento.textContent = pontos
    }

    this.atualizarPontos(0)
}

function estaoSobrepostos(elementoA, elementoB) {
    const a = elementoA.getBoundingClientRect()
    const b = elementoB.getBoundingClientRect()

    const horizontal = a.left + a.width >= b.left
        && b.left + b.width >= a.left
    const vertical = a.top + a.height >= b.top
        && b.top + b.height >= a.top
    return horizontal && vertical
}

function colidiu(passaro, barreiras) {
    let bateu = false
    barreiras.pares.forEach(parDeBarreiras => {
        if (!bateu) {
            const superior = parDeBarreiras.superior.elemento
            const inferior = parDeBarreiras.inferior.elemento
            bateu = estaoSobrepostos(passaro.elemento, superior)
                || estaoSobrepostos(passaro.elemento, inferior)
        }
    })
    return bateu
}

function FlappyBird() {
    let pontos = 0
    let temporizador = null
    let gameOver = false

    const areaDoJogo = document.querySelector('[wm-flappy]')
    if (!areaDoJogo) return

    const altura = areaDoJogo.clientHeight || 700
    const largura = areaDoJogo.clientWidth || 1200

    areaDoJogo.replaceChildren()

    const progresso = new Progresso()
    const barreiras = new Barreiras(altura, largura, 200, 400, () => {
        pontos += 1
        progresso.atualizarPontos(pontos)
    })
    const passaro = new Passaro(altura)

    const avisoGameOver = novoElemento('div', 'game-over')
    avisoGameOver.textContent = 'Game Over - Clique para reiniciar'
    avisoGameOver.style.display = 'none'

    areaDoJogo.append(
        progresso.elemento,
        passaro.elemento,
        ...barreiras.pares.map(par => par.elemento),
        avisoGameOver
    )

    const reiniciar = () => {
        gameOver = false
        avisoGameOver.style.display = 'none'
        iniciarFlappy()
    }

    areaDoJogo.addEventListener('pointerdown', () => {
        if (gameOver) {
            reiniciar()
            return
        }
        passaro.impulsionar()
    })

    this.stop = () => {
        clearInterval(temporizador)
        temporizador = null
    }

    this.start = () => {
        this.stop()
        temporizador = setInterval(() => {
            barreiras.animar()
            passaro.animar()

            if (colidiu(passaro, barreiras)) {
                this.stop()
                gameOver = true
                avisoGameOver.style.display = 'block'
            }
        }, 20)
    }
}

let jogoAtual = null

function iniciarFlappy() {
    if (jogoAtual && jogoAtual.stop) {
        jogoAtual.stop()
    }
    jogoAtual = new FlappyBird()
    if (jogoAtual && jogoAtual.start) {
        jogoAtual.start()
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarFlappy)
} else {
    iniciarFlappy()
}

