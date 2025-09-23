import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { actions } from '../cartSlice.js';
import { VND } from '../utils.js';
import {
  fetchProducts,
  selectProductItems,
  selectProductStatus,
  selectProductError,
} from '../productsSlice.js';

export default function ProductList() {
  const dispatch = useDispatch();
  const items = useSelector(selectProductItems);
  const status = useSelector(selectProductStatus);
  const error = useSelector(selectProductError);

  useEffect(() => {
    // gọi API với AbortController để cleanup khi unmount
    const controller = new AbortController();
    dispatch(fetchProducts(undefined, { signal: controller.signal }));
    return () => controller.abort();
  }, [dispatch]);

  if (status === 'loading') {
    return <section className="card">Đang tải sản phẩm…</section>;
  }
  if (status === 'failed') {
    return <section className="card">Lỗi tải sản phẩm: {String(error)}</section>;
  }

  return (
    <section className="card">
      <div className="product-grid">
        {items.map((p) => (
          <div key={p.id} className="card product-card">
            <div className="product-name">{p.title || p.name}</div>
            <div className="price">{VND((p.price || 0) * 1000)}</div>
            <button
              className="btn btn-primary"
              onClick={() =>
                dispatch(
                  actions.add({
                    id: String(p.id),
                    name: p.title || p.name,
                    price: (p.price || 0) * 1000, // convert cho VND demo
                  })
                )
              }
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
