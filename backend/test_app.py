import os
import tempfile
import pytest

import app as app_module


@pytest.fixture
def client():

    fd, database_path = tempfile.mkstemp()
    os.close(fd)

    old_database = app_module.DATABASE

    app_module.DATABASE = database_path

    app_module.init_db()

    app_module.app.config["TESTING"] = True

    with app_module.app.test_client() as client:
        yield client

    app_module.DATABASE = old_database

    if os.path.exists(database_path):
        os.remove(database_path)


def test_health(client):

    response = client.get("/api/health")

    assert response.status_code == 200

    assert response.json["status"] == "healthy"


def test_foods(client):

    response = client.get("/api/foods")

    assert response.status_code == 200

    assert len(response.json) > 0


def test_create_order(client):

    response = client.post(
        "/api/orders",
        json={
            "customer_name": "Prasad",
            "items": [
                {
                    "name": "Tea",
                    "price": 15,
                    "quantity": 2
                }
            ]
        }
    )

    assert response.status_code == 201

    assert "token_number" in response.json


def test_order_status(client):

    response = client.post(
        "/api/orders",
        json={
            "customer_name": "Test Student",
            "items": [
                {
                    "name": "Burger",
                    "price": 80,
                    "quantity": 1
                }
            ]
        }
    )

    order_id = response.json["order_id"]

    update = client.put(
        f"/api/orders/{order_id}",
        json={"status": "Preparing"}
    )

    assert update.status_code == 200