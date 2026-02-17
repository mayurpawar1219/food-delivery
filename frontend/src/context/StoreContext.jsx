import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

  const url = "https://food-delivery-yltt.onrender.com";

  const [cardItems, setCardItems] = useState({});
  const [food_list, setFoodList] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // ---------------- ADD TO CART ----------------
  const addToCart = async (itemId) => {
    setCardItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] ? prev[itemId] + 1 : 1,
    }));

    if (token) {
      try {
        await axios.post(
          url + "/api/cart/add",
          { itemId },
          { headers: { token } }
        );
      } catch (error) {
        console.log("Add Cart Error:", error.response?.data);
      }
    }
  };

  // ---------------- REMOVE FROM CART ----------------
  const removeFromCart = async (itemId) => {
    setCardItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] - 1,
    }));

    if (token) {
      try {
        await axios.post(
          url + "/api/cart/remove",
          { itemId },
          { headers: { token } }
        );
      } catch (error) {
        console.log("Remove Cart Error:", error.response?.data);
      }
    }
  };

  // ---------------- TOTAL CART AMOUNT ----------------
  const getTotalCartAmount = () => {
    let totalAmount = 0;

    for (const item in cardItems) {
      if (cardItems[item] > 0) {
        let itemInfo = food_list.find(
          (product) => product._id === item
        );

        if (itemInfo) {
          totalAmount += itemInfo.price * cardItems[item];
        }
      }
    }

    return totalAmount;
  };

  // ---------------- FETCH FOOD LIST ----------------
  const fetchFoodList = async () => {
    try {
      const response = await axios.get(url + "/api/food/list");
      setFoodList(response.data.data || []);
    } catch (error) {
      console.log("Food List Error:", error.response?.data);
    }
  };

  // ---------------- LOAD CART DATA ----------------
  const loadCartData = async (storedToken) => {
    try {
      const response = await axios.post(
        url + "/api/cart/get",
        {},
        { headers: { token: storedToken } }
      );

      setCardItems(response.data.cartData || {});
    } catch (error) {
      console.log("Invalid Token. Clearing...");
      localStorage.removeItem("token");
      setToken("");
      setCardItems({});
    }
  };

  // ---------------- LOAD INITIAL DATA ----------------
  useEffect(() => {
    const loadData = async () => {
      await fetchFoodList();

      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
        await loadCartData(storedToken);
      }
    };

    loadData();
  }, []);

  const contextValue = {
    food_list,
    cardItems,
    setCardItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
