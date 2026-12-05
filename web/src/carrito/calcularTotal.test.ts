import { describe, expect, it } from 'vitest';
import { calcularTotal } from './calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 para un carrito vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('calcula el total de un producto con descuento redondeado a 2 decimales', () => {
    const total = calcularTotal([{ precio: 99.99, cantidad: 1, descuento: 0.15 }]);
    expect(total).toBe(84.99);
  });

  it('lanza un Error si alguna cantidad es negativa', () => {
    expect(() =>
      calcularTotal([{ precio: 100, cantidad: -1 }])
    ).toThrow(new Error('Cantidad inválida'));
  });

  it('lanza un Error si el descuento supera el 100%', () => {
    expect(() =>
      calcularTotal([{ precio: 100, cantidad: 1, descuento: 1.2 }])
    ).toThrow(new Error('Descuento inválido'));
  });

  it('lanza un Error si el descuento es negativo', () => {
    expect(() =>
      calcularTotal([{ precio: 100, cantidad: 1, descuento: -0.1 }])
    ).toThrow(new Error('Descuento inválido'));
  });
});
