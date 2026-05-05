import {createContext} from 'react';
import type {CartContextInit} from './App.types';

// export const defaultContext: CartContextInit = {
//     items: [],
//     addToCart: () => {
//         console.warn('Функция "addToCart" не определена');
//     },
//     removeFromCart: () => {
//          console.warn('Функция "removeFromCart" не определена');

//     },
// };

export const CartContext = createContext<CartContextInit | undefined>(undefined);