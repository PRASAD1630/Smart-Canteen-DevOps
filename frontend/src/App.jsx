import React, { useEffect, useMemo, useState } from "react";


const API =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api";


function App() {

    const [foods, setFoods] = useState([]);

    const [cart, setCart] = useState([]);

    const [orders, setOrders] = useState([]);

    const [stats, setStats] = useState({});

    const [page, setPage] = useState("menu");

    const [customerName, setCustomerName] =
        useState("");

    const [search, setSearch] =
        useState("");

    const [lastOrder, setLastOrder] =
        useState(null);

    const [message, setMessage] =
        useState("");


    // --------------------------
    // LOAD DATA
    // --------------------------

    const loadData = async () => {

        try {

            const foodResponse =
                await fetch(`${API}/foods`);

            const orderResponse =
                await fetch(`${API}/orders`);

            const statsResponse =
                await fetch(`${API}/stats`);


            const foodData =
                await foodResponse.json();

            const orderData =
                await orderResponse.json();

            const statsData =
                await statsResponse.json();


            setFoods(foodData);

            setOrders(orderData);

            setStats(statsData);

        }

        catch (error) {

            console.error(error);

            setMessage(
                "Backend is not running."
            );

        }
    };


    useEffect(() => {

        loadData();

    }, []);


    // --------------------------
    // SEARCH
    // --------------------------

    const filteredFoods =
        useMemo(() => {

            return foods.filter(food =>
                food.name
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );

        }, [foods, search]);


    // --------------------------
    // CART
    // --------------------------

    const addToCart = (food) => {

        setCart(previousCart => {

            const existing =
                previousCart.find(
                    item => item.id === food.id
                );


            if (existing) {

                return previousCart.map(item =>

                    item.id === food.id

                        ? {
                            ...item,
                            quantity:
                                item.quantity + 1
                        }

                        : item
                );

            }


            return [
                ...previousCart,

                {
                    ...food,
                    quantity: 1
                }
            ];

        });

    };


    const removeFromCart = (id) => {

        setCart(
            cart.filter(
                item => item.id !== id
            )
        );

    };


    const cartTotal = cart.reduce(

        (total, item) =>

            total +
            item.price *
            item.quantity,

        0
    );


    // --------------------------
    // PLACE ORDER
    // --------------------------

    const placeOrder = async () => {

        if (!customerName.trim()) {

            setMessage(
                "Please enter your name."
            );

            return;
        }


        if (cart.length === 0) {

            setMessage(
                "Please add food to cart."
            );

            return;
        }


        try {

            const response =
                await fetch(
                    `${API}/orders`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            customer_name:
                                customerName,

                            items: cart

                        })
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                setMessage(
                    data.error ||
                    "Order failed."
                );

                return;
            }


            setLastOrder(data);

            setCart([]);

            setMessage("");

            await loadData();

            setPage("orders");

        }

        catch (error) {

            console.error(error);

            setMessage(
                "Unable to connect to backend."
            );

        }

    };


    // --------------------------
    // UPDATE STATUS
    // --------------------------

    const updateStatus =
        async (orderId, status) => {

            await fetch(
                `${API}/orders/${orderId}`,

                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        status
                    })
                }
            );


            await loadData();

        };


    return (

        <div>

            {/* NAVBAR */}

            <header className="navbar">

                <div>

                    <h2>
                        🍽️ Smart Canteen
                    </h2>

                    <p>
                        Pre-order • Token • Queue
                    </p>

                </div>


                <nav>

                    <button
                        onClick={() =>
                            setPage("menu")
                        }
                    >
                        Menu
                    </button>


                    <button
                        onClick={() =>
                            setPage("orders")
                        }
                    >
                        My Orders
                    </button>


                    <button
                        onClick={() =>
                            setPage("admin")
                        }
                    >
                        Admin
                    </button>

                </nav>

            </header>


            <main className="container">


                {/* MESSAGE */}

                {message && (

                    <div className="message">

                        {message}

                    </div>

                )}


                {/* MENU */}

                {page === "menu" && (

                    <>

                        <section className="hero">

                            <div>

                                <span>
                                    SMART CAMPUS FOOD
                                </span>

                                <h1>
                                    Skip the queue.
                                    <br />
                                    Order before you arrive.
                                </h1>

                                <p>
                                    Choose your food,
                                    receive a digital
                                    token and track
                                    your order.
                                </p>

                            </div>


                            <div className="hero-icon">
                                🍴
                            </div>

                        </section>


                        <section>

                            <div className="section-header">

                                <h2>
                                    Today's Menu
                                </h2>


                                <input
                                    type="text"
                                    placeholder="Search food..."
                                    value={search}
                                    onChange={
                                        e =>
                                            setSearch(
                                                e.target.value
                                            )
                                    }
                                />

                            </div>


                            <div className="food-grid">

                                {filteredFoods.map(
                                    food => (

                                        <div
                                            className="food-card"
                                            key={food.id}
                                        >

                                            <div className="food-image">

                                                {food.category ===
                                                "Beverages"

                                                    ? "☕"

                                                    : food.category ===
                                                      "Snacks"

                                                    ? "🍔"

                                                    : "🍛"}

                                            </div>


                                            <small>
                                                {
                                                    food.category
                                                }
                                            </small>


                                            <h3>
                                                {food.name}
                                            </h3>


                                            <div className="food-bottom">

                                                <strong>
                                                    ₹
                                                    {
                                                        food.price
                                                    }
                                                </strong>


                                                <button
                                                    onClick={() =>
                                                        addToCart(
                                                            food
                                                        )
                                                    }
                                                >
                                                    + Add
                                                </button>

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        </section>


                        {/* CART */}

                        <section className="cart">

                            <h2>
                                🛒 Your Cart
                            </h2>


                            {cart.length === 0 ? (

                                <p>
                                    Your cart is empty.
                                </p>

                            ) : (

                                <>

                                    {cart.map(
                                        item => (

                                            <div
                                                className="cart-item"
                                                key={item.id}
                                            >

                                                <span>
                                                    {
                                                        item.name
                                                    }
                                                    {" "}
                                                    ×
                                                    {
                                                        item.quantity
                                                    }
                                                </span>


                                                <strong>
                                                    ₹
                                                    {
                                                        item.price *
                                                        item.quantity
                                                    }
                                                </strong>


                                                <button
                                                    onClick={() =>
                                                        removeFromCart(
                                                            item.id
                                                        )
                                                    }
                                                >
                                                    Remove
                                                </button>

                                            </div>

                                        )
                                    )}


                                    <hr />


                                    <input
                                        className="name-input"
                                        placeholder="Enter your name"
                                        value={
                                            customerName
                                        }
                                        onChange={
                                            e =>
                                                setCustomerName(
                                                    e.target.value
                                                )
                                        }
                                    />


                                    <div className="checkout">

                                        <strong>
                                            Total:
                                            {" "}
                                            ₹
                                            {
                                                cartTotal
                                            }
                                        </strong>


                                        <button
                                            className="primary"
                                            onClick={
                                                placeOrder
                                            }
                                        >
                                            Place Order
                                        </button>

                                    </div>

                                </>

                            )}

                        </section>

                    </>

                )}


                {/* ORDERS */}

                {page === "orders" && (

                    <section>

                        <h1>
                            📦 My Orders
                        </h1>


                        {lastOrder && (

                            <div className="success">

                                <h2>
                                    🎉 Order Placed!
                                </h2>

                                <div className="token">

                                    {
                                        lastOrder.token_number
                                    }

                                </div>

                                <p>
                                    Status:
                                    {" "}
                                    {
                                        lastOrder.status
                                    }
                                </p>

                            </div>

                        )}


                        <div className="orders">

                            {orders.length === 0 ? (

                                <p>
                                    No orders yet.
                                </p>

                            ) : (

                                orders.map(
                                    order => (

                                        <div
                                            className="order"
                                            key={order.id}
                                        >

                                            <div>

                                                <strong>
                                                    {
                                                        order.token_number
                                                    }
                                                </strong>

                                                <p>
                                                    {
                                                        order.customer_name
                                                    }
                                                </p>

                                            </div>


                                            <div>

                                                <strong>
                                                    ₹
                                                    {
                                                        order.total_price
                                                    }
                                                </strong>

                                                <p>
                                                    {
                                                        order.created_at
                                                    }
                                                </p>

                                            </div>


                                            <span
                                                className={
                                                    `status ${order.status.toLowerCase()}`
                                                }
                                            >
                                                {
                                                    order.status
                                                }
                                            </span>

                                        </div>

                                    )
                                )

                            )}

                        </div>

                    </section>

                )}


                {/* ADMIN */}

                {page === "admin" && (

                    <section>

                        <h1>
                            👨‍💼 Admin Dashboard
                        </h1>


                        <div className="stats">

                            <div>
                                <span>
                                    Total Orders
                                </span>

                                <strong>
                                    {
                                        stats.total_orders ||
                                        0
                                    }
                                </strong>
                            </div>


                            <div>
                                <span>
                                    Pending
                                </span>

                                <strong>
                                    {
                                        stats.pending ||
                                        0
                                    }
                                </strong>
                            </div>


                            <div>
                                <span>
                                    Preparing
                                </span>

                                <strong>
                                    {
                                        stats.preparing ||
                                        0
                                    }
                                </strong>
                            </div>


                            <div>
                                <span>
                                    Ready
                                </span>

                                <strong>
                                    {
                                        stats.ready ||
                                        0
                                    }
                                </strong>
                            </div>


                            <div>
                                <span>
                                    Revenue
                                </span>

                                <strong>
                                    ₹
                                    {
                                        stats.revenue ||
                                        0
                                    }
                                </strong>
                            </div>

                        </div>


                        <div className="admin-orders">

                            <h2>
                                Order Queue
                            </h2>


                            {orders.map(
                                order => (

                                    <div
                                        className="admin-order"
                                        key={order.id}
                                    >

                                        <strong>
                                            {
                                                order.token_number
                                            }
                                        </strong>


                                        <span>
                                            {
                                                order.customer_name
                                            }
                                        </span>


                                        <span>
                                            ₹
                                            {
                                                order.total_price
                                            }
                                        </span>


                                        <span
                                            className={
                                                `status ${order.status.toLowerCase()}`
                                            }
                                        >
                                            {
                                                order.status
                                            }
                                        </span>


                                        <select
                                            value={
                                                order.status
                                            }
                                            onChange={
                                                e =>
                                                    updateStatus(
                                                        order.id,
                                                        e.target.value
                                                    )
                                            }
                                        >

                                            <option>
                                                Pending
                                            </option>

                                            <option>
                                                Preparing
                                            </option>

                                            <option>
                                                Ready
                                            </option>

                                            <option>
                                                Completed
                                            </option>

                                            <option>
                                                Cancelled
                                            </option>

                                        </select>

                                    </div>

                                )
                            )}

                        </div>

                    </section>

                )}

            </main>


            <footer>

                Smart Canteen
                {" • "}
                DevOps Project
                {" • "}
                Jenkins CI/CD

            </footer>

        </div>

    );

}


export default App;