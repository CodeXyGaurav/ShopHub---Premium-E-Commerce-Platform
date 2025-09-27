import { useDispatch } from 'react-redux'
import { updateCartItem, removeFromCart } from '../redux/cartSlice'

const CartItem = ({ item }) => {
  const dispatch = useDispatch()

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateCartItem({
        cartItemId: item.id,
        quantity: newQuantity
      }))
    }
  }

  const handleRemove = () => {
    dispatch(removeFromCart(item.id))
  }

  const subtotal = item.product.price * item.quantity

  return (
    <div className="flex items-center py-4 border-b">
      <img
        src={item.product.imageUrl || 'https://via.placeholder.com/100x100?text=No+Image'}
        alt={item.product.name}
        className="w-20 h-20 object-cover rounded"
      />
      
      <div className="flex-1 ml-4">
        <h3 className="text-lg font-semibold">{item.product.name}</h3>
        <p className="text-gray-600">${item.product.price}</p>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
        >
          -
        </button>
        
        <span className="w-12 text-center">{item.quantity}</span>
        
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
        >
          +
        </button>
      </div>
      
      <div className="ml-4 text-lg font-semibold">
        ${subtotal.toFixed(2)}
      </div>
      
      <button
        onClick={handleRemove}
        className="ml-4 text-red-600 hover:text-red-800"
      >
        Remove
      </button>
    </div>
  )
}

export default CartItem