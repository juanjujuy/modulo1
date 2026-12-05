import { describe, expect, it } from 'vitest'
import { calcularTotal } from './calcularTotal'

describe('calcularTotal', () => {
  it('devuelve 0 cuando el carrito está vacío', () => {
    expect(calcularTotal([])).toBe(0)
  })

  it('aplica el descuento de un producto y redondea a 2 decimales', () => {
    const total = calcularTotal([
      { precio: 19.99, cantidad: 3, descuento: 0.15 },
    ])

    expect(total).toBe(50.97)
  })

  it('lanza un error si la cantidad es negativa', () => {
    expect(() => calcularTotal([{ precio: 50, cantidad: -1 }])).toThrowError(
      'Cantidad inválida',
    )
  })

  it('lanza un error si el descuento es mayor a 100%', () => {
    expect(() =>
      calcularTotal([{ precio: 100, cantidad: 1, descuento: 1.5 }]),
    ).toThrowError('Descuento inválido')
  })

  it('trata el descuento ausente como 0', () => {
    expect(calcularTotal([{ precio: 25, cantidad: 2 }])).toBe(50)
  })

  it('acepta un descuento de 0', () => {
    expect(calcularTotal([{ precio: 40, cantidad: 1, descuento: 0 }])).toBe(40)
  })

  it('deja el producto en 0 cuando el descuento es exactamente 100%', () => {
    expect(
      calcularTotal([
        { precio: 80, cantidad: 2, descuento: 1 },
        { precio: 15, cantidad: 1 },
      ]),
    ).toBe(15)
  })

  it('lanza un error si el descuento supera 100% por poco', () => {
    expect(() =>
      calcularTotal([{ precio: 10, cantidad: 1, descuento: 1.0001 }]),
    ).toThrowError('Descuento inválido')
  })

  it('no suma nada cuando la cantidad es 0', () => {
    expect(
      calcularTotal([{ precio: 100, cantidad: 0, descuento: 0.5 }]),
    ).toBe(0)
  })

  it('lanza un error si una cantidad posterior es negativa', () => {
    expect(() =>
      calcularTotal([
        { precio: 10, cantidad: 1 },
        { precio: 20, cantidad: -1 },
      ]),
    ).toThrowError('Cantidad inválida')
  })

  it('suma varios productos con y sin descuento', () => {
    expect(
      calcularTotal([
        { precio: 100, cantidad: 1, descuento: 0.1 },
        { precio: 50, cantidad: 2, descuento: 1 },
        { precio: 20, cantidad: 1 },
      ]),
    ).toBe(110)
  })

  it('acepta una cantidad fraccionaria', () => {
    expect(calcularTotal([{ precio: 10, cantidad: 2.5 }])).toBe(25)
  })

  it('redondea el total acumulado a 2 decimales', () => {
    expect(
      calcularTotal([
        { precio: 1.004, cantidad: 1 },
        { precio: 1.004, cantidad: 1 },
      ]),
    ).toBe(2.01)
  })

  it('redondea un total con error de punto flotante', () => {
    expect(
      calcularTotal([
        { precio: 0.1, cantidad: 1 },
        { precio: 0.2, cantidad: 1 },
      ]),
    ).toBe(0.3)
  })
})
