import { useDispatch } from 'react-redux';
import { actions } from '../cartSlice.js';
import { products } from '../products.js';
import { VND } from '../utils.js';

export default function ProductList() {
  const dispatch = useDispatch();
  return (
    <section className="card">
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="card product-card">
            <div className="product-name">{p.name}</div>
            <div className="price">{VND(p.price)}</div>
            <button className="btn btn-primary" onClick={() => dispatch(actions.add(p))}>
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
