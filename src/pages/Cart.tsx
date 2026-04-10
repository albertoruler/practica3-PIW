import React from 'react';
import { useCartContext } from '../context/CartContext';
import '../styles/Cart.css';

interface CartProps {
  onViewDetail: (productId: number) => void;
}

export const Cart: React.FC<CartProps> = ({ onViewDetail }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotal } = useCartContext();

  return (
    <div className="cart-page" style={{ padding: '2rem' }}>
      <h2>Carrito de Compra</h2>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <p>Tu carrito está vacío</p>
          <p>Agrega productos desde Favoritos o el catálogo</p>
        </div>
      ) : (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb', backgroundColor: '#f9fafb' }}>
                <th style={{ padding: '10px', textAlign: 'left', fontWeight: 'bold' }}>Producto</th>
                <th style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold', width: '100px' }}>Precio</th>
                <th style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold', width: '120px' }}>Cantidad</th>
                <th style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold', width: '120px' }}>Subtotal</th>
                <th style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold', width: '100px' }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td
                    style={{
                      padding: '15px 10px',
                      cursor: 'pointer',
                      color: '#2563eb',
                      textDecoration: 'underline',
                    }}
                    onClick={() => onViewDetail(item.id)}
                  >
                    {item.title}
                  </td>
                  <td style={{ padding: '15px 10px', textAlign: 'center', color: '#2563eb', fontWeight: 'bold' }}>
                    ${item.price.toFixed(2)}
                  </td>
                  <td style={{ padding: '15px 10px', textAlign: 'center' }}>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      style={{
                        width: '50px',
                        padding: '5px',
                        textAlign: 'center',
                        border: '1px solid #e5e7eb',
                        borderRadius: '4px',
                      }}
                    />
                  </td>
                  <td style={{ padding: '15px 10px', textAlign: 'center', fontWeight: 'bold' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                  <td style={{ padding: '15px 10px', textAlign: 'center' }}>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        padding: '5px 10px',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                      }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
            <button
              onClick={clearCart}
              style={{
                padding: '10px 20px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              Vaciar Carrito
            </button>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>
              Total: ${getTotal().toFixed(2)}
            </div>
            <button
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
              }}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};
