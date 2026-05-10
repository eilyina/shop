import {useState, type ReactNode} from 'react'
import {Card, Flex, Button, Typography} from 'antd';
import {ShoppingCartOutlined} from '@ant-design/icons';
import type {CartItem, ProductListProps} from './App.types';
import {CartContext} from './CartContext'
import {useCartContext} from './useCartContext'

const {Meta} = Card;

const products: CartItem[] = [
  { id: 1, title: "Callebaut темный 54.5% каллеты, 2.5 кг", price: 2850, image: 'https://pekan-shop.ru/image/cache/data/1cshokolad--glazur--kakao-/molochnyy-shokolad-/shokolad-molochnyy-33-6-callebaut--2-5-kg-(823-rt-u71)-_00000415-415x415.jpg'},
  { id: 2, title: "Callebaut молочный 33.6% каллеты, 2.5 кг", price: 2990, image: 'https://shocko.ru/images/stories/virtuemart/product/Callebaut%20Milk_823.jpg'},
  { id: 3, title: "Cacao Barry белый 28% каллеты, 2.5 кг", price: 3150, image: 'https://shocko.ru/images/stories/virtuemart/product/Callebaut_Velvet_napolnenie.webp'},
  { id: 4, title: "Irca рубиновый шоколад, 1 кг", price: 1890, image: 'https://biskvit-shop.ru/upload/resize_cache/webp/resize_cache/iblock/9dc/500_500_140cd750bba9870f18aada2478b24840a/k4khd3nhvodqwm5q0dqgrswxm3ol2nkh.webp'},
  { id: 5, title: "Sicao темный 70% для ганаша, 5 кг", price: 3600, image:'https://shocko.ru/images/stories/virtuemart/product/Sicao.webp'},
]

const Header = () => {
  const {items} = useCartContext()

  return (
  <header>
    <p>В корзине товаров: {items.length}</p>
  </header>
  )
}

const ProductItem = (props: CartItem) => { 
  const {items, addToCart, removeFromCart} = useCartContext()
  
  return (<Card 
      cover={<img
        style={{ maxHeight: 300}}
        src={props.image}
      />}
      style={{ width: 300}}
      actions={[ 
        items.some((cartItem) => cartItem.id === props.id) ? 
      <Button onClick={() => removeFromCart(props.id)}>Удалить</Button> :
      <ShoppingCartOutlined   onClick={() => addToCart(props)}/> 
    ]}
    >
      <Meta
        title={props.title}
        description={`${props.price} ₽`}
    /></Card>)

  }

const ProductList = ({items}: ProductListProps) => (
  <Flex gap="10px" wrap="wrap" justify="center">
    {items.map(item => (
      <ProductItem key={item.id} {...item} />
   ))}
  </Flex>)

const Cart = () => {
  const {items} = useCartContext()

  return (
  <section>
    <Typography.Title>Корзина</Typography.Title>
    {items.length === 0 ? <p>Нет товаров в корзине</p> : <ProductList items={items}></ProductList>}
 </section>)
}


const CartContextProvider = ({children}: {children: ReactNode}) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (item: CartItem) => setCartItems([...cartItems, item]);
  const handleRemoveFromCart = (id: number) => setCartItems(cartItems.filter(item => id !== item.id));

    return (
      <CartContext.Provider value={{items: cartItems, addToCart: handleAddToCart, removeFromCart: handleRemoveFromCart}}>
      {children}
     </CartContext.Provider>
  )

}

function App() {
  return (
    <CartContextProvider>
      <>
       <Header/>
      <ProductList items={products}></ProductList>
      <Cart/>
      </>
    </CartContextProvider>
  )
}

export default App
