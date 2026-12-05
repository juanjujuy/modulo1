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

  it('lanza un Error si el descuento es NaN', () => {
    expect(() =>
      calcularTotal([{ precio: 100, cantidad: 1, descuento: Number.NaN }])
    ).toThrow(new Error('Descuento inválido'));
  });

  it('acepta descuento 0 y descuento 1 (100%) en los límites válidos', () => {
    expect(calcularTotal([{ precio: 150, cantidad: 2, descuento: 0 }])).toBe(300);
    expect(calcularTotal([{ precio: 150, cantidad: 2, descuento: 1 }])).toBe(0);
  });

  it('devuelve 0 cuando la cantidad o el precio son 0', () => {
    expect(calcularTotal([{ precio: 250, cantidad: 0 }])).toBe(0);
    expect(calcularTotal([{ precio: 0, cantidad: 3, descuento: 0.2 }])).toBe(0);
  });

  it('suma múltiples ítems y evita errores de punto flotante al redondear', () => {
    const total = calcularTotal([
      { precio: 0.1, cantidad: 1 },
      { precio: 0.2, cantidad: 1 },
      { precio: 19.99, cantidad: 2, descuento: 0.1 },
    ]);
    expect(total).toBe(36.28);
  });
});
