# 🛠️ Fashion Shop Backend - REST API (CN5006)

This folder contains the server-side logic and REST API endpoints required for the Fashion Shop application. 

---

## 📋 Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js** (LTS version)
- **MongoDB Compass**

---

## 📦 1. Dependencies Used
The following packages are required for this project to function. They are already listed in the `package.json`, but for your awareness, they are:

* [cite_start]**express**: The web framework used to create the REST API and handle routing[cite: 46, 68].
* [cite_start]**mongoose**: The MongoDB object modeling tool used to create the Schema and interact with the database[cite: 46, 64].
* **cors**: Middleware that allows our React frontend (port 3000) to communicate with this backend (port 5500).
* **nodemon** (Optional): A tool that automatically restarts the server when you save changes.

---

## ⚙️ 2. Installation & Setup

1.  **Navigate to the folder**:
    ```bash
    cd fashion-backend
    ```
2.  **Install all dependencies**:
    Run the following command to install everything listed above:
    ```bash
    npm install
    ```
    *If you are starting from scratch and don't have a package.json yet, run:*
    `npm install express mongoose cors`

---

## 💾 3. Database Configuration (MongoDB Compass)
The backend requires a local MongoDB instance. [cite_start]You must import the coursework dataset before the API will return any results[cite: 47, 49].

1.  **Connect**: Open MongoDB Compass and connect to `mongodb://127.0.0.1:27017`.
2.  **Create Database**: 
    - **Database Name**: `FashionShop`
    - [cite_start]**Collection Name**: `FashionShopData`[cite: 63].
3.  **Import CSV**: 
    - Click **Add Data** > **Import File**.
    - Select `fashion_Dataset.csv`.
    - [cite_start]**Verify Fields**: Ensure `Units Sold`, `Returns`, `Revenue`, `Customer Rating`, `Stock Level`, and `Trend Score` are imported as **Numbers** [cite: 51-59, 73].

---

## 🚀 4. Running the Server

To launch the backend, run:
```bash
node server.js
