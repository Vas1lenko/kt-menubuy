import { useState } from "react";
import ProductItem from "./components/ProductItem";
import "./App.css";
import "./index.css";

const initialData = [
  { id: 1, name: "Велосипед", price: 1000, count: 1 },
  { id: 2, name: "Самокат", price: 700, count: 1 },
  { id: 3, name: "Ролики", price: 1300, count: 2 },
  { id: 4, name: "Сноуборд", price: 19000, count: 4 },
];

function RandomProduct(rp) {
  const names = ["Мяч", "Коньки", "Лыжи", "Скутер","Гидроцикл", "Мотоцикл", "Гироскутер"];
  const name = names[Math.floor(Math.random() * names.length)];

  const price = Math.floor((500 + Math.random() * (20000 - 500)) / 100) * 100;
  const count = 1 + Math.floor(Math.random() * 5);

  return { id: rp, name, price, count };
}

export default function App() {
  const [products, setProducts] = useState(initialData);

  const inc = (id) =>
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, count: Math.min(25, p.count + 1) } : p
      )
    );

  const dec = (id) =>
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, count: Math.max(0, p.count - 1) } : p
      )
    );

  const add = () =>
    setProducts((prev) => {
      const maxId = prev.length ? Math.max(...prev.map((p) => p.id)) : 0;
      return [...prev, RandomProduct(maxId + 1)];
    });

  return (
    <div className="wrap">
      <button className="add-btn" onClick={add}>
        Добавить новый товар
      </button>

      <div className="grid">
        {products.map((p) => (
          <ProductItem
            key={p.id}
            {...p}
            onInc={() => inc(p.id)}
            onDec={() => dec(p.id)}
          />
        ))}
      </div>
    </div>
  );
}
