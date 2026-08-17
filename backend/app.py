from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from datetime import datetime

app = Flask(__name__)
CORS(app)

DATABASE = "canteen.db"


def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS foods (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price REAL NOT NULL,
            available INTEGER DEFAULT 1
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            items TEXT NOT NULL,
            total_price REAL NOT NULL,
            token_number TEXT NOT NULL,
            status TEXT DEFAULT 'Pending',
            created_at TEXT NOT NULL
        )
    """)

    # Add sample food only when table is empty
    count = conn.execute(
        "SELECT COUNT(*) FROM foods"
    ).fetchone()[0]

    if count == 0:
        foods = [
            ("Chicken Biryani", "Main Course", 120),
            ("Veg Fried Rice", "Main Course", 90),
            ("Paneer Roll", "Snacks", 70),
            ("Burger", "Snacks", 80),
            ("Tea", "Beverages", 15),
            ("Coffee", "Beverages", 20),
            ("Fresh Lime", "Beverages", 30)
        ]

        conn.executemany("""
            INSERT INTO foods(name, category, price)
            VALUES (?, ?, ?)
        """, foods)

    conn.commit()
    conn.close()


# -------------------------
# HEALTH CHECK
# -------------------------

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "message": "Smart Canteen Backend is running"
    })


# -------------------------
# FOOD APIs
# -------------------------

@app.route("/api/foods", methods=["GET"])
def get_foods():

    conn = get_db()

    foods = conn.execute("""
        SELECT * FROM foods
        WHERE available = 1
        ORDER BY category, name
    """).fetchall()

    conn.close()

    return jsonify([dict(food) for food in foods])


@app.route("/api/foods", methods=["POST"])
def add_food():

    data = request.get_json()

    if not data:
        return jsonify({"error": "No data provided"}), 400

    name = data.get("name")
    category = data.get("category")
    price = data.get("price")

    if not name or not category or price is None:
        return jsonify({
            "error": "name, category and price are required"
        }), 400

    conn = get_db()

    cursor = conn.execute("""
        INSERT INTO foods(name, category, price, available)
        VALUES (?, ?, ?, 1)
    """, (name, category, float(price)))

    conn.commit()

    food_id = cursor.lastrowid

    conn.close()

    return jsonify({
        "message": "Food added successfully",
        "food_id": food_id
    }), 201


@app.route("/api/foods/<int:food_id>", methods=["DELETE"])
def delete_food(food_id):

    conn = get_db()

    conn.execute("""
        UPDATE foods
        SET available = 0
        WHERE id = ?
    """, (food_id,))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Food removed successfully"
    })


# -------------------------
# ORDER APIs
# -------------------------

@app.route("/api/orders", methods=["GET"])
def get_orders():

    conn = get_db()

    orders = conn.execute("""
        SELECT *
        FROM orders
        ORDER BY id DESC
    """).fetchall()

    conn.close()

    return jsonify([dict(order) for order in orders])


@app.route("/api/orders", methods=["POST"])
def create_order():

    data = request.get_json()

    if not data:
        return jsonify({"error": "No data provided"}), 400

    customer_name = data.get("customer_name")
    items = data.get("items")

    if not customer_name:
        return jsonify({
            "error": "Customer name is required"
        }), 400

    if not items:
        return jsonify({
            "error": "Cart is empty"
        }), 400

    # Calculate total
    total_price = 0

    for item in items:

        price = float(item.get("price", 0))
        quantity = int(item.get("quantity", 1))

        total_price += price * quantity

    conn = get_db()

    # Generate token
    order_count = conn.execute(
        "SELECT COUNT(*) FROM orders"
    ).fetchone()[0]

    token_number = f"C-{order_count + 1:03d}"

    created_at = datetime.now().strftime(
        "%Y-%m-%d %H:%M:%S"
    )

    cursor = conn.execute("""
        INSERT INTO orders
        (
            customer_name,
            items,
            total_price,
            token_number,
            status,
            created_at
        )
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        customer_name,
        str(items),
        total_price,
        token_number,
        "Pending",
        created_at
    ))

    conn.commit()

    order_id = cursor.lastrowid

    conn.close()

    return jsonify({
        "message": "Order placed successfully",
        "order_id": order_id,
        "token_number": token_number,
        "total_price": total_price,
        "status": "Pending"
    }), 201


# -------------------------
# UPDATE ORDER STATUS
# -------------------------

@app.route("/api/orders/<int:order_id>", methods=["PUT"])
def update_order(order_id):

    data = request.get_json()

    status = data.get("status")

    allowed_status = [
        "Pending",
        "Preparing",
        "Ready",
        "Completed",
        "Cancelled"
    ]

    if status not in allowed_status:

        return jsonify({
            "error": "Invalid order status"
        }), 400

    conn = get_db()

    conn.execute("""
        UPDATE orders
        SET status = ?
        WHERE id = ?
    """, (status, order_id))

    conn.commit()

    conn.close()

    return jsonify({
        "message": "Order status updated",
        "status": status
    })


# -------------------------
# DASHBOARD STATISTICS
# -------------------------

@app.route("/api/stats", methods=["GET"])
def get_stats():

    conn = get_db()

    total_orders = conn.execute(
        "SELECT COUNT(*) FROM orders"
    ).fetchone()[0]

    pending = conn.execute(
        "SELECT COUNT(*) FROM orders WHERE status='Pending'"
    ).fetchone()[0]

    preparing = conn.execute(
        "SELECT COUNT(*) FROM orders WHERE status='Preparing'"
    ).fetchone()[0]

    ready = conn.execute(
        "SELECT COUNT(*) FROM orders WHERE status='Ready'"
    ).fetchone()[0]

    completed = conn.execute(
        "SELECT COUNT(*) FROM orders WHERE status='Completed'"
    ).fetchone()[0]

    revenue = conn.execute(
        "SELECT COALESCE(SUM(total_price), 0) "
        "FROM orders WHERE status='Completed'"
    ).fetchone()[0]

    conn.close()

    return jsonify({
        "total_orders": total_orders,
        "pending": pending,
        "preparing": preparing,
        "ready": ready,
        "completed": completed,
        "revenue": round(revenue, 2)
    })


# -------------------------
# START APPLICATION
# -------------------------

init_db()

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )