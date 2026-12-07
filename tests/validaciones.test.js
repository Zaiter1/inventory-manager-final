
// Miguel Zaiter - 2025-0928
// HU-08 - Validacion de datos de productos (IMF-11)

const { expect } = require('chai')
const addContext = require('mochawesome/addContext')
const path = require('path')

const {
    iniciarServidor,
    detenerServidor
} = require('./helpers/server')

const {
    iniciarNavegador,
    tomarCaptura,
    cerrarNavegador
} = require('./helpers/browser')

const {
    iniciarSesionValida
} = require('./helpers/actions')

describe('HU-08 - Validacion de datos de productos', function () {

    let driver

    const productoOriginal = {
        id: 1,
        nombre: 'Teclado',
        precio: 1500,
        cantidad: 10
    }

    beforeEach(async function () {

        driver = null

        await iniciarServidor([productoOriginal])

        driver = await iniciarNavegador()

        await iniciarSesionValida(driver)
    })

    afterEach(async function () {

        try {

            if (driver) {

                const estado = this.currentTest.state === 'passed'
                    ? 'PASS'
                    : 'FAIL'

                const codigo = this.currentTest.title.split(' ')[0]

                const rutaCaptura = await tomarCaptura(
                    driver,
                    `HU08_${codigo}_${estado}`
                )

                addContext(this, {
                    title: 'Evidencia del escenario',
                    value: '../screenshots/' + path.basename(rutaCaptura)
                })
            }

        } finally {

            try {
                await cerrarNavegador(driver)
            } finally {
                await detenerServidor()
            }
        }
    })

    // Enviar solicitudes directamente a la API
    async function solicitarAPI(ruta, metodo, datos = null) {

        const respuesta = await driver.executeAsyncScript(
            function (ruta, metodo, datos, done) {

                const opciones = {
                    method: metodo
                }

                if (datos !== null) {
                    opciones.headers = {
                        'Content-Type': 'application/json'
                    }

                    opciones.body = JSON.stringify(datos)
                }

                fetch(ruta, opciones)
                    .then(async respuesta => {
                        done({
                            estado: respuesta.status,
                            datos: await respuesta.json()
                        })
                    })
                    .catch(error => done({
                        error: error.message
                    }))

            }, ruta, metodo, datos
        )

        addContext(thisContext, {
            title: `${metodo} ${ruta}`,
            value: respuesta
        })

        return respuesta
    }

    let thisContext

    beforeEach(function () {
        thisContext = this
    })

    // Verificar que los datos originales permanecen intactos
    async function comprobarInventarioOriginal() {

        const respuesta = await solicitarAPI(
            '/productos',
            'GET'
        )

        expect(respuesta.estado).to.equal(200)

        expect(respuesta.datos).to.deep.equal([
            productoOriginal
        ])
    }

    // Verificar una respuesta de validacion incorrecta
    async function comprobarRechazo(respuesta) {

        expect(respuesta.estado).to.equal(400)

        expect(respuesta.datos.mensaje).to.equal(
            'Datos del producto invalidos'
        )

        await comprobarInventarioOriginal()
    }

    // CP16 - Registro sin cuerpo
    it('CP16 - Rechazar registro sin cuerpo', async function () {

        const respuesta = await solicitarAPI(
            '/productos',
            'POST'
        )

        await comprobarRechazo(respuesta)
    })

    // CP17 - Actualizacion sin cuerpo
    it('CP17 - Rechazar actualizacion sin cuerpo', async function () {

        const respuesta = await solicitarAPI(
            '/productos/1',
            'PUT'
        )

        await comprobarRechazo(respuesta)
    })

    // CP18 - Precio de tipo string
    it('CP18 - Rechazar precio de tipo string', async function () {

        const respuesta = await solicitarAPI(
            '/productos',
            'POST',
            {
                nombre: 'Mouse',
                precio: '500',
                cantidad: 10
            }
        )

        await comprobarRechazo(respuesta)
    })

    // CP19 - Cantidad de tipo string
    it('CP19 - Rechazar cantidad de tipo string', async function () {

        const respuesta = await solicitarAPI(
            '/productos',
            'POST',
            {
                nombre: 'Mouse',
                precio: 500,
                cantidad: '10'
            }
        )

        await comprobarRechazo(respuesta)
    })

    // CP20 - Campos faltantes
    it('CP20 - Rechazar registro con campos faltantes', async function () {

        const respuesta = await solicitarAPI(
            '/productos',
            'POST',
            {
                nombre: 'Mouse'
            }
        )

        await comprobarRechazo(respuesta)
    })

    // CP21 - Actualizacion con datos invalidos
    it('CP21 - Rechazar actualizacion con datos invalidos', async function () {

        const respuesta = await solicitarAPI(
            '/productos/1',
            'PUT',
            {
                nombre: 'Teclado modificado',
                precio: -500,
                cantidad: 2.5
            }
        )

        await comprobarRechazo(respuesta)
    })

    // CP22 - Normalizar nombre al registrar
    it('CP22 - Normalizar nombre al registrar producto', async function () {

        const respuesta = await solicitarAPI(
            '/productos',
            'POST',
            {
                nombre: '   Mouse optico   ',
                precio: 600,
                cantidad: 5
            }
        )

        expect(respuesta.estado).to.equal(201)

        expect(respuesta.datos.nombre).to.equal(
            'Mouse optico'
        )

        const inventario = await solicitarAPI(
            '/productos',
            'GET'
        )

        expect(inventario.estado).to.equal(200)

        expect(inventario.datos).to.have.lengthOf(2)

        expect(inventario.datos[1].nombre).to.equal(
            'Mouse optico'
        )
    })

    // CP23 - Normalizar nombre al actualizar
    it('CP23 - Normalizar nombre al actualizar producto', async function () {

        const respuesta = await solicitarAPI(
            '/productos/1',
            'PUT',
            {
                nombre: '   Teclado mecanico   ',
                precio: 2500,
                cantidad: 15
            }
        )

        expect(respuesta.estado).to.equal(200)

        expect(respuesta.datos).to.deep.equal({
            id: 1,
            nombre: 'Teclado mecanico',
            precio: 2500,
            cantidad: 15
        })

        const inventario = await solicitarAPI(
            '/productos',
            'GET'
        )

        expect(inventario.estado).to.equal(200)

        expect(inventario.datos).to.deep.equal([
            {
                id: 1,
                nombre: 'Teclado mecanico',
                precio: 2500,
                cantidad: 15
            }
        ])
    })

    // CP24 - Inicio de sesion sin cuerpo
    it('CP24 - Rechazar inicio de sesion sin cuerpo', async function () {

        const respuesta = await solicitarAPI(
            '/login',
            'POST'
        )

        expect(respuesta.estado).to.equal(400)

        expect(respuesta.datos.mensaje).to.equal(
            'Datos de inicio de sesion invalidos'
        )
    })
})
