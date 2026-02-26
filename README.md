# 🌍 Countries Explorer

Week 3 Assignment — Countries Explorer App

## 📌 Objective

Build a Countries Explorer app that allows users to:

* Load real country data from an API
* Search by country name
* Filter by region
* Handle loading and errors properly

This app uses the **REST Countries API** (no API key required).

---

## 🚀 Live Features

✅ Fetch and display all countries
✅ Search countries by name
✅ Filter countries by region
✅ Loading state handling
✅ Error handling with retry button
✅ Responsive country cards

---

## 🛠 Tech Stack

* React
* useState
* useEffect
* Fetch API
* REST Countries API

---

## 🌐 API Endpoints Used

All countries:

```
https://restcountries.com/v3.1/all
```

Search by name:

```
https://restcountries.com/v3.1/name/{name}
```

Filter by region:

```
https://restcountries.com/v3.1/region/{region}
```

No API key required.

---

## 📦 State Management

The app uses the following state variables:

* `countries` (array)
* `loading` (boolean)
* `error` (string | null)
* `search` (string)
* `region` (string) — default: `"all"`

---

## 🔍 UI Controls

At the top of the page:

* 🔍 Search input (text field)
* 🌍 Region dropdown with options:

  * all
  * Africa
  * Americas
  * Asia
  * Europe
  * Oceania

---

## ⚙️ Fetch Logic

Data fetching is handled inside `useEffect`.

The app fetches data:

* When the app loads
* When `search` changes
* When `region` changes

```js
useEffect(() => {
  // fetch logic
}, [search, region]);
```

✔ Correct dependency array used
❌ No fetching inside render body

---

## ⏳ Loading & Error Handling

* When loading → shows:

  ```
  Loading countries...
  ```

* When error occurs → shows:

  ```
  Error: <message>
  ```

  * Retry button

The app never crashes on missing country fields.

---

## 🌎 Countries List

Each country card displays:

* Flag image
* Country name
* Region
* Population

### Example Card

```
🇩🇪 Germany
Region: Europe
Population: 83,000,000
```

Keys are properly used when mapping country lists.

---

## 🎯 Bonus Features (If Implemented)

* Sort by population (high → low)
* “No results found” UI
* Debounced search (400–600ms delay)
* Favorite countries stored in localStorage
* Clear filters button

---

## 💻 How to Run Locally

1. Clone the repository

```bash
git clone <your-repo-link>
```

2. Navigate into the project folder

```bash
cd countries-explorer
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

5. Open in browser:

```
http://localhost:5173
```

---

## 📸 Screenshots

### 🏠 Home View

![Home](screenshot-home.png)

### 🔎 Search / Filter Results

![Results](screenshot-results.png)

---

## 📅 Due Date

2/28/26, 12:00 AM UTC

---

## 👨‍💻 Author

Week 3 Assignment Submission

