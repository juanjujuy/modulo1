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
})
