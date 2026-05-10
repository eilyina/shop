import {createContext} from 'react';
import type {CartContextInit} from './App.types';
export const CartContext = createContext<CartContextInit | undefined>(undefined);