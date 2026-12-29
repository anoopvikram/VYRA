// Public catalog snapshot from GET /api/products on 2026-12-29.
// Used on the first visit, before the live database responds.
const products = [
  {
    "id": 2,
    "name": "Oversized Tee",
    "description": null,
    "price": "799.00",
    "image_url": "/tshirt-2.png",
    "category": "women",
    "featured": true,
    "bestseller": true,
    "new_arrival": false,
    "stock": 40
  },
  {
    "id": 3,
    "name": "Pocket Tee",
    "description": null,
    "price": "649.00",
    "image_url": "/tshirt-3.png",
    "category": "men",
    "featured": false,
    "bestseller": true,
    "new_arrival": true,
    "stock": 30
  },
  {
    "id": 4,
    "name": "V-Neck Tee",
    "description": null,
    "price": "559.00",
    "image_url": "/tshirt-4.png",
    "category": "kids",
    "featured": false,
    "bestseller": false,
    "new_arrival": true,
    "stock": 20
  },
  {
    "id": 5,
    "name": "Long Sleeve Tee",
    "description": null,
    "price": "899.00",
    "image_url": "/tshirt-5.png",
    "category": "women",
    "featured": true,
    "bestseller": true,
    "new_arrival": true,
    "stock": 15
  },
  {
    "id": 1,
    "name": "Classic Tee",
    "description": null,
    "price": "999.00",
    "image_url": "/tshirt-1.png",
    "category": "men",
    "featured": true,
    "bestseller": false,
    "new_arrival": true,
    "stock": 50
  }
];

export default products;
