
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("fireKitchenCart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("fireKitchenCart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (food, quantity = 1) => {
    if (!food?._id || !Number.isInteger(quantity) || quantity < 1) {
      return;
    }

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item._id === food._id
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item._id === food._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...previousItems, { ...food, quantity }];
    });
  };

  const updateQuantity = (foodId, quantity) => {
    if (!Number.isInteger(quantity)) return;

    if (quantity < 1) {
      removeFromCart(foodId);
      return;
    }

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item._id === foodId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (foodId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item._id !== foodId)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
