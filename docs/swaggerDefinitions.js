/**
 * @openapi
 * openapi: 3.0.0
 * info:
 *   title: Product Management API
 *   version: 1.1.0
 *   description: |
 *     API for Product Management including Products, Cart, Orders, Invoice, and Google OAuth authentication.
 * servers:
 *   - url: http://localhost:5000
 *
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "64f0c1234567890abcdef123"
 *         googleId:
 *           type: string
 *           example: "1234567890"
 *         name:
 *           type: string
 *           example: "John Doe"
 *         email:
 *           type: string
 *           example: "john@example.com"
 *         role:
 *           type: string
 *           example: "user"
 *
 *     Product:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "68dc1e8cb48935302d5afd2a"
 *         title:
 *           type: string
 *           example: "Test Product"
 *         description:
 *           type: string
 *           example: "Sample product description"
 *         price:
 *           type: number
 *           example: 100
 *         category:
 *           type: string
 *           example: "Electronics"
 *         image:
 *           type: string
 *           example: "https://via.placeholder.com/150"
 *         stock:
 *           type: integer
 *           example: 10
 *
 *     CartItem:
 *       type: object
 *       properties:
 *         product:
 *           $ref: '#/components/schemas/Product'
 *         quantity:
 *           type: integer
 *           example: 2
 *
 *     Cart:
 *       type: object
 *       properties:
 *         user:
 *           $ref: '#/components/schemas/User'
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CartItem'
 *
 *     OrderItem:
 *       type: object
 *       properties:
 *         product:
 *           $ref: '#/components/schemas/Product'
 *         quantity:
 *           type: integer
 *           example: 2
 *         price:
 *           type: number
 *           example: 100
 *
 *     Order:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "68f0c1234567890abcdef456"
 *         user:
 *           $ref: '#/components/schemas/User'
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/OrderItem'
 *         totalAmount:
 *           type: number
 *           example: 200
 *         status:
 *           type: string
 *           example: "paid"
 *         paymentIntentId:
 *           type: string
 *           example: "pi_1Fxxxxxxx"
 *
 * paths:
 *   /auth/google:
 *     get:
 *       summary: Login with Google OAuth
 *       responses:
 *         '302':
 *           description: Redirects to Google OAuth login
 *
 *   /products:
 *     get:
 *       summary: Get all products
 *       description: Retrieve all products. Supports filtering by category, minPrice, maxPrice.
 *       parameters:
 *         - in: query
 *           name: category
 *           schema:
 *             type: string
 *           description: Filter by category
 *         - in: query
 *           name: minPrice
 *           schema:
 *             type: number
 *           description: Minimum price
 *         - in: query
 *           name: maxPrice
 *           schema:
 *             type: number
 *           description: Maximum price
 *       responses:
 *         '200':
 *           description: List of products
 *           content:
 *             application/json:
 *               schema:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/Product'
 *
 *     post:
 *       summary: Create a product (Admin only)
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       responses:
 *         '201':
 *           description: Product created successfully
 *
 *   /products/bulk:
 *     post:
 *       summary: Bulk create products from dummy API (Admin only)
 *       responses:
 *         '201':
 *           description: Products created in bulk
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Products created in bulk"
 *                   count:
 *                     type: integer
 *                     example: 10
 *
 *   /cart:
 *     get:
 *       summary: Get current user's cart
 *       responses:
 *         '200':
 *           description: User cart
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/Cart'
 *
 *     post:
 *       summary: Add item to cart
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 productId:
 *                   type: string
 *                 quantity:
 *                   type: integer
 *       responses:
 *         '200':
 *           description: Item added to cart
 *
 *     delete:
 *       summary: Remove item from cart
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 productId:
 *                   type: string
 *       responses:
 *         '200':
 *           description: Item removed from cart
 *
 *   /order:
 *     post:
 *       summary: Create an order from cart
 *       responses:
 *         '200':
 *           description: Order created successfully
 *
 *     get:
 *       summary: Get all orders for the user
 *       responses:
 *         '200':
 *           description: List of orders
 *
 *   /order/{id}:
 *     get:
 *       summary: Get a single order
 *       parameters:
 *         - in: path
 *           name: id
 *           required: true
 *           schema:
 *             type: string
 *       responses:
 *         '200':
 *           description: Order details
 *
 *   /invoice/{orderId}:
 *     get:
 *       summary: Download invoice PDF
 *       parameters:
 *         - in: path
 *           name: orderId
 *           required: true
 *           schema:
 *             type: string
 *       responses:
 *         '200':
 *           description: PDF file stream
 *           content:
 *             application/pdf:
 *               schema:
 *                 type: string
 *                 format: binary
 */
export default {};
